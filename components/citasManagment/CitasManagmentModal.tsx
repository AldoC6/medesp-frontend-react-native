// CitasManagmentModal.tsx
import { Button } from '@/components/ui/Button';
import {
    Card,
    CardBody,
    CardContainer,
    CardContent,
    CardFooter,
    CardHeader,
} from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { CitaManagment } from '@/hooks/useCitasManagment';
import { router } from 'expo-router';
import React, { useEffect, useMemo, useState } from 'react';
import {
    ActivityIndicator,
    KeyboardAvoidingView,
    Modal,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

type Props = {
    visible: boolean;
    onClose: () => void;
    cita: CitaManagment | null;
    saving: boolean;
    onSave: (id_citas: number, changes: { status: string; notas: string }) => Promise<void>;
};

const STATUS_OPTIONS = [
    { label: 'En Espera', value: 'En Espera' },
    { label: 'Confirmada', value: 'Confirmada' },
    { label: 'Completada', value: 'Completada' },
    { label: 'Cancelada', value: 'Cancelada' },
    { label: 'No Asistió', value: 'No Asistió' },
];

function formatDateTime(iso: string | null | undefined) {
    if (!iso) return '---';
    const d = new Date(iso);
    const day = d.getDate();
    const monthShort = d.toLocaleString('default', { month: 'short' });
    const year = d.getFullYear();
    const time = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }).replace('.', ':');
    return `${day} ${monthShort} ${year} · ${time}`;
}

type PeekExpediente = {
    id_expedientes: number;
    user_id: string;
    added_at: string;
    peso_kg: number | null;
    estatura_cm: number | null;
    notas: string | null;
    alergias: { id_alergias: number; name: string }[];
};

const CitasManagmentModal = ({ visible, onClose, cita, saving, onSave }: Props) => {
    const [status, setStatus] = useState('');
    const [notas, setNotas] = useState('');

    // Submodal expediente
    const [showExpediente, setShowExpediente] = useState(false);
    const [loadingExp, setLoadingExp] = useState(false);
    const [expediente, setExpediente] = useState<PeekExpediente | null>(null);
    const [expError, setExpError] = useState<string | null>(null);

    useEffect(() => {
        if (visible && cita) {
            setStatus(cita.status ?? 'En Espera');
            setNotas(cita.notas ?? '');
        }
    }, [visible, cita]);

    const pacienteNombre = useMemo(
        () =>
            `${cita?.cliente?.first_name ?? ''} ${cita?.cliente?.last_name ?? ''}`.trim() || 'Paciente',
        [cita]
    );
    const tel = cita?.cliente?.phone_number ?? '---';
    const servicioNombre = cita?.servicio?.name ?? 'Servicio';
    const inicioHumano = formatDateTime(cita?.start_time || null);
    const finHumano = formatDateTime(cita?.end_time || null);

    async function handleGuardar() {
        if (!cita) return;
        await onSave(cita.id_citas, { status, notas });
        onClose();
    }

    function closeExpediente() {
        setShowExpediente(false);
        setExpediente(null);
        setExpError(null);
    }

    if (!cita) return null;

    return (
        <>
            {/* MODAL PRINCIPAL */}
            <Modal visible={visible} transparent animationType="slide">
                <View style={{ flex: 1 }}>
                    <KeyboardAvoidingView
                        style={{ flex: 1, paddingTop: 60, paddingBottom: 10, alignItems: 'center' }}
                        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
                    >
                        <View style={styles.mainCard}>
                            {/* HEADER */}
                            <View style={styles.headerRow}>
                                <Button
                                    onPress={onClose}
                                    text="<"
                                    stylesButton={styles.backBtn}
                                    stylesText={styles.backBtnText}
                                />

                                <Text style={styles.title} numberOfLines={1}>
                                    Gestionar cita
                                </Text>

                                <View style={{ width: 50 }} />
                            </View>

                            {/* BODY */}
                            <View style={{ padding: 20, flex: 1 }}>
                                <ScrollView
                                    contentContainerStyle={{ paddingVertical: 10, gap: 20 }}
                                    keyboardShouldPersistTaps="handled"
                                    showsVerticalScrollIndicator={false}
                                >
                                    {/* PACIENTE */}
                                    <View>
                                        <Text style={styles.sectionTitle}>Paciente</Text>

                                        <Input
                                            containerStyle={{ marginBottom: 20 }}
                                            label="Nombre"
                                            value={pacienteNombre}
                                            onChangeText={() => { }}
                                            readonly
                                        />

                                        <Input label="Teléfono" value={tel} onChangeText={() => { }} readonly />

                                        {/* Botón ver expediente */}
                                        <Button
                                            text="Ver expediente del paciente"
                                            onPress={() => {
                                                onClose(); // cierra el modal actual para evitar nested modal
                                                setTimeout(() => {
                                                    router.push({ pathname: '/expediente-peek/[userId]', params: { userId: cita?.cliente_id ?? '' } });
                                                }, 0);
                                            }}
                                            stylesButton={{ marginTop: 10 }}
                                            color="#111827"
                                        />
                                    </View>

                                    {/* SERVICIO */}
                                    <View>
                                        <Text style={styles.sectionTitle}>Servicio</Text>
                                        <Input label="Servicio" value={servicioNombre} onChangeText={() => { }} readonly />
                                    </View>

                                    {/* HORARIOS */}
                                    <View>
                                        <Text style={styles.sectionTitle}>Horario</Text>

                                        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                                            <View style={styles.pill}>
                                                <Text style={styles.pillText}>Inicio: {inicioHumano}</Text>
                                            </View>

                                            <View style={styles.pill}>
                                                <Text style={styles.pillText}>Fin: {finHumano}</Text>
                                            </View>
                                        </View>
                                    </View>

                                    {/* ESTADO / STATUS */}
                                    <View>
                                        <Text style={styles.sectionTitle}>Estado de la cita</Text>
                                        <Select
                                            label="Estado"
                                            value={status}
                                            onValueChange={(v) => setStatus(v)}
                                            items={STATUS_OPTIONS}
                                        />
                                    </View>

                                    {/* NOTAS */}
                                    <View>
                                        <Text style={styles.sectionTitle}>Notas / Observaciones</Text>
                                        <Input value={notas} onChangeText={setNotas} label="Notas" />
                                    </View>

                                    {/* GUARDAR */}
                                    <Button
                                        text={saving ? 'CONFIRMANDO...' : 'CONFIRMAR'}
                                        onPress={handleGuardar}
                                        stylesButton={styles.saveBtn}
                                        stylesText={styles.saveBtnText}
                                        disabled={saving}
                                    />
                                </ScrollView>
                            </View>
                        </View>
                    </KeyboardAvoidingView>
                </View>
            </Modal>

            {/* SUBMODAL: EXPEDIENTE DEL PACIENTE */}
            <Modal visible={showExpediente} transparent animationType="slide" onRequestClose={closeExpediente}>
                <View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: '#00000055' }}>
                    <View style={styles.sheet}>
                        <View style={{ alignItems: 'center', paddingTop: 8 }}>
                            <View style={styles.handle} />
                        </View>

                        <ScrollView
                            contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 24, paddingTop: 8, gap: 12 }}
                            showsVerticalScrollIndicator={false}
                        >
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Text style={{ fontSize: 18, fontWeight: '700', color: '#0A0A0A' }}>
                                    Expediente del paciente
                                </Text>
                                <Button text="Cerrar" variant="text" onPress={closeExpediente} />
                            </View>

                            {loadingExp ? (
                                <View style={{ alignItems: 'center', paddingVertical: 24, gap: 8 }}>
                                    <ActivityIndicator size="large" color="#07D0F8" />
                                    <Text style={{ color: '#4B5563' }}>Cargando expediente…</Text>
                                </View>
                            ) : expError ? (
                                <Card>
                                    <CardContainer stylesContainer={styles.cardContainer}>
                                        <CardBody>
                                            <CardHeader>Sin acceso o expediente no encontrado</CardHeader>
                                            <CardContent>
                                                <Text style={{ color: '#6B7280' }}>{expError}</Text>
                                            </CardContent>
                                        </CardBody>
                                    </CardContainer>
                                </Card>
                            ) : !expediente ? (
                                <Card>
                                    <CardContainer stylesContainer={styles.cardContainer}>
                                        <CardBody>
                                            <CardHeader>El paciente no tiene expediente</CardHeader>
                                            <CardContent>
                                                <Text style={{ color: '#6B7280' }}>
                                                    Cuando el paciente cree su expediente, podrás consultarlo aquí.
                                                </Text>
                                            </CardContent>
                                        </CardBody>
                                    </CardContainer>
                                </Card>
                            ) : (
                                <>
                                    <Card>
                                        <CardContainer stylesContainer={styles.cardContainer}>
                                            <CardBody>
                                                <CardHeader>Datos generales</CardHeader>
                                                <CardContent>
                                                    <View style={{ gap: 10 }}>
                                                        <Input
                                                            label="Peso (kg)"
                                                            value={expediente.peso_kg != null ? String(expediente.peso_kg) : '—'}
                                                            onChangeText={() => { }}
                                                            readonly
                                                        />
                                                        <Input
                                                            label="Estatura (cm)"
                                                            value={expediente.estatura_cm != null ? String(expediente.estatura_cm) : '—'}
                                                            onChangeText={() => { }}
                                                            readonly
                                                        />
                                                        <Input
                                                            label="Notas"
                                                            value={expediente.notas ?? '—'}
                                                            onChangeText={() => { }}
                                                            readonly
                                                        />
                                                    </View>
                                                </CardContent>
                                                <CardFooter>
                                                    Creado el {new Date(expediente.added_at).toLocaleDateString()}
                                                </CardFooter>
                                            </CardBody>
                                        </CardContainer>
                                    </Card>

                                    <Card>
                                        <CardContainer stylesContainer={styles.cardContainer}>
                                            <CardBody>
                                                <CardHeader>Alergias</CardHeader>
                                                <CardContent>
                                                    {expediente.alergias.length === 0 ? (
                                                        <Text style={{ color: '#6B7280' }}>Sin alergias registradas.</Text>
                                                    ) : (
                                                        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                                                            {expediente.alergias.map((a) => (
                                                                <View
                                                                    key={a.id_alergias}
                                                                    style={{
                                                                        paddingHorizontal: 10,
                                                                        paddingVertical: 6,
                                                                        borderRadius: 999,
                                                                        backgroundColor: '#E5E7EB',
                                                                    }}
                                                                >
                                                                    <Text style={{ fontWeight: '600', color: '#111827' }}>{a.name}</Text>
                                                                </View>
                                                            ))}
                                                        </View>
                                                    )}
                                                </CardContent>
                                            </CardBody>
                                        </CardContainer>
                                    </Card>
                                </>
                            )}
                        </ScrollView>
                    </View>
                </View>
            </Modal>
        </>
    );
};

const styles = StyleSheet.create({
    mainCard: {
        backgroundColor: 'white',
        paddingTop: 12,
        width: '90%',
        height: '85%',
        borderRadius: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    headerRow: {
        paddingHorizontal: 16,
        paddingBottom: 8,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    backBtn: {
        width: 50,
        height: 50,
        backgroundColor: 'black',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 12,
    },
    backBtnText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
    title: { flex: 1, textAlign: 'center', fontSize: 20, fontWeight: '700', color: '#111827' },
    sectionTitle: { fontSize: 16, fontWeight: '600', color: '#000', marginBottom: 6 },
    pill: {
        backgroundColor: '#E5E7EB',
        borderRadius: 8,
        paddingVertical: 6,
        paddingHorizontal: 10,
    },
    pillText: { color: '#111827', fontSize: 15, fontWeight: '500' },
    saveBtn: {
        backgroundColor: '#111827',
        borderRadius: 12,
        paddingVertical: 14,
        alignItems: 'center',
    },
    saveBtnText: { color: 'white', fontSize: 16, fontWeight: '700' },

    // Sheet expediente
    sheet: {
        maxHeight: '85%',
        backgroundColor: '#FFF',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowRadius: 16,
        shadowOffset: { width: 0, height: -4 },
        elevation: 10,
    },
    handle: {
        width: 48,
        height: 5,
        backgroundColor: '#D1D5DB',
        borderRadius: 999,
    },
    cardContainer: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.05)',
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 4 },
        elevation: 3,
        paddingHorizontal: 12,
        paddingVertical: 12,
    },
});

export default CitasManagmentModal;
