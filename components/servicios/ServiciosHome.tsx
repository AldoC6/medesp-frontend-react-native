import { useServiciosPublic } from '@/hooks/useServiciosPublic';
import React from 'react';
import { ActivityIndicator, Platform, StyleSheet, Text, View } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { Collapsible } from '../ui/collapsible';

const ServiciosHome = () => {
    const { servicios, loading, error } = useServiciosPublic();

    return (
        <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
        >
            {/* Header / título */}
            <View style={styles.headerCard}>
                <Text style={styles.headerTitle}>Servicios Disponibles</Text>
                <Text style={styles.headerSubtitle}>
                    Estos son los servicios que actualmente ofrecemos en la clínica.
                </Text>
            </View>

            {/* Estado de carga / error / vacío */}
            {loading ? (
                <View style={styles.stateWrapper}>
                    <ActivityIndicator size="large" color="#07D0F8" />
                    <Text style={styles.stateText}>Cargando servicios…</Text>
                </View>
            ) : error ? (
                <View style={styles.stateWrapper}>
                    <Text style={styles.stateTitle}>Ups…</Text>
                    <Text style={styles.stateText}>{error}</Text>
                </View>
            ) : servicios.length === 0 ? (
                <View style={styles.stateWrapper}>
                    <Text style={styles.stateTitle}>Por el momento no hay servicios activos</Text>
                    <Text style={styles.stateText}>
                        Vuelve más tarde o comunícate con la clínica para más información.
                    </Text>
                </View>
            ) : (
                <View style={styles.listWrapper}>
                    {servicios.map((srv) => (
                        <View key={srv.id_servicios} style={styles.itemWrapper}>
                            <Collapsible
                                title={
                                    srv.duration_min
                                        ? `${srv.name} · ${srv.duration_min} min`
                                        : srv.name
                                }
                            >
                                <Text style={styles.servicioDescripcion}>
                                    {srv.descripcion && srv.descripcion.trim().length > 0
                                        ? srv.descripcion
                                        : 'Sin descripción disponible.'}
                                </Text>
                            </Collapsible>
                        </View>
                    ))}
                </View>
            )}

            {/* Espacio al final para que no quede pegado con el gesto home en iPhone */}
            <View style={{ height: Platform.OS === 'ios' ? 40 : 24 }} />
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 20,
        paddingTop: 25,
        paddingBottom: 20,
    },

    /***************
     * HEADER CARD
     ***************/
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
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#0A0A0A',
        marginBottom: 4,
        textAlign: 'center',
    },
    headerSubtitle: {
        fontSize: 14,
        lineHeight: 20,
        color: '#4A4A4A',
        textAlign: 'center',
    },

    /***************
     * ESTADOS
     ***************/
    stateWrapper: {
        marginTop: 32,
        alignItems: 'center',
        paddingHorizontal: 16,
        gap: 8,
    },
    stateTitle: {
        color: '#0A0A0A',
        fontSize: 16,
        fontWeight: '600',
        textAlign: 'center',
    },
    stateText: {
        color: '#4B5563',
        fontSize: 14,
        lineHeight: 20,
        textAlign: 'center',
    },

    /***************
     * LISTA DE SERVICIOS
     ***************/
    listWrapper: {
        marginTop: 24,
        gap: 16,
    },
    itemWrapper: {
        backgroundColor: 'rgba(255,255,255,0.95)',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.05)',

        paddingHorizontal: 12,
        paddingVertical: 8,

        shadowColor: '#000',
        shadowOpacity: 0.06,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 3 },
        elevation: 2,
    },

    servicioDescripcion: {
        color: 'black',
        lineHeight: 22,
        fontSize: 15,
    },
});

export default ServiciosHome;
