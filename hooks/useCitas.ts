import { useCallback, useEffect, useState } from 'react';
import { Alert } from 'react-native';
import { supabase } from '../lib/supabase';

export type Cita = {
    id_citas: number
    cliente_id: string
    empleado_id: string
    servicio_id: number
    start_time: string
    end_time: string
    status: string
    notas?: string | null
    added_at: string
    cliente?: { first_name: string; last_name: string; phone_number: string }
    empleado?: { first_name: string; last_name: string }
    servicio?: { name: string }
}

export type NuevaCitaCrearInput = {
    cliente_id: string
    empleado_id: string
    servicio_id: number
    start_time: string
    notas?: string
}

export function useCitas() {
    const [citas, setCitas] = useState<Cita[]>([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const fetchCitas = useCallback(async () => {
        setLoading(true)
        setError(null)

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
                empleado:empleado_id (
                    first_name,
                    last_name
                ),
                servicio:servicio_id (
                    name
                )
            `)
            .order('start_time', { ascending: false })

        if (error) {
            console.error(error)
            setError(error.message)
        } else {
            setCitas(data as unknown as Cita[])
        }

        setLoading(false)
    }, [])

    // 👇 importante: ya no tocamos el estado aquí
    const createCita = useCallback(
        async (input: NuevaCitaCrearInput) => {
            const { data, error } = await supabase
                .from('citas')
                .insert([
                    {
                        cliente_id: input.cliente_id,
                        empleado_id: input.empleado_id,
                        servicio_id: input.servicio_id,
                        start_time: input.start_time,
                        notas: input.notas ?? '',
                        status: 'En Espera',
                    },
                ])
                .select(
                    `
                    id_citas,
                    cliente_id,
                    empleado_id,
                    servicio_id,
                    start_time,
                    end_time,
                    status,
                    notas,
                    added_at
                    `
                )
                .single()

            if (error) {
                throw error

            } else {
                Alert.alert('Cita', 'Cita creada exitosamente')
            }

            // regresamos la cita insertada por si el caller la quiere usar
            return data as Cita
        },
        []
    )

    useEffect(() => {
        fetchCitas()
    }, [fetchCitas])

    return {
        citas,
        loading,
        error,
        createCita,
        refetch: fetchCitas, // <- lo exponemos
        fetchServicios: useCallback(async () => {
            const { data, error } = await supabase
                .from('servicios')
                .select('id_servicios, name')
                .eq('is_disabled', false)
                .order('name', { ascending: true })

            if (error) throw error

            return (
                data?.map((s: any) => ({
                    label: s.name,
                    value: String(s.id_servicios),
                })) ?? []
            )
        }, []),
        fetchEmpleados: useCallback(async () => {
            const { data, error } = await supabase
                .from('users')
                .select('id_users, first_name, last_name, role_id, is_disabled')
                .eq('is_disabled', false)
                .in('role_id', [2])
                .order('first_name', { ascending: true })

            if (error) throw error

            return (
                data?.map((u: any) => ({
                    label: `${u.first_name} ${u.last_name}`,
                    value: String(u.id_users),
                })) ?? []
            )
        }, []),
    }
}
