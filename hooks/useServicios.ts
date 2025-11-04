import { supabase } from '@/lib/supabase';
import { useRefresh } from '@/provider/RefreshProvider';
import { useCallback, useEffect, useState } from 'react';
import { Alert } from 'react-native';

export type Servicio = {
    id_servicios: number;
    name: string;
    descripcion: string;
    duration_min: number;
    is_disabled: boolean;
    added_at: string;
};

export function useServicios() {

    const { version, tick } = useRefresh()

    const [servicios, setServicios] = useState<Servicio[]>([]);
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // READ
    const fetchServicios = useCallback(async () => {
        setLoading(true);
        setError(null);

        const { data, error } = await supabase
            .from('servicios')
            .select(
                `
        id_servicios,
        name,
        descripcion,
        duration_min,
        is_disabled,
        added_at
      `
            )
            .order('added_at', { ascending: false });

        if (error) {
            console.error(error);
            setError(error.message);
            setServicios([]);
        } else {
            setServicios(data as Servicio[]);
        }

        setLoading(false);
    }, []);

    // CREATE
    const createServicio = useCallback(
        async (nuevo: {
            name: string;
            descripcion: string;
            duration_min: number;
            is_disabled: boolean;
        }) => {
            setSaving(true);

            const { error } = await supabase.from('servicios').insert([
                {
                    name: nuevo.name,
                    descripcion: nuevo.descripcion,
                    duration_min: nuevo.duration_min,
                    is_disabled: nuevo.is_disabled,
                },
            ]);

            setSaving(false);

            if (error) {
                console.error(error);
                Alert.alert('Error', 'No se pudo crear el servicio.');
                throw error;
            }

            Alert.alert('Listo', 'Servicio creado.');
            tick();
            fetchServicios();
        },
        [fetchServicios]
    );

    // UPDATE
    const updateServicio = useCallback(
        async (
            id_servicios: number,
            updates: {
                name: string;
                descripcion: string;
                duration_min: number;
                is_disabled: boolean;
            }
        ) => {
            setSaving(true);

            const { error } = await supabase
                .from('servicios')
                .update({
                    name: updates.name,
                    descripcion: updates.descripcion,
                    duration_min: updates.duration_min,
                    is_disabled: updates.is_disabled,
                })
                .eq('id_servicios', id_servicios);

            setSaving(false);

            if (error) {
                console.error(error);
                Alert.alert('Error', 'No se pudo actualizar el servicio.');
                throw error;
            }

            Alert.alert('Listo', 'Servicio actualizado.');
            tick();
            fetchServicios();
        },
        [fetchServicios]
    );

    // DELETE
    const deleteServicio = useCallback(
        (id_servicios: number) => {
            Alert.alert(
                'Eliminar servicio',
                'Esta acción no se puede deshacer. ¿Seguro?',
                [
                    { text: 'Cancelar', style: 'cancel' },
                    {
                        text: 'Eliminar',
                        style: 'destructive',
                        onPress: async () => {
                            const { error } = await supabase
                                .from('servicios')
                                .delete()
                                .eq('id_servicios', id_servicios);

                            if (error) {
                                console.error(error);
                                Alert.alert('Error', 'No se pudo eliminar.');
                                return;
                            }

                            Alert.alert('Éxito', 'Servicio eliminado.');
                            tick();
                            fetchServicios();
                        },
                    },
                ]
            );
        },
        [fetchServicios]
    );

    useEffect(() => {
        fetchServicios();
    }, [fetchServicios, version]);

    return {
        servicios,
        loading,
        saving,
        error,

        // crud
        createServicio,
        updateServicio,
        deleteServicio,

        // para hacer refetch manual si quieres
        refetch: fetchServicios,
    };
}

