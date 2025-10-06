import { supabase } from '@/lib/supabase'

export type UserProfile = {
    firstName: string | null
    lastName: string | null
    username: string | null
    phoneNumber: string | null
    roleId: number | null
}

export async function getProfileByUserId(userId: string): Promise<UserProfile | null> {
    const { data, error } = await supabase
        .from('users')
        .select('first_name,last_name,username,phone_number,role_id')
        .eq('id_users', userId)
        .maybeSingle()

    if (error) throw error
    if (!data) return null

    return {
        firstName: data.first_name ?? null,
        lastName: data.last_name ?? null,
        username: data.username ?? null,
        phoneNumber: data.phone_number ?? null,
        roleId: data.role_id ?? null
    }
}
