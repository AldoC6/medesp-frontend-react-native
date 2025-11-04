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

import { useCitasManagment, type CitaManagment } from '@/hooks/useCitasManagment';
import { useFullUserData } from '@/hooks/useFullUserData';

import {
    Card,
    CardBody,
    CardContainer,
    CardContent,
    CardFooter,
    CardHeader,
    CardIcon,
} from '@/components/ui/Card';

import CitasManagmentModal from './CitasManagmentModal';

function formatFechaHora(iso: string | null | undefined) {
    if (!iso) return '---';
    const d = new Date(iso);
    const dia = d.getDate();
    const mesCorto = d.toLocaleString('default', { month: 'short' });
    const anio = d.getFullYear();
    const hora = d
        .toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        .replace('.', ':');
    return `${dia} ${mesCorto} ${anio} ${hora}`;
}

const CitasManagmentHome = () => {
    const { userId, firstName } = useFullUserData();

    const {
        citas,
        loading,
        error,
        saving,
        updateCita,
    } = useCitasManagment(userId);

    const [selected, setSelected] = useState<CitaManagment | null>(null);
    const [modalVisible, setModalVisible] = useState(false);

    function abrirGestion(cita: CitaManagment) {
        setSelected(cita);
        setModalVisible(true);
    }

    function cerrarGestion() {
        setModalVisible(false);
    }

    const renderItem = ({ item }: { item: CitaManagment }) => {
        const pacienteNombre = item.cliente
            ? `${item.cliente.first_name} ${item.cliente.last_name}`
            : 'Paciente';
        const tel = item.cliente?.phone_number ?? '---';
        const servicioNombre = item.servicio?.name ?? 'Servicio';
        const fechaBonita = formatFechaHora(item.start_time ?? item.added_at);
        const estado = item.status;

        return (

            <View style={{
                paddingBottom: 100
            }}>
                <TouchableOpacity
                    onPress={() => abrirGestion(item)}
                    style={{ marginBottom: 16 }}
                >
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
                            <CardIcon name={'calendar'} size={32} />

                            <CardBody>
                                <CardHeader>{servicioNombre}</CardHeader>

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
                                            Paciente: {pacienteNombre}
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

                                        {/* Estado chip */}
                                        <View
                                            style={{
                                                alignSelf: 'flex-start',
                                                backgroundColor: estado === 'En Espera' ? 'orange' :
                                                    estado === 'Confirmada' ? '#3de4f0ff' :
                                                        estado === 'Completada' ? '#0ac404ff' :
                                                            estado === 'Cancelada' ? '#EF4444' :
                                                                estado === 'No Asistió' ? '#eb2a2aff' :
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
                                    {new Date(item.added_at).toLocaleDateString()}{' '}
                                    {new Date(item.added_at).toLocaleTimeString([], {
                                        hour: '2-digit',
                                        minute: '2-digit',
                                    })}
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
                <Text style={styles.headerTitle}>Citas asignadas</Text>
                <Text style={styles.headerSubtitle}>
                    {firstName
                        ? `Estas son las citas que tienes asignadas, ${firstName}. Toca una para gestionarla.`
                        : `Estas son tus citas asignadas. Toca una para gestionarla.`}
                </Text>
            </View>

            {/* Lista */}
            <View style={styles.listWrapper}>
                {loading ? (
                    <View style={styles.stateWrapper}>
                        <ActivityIndicator size="large" color="#07D0F8" />
                        <Text style={styles.stateText}>Cargando citas…</Text>
                    </View>
                ) : error ? (
                    <View style={styles.stateWrapper}>
                        <Text style={styles.stateTitle}>Error</Text>
                        <Text style={styles.stateText}>{error}</Text>
                    </View>
                ) : citas.length === 0 ? (
                    <View style={styles.stateWrapper}>
                        <Text style={styles.stateTitle}>No tienes citas asignadas</Text>
                        <Text style={styles.stateText}>
                            Cuando se te asigne una cita, aparecerá aquí.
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

            {/* Modal de gestión */}
            <CitasManagmentModal
                visible={modalVisible}
                onClose={cerrarGestion}
                cita={selected}
                saving={saving}
                onSave={updateCita}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    wrapper: {
        flex: 1,
        backgroundColor: 'transparent', // deja ver el ImageBackground de la screen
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

export default CitasManagmentHome;
