// app/index.tsx
import { useAuth } from '@/provider/AuthProvider';
import { Redirect } from 'expo-router';

export default function Index() {
    const { loading, session } = useAuth();
    if (loading) return null;

    // si hay una sesion lo manda a /drawer, si no, lo manda a (auth)/signIn
    return <Redirect href={session ? '/drawer' : '/(auth)/signIn'} />;
}
