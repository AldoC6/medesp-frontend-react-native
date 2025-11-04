import React, { useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    Platform,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

import { useCitas, type Cita, type NuevaCitaCrearInput } from '@/hooks/useCitas';
import { useFullUserData } from '@/hooks/useFullUserData';
import { Button } from '../ui/Button';
import {
    Card,
    CardBody,
    CardContainer,
    CardContent,
    CardFooter,
    CardHeader,
    CardIcon,
} from '../ui/Card';
import { CitasModal } from './CitasModal';

const formatFechaHora = (iso: string) => {
    const d = new Date(iso);
    // ejemplo "2 nov 2025 15:30"
    const dia = d.getDate();
    const mesCorto = d.toLocaleString('default', { month: 'short' }); // nov
    const anio = d.getFullYear();
    const hora = d
        .toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        .replace('.', ':'); // a veces iOS mete puntos
    return `${dia} ${mesCorto} ${anio} ${hora}`;
};

const CitasHome = () => {
    const { citas, loading, createCita, refetch } = useCitas();
    const { userId } = useFullUserData();

    const [modalVisible, setModalVisible] = useState(false);
    const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
    const [selectedCita, setSelectedCita] = useState<Cita | null>(null);

    function abrirCrear() {
        setModalMode('create');
        setSelectedCita(null);
        setModalVisible(true);
    }

    function abrirDetalle(cita: Cita) {
        setModalMode('edit');
        setSelectedCita(cita);
        setModalVisible(true);
    }

    async function handleSubmitNuevaCita(valuesFromForm: NuevaCitaCrearInput) {
        if (!userId) {
            console.warn('No hay usuario logueado');
            return;
        }

        await createCita({
            ...valuesFromForm,
            cliente_id: userId,
        });

        await refetch();

        setModalVisible(false);
    }

    const renderItem = ({ item }: { item: Cita }) => {
        const clienteNombre = item.cliente
            ? `${item.cliente.first_name} ${item.cliente.last_name}`
            : 'Cliente';

        const tel = item.cliente?.phone_number ?? '---';
        const servicioNombre = item.servicio?.name ?? 'Servicio';

        const fechaBonita = formatFechaHora(item.start_time ?? item.added_at);
        const estado = item.status;

        return (
            <View style={{ marginBottom: 120 }}>
                <TouchableOpacity onPress={() => abrirDetalle(item)}>
                    <Card>
                        <CardContainer
                            stylesContainer={{
                                minHeight: 180,
                                backgroundColor: '#FFFFFF',
                                borderRadius: 16,
                                borderWidth: 1,
                                borderColor: 'rgba(0,0,0,0.05)',
                                shadowColor: '#000',
                                shadowOffset: { width: 0, height: 4 },
                                shadowOpacity: 0.08,
                                shadowRadius: 8,
                                elevation: 3,
                                paddingHorizontal: 12,
                                paddingVertical: 12,
                            }}
                        >
                            <CardIcon
                                name={'calendar'}
                                size={32}
                            />

                            <CardBody>
                                <CardHeader>
                                    {servicioNombre}
                                </CardHeader>

                                <CardContent>
                                    <View style={{ gap: 4 }}>
                                        <Text
                                            style={{
                                                color: '#111827',
                                                fontSize: 15,
                                                fontWeight: '500',
                                            }}
                                            numberOfLines={1}
                                        >
                                            Paciente: {clienteNombre}
                                        </Text>
                                        <Text
                                            style={{
                                                color: '#111827',
                                                fontSize: 15,
                                                fontWeight: '500',
                                            }}
                                            numberOfLines={1}
                                        >
                                            Atendido por: Dr. {item.empleado?.first_name} {item.empleado?.last_name}
                                        </Text>

                                        <Text
                                            style={{
                                                color: '#4B5563',
                                                fontSize: 14,
                                            }}
                                            numberOfLines={1}
                                        >
                                            Tel: {tel}
                                        </Text>

                                        <Text
                                            style={{
                                                color: '#4B5563',
                                                fontSize: 14,
                                            }}
                                        >
                                            Inicio: {fechaBonita}
                                        </Text>

                                        {/* chip estado */}
                                        <View
                                            style={{
                                                alignSelf: 'flex-start',
                                                backgroundColor: estado === 'En Espera'? 'orange' :
                                                           estado === 'Confirmada'? '#3de4f0ff' :
                                                           estado === 'Completada'? '#0ac404ff' :
                                                           estado === 'Cancelada'? '#EF4444' :
                                                           estado === 'En revisión'? '#3B82F6' :
                                                           estado === 'No asistio'? '#eb2a2aff' :
                                                           '#ccc',
                                                borderRadius: 8,
                                                paddingHorizontal: 8,
                                                paddingVertical: 4,
                                                marginTop: 4,
                                            }}
                                        >
                                        
                                            <Text
                                                style={{
                                                    color: '#111827',
                                                    fontSize: 12,
                                                    fontWeight: '600',
                                                }}
                                            >
                                                {estado}
                                            </Text>
                                        </View>
                                    </View>
                                </CardContent>

                                <CardFooter>
                                    Agendado el:{' '}
                                    {new Date(
                                        item.added_at
                                    ).toLocaleDateString()}{' '}
                                    {new Date(item.added_at).toLocaleTimeString(
                                        [],
                                        { hour: '2-digit', minute: '2-digit' }
                                    )}
                                </CardFooter>
                            </CardBody>
                        </CardContainer>
                    </Card>
                </TouchableOpacity>
            </View>
        );
    };

    return (
        <View style={styles.wrapper}>
            {/* Encabezado tarjeta */}
            <View style={styles.headerCard}>
                <Text style={styles.headerTitle}>Historial de Citas</Text>
                <Text style={styles.headerSubtitle}>
                    Aquí puedes revisar tus citas pasadas y futuras. Toca una
                    para ver los detalles.
                </Text>
            </View>

            {/* Lista */}
            <View style={styles.listWrapper}>
                {loading ? (
                    <View style={styles.stateWrapper}>
                        <ActivityIndicator size="large" color="#07D0F8" />
                        <Text style={styles.stateText}>Cargando citas…</Text>
                    </View>
                ) : citas.length === 0 ? (
                    <View style={styles.stateWrapper}>
                        <Text style={styles.stateTitle}>No tienes citas registradas</Text>
                        <Text style={styles.stateText}>
                            Agenda una cita nueva para aparecer aquí.
                        </Text>
                    </View>
                ) : (
                    <FlatList
                        data={citas}
                        renderItem={renderItem}
                        keyExtractor={(item) => String(item.id_citas)}
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={{
                            paddingBottom: Platform.OS === 'ios' ? 80 : 60,
                        }}
                    />
                )}
            </View>

            {/* Botón agendar */}
            <Button
                text="AGENDAR CITA"
                onPress={abrirCrear}
                stylesButton={{
                    backgroundColor: '#07D0F8',
                    borderRadius: 999,
                    height: 60,
                    paddingVertical: 16,
                    alignItems: 'center',
                    justifyContent: 'center',
                    shadowColor: '#000',
                    shadowOpacity: 0.12,
                    shadowRadius: 8,
                    shadowOffset: { width: 0, height: 4 },
                    elevation: 4,
                }}
                stylesText={{
                    color: 'black',
                    fontSize: 18,
                    fontWeight: '700',
                }}
            />

            {/* Modal crear / ver detalle */}
            <CitasModal
                visible={modalVisible}
                mode={modalMode}
                initialValues={selectedCita}
                onClose={() => setModalVisible(false)}
                onSubmit={handleSubmitNuevaCita}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    wrapper: {
        flex: 1,
        backgroundColor: 'transparent', // deja ver el ImageBackground del screen
        paddingHorizontal: 20,
        paddingTop: 20,
    },

    headerCard: {
        backgroundColor: 'rgba(255,255,255,0.95)',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.05)',
        paddingHorizontal: 16,
        paddingVertical: 16,
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 4 },
        elevation: 3,
        marginBottom: 16,
    },
    headerTitle: {
        textAlign: 'center',
        color: '#0A0A0A',
        fontSize: 20,
        fontWeight: '700',
        marginBottom: 6,
    },
    headerSubtitle: {
        textAlign: 'center',
        color: '#4A4A4A',
        fontSize: 14,
        lineHeight: 20,
    },

    listWrapper: {
        flex: 1,
    },

    stateWrapper: {
        flex: 1,
        alignItems: 'center',
        paddingTop: 60,
        gap: 8,
    },
    stateTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#111827',
        textAlign: 'center',
    },
    stateText: {
        color: '#4B5563',
        fontSize: 14,
        lineHeight: 20,
        textAlign: 'center',
        paddingHorizontal: 24,
    },
});

export default CitasHome;
