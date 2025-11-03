import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Usuario } from '@/hooks/useUsuarios';
import React, { useEffect, useState } from 'react';
import {
    Modal,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

type UsuariosModalProps = {
    visible: boolean;
    onClose: () => void;
    usuario: Usuario | null;
    rolesItems: { label: string; value: string }[];
    onSave: (id: string, data: {
        first_name: string;
        last_name: string;
        phone_number: string | null;
        role_id: number;
        is_disabled: boolean;
    }) => Promise<void>;
    onDelete: (id: string) => void;
    saving: boolean;
};

const UsuariosModal = ({
    visible,
    onClose,
    usuario,
    rolesItems,
    onSave,
    onDelete,
    saving,
}: UsuariosModalProps) => {

    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [phone, setPhone] = useState('');
    const [roleId, setRoleId] = useState<string>('');
    const [isDisabled, setIsDisabled] = useState<'true' | 'false'>('false');

    useEffect(() => {
        if (usuario) {
            setFirstName(usuario.first_name ?? '');
            setLastName(usuario.last_name ?? '');
            setPhone(usuario.phone_number ?? '');
            setRoleId(String(usuario.role_id ?? ''));
            setIsDisabled(usuario.is_disabled ? 'true' : 'false');
        }
    }, [usuario]);

    if (!usuario) return null;

    const handleSave = async () => {
        await onSave(usuario.id_users, {
            first_name: firstName,
            last_name: lastName,
            phone_number: phone || null,
            role_id: Number(roleId),
            is_disabled: isDisabled === 'true',
        });
        onClose();
    };

    const handleDelete = () => {
        onDelete(usuario.id_users);
        onClose();
    };

    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
            onRequestClose={onClose}
        >
            <Pressable
                style={styles.backdrop}
                onPress={onClose}
            />

            <View style={styles.modalCard}>
                <ScrollView
                    contentContainerStyle={styles.modalContent}
                    showsVerticalScrollIndicator={false}
                >
                    <Text style={styles.modalTitle}>
                        Editar usuario
                    </Text>
                    <Text style={styles.modalSubtitle}>
                        {usuario.username} ({usuario.id_users.slice(0, 8)}…)
                    </Text>

                    <View style={styles.formGroup}>
                        <Input
                            label="Nombre"
                            value={firstName}
                            onChangeText={setFirstName}
                            iconName="person"
                        />
                    </View>

                    <View style={styles.formGroup}>
                        <Input
                            label="Apellido"
                            value={lastName}
                            onChangeText={setLastName}
                            iconName="person"
                        />
                    </View>

                    <View style={styles.formGroup}>
                        <Input
                            label="Teléfono"
                            value={phone}
                            onChangeText={setPhone}
                            keyboardType="phone-pad"
                            iconName="phone"
                        />
                    </View>

                    <View style={styles.formGroup}>
                        <Select
                            label="Rol"
                            items={rolesItems}
                            value={roleId}
                            onValueChange={(val) => setRoleId(val)}
                        />
                    </View>

                    <View style={styles.formGroup}>
                        <Select
                            label="Estado"
                            items={[
                                { label: 'Activo', value: 'false' },
                                { label: 'Deshabilitado', value: 'true' },
                            ]}
                            value={isDisabled}
                            onValueChange={(val) => setIsDisabled(val as 'true' | 'false')}
                        />
                    </View>

                    <View style={styles.actionsWrapper}>
                        <Button
                            text={saving ? 'GUARDANDO...' : 'GUARDAR CAMBIOS'}
                            onPress={handleSave}
                            disabled={saving}
                            color="#07D0F8"
                            stylesButton={{
                                borderRadius: 12,
                                height: 48,
                            }}
                            stylesText={{
                                color: 'black',
                                fontSize: 15,
                                fontWeight: 'bold',
                            }}
                        />

                        <Button
                            text="ELIMINAR USUARIO"
                            variant="outlined"
                            color="#EF4444"
                            onPress={handleDelete}
                            stylesButton={{
                                borderRadius: 12,
                                height: 48,
                            }}
                            stylesText={{
                                fontSize: 15,
                                fontWeight: 'bold',
                            }}
                        />
                    </View>

                    <Button
                        text="CERRAR"
                        variant="text"
                        color="#6B7280"
                        onPress={onClose}
                        stylesButton={{ marginTop: 8 }}
                        stylesText={{
                            fontSize: 14,
                            fontWeight: '600',
                            color: '#6B7280',
                        }}
                    />
                </ScrollView>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    backdrop: {
        flex: 1,
        backgroundColor: '#00000055',
    },
    modalCard: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,

        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        maxHeight: '85%',

        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowRadius: 16,
        shadowOffset: { width: 0, height: -4 },
        elevation: 10,
    },
    modalContent: {
        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: Platform.OS === 'ios' ? 32 : 20,
        gap: 16,
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#0A0A0A',
    },
    modalSubtitle: {
        fontSize: 13,
        color: '#6B7280',
    },
    formGroup: {
        gap: 8,
    },
    actionsWrapper: {
        gap: 12,
        marginTop: 8,
    },
});

export default UsuariosModal;
