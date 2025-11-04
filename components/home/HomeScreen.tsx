import { useCitas } from '@/hooks/useCitas';
import { useFullUserData } from '@/hooks/useFullUserData';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useMemo } from 'react';
import {
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const roleLabelById: Record<number, string> = {
    1: 'Paciente',
    2: 'Empleado',
    3: 'Administrador',
};

// ----- helpers -----
function formatFechaHora(iso?: string) {
    if (!iso) return '---';
    const d = new Date(iso);
    const dia = d.getDate();
    const mesCorto = d.toLocaleString('default', { month: 'short' }); // ej "nov"
    const anio = d.getFullYear();
    const hora = d
        .toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        .replace('.', ':');
    return `${dia} ${mesCorto} ${anio} ${hora}`;
}

const ChipEstado = ({ estado }: { estado?: string }) => (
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
            {estado ?? '---'}
        </Text>
    </View>
);

const HomeScreen = () => {
    const { firstName, roleId, userId } = useFullUserData();
    const roleText = useMemo(() => {
        if (!roleId) return 'Sin rol';
        return roleLabelById[roleId] ?? `Rol #${roleId}`;
    }, [roleId]);

    const { citas, loading } = useCitas();


    // ========= BLOQUE PACIENTE =========
    // Filtramos citas de ESTE paciente
    const citasPaciente = useMemo(() => {
        if (!userId) return [];
        return citas.filter((c) => c.cliente_id === userId);
    }, [citas, userId]);

    // Próxima cita futura (start_time > ahora)
    const proximaCitaPaciente = useMemo(() => {
        if (!citasPaciente.length) return null;

        const nowMs = Date.now();

        // separa futuras vs pasadas
        const futuras = citasPaciente.filter((c) => {
            const startMs = new Date(c.start_time).getTime();
            return !Number.isNaN(startMs) && startMs >= nowMs;
        });

        if (futuras.length > 0) {
            // de las futuras, toma la más cercana (start_time asc)
            futuras.sort(
                (a, b) =>
                    new Date(a.start_time).getTime() -
                    new Date(b.start_time).getTime()
            );
            return futuras[0];
        }

        // si no hay futuras, fallback: la más reciente que ya pasó
        const pasadas = [...citasPaciente].sort(
            (a, b) =>
                new Date(b.start_time).getTime() -
                new Date(a.start_time).getTime()
        );
        return pasadas[0] ?? null;
    }, [citasPaciente]);

    const paciente_servicioNombre =
        proximaCitaPaciente?.servicio?.name ?? 'Servicio';
    const paciente_fechaBonita = proximaCitaPaciente
        ? formatFechaHora(
            proximaCitaPaciente.start_time ??
            proximaCitaPaciente.added_at
        )
        : '---';
    const paciente_estado = proximaCitaPaciente?.status ?? '---';

    return (
        <ScrollView
            style={styles.screen}
            contentContainerStyle={styles.contentContainer}
        >
            {/* ENCABEZADO / SALUDO */}
            <View style={styles.greetingWrapper}>
                <View style={styles.greetingRow}>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.greetingHello}>
                            Hola, {firstName ?? '.'} 👋
                        </Text>
                        <Text style={styles.greetingSub}>
                            Bienvenido a Medesp
                        </Text>

                        <Text
                            style={styles.greetingRole}
                            numberOfLines={1}
                        >
                            {roleText}
                        </Text>
                    </View>

                    <TouchableOpacity style={styles.avatarCircle} onPress={() => router.push('/drawer/profile')}>
                        <Ionicons name="person-outline" size={32} color="#0A0A0A" />
                    </TouchableOpacity>
                </View>
            </View>

            {/* CARD CULTURA ORGANIZACIONAL */}
            <View style={styles.card}>
                <View style={styles.cardHeader}>
                    <Text style={styles.cardHeaderText}>
                        Cultura Organizacional
                    </Text>
                </View>

                <View style={styles.cardBody}>
                    <Text style={styles.cardText}>
                        Medesp es una clínica de fisioterapia fundada el
                        1 de febrero del 2019, que ha ofrecido una opción
                        seria y responsable para tratar padecimientos
                        físicos que requieren atención terapéutica.
                    </Text>
                </View>
            </View>

            {/* CARD MISIÓN */}
            <View style={styles.card}>
                <View style={styles.cardHeader}>
                    <Text style={styles.cardHeaderText}>Misión</Text>
                </View>

                <View style={styles.cardBody}>
                    <Text style={styles.cardText}>
                        “Otorgar la mayor calidad en cada tratamiento
                        para brindar un servicio de excelencia,
                        profesional y de vanguardia que permita a
                        nuestros pacientes la mejor y más pronta
                        recuperación”.
                    </Text>
                </View>
            </View>

            {/* === ADMINISTRADOR === */}
            {roleText === 'Administrador' && (
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderText}>
                            Panel de Administración
                        </Text>
                    </View>
                    <View style={[styles.cardBody, { gap: 10 }]}>
                        <TouchableOpacity
                            style={styles.quickButton}
                            onPress={() =>
                                router.push('/drawer/managment')
                            }
                        >
                            <Ionicons
                                name="settings-outline"
                                size={20}
                                color="#000"
                            />
                            <Text style={styles.quickButtonText}>
                                Ir al Panel
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.quickButton}
                            onPress={() => router.push('/usuarios')}
                        >
                            <Ionicons
                                name="people-outline"
                                size={20}
                                color="#000"
                            />
                            <Text style={styles.quickButtonText}>
                                Ver Usuarios
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.quickButton}
                            onPress={() => router.push('/servicios')}
                        >
                            <Ionicons
                                name="medkit-outline"
                                size={20}
                                color="#000"
                            />
                            <Text style={styles.quickButtonText}>
                                Ver Servicios
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            )}

            {/* === EMPLEADO === */}
            {roleText === 'Empleado' && (
                <>
                    {/* Herramientas del empleado */}
                    <View style={styles.card}>
                        <View style={styles.cardHeader}>
                            <Text style={styles.cardHeaderText}>
                                Herramientas del Empleado
                            </Text>
                        </View>

                        <View style={[styles.cardBody, { gap: 10 }]}>
                            <TouchableOpacity
                                style={styles.quickButton}
                                onPress={() =>
                                    router.push('/drawer/citasManagment')
                                }
                            >
                                <Ionicons
                                    name="calendar-outline"
                                    size={20}
                                    color="#000"
                                />
                                <Text style={styles.quickButtonText}>
                                    Gestionar Citas
                                </Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.quickButton}
                                onPress={() =>
                                    router.push('/drawer/servicios')
                                }
                            >
                                <Ionicons
                                    name="accessibility-outline"
                                    size={20}
                                    color="#000"
                                />
                                <Text style={styles.quickButtonText}>
                                    Ver Servicios
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </>
            )}

            {/* === PACIENTE === */}
            {roleText === 'Paciente' && (
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderText}>
                            Tu Próxima Cita
                        </Text>
                    </View>

                    <View style={[styles.cardBody, { gap: 10 }]}>
                        {loading ? (
                            <Text
                                style={{
                                    color: '#4B5563',
                                    fontSize: 14,
                                }}
                            >
                                Cargando tu cita...
                            </Text>
                        ) : !proximaCitaPaciente ? (
                            <>
                                <Text style={styles.cardText}>
                                    No tienes una cita agendada
                                    actualmente.
                                </Text>
                                <TouchableOpacity
                                    style={styles.quickButton}
                                    onPress={() =>
                                        router.push('/drawer/citas')
                                    }
                                >
                                    <Ionicons
                                        name="calendar-outline"
                                        size={20}
                                        color="#000"
                                    />
                                    <Text
                                        style={
                                            styles.quickButtonText
                                        }
                                    >
                                        Agendar una cita
                                    </Text>
                                </TouchableOpacity>
                            </>
                        ) : (
                            <>
                                <View
                                    style={[
                                        styles.quickButton,
                                        { alignItems: 'flex-start' },
                                    ]}
                                >
                                    <Ionicons
                                        name="calendar-outline"
                                        size={20}
                                        color="#000"
                                        style={{ marginTop: 2 }}
                                    />

                                    <View style={{ flex: 1 }}>
                                        <Text
                                            style={{
                                                fontSize: 15,
                                                fontWeight: '600',
                                                color: '#0A0A0A',
                                            }}
                                            numberOfLines={1}
                                        >
                                            {
                                                paciente_servicioNombre
                                            }
                                        </Text>

                                        <Text
                                            style={{
                                                fontSize: 14,
                                                color: '#4B5563',
                                            }}
                                        >
                                            {paciente_fechaBonita}
                                        </Text>

                                        <ChipEstado
                                            estado={paciente_estado}
                                        />
                                    </View>
                                </View>

                                <TouchableOpacity
                                    style={styles.quickButton}
                                    activeOpacity={0.7}
                                    onPress={() =>
                                        router.push('/drawer/citas')
                                    }
                                >
                                    <Ionicons
                                        name="chevron-forward"
                                        size={20}
                                        color="#000"
                                    />
                                    <Text
                                        style={
                                            styles.quickButtonText
                                        }
                                    >
                                        Ver historial de citas
                                    </Text>
                                </TouchableOpacity>
                            </>
                        )}
                    </View>
                </View>
            )}

            {/* espacio al final para que no quede pegado en iPhone con el gesto home */}
            <View
                style={{
                    height: Platform.OS === 'ios' ? 40 : 24,
                }}
            />
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: 'transparent',
    },
    contentContainer: {
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 20,
    },

    /***************
     * HEADER SALUDO
     ***************/
    greetingWrapper: { marginBottom: 16 },
    greetingRow: { flexDirection: 'row', alignItems: 'center' },
    greetingHello: { fontSize: 26, fontWeight: '700', color: '#0A0A0A' },
    greetingSub: { marginTop: 2, fontSize: 15, color: '#4A4A4A' },
    greetingRole: {
        marginTop: 6,
        fontSize: 14,
        color: '#1F1F1F',
        opacity: 0.8,
    },
    avatarCircle: {
        height: 48,
        width: 48,
        borderRadius: 24,
        backgroundColor: 'rgba(255,255,255,0.9)',
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.08)',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 3 },
        elevation: 2,
        marginLeft: 12,
    },

    /***************
     * CARD GENÉRICA
     ***************/
    card: {
        backgroundColor: 'rgba(255,255,255,0.95)',
        borderRadius: 16,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 4 },
        elevation: 3,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.05)',
        overflow: 'hidden',
    },
    cardHeader: {
        backgroundColor: '#07D0F8',
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
    cardHeaderText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#0A0A0A',
        textAlign: 'center',
    },
    cardBody: {
        paddingHorizontal: 16,
        paddingVertical: 16,
    },
    cardText: {
        fontSize: 15,
        lineHeight: 22,
        color: '#1F1F1F',
        textAlign: 'left',
    },

    /***************
     * BOTONES RÁPIDOS
     ***************/
    quickButton: {
        backgroundColor: '#F4F4F5',
        borderRadius: 12,
        paddingVertical: 12,
        paddingHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.1)',
    },
    quickButtonText: {
        fontSize: 15,
        fontWeight: '500',
        color: '#0A0A0A',
    },
});

export default HomeScreen;
