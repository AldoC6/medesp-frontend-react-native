import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { CitaManagment } from '@/hooks/useCitasManagment';
import React, { useEffect, useState } from 'react';
import {
    KeyboardAvoidingView,
    Modal,
    Platform,
    ScrollView,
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
    const time = d
        .toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        .replace('.', ':');
    return `${day} ${monthShort} ${year} · ${time}`;
}

const CitasManagmentModal = ({ visible, onClose, cita, saving, onSave }: Props) => {
    const [status, setStatus] = useState('');
    const [notas, setNotas] = useState('');

    useEffect(() => {
        if (visible && cita) {
            setStatus(cita.status ?? 'EnEspera');
            setNotas(cita.notas ?? '');
        }
    }, [visible, cita]);

    if (!cita) return null;

    const pacienteNombre = `${cita.cliente?.first_name ?? ''} ${cita.cliente?.last_name ?? ''}`.trim() || 'Paciente';
    const tel = cita.cliente?.phone_number ?? '---';
    const servicioNombre = cita.servicio?.name ?? 'Servicio';

    const inicioHumano = formatDateTime(cita.start_time);
    const finHumano = formatDateTime(cita.end_time);

    async function handleGuardar() {
        await onSave(cita!.id_citas, {
            status,
            notas,
        });
        onClose();
    }

    return (
        <Modal visible={visible} transparent animationType="slide">
            <View style={{ flex: 1 }}>
                <KeyboardAvoidingView
                    style={{
                        flex: 1,
                        paddingTop: 60,
                        paddingBottom: 10,
                        alignItems: 'center',
                    }}
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
                >
                    <View
                        style={{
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
                        }}
                    >
                        {/* HEADER */}
                        <View
                            style={{
                                paddingHorizontal: 16,
                                paddingBottom: 8,
                                flexDirection: 'row',
                                alignItems: 'center',
                                gap: 8,
                            }}
                        >
                            <Button
                                onPress={onClose}
                                text="<"
                                stylesButton={{
                                    width: 50,
                                    height: 50,
                                    backgroundColor: 'black',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    borderRadius: 12,
                                }}
                                stylesText={{
                                    color: 'white',
                                    fontSize: 18,
                                    fontWeight: 'bold',
                                }}
                            />

                            <Text
                                style={{
                                    flex: 1,
                                    textAlign: 'center',
                                    fontSize: 20,
                                    fontWeight: '700',
                                    color: '#111827',
                                }}
                                numberOfLines={1}
                            >
                                Gestionar cita
                            </Text>

                            <View style={{ width: 50 }} />
                        </View>

                        {/* BODY */}
                        <View style={{ padding: 20, flex: 1 }}>
                            <ScrollView
                                contentContainerStyle={{
                                    paddingVertical: 10,
                                    gap: 20,
                                }}
                                keyboardShouldPersistTaps="handled"
                                showsVerticalScrollIndicator={false}
                            >
                                {/* PACIENTE */}
                                <View>
                                    <Text
                                        style={{
                                            fontSize: 16,
                                            fontWeight: '600',
                                            color: '#000',
                                            marginBottom: 6,
                                        }}
                                    >
                                        Paciente
                                    </Text>
                                    <Input
                                        containerStyle={{
                                            marginBottom: 20
                                        }}
                                        label="Nombre"
                                        value={pacienteNombre}
                                        onChangeText={() => { }}
                                        readonly
                                    />

                                    <Input
                                        label="Teléfono"
                                        value={tel}
                                        onChangeText={() => { }}
                                        readonly
                                    />
                                </View>

                                {/* SERVICIO */}
                                <View>
                                    <Text
                                        style={{
                                            fontSize: 16,
                                            fontWeight: '600',
                                            color: '#000',
                                            marginBottom: 6,
                                        }}
                                    >
                                        Servicio
                                    </Text>
                                    <Input
                                        label="Servicio"
                                        value={servicioNombre}
                                        onChangeText={() => { }}
                                        readonly
                                    />
                                </View>

                                {/* HORARIOS */}
                                <View>
                                    <Text
                                        style={{
                                            fontSize: 16,
                                            fontWeight: '600',
                                            color: '#000',
                                            marginBottom: 6,
                                        }}
                                    >
                                        Horario
                                    </Text>

                                    <View
                                        style={{
                                            flexDirection: 'row',
                                            flexWrap: 'wrap',
                                            gap: 8,
                                        }}
                                    >
                                        <View
                                            style={{
                                                backgroundColor: '#E5E7EB',
                                                borderRadius: 8,
                                                paddingVertical: 6,
                                                paddingHorizontal: 10,
                                            }}
                                        >
                                            <Text
                                                style={{
                                                    color: '#111827',
                                                    fontSize: 15,
                                                    fontWeight: '500',
                                                }}
                                            >
                                                Inicio: {inicioHumano}
                                            </Text>
                                        </View>

                                        <View
                                            style={{
                                                backgroundColor: '#E5E7EB',
                                                borderRadius: 8,
                                                paddingVertical: 6,
                                                paddingHorizontal: 10,
                                            }}
                                        >
                                            <Text
                                                style={{
                                                    color: '#111827',
                                                    fontSize: 15,
                                                    fontWeight: '500',
                                                }}
                                            >
                                                Fin: {finHumano}
                                            </Text>
                                        </View>
                                    </View>
                                </View>

                                {/* ESTADO / STATUS */}
                                <View>
                                    <Text
                                        style={{
                                            fontSize: 16,
                                            fontWeight: '600',
                                            color: '#000',
                                            marginBottom: 6,
                                        }}
                                    >
                                        Estado de la cita
                                    </Text>
                                    <Select
                                        label="Estado"
                                        value={status}
                                        onValueChange={(v) => setStatus(v)}
                                        items={STATUS_OPTIONS}
                                    />
                                </View>

                                {/* NOTAS */}
                                <View>
                                    <Text
                                        style={{
                                            fontSize: 16,
                                            fontWeight: '600',
                                            color: '#000',
                                            marginBottom: 6,
                                        }}
                                    >
                                        Notas / Observaciones
                                    </Text>
                                    <Input
                                        readonly
                                        value={notas}
                                        onChangeText={setNotas}
                                        label="Notas"
                                    />
                                </View>

                                {/* GUARDAR */}
                                <Button
                                    text={saving ? 'CONFIRMANDO...' : 'CONFIRMAR'}
                                    onPress={handleGuardar}
                                    stylesButton={{
                                        backgroundColor: '#111827',
                                        borderRadius: 12,
                                        paddingVertical: 14,
                                        alignItems: 'center',
                                    }}
                                    stylesText={{
                                        color: 'white',
                                        fontSize: 16,
                                        fontWeight: '700',
                                    }}
                                    disabled={saving}
                                />
                            </ScrollView>
                        </View>
                    </View>
                </KeyboardAvoidingView>
            </View>
        </Modal>
    );
};

export default CitasManagmentModal;
