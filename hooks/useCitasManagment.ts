import { supabase } from '@/lib/supabase';
import { useRefresh } from '@/provider/RefreshProvider';
import { useCallback, useEffect, useState } from 'react';
import { Alert } from 'react-native';

export type CitaManagment = {
    id_citas: number;
    cliente_id: string;
    empleado_id: string;
    servicio_id: number;
    start_time: string;
    end_time: string | null;
    status: string;
    notas: string | null;
    added_at: string;
    cliente?: {
        first_name: string;
        last_name: string;
        phone_number: string | null;
    };
    servicio?: {
        name: string;
    };
};

export function useCitasManagment(empleadoId: string | null | undefined) {

    const { version, tick } = useRefresh();

    const [citas, setCitas] = useState<CitaManagment[]>([]);
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchCitasEmpleado = useCallback(async () => {
        if (!empleadoId) return;
        setLoading(true);
        setError(null);

        const { data, error } = await supabase
            .from('citas')
            .select(`
        id_citas,
        cliente_id,
        empleado_id,
        servicio_id,
        start_time,
        end_time,
        status,
        notas,
        added_at,
        cliente:cliente_id (
          first_name,
          last_name,
          phone_number
        ),
        servicio:servicio_id (
          name
        )
      `)
            .eq('empleado_id', empleadoId)
            .order('start_time', { ascending: false })
            .order('added_at', { ascending: false });

        if (error) {
            console.error(error);
            setError(error.message);
            setCitas([]);
        } else {
            setCitas(data as unknown as CitaManagment[]);
        }

        setLoading(false);
    }, [empleadoId]);

    // actualizar status / notas
    const updateCita = useCallback(
        async (id_citas: number, updates: { status: string; notas: string }) => {
            setSaving(true);

            const { error } = await supabase
                .from('citas')
                .update({
                    status: updates.status,
                    notas: updates.notas,
                })
                .eq('id_citas', id_citas);

            setSaving(false);

            if (error) {
                console.error(error);
                Alert.alert('Error', 'No se pudo actualizar la cita.');
                throw error;
            }

            Alert.alert('Listo', 'Cita actualizada.');
            tick();
            fetchCitasEmpleado();
        },
        [fetchCitasEmpleado]
    );

    useEffect(() => {
        fetchCitasEmpleado();
    }, [fetchCitasEmpleado, version]);

    return {
        citas,
        loading,
        error,
        saving,
        refetch: fetchCitasEmpleado,
        updateCita,
    };
}
