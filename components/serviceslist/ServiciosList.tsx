import ServiciosModal from '@/components/serviceslist/ServiciosModal';
import { Button } from '@/components/ui/Button';
import {
    Card,
    CardBody,
    CardContainer,
    CardContent,
    CardFooter,
    CardHeader,
    CardIcon,
} from '@/components/ui/Card';
import { Servicio, useServicios } from '@/hooks/useServicios';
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

const ServiciosList = () => {
    const {
        servicios,
        loading,
        saving,
        createServicio,
        updateServicio,
        deleteServicio,
    } = useServicios();

    // control del modal
    const [showModal, setShowModal] = useState(false);
    const [editingService, setEditingService] = useState<Servicio | null>(null);

    const openForCreate = () => {
        setEditingService(null);
        setShowModal(true);
    };

    const openForEdit = (serv: Servicio) => {
        setEditingService(serv);
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
    };

    const renderItem = ({ item }: { item: Servicio }) => {
        return (
            <View style={{
                marginTop: 15,
                marginBottom: 15
            }}>
                <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={() => openForEdit(item)}
                    style={{ marginBottom: 16 }}
                >
                    <Card>
                        <CardContainer
                            stylesContainer={{
                                minHeight: 110,
                                backgroundColor: '#FFFFFF',
                                borderRadius: 16,
                                borderWidth: 1,
                                borderColor: 'rgba(0,0,0,0.05)',
                                shadowColor: '#000',
                                shadowOffset: { width: 0, height: 4 },
                                shadowOpacity: 0.08,
                                shadowRadius: 8,
                                elevation: 3,
                            }}
                        >
                            <CardIcon
                                name={item.is_disabled ? 'alert' : 'heart'}
                                size={32}
                            />

                            <CardBody>
                                <CardHeader>
                                    {item.name || '(Sin nombre)'}
                                </CardHeader>

                                <CardContent>
                                    <View style={{ gap: 4 }}>
                                        <Text
                                            style={{
                                                fontSize: 12,
                                                color: '#4B5563',
                                            }}
                                            numberOfLines={3}
                                        >
                                            {item.descripcion || 'Sin descripción'}
                                        </Text>

                                        <Text
                                            style={{
                                                fontSize: 13,
                                                color: '#111827',
                                            }}
                                        >
                                            Duración: {item.duration_min} min ·{' '}
                                            {item.is_disabled ? 'Deshabilitado' : 'Activo'}
                                        </Text>
                                    </View>
                                </CardContent>

                                <CardFooter>
                                    Creado el:{' '}
                                    {new Date(item.added_at).toLocaleDateString()} —{' '}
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
            <View style={styles.headerBlock}>
                <Text style={styles.titleText}>Servicios</Text>
                <Text style={styles.subtitleText}>
                    Estos son los servicios ofrecidos por la clínica. Toca uno para editar
                    sus datos o deshabilitarlo.
                </Text>

                <Button
                    text="NUEVO SERVICIO"
                    onPress={openForCreate}
                    stylesButton={{
                        backgroundColor: '#07D0F8',
                        borderRadius: 12,
                        height: 48,
                        marginTop: 16,
                        justifyContent: 'center',
                        alignItems: 'center',
                        shadowColor: '#000',
                        shadowOpacity: 0.12,
                        shadowRadius: 8,
                        shadowOffset: { width: 0, height: 4 },
                        elevation: 4,
                    }}
                    stylesText={{
                        color: 'black',
                        fontSize: 15,
                        fontWeight: 'bold',
                        textAlign: 'center',
                    }}
                />
            </View>

            {/* Contenido */}
            {loading ? (
                <View style={styles.loadingWrapper}>
                    <ActivityIndicator size="large" color="#07D0F8" />
                    <Text style={styles.loadingText}>Cargando servicios…</Text>
                </View>
            ) : servicios.length === 0 ? (
                <View style={styles.emptyWrapper}>
                    <Text style={styles.emptyTitle}>No hay servicios</Text>
                    <Text style={styles.emptyText}>
                        Aún no se ha registrado ningún servicio. Agrega uno nuevo para
                        comenzar.
                    </Text>
                </View>
            ) : (
                <FlatList
                    data={servicios}
                    keyExtractor={(item) => String(item.id_servicios)}
                    renderItem={renderItem}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{
                        paddingBottom: Platform.OS === 'ios' ? 60 : 40,
                    }}
                />
            )}

            {/* Modal crear/editar */}
            <ServiciosModal
                visible={showModal}
                onClose={closeModal}
                editingService={editingService}
                saving={saving}
                onSaveCreate={createServicio}
                onSaveUpdate={updateServicio}
                onDelete={deleteServicio}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    wrapper: {
        flex: 1,
        backgroundColor: 'transparent', // deja ver tu ImageBackground
        paddingHorizontal: 20,
        paddingTop: 20,
    },
    headerBlock: {
        marginBottom: 16,
    },
    titleText: {
        fontSize: 22,
        fontWeight: '700',
        color: '#0A0A0A',
    },
    subtitleText: {
        marginTop: 6,
        fontSize: 14,
        lineHeight: 20,
        color: '#4A4A4A',
    },

    loadingWrapper: {
        flex: 1,
        alignItems: 'center',
        paddingTop: 60,
        gap: 12,
    },
    loadingText: {
        color: '#4B5563',
        fontSize: 14,
    },

    emptyWrapper: {
        flex: 1,
        alignItems: 'center',
        paddingTop: 80,
        gap: 8,
    },
    emptyTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#111827',
    },
    emptyText: {
        fontSize: 14,
        color: '#6B7280',
        textAlign: 'center',
        paddingHorizontal: 24,
    },
});

export default ServiciosList;
