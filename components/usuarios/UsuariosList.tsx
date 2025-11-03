import {
    Card,
    CardBody,
    CardContainer,
    CardContent,
    CardFooter,
    CardHeader,
    CardIcon,
} from '@/components/ui/Card';
import UsuariosModal from '@/components/usuarios/UsuariosModal';
import { useUsuarios, type Usuario } from '@/hooks/useUsuarios';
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

const UsuariosList = () => {
    const {
        usuarios,
        rolesAsSelectItems,
        loading,
        saving,
        updateUsuario,
        deleteUsuario,
    } = useUsuarios();

    const [selectedUser, setSelectedUser] = useState<Usuario | null>(null);
    const [modalVisible, setModalVisible] = useState(false);

    const handleOpenModal = (user: Usuario) => {
        setSelectedUser(user);
        setModalVisible(true);
    };

    const handleCloseModal = () => {
        setModalVisible(false);
        // no limpiamos selectedUser por si el modal hace un re-render visual
    };

    const renderItem = ({ item }: { item: Usuario }) => {
        const fullName = `${item.first_name?.toUpperCase() ?? ''} ${item.last_name?.toUpperCase() ?? ''}`.trim();
        const roleName = item.role?.role ?? `Rol #${item.role_id}`;

        return (
            <View style={{ marginTop: 15, marginBottom: 15 }}>
                <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={() => handleOpenModal(item)}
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
                                name={item.is_disabled ? 'stop' : 'person'}
                                size={32}
                            />

                            <CardBody>
                                <CardHeader>
                                    {fullName.length > 0 ? fullName : '(Sin nombre)'}
                                </CardHeader>

                                <CardContent>
                                    <View>
                                        <Text
                                            style={{
                                                marginTop: 1,
                                                marginBottom: 2,
                                                fontSize: 12,
                                                color: '#111827',
                                            }}
                                        >
                                            @{item.username}
                                        </Text>

                                        <Text
                                            style={{
                                                marginBottom: 2,
                                                fontSize: 13,
                                                color: '#4B5563',
                                            }}
                                            numberOfLines={2}
                                        >
                                            Rol: {roleName}
                                            {' · '}
                                            E:{' '}
                                            {item.is_disabled ? 'Deshabilitado' : 'Activo'}
                                            {item.phone_number
                                                ? ` · Tel: ${item.phone_number}`
                                                : ''}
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
            {/* Encabezado de la pantalla */}
            <View style={styles.headerBlock}>
                <Text style={styles.titleText}>Usuarios</Text>
                <Text style={styles.subtitleText}>
                    Lista de personal y pacientes registrados en el sistema.
                    Toca cualquiera para editar o deshabilitar.
                </Text>
            </View>

            {/* Contenido */}
            {loading ? (
                <View style={styles.loadingWrapper}>
                    <ActivityIndicator size="large" color="#07D0F8" />
                    <Text style={styles.loadingText}>Cargando usuarios…</Text>
                </View>
            ) : usuarios.length === 0 ? (
                <View style={styles.emptyWrapper}>
                    <Text style={styles.emptyTitle}>No hay usuarios</Text>
                    <Text style={styles.emptyText}>
                        Aún no se han registrado usuarios en la base de datos.
                    </Text>
                </View>
            ) : (
                <FlatList
                    data={usuarios}
                    keyExtractor={(item) => item.id_users}
                    renderItem={renderItem}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: Platform.OS === 'ios' ? 60 : 40 }}
                />
            )}

            {/* Modal de edición */}
            <UsuariosModal
                visible={modalVisible}
                onClose={handleCloseModal}
                usuario={selectedUser}
                rolesItems={rolesAsSelectItems}
                saving={saving}
                onSave={updateUsuario}
                onDelete={deleteUsuario}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    wrapper: {
        flex: 1,
        backgroundColor: 'transparent', // dejamos ver tu ImageBackground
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

export default UsuariosList;
