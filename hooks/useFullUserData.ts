import { getProfileByUserId, type UserProfile } from '@/lib/profile';
import { useAuth } from '@/provider/AuthProvider'; // tu carpeta es "provider"
import { useCallback, useEffect, useState } from 'react';

export function useFullUserData() {
    const { session } = useAuth()
    const userId = session?.user?.id ?? null

    // const [idUser, setIdUser] = useState<string | null>(null)
    const [firstName, setFirstName] = useState<string | null>(null)
    const [lastName, setLastName] = useState<string | null>(null)
    const [username, setUsername] = useState<string | null>(null)
    const [phoneNumber, setPhoneNumber] = useState<string | null>(null)
    const [roleId, setRoleId] = useState<number | null>(null)

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const load = useCallback(async () => {
        if (!userId) {
            // setIdUser(null)
            setFirstName(null);
            setLastName(null);
            setUsername(null);
            setPhoneNumber(null);
            setRoleId(null)
            return
        }
        setLoading(true); setError(null)
        try {
            const p: UserProfile | null = await getProfileByUserId(userId)
            setFirstName(p?.firstName ?? null)
            setLastName(p?.lastName ?? null)
            setUsername(p?.username ?? null)
            setPhoneNumber(p?.phoneNumber ?? null)
            setRoleId(p?.roleId ?? null)
        } catch (e: any) {
            setError(e?.message ?? 'Error capturando el perfil')
        } finally {
            setLoading(false)
        }
    }, [userId])

    useEffect(() => { load() }, [load])

    return {
        userId,
        firstName,
        lastName,
        username,
        phoneNumber,
        roleId,
        loading,
        error,
        refresh: load
    }
}


