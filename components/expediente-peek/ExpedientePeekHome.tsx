// app/expediente-peek/[userId].tsx
import { supabase } from '@/lib/supabase';
import { useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';

type PeekExpediente = {
    id_expedientes: number;
    user_id: string;
    added_at: string;
    peso_kg: number | null;
    estatura_cm: number | null;
    notas: string | null;
    alergias: { id_alergias: number; name: string }[];
};

type BasicUser = {
    first_name: string | null;
    last_name: string | null;
    phone_number: string | null;
};

export default function ExpedientePeekScreen() {
    const { userId } = useLocalSearchParams<{ userId: string }>();

    const [loading, setLoading] = useState(true);
    const [err, setErr] = useState<string | null>(null);
    const [exp, setExp] = useState<PeekExpediente | null>(null);
    const [user, setUser] = useState<BasicUser | null>(null);

    useEffect(() => {
        (async () => {
            try {
                setLoading(true);
                setErr(null);

                // 1) Datos de usuario (nombre/teléfono)
                const { data: u, error: ue } = await supabase
                    .from('users')
                    .select('first_name, last_name, phone_number')
                    .eq('id_users', userId)
                    .maybeSingle();
                if (ue) throw ue;
                setUser(u ?? null);

                // 2) Expediente (si existe)
                const { data: e, error: e1 } = await supabase
                    .from('expedientes')
                    .select('id_expedientes, user_id, added_at, peso_kg, estatura_cm, notas')
                    .eq('user_id', userId)
                    .maybeSingle();
                if (e1) throw e1;

                if (!e) {
                    setExp(null);
                    setLoading(false);
                    return;
                }

                // 3) Alergias del expediente
                const { data: joins, error: e2 } = await supabase
                    .from('expediente_alergias')
                    .select('alergia:alergia_id ( id_alergias, name )')
                    .eq('expediente_id', e.id_expedientes);
                if (e2) throw e2;

                const alergias =
                    (joins ?? []).map((j: any) => j.alergia).filter(Boolean) as {
                        id_alergias: number;
                        name: string;
                    }[];

                setExp({ ...e, alergias });
            } catch (er: any) {
                setErr(er?.message ?? 'No se pudo cargar el expediente.');
                setExp(null);
            } finally {
                setLoading(false);
            }
        })();
    }, [userId]);

    const fullName =
        `${user?.first_name ?? ''} ${user?.last_name ?? ''}`.trim() || 'Paciente';

    return (
        <View style={styles.wrapper}>
            {/* Header simple */}
            <View style={styles.topbar}>
                <Text style={styles.title}>Expediente del paciente</Text>
            </View>

            {/* Datos básicos del paciente */}
            <View style={styles.cardish}>
                <Text style={styles.label}>Paciente</Text>
                <Text style={styles.value}>{fullName}</Text>

                <Text style={[styles.label, { marginTop: 8 }]}>Teléfono</Text>
                <Text style={styles.value}>{user?.phone_number ?? '—'}</Text>
            </View>

            {loading ? (
                <View style={styles.state}>
                    <ActivityIndicator size="large" />
                    <Text style={styles.muted}>Cargando…</Text>
                </View>
            ) : err ? (
                <View style={styles.cardish}>
                    <Text style={styles.label}>Aviso</Text>
                    <Text style={styles.valueMuted}>Sin acceso o expediente no encontrado</Text>
                    <Text style={styles.muted}>{err}</Text>
                </View>
            ) : !exp ? (
                <View style={styles.cardish}>
                    <Text style={styles.label}>Expediente</Text>
                    <Text style={styles.valueMuted}>El paciente no tiene expediente.</Text>
                    <Text style={styles.muted}>Cuando lo cree, podrás consultarlo aquí.</Text>
                </View>
            ) : (
                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24, gap: 12 }}>
                    {/* Datos generales */}
                    <View style={styles.cardish}>
                        <Text style={styles.section}>Datos generales</Text>

                        <View style={{ marginTop: 6, gap: 6 }}>
                            <Text style={styles.labelInline}>Peso (kg)</Text>
                            <Text style={styles.valueBox}>
                                {exp.peso_kg != null ? String(exp.peso_kg) : '—'}
                            </Text>

                            <Text style={[styles.labelInline, { marginTop: 6 }]}>Estatura (cm)</Text>
                            <Text style={styles.valueBox}>
                                {exp.estatura_cm != null ? String(exp.estatura_cm) : '—'}
                            </Text>

                            <Text style={[styles.labelInline, { marginTop: 6 }]}>Notas</Text>
                            <Text style={[styles.valueBox, { minHeight: 44 }]}>
                                {exp.notas?.trim() || '—'}
                            </Text>
                        </View>

                        <Text style={styles.footer}>
                            Creado el {new Date(exp.added_at).toLocaleDateString()}
                        </Text>
                    </View>

                    {/* Alergias */}
                    <View style={styles.cardish}>
                        <Text style={styles.section}>Alergias</Text>

                        {exp.alergias.length === 0 ? (
                            <Text style={styles.muted}>Sin alergias registradas.</Text>
                        ) : (
                            <View style={styles.tagsWrap}>
                                {exp.alergias.map((a) => (
                                    <View key={a.id_alergias} style={styles.tag}>
                                        <Text style={styles.tagText}>{a.name}</Text>
                                    </View>
                                ))}
                            </View>
                        )}
                    </View>
                </ScrollView>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: { flex: 1, padding: 16, gap: 12 },
    topbar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    title: { fontSize: 25, fontWeight: '700', color: '#0A0A0A', },

    // “cardish” = contenedor simple sin tu componente Card
    cardish: {
        backgroundColor: '#FFFFFF',
        borderRadius: 14,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.06)',
        padding: 12,
    },

    section: { fontSize: 16, fontWeight: '700', color: '#0A0A0A' },
    label: { fontSize: 13, color: '#6B7280' },
    labelInline: { fontSize: 13, color: '#6B7280' },
    value: { fontSize: 16, fontWeight: '600', color: '#111827' },
    valueMuted: { fontSize: 16, fontWeight: '600', color: '#6B7280' },
    valueBox: {
        backgroundColor: '#F3F4F6',
        borderRadius: 10,
        paddingVertical: 10,
        paddingHorizontal: 12,
        color: '#111827',
        fontWeight: '600',
    },
    footer: { marginTop: 10, color: '#6B7280', fontSize: 12 },

    state: { alignItems: 'center', paddingTop: 24, gap: 8 },
    muted: { color: '#6B7280' },

    tagsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8 },
    tag: {
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 999,
        backgroundColor: '#E5E7EB',
    },
    tagText: { fontWeight: '600', color: '#111827' },
});
