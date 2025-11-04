import { supabase } from '@/lib/supabase';
import { useRefresh } from '@/provider/RefreshProvider';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Alert } from 'react-native';
export type Alergia = { id_alergias: number; name: string };

export type Expediente = {
    id_expedientes: number;
    user_id: string;
    added_at: string;
    peso_kg: number | null;
    estatura_cm: number | null;
    notas: string | null;
    alergias: Alergia[];
};

export function useExpedientePaciente(userId?: string | null) {

    const { version, tick } = useRefresh()

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [expediente, setExpediente] = useState<Expediente | null>(null);
    const [catalogoAlergias, setCatalogoAlergias] = useState<Alergia[]>([]);
    const [error, setError] = useState<string | null>(null);

    const fetchCatalogo = useCallback(async () => {
        const { data, error } = await supabase
            .from('alergias')
            .select('id_alergias, name')
            .order('name', { ascending: true });
        if (error) throw error;
        setCatalogoAlergias(data ?? []);
    }, []);

    const fetchExpediente = useCallback(async () => {
        if (!userId) return;
        setLoading(true);
        setError(null);

        // 1) busca expediente del usuario
        const { data: e, error: e1 } = await supabase
            .from('expedientes')
            .select('id_expedientes, user_id, added_at, peso_kg, estatura_cm, notas')
            .eq('user_id', userId)
            .maybeSingle();

        if (e1) {
            setError(e1.message);
            setLoading(false);
            return;
        }

        if (!e) {
            setExpediente(null);
            setLoading(false);
            return;
        }

        // 2) trae alergias asignadas
        const { data: join, error: e2 } = await supabase
            .from('expediente_alergias')
            .select('alergia:alergia_id ( id_alergias, name )')
            .eq('expediente_id', e.id_expedientes);

        if (e2) {
            setError(e2.message);
            setLoading(false);
            return;
        }

        const alergias = (join ?? [])
            .map((j: any) => j.alergia)
            .filter(Boolean) as Alergia[];

        setExpediente({
            ...e,
            alergias,
        });
        setLoading(false);
    }, [userId]);

    const crearExpediente = useCallback(async () => {
        if (!userId) return;
        setSaving(true);
        const { data, error } = await supabase
            .from('expedientes')
            .insert([{ user_id: userId }])
            .select('id_expedientes, user_id, added_at, peso_kg, estatura_cm, notas')
            .single();
        setSaving(false);

        if (error) {
            Alert.alert('Error', 'No se pudo crear el expediente.');
            throw error;
        }

        setExpediente({ ...data, alergias: [] });
        return data.id_expedientes as number;
    }, [userId]);

    const guardarDatos = useCallback(
        async (datos: { peso_kg?: number | null; estatura_cm?: number | null; notas?: string | null }) => {
            if (!expediente) return;
            setSaving(true);
            const { error } = await supabase
                .from('expedientes')
                .update({
                    peso_kg: datos.peso_kg ?? expediente.peso_kg,
                    estatura_cm: datos.estatura_cm ?? expediente.estatura_cm,
                    notas: datos.notas ?? expediente.notas,
                })
                .eq('id_expedientes', expediente.id_expedientes);
            setSaving(false);

            if (error) {
                Alert.alert('Error', 'No se pudieron guardar los datos.');
                throw error;
            }
            tick();
            await fetchExpediente();
        },
        [expediente, fetchExpediente]
    );

    const guardarAlergias = useCallback(
        async (idsSeleccionados: number[]) => {
            if (!expediente) return;
            setSaving(true);

            // actuales
            const actuales = new Set(expediente.alergias.map(a => a.id_alergias));
            const target = new Set(idsSeleccionados);

            const aInsertar = [...target].filter(id => !actuales.has(id));
            const aEliminar = [...actuales].filter(id => !target.has(id));

            if (aInsertar.length) {
                await supabase.from('expediente_alergias').insert(
                    aInsertar.map(id => ({ expediente_id: expediente.id_expedientes, alergia_id: id }))
                );
            }
            if (aEliminar.length) {
                await supabase
                    .from('expediente_alergias')
                    .delete()
                    .eq('expediente_id', expediente.id_expedientes)
                    .in('alergia_id', aEliminar);
            }

            setSaving(false);
            tick();
            await fetchExpediente();
        },
        [expediente, fetchExpediente]
    );

    useEffect(() => {
        fetchCatalogo();
    }, [fetchCatalogo, version]);

    useEffect(() => {
        fetchExpediente();
    }, [fetchExpediente, version]);

    const idsSeleccionados = useMemo(
        () => new Set(expediente?.alergias.map(a => a.id_alergias) ?? []),
        [expediente]
    );

    return {
        loading,
        saving,
        error,
        expediente,
        catalogoAlergias,
        idsSeleccionados,
        refetch: fetchExpediente,
        crearExpediente,
        guardarDatos,
        guardarAlergias,
    };
}
