import { supabase } from '@/lib/supabase';
import { useRefresh } from '@/provider/RefreshProvider';
import { useCallback, useEffect, useState } from 'react';

export type PublicServicio = {
    id_servicios: number;
    name: string;
    descripcion: string;
    duration_min: number;
    is_disabled: boolean;
};

export function useServiciosPublic() {

    const { version } = useRefresh()

    const [servicios, setServicios] = useState<PublicServicio[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const fetchServiciosActivos = useCallback(async () => {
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
        is_disabled
      `
            )
            .eq('is_disabled', false) // solo activos para pacientes
            .order('added_at', { ascending: false });

        if (error) {
            console.error(error);
            setError('No se pudieron cargar los servicios.');
            setServicios([]);
        } else {
            setServicios(data ?? []);
        }

        setLoading(false);
    }, []);

    useEffect(() => {
        fetchServiciosActivos();
    }, [fetchServiciosActivos, version]);

    return {
        servicios,
        loading,
        error,
        refetch: fetchServiciosActivos,
    };
}
