// components/managment/ManagmentHome.tsx
import { useFullUserData } from '@/hooks/useFullUserData';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import {
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const ManagmentHome = () => {
    const { firstName } = useFullUserData();

    return (
        <ScrollView
            style={styles.screen}
            contentContainerStyle={styles.contentContainer}
        >
            {/* Encabezado / saludo */}
            <View style={styles.headerWrapper}>
                <Text style={styles.titleText}>Panel de Administración</Text>
                <Text style={styles.subtitleText}>
                    Hola {firstName ?? '...'}, aquí puedes gestionar la información
                    crítica del sistema.
                </Text>
            </View>

            {/* Card de acciones rápidas */}
            <View style={styles.card}>
                <View style={styles.cardHeader}>
                    <Text style={styles.cardHeaderText}>Gestión rápida</Text>
                </View>

                <View style={[styles.cardBody, { gap: 12 }]}>
                    {/* Botón: Usuarios */}
                    <TouchableOpacity
                        style={styles.actionButton}
                        onPress={() => router.push('/usuarios')}
                        activeOpacity={0.7}
                    >
                        <View style={styles.iconWrapper}>
                            <Ionicons name="people-outline" size={24} color="#000" />
                        </View>
                        <View style={styles.actionTextWrapper}>
                            <Text style={styles.actionTitle}>Usuarios</Text>
                            <Text style={styles.actionSubtitle}>
                                Ver y administrar el personal y pacientes registrados.
                            </Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color="#000" />
                    </TouchableOpacity>

                    {/* Botón: Servicios */}
                    <TouchableOpacity
                        style={styles.actionButton}
                        onPress={() => router.push('/servicios')}
                        activeOpacity={0.7}
                    >
                        <View style={styles.iconWrapper}>
                            <Ionicons name="medkit-outline" size={24} color="#000" />
                        </View>
                        <View style={styles.actionTextWrapper}>
                            <Text style={styles.actionTitle}>Servicios</Text>
                            <Text style={styles.actionSubtitle}>
                                Consulta y ajusta la oferta de servicios de la clínica.
                            </Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color="#000" />
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.actionButton}
                        onPress={() => router.push('/alergias')}
                        activeOpacity={0.7}
                    >
                        <View style={styles.iconWrapper}>
                            <Ionicons name="bandage-outline" size={24} color="#000" />
                        </View>
                        <View style={styles.actionTextWrapper}>
                            <Text style={styles.actionTitle}>Alergias</Text>
                            <Text style={styles.actionSubtitle}>
                                Consulta y ajusta la lista de alergias para los expedientes
                            </Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color="#000" />
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.card}>
                <View style={styles.cardHeader}>
                    <Text style={styles.cardHeaderText}>Estado del sistema</Text>
                </View>

                <View style={styles.cardBody}>
                    <Text style={styles.bodyText}>
                        Recuerda mantener actualizados los servicios y los datos de los
                        usuarios. Esta información impacta directamente en:
                    </Text>

                    <View style={styles.bulletList}>
                        <View style={styles.bulletRow}>
                            <View style={styles.bulletDot} />
                            <Text style={styles.bulletText}>
                                La agenda de citas y disponibilidad.
                            </Text>
                        </View>

                        <View style={styles.bulletRow}>
                            <View style={styles.bulletDot} />
                            <Text style={styles.bulletText}>
                                Los expedientes y el historial clínico del paciente.
                            </Text>
                        </View>

                        <View style={styles.bulletRow}>
                            <View style={styles.bulletDot} />
                            <Text style={styles.bulletText}>
                                La comunicación con el personal interno.
                            </Text>
                        </View>
                    </View>

                    <Text style={[styles.bodyText, { marginTop: 12 }]}>
                        Si algo no coincide (por ejemplo, un usuario aparece con rol
                        incorrecto), corrígelo aquí antes de que afecte otras áreas.
                    </Text>
                </View>
            </View>

            <View style={{ height: Platform.OS === 'ios' ? 40 : 24 }} />
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: 'transparent', // seguimos dejando transparente x el ImageBackground
    },
    contentContainer: {
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 20,
    },

    /*****************
     * HEADER PRINCIPAL
     *****************/
    headerWrapper: {
        marginBottom: 16,
    },
    titleText: {
        fontSize: 24,
        fontWeight: '700',
        color: '#0A0A0A',
    },
    subtitleText: {
        marginTop: 6,
        fontSize: 14,
        color: '#4A4A4A',
        lineHeight: 20,
    },

    /*****************
     * CARD BASE
     *****************/
    card: {
        backgroundColor: 'rgba(255,255,255,0.95)',
        borderRadius: 16,
        marginBottom: 20,

        // sombra iOS
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 4 },

        // sombra Android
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
    },

    cardBody: {
        paddingHorizontal: 16,
        paddingVertical: 16,
    },

    /*****************
     * BOTONES DE ACCIÓN
     *****************/
    actionButton: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        backgroundColor: '#F4F4F5',
        borderRadius: 12,
        paddingVertical: 12,
        paddingHorizontal: 14,
        gap: 12,

        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.1)',

        // sombra discreta para cards internas
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
        elevation: 2,
    },

    iconWrapper: {
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.08)',
        height: 40,
        width: 40,
        alignItems: 'center',
        justifyContent: 'center',
    },

    actionTextWrapper: {
        flex: 1,
    },

    actionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#0A0A0A',
        marginBottom: 2,
    },

    actionSubtitle: {
        fontSize: 13,
        lineHeight: 18,
        color: '#4A4A4A',
    },

    /*****************
     * TEXTO INFORMACIÓN
     *****************/
    bodyText: {
        fontSize: 14,
        lineHeight: 20,
        color: '#1F1F1F',
    },

    bulletList: {
        marginTop: 12,
        gap: 8,
    },
    bulletRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 8,
    },
    bulletDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#07D0F8',
        marginTop: 6,
    },
    bulletText: {
        flex: 1,
        fontSize: 14,
        lineHeight: 20,
        color: '#1F1F1F',
    },
});

export default ManagmentHome;
