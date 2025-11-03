import { useFullUserData } from '@/hooks/useFullUserData';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useMemo } from 'react';
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const roleLabelById: Record<number, string> = {
    1: 'Paciente',
    2: 'Empleado',
    3: 'Administrador',
};

const HomeScreen = () => {
    const { firstName, roleId } = useFullUserData();

    const roleText = useMemo(() => {
        if (!roleId) return 'Sin rol';
        return roleLabelById[roleId] ?? `Rol #${roleId}`;
    }, [roleId]);

    return (
        <ScrollView style={styles.screen} contentContainerStyle={styles.contentContainer}>
            {/* ENCABEZADO */}
            <View style={styles.greetingWrapper}>
                <View style={styles.greetingRow}>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.greetingHello}>Hola, {firstName ?? '...'} 👋</Text>
                        <Text style={styles.greetingSub}>Bienvenido a Medesp</Text>
                        <Text style={styles.greetingRole}>{roleText}</Text>
                    </View>

                    <View style={styles.avatarCircle}>
                        <Ionicons name="person-outline" size={32} color="#0A0A0A" />
                    </View>
                </View>
            </View>

            {/* CARD CULTURA ORGANIZACIONAL */}
            <View style={styles.card}>
                <View style={styles.cardHeader}>
                    <Text style={styles.cardHeaderText}>Cultura Organizacional</Text>
                </View>

                <View style={styles.cardBody}>
                    <Text style={styles.cardText}>
                        Medesp es una clínica de fisioterapia fundada el 1 de febrero del 2019, que ha ofrecido
                        una opción seria y responsable para tratar padecimientos físicos que requieren atención
                        terapéutica.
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
                        “Otorgar la mayor calidad en cada tratamiento para brindar un servicio de excelencia,
                        profesional y de vanguardia que permita a nuestros pacientes la mejor y más pronta
                        recuperación”.
                    </Text>
                </View>
            </View>

            {/* SECCIÓN DINÁMICA SEGÚN ROL */}
            {roleText === 'Administrador' && (
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderText}>Panel de Administración</Text>
                    </View>
                    <View style={[styles.cardBody, { gap: 10 }]}>
                        <TouchableOpacity style={styles.quickButton} onPress={() => router.push('/managment')}>
                            <Ionicons name="settings-outline" size={20} color="#000" />
                            <Text style={styles.quickButtonText}>Ir al Panel</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.quickButton} onPress={() => router.push('/usuarios')}>
                            <Ionicons name="people-outline" size={20} color="#000" />
                            <Text style={styles.quickButtonText}>Ver Usuarios</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.quickButton} onPress={() => router.push('/servicios')}>
                            <Ionicons name="medkit-outline" size={20} color="#000" />
                            <Text style={styles.quickButtonText}>Ver Servicios</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            )}

            {roleText === 'Empleado' && (
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderText}>Herramientas del Empleado</Text>
                    </View>
                    <View style={[styles.cardBody, { gap: 10 }]}>
                        <TouchableOpacity
                            style={styles.quickButton}
                            onPress={() => router.push('/drawer/citasManagment')}
                        >
                            <Ionicons name="calendar-outline" size={20} color="#000" />
                            <Text style={styles.quickButtonText}>Gestionar Citas</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.quickButton}
                            onPress={() => router.push('/drawer/expediente')}
                        >
                            <Ionicons name="document-text-outline" size={20} color="#000" />
                            <Text style={styles.quickButtonText}>Revisar Expedientes</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            )}

            {roleText === 'Paciente' && (
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderText}>Tu Próxima Cita</Text>
                    </View>
                    <View style={styles.cardBody}>
                        <Text style={styles.cardText}>
                            No tienes una cita agendada actualmente. Dirígete a la sección de “Citas” para programar
                            tu próxima sesión de fisioterapia.
                        </Text>
                    </View>
                </View>
            )}

            <View style={{ height: Platform.OS === 'ios' ? 40 : 24 }} />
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
    greetingRole: { marginTop: 6, fontSize: 14, color: '#1F1F1F', opacity: 0.8 },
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
    cardHeaderText: { fontSize: 16, fontWeight: '600', color: '#0A0A0A', textAlign: 'center' },
    cardBody: { paddingHorizontal: 16, paddingVertical: 16 },
    cardText: { fontSize: 15, lineHeight: 22, color: '#1F1F1F', textAlign: 'left' },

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
    quickButtonText: { fontSize: 15, fontWeight: '500', color: '#0A0A0A' },
});

export default HomeScreen;
