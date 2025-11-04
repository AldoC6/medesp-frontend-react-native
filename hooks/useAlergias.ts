import { supabase } from '@/lib/supabase';
import { useRefresh } from '@/provider/RefreshProvider';
import { useCallback, useEffect, useState } from 'react';
import { Alert } from 'react-native';

export type Alergia = {
    id_alergias: number;
    name: string;
    added_at?: string | null;
};

export function useAlergias() {
    const [alergias, setAlergias] = useState<Alergia[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const { version, tick } = useRefresh();

    const fetchAlergias = useCallback(async () => {
        setLoading(true); setError(null);
        const { data, error } = await supabase
            .from('alergias')
            .select('id_alergias, name')
            .order('name', { ascending: true });
        if (error) setError(error.message);
        setAlergias(data ?? []);
        setLoading(false);
    }, []);

    useEffect(() => { fetchAlergias(); }, [fetchAlergias, version]);

    const createAlergia = useCallback(async (payload: { name: string }) => {
        try {
            setSaving(true);
            const body = { name: payload.name.trim() };
            if (!body.name) throw new Error('El nombre es obligatorio.');
            const { error } = await supabase.from('alergias').insert(body);
            if (error) throw error;
            tick();
            await fetchAlergias();
        } catch (e: any) {
            Alert.alert('Error', e.message ?? 'No se pudo crear la alergia.');
        } finally {
            setSaving(false);
        }
    }, [fetchAlergias, tick]);

    const updateAlergia = useCallback(async (id_alergias: number, payload: { name: string }) => {
        try {
            setSaving(true);
            const body = { name: payload.name.trim() };
            if (!body.name) throw new Error('El nombre es obligatorio.');
            const { error } = await supabase
                .from('alergias')
                .update(body)
                .eq('id_alergias', id_alergias);
            if (error) throw error;
            tick();
            await fetchAlergias();
        } catch (e: any) {
            Alert.alert('Error', e.message ?? 'No se pudo actualizar la alergia.');
        } finally {
            setSaving(false);
        }
    }, [fetchAlergias, tick]);

    const deleteAlergia = useCallback(async (id_alergias: number) => {
        try {
            setSaving(true);
            const { error } = await supabase
                .from('alergias')
                .delete()
                .eq('id_alergias', id_alergias);
            if (error) throw error;
            tick();
            await fetchAlergias();
        } catch (e: any) {
            Alert.alert('Error', e.message ?? 'No se pudo eliminar la alergia.');
        } finally {
            setSaving(false);
        }
    }, [fetchAlergias, tick]);

    return { alergias, loading, saving, error, createAlergia, updateAlergia, deleteAlergia, refetch: fetchAlergias };
}
