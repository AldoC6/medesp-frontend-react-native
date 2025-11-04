import { supabase } from '@/lib/supabase';
import { useRefresh } from '@/provider/RefreshProvider';
import { useCallback, useEffect, useState } from 'react';
import { Alert } from 'react-native';

export type Usuario = {
    id_users: string;
    username: string;
    first_name: string;
    last_name: string;
    phone_number: string | null;
    role_id: number;
    is_disabled: boolean;
    added_at: string;
    role?: {
        role: string;
    };
};

export type Rol = {
    id_roles: number;
    role: string;
};

export function useUsuarios() {

    const { version, tick } = useRefresh()

    const [usuarios, setUsuarios] = useState<Usuario[]>([]);
    const [roles, setRoles] = useState<Rol[]>([]);
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Traer usuarios con su rol (join)
    const fetchUsuarios = useCallback(async () => {
        setLoading(true);
        setError(null);

        const { data, error } = await supabase
            .from('users')
            .select(`
        id_users,
        username,
        first_name,
        last_name,
        phone_number,
        role_id,
        is_disabled,
        added_at,
        role:role_id (
          role
        )
      `)
            .order('added_at', { ascending: false });

        if (error) {
            console.error(error);
            setError(error.message);
        } else {
            setUsuarios(data as unknown as Usuario[]);
        }

        setLoading(false);
    }, []);

    // Traer catálogo de roles para el <Select />
    const fetchRoles = useCallback(async () => {
        const { data, error } = await supabase
            .from('roles')
            .select(`
        id_roles,
        role
      `)
            .order('id_roles', { ascending: true });

        if (error) {
            console.error(error);
            return;
        }

        setRoles(data as Rol[]);
    }, []);

    // Actualizar usuario (para el modal)
    const updateUsuario = useCallback(
        async (id_users: string, updates: Partial<Usuario>) => {
            setSaving(true);
            const { error } = await supabase
                .from('users')
                .update({
                    first_name: updates.first_name,
                    last_name: updates.last_name,
                    phone_number: updates.phone_number,
                    role_id: updates.role_id,
                    is_disabled: updates.is_disabled,
                })
                .eq('id_users', id_users);

            setSaving(false);

            if (error) {
                Alert.alert('Error', 'No se pudo actualizar el usuario.');
                throw error;
            } else {
                Alert.alert('Listo', 'Usuario actualizado.');
                fetchUsuarios();
                tick();
            }
        },
        [fetchUsuarios]
    );

    // Eliminar usuario
    const deleteUsuario = useCallback(
        async (id_users: string) => {
            // protección básica
            Alert.alert(
                'Eliminar usuario',
                'Esta acción no se puede deshacer. ¿Seguro?',
                [
                    { text: 'Cancelar', style: 'cancel' },
                    {
                        text: 'Eliminar',
                        style: 'destructive',
                        onPress: async () => {
                            const { error } = await supabase
                                .from('users')
                                .delete()
                                .eq('id_users', id_users);

                            if (error) {
                                Alert.alert('Error', 'No se pudo eliminar el usuario.');
                                console.error(error);
                                return;
                            }

                            Alert.alert('Éxito', 'Usuario eliminado.');
                            fetchUsuarios();
                            tick();
                        },
                    },
                ]
            );
        },
        [fetchUsuarios]
    );

    useEffect(() => {
        fetchUsuarios();
        fetchRoles();
    }, [fetchUsuarios, fetchRoles, version]);

    // Para el <Select />, lo quieres así:
    const rolesAsSelectItems = roles.map((r) => ({
        label: r.role,
        value: String(r.id_roles),
    }));

    return {
        usuarios,
        roles, // crudo
        rolesAsSelectItems, // para Select
        loading,
        saving,
        error,
        refetch: fetchUsuarios,
        updateUsuario,
        deleteUsuario,
    };
}
