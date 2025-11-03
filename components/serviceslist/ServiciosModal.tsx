import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Servicio } from '@/hooks/useServicios';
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
import { TextArea } from '../ui/TextArea';

type Props = {
    visible: boolean;
    onClose: () => void;

    editingService: Servicio | null;

    onSaveCreate: (data: {
        name: string;
        descripcion: string;
        duration_min: number;
        is_disabled: boolean;
    }) => Promise<void>;

    onSaveUpdate: (
        id_servicios: number,
        data: {
            name: string;
            descripcion: string;
            duration_min: number;
            is_disabled: boolean;
        }
    ) => Promise<void>;

    onDelete: (id_servicios: number) => void;

    saving: boolean;
};

const ServiciosModal = ({
    visible,
    onClose,
    editingService,
    onSaveCreate,
    onSaveUpdate,
    onDelete,
    saving,
}: Props) => {
    const isEdit = !!editingService;

    const [name, setName] = useState('');
    const [descripcion, setDescripcion] = useState('');
    const [duration, setDuration] = useState(''); // string -> luego casteamos
    const [isDisabled, setIsDisabled] = useState<'true' | 'false'>('false');

    useEffect(() => {
        if (editingService) {
            setName(editingService.name ?? '');
            setDescripcion(editingService.descripcion ?? '');
            setDuration(String(editingService.duration_min ?? ''));
            setIsDisabled(editingService.is_disabled ? 'true' : 'false');
        } else {
            setName('');
            setDescripcion('');
            setDuration('');
            setIsDisabled('false');
        }
    }, [editingService]);

    const handleSave = async () => {
        const payload = {
            name: name.trim(),
            descripcion: descripcion.trim(),
            duration_min: Number(duration) || 0,
            is_disabled: isDisabled === 'true',
        };

        if (isEdit && editingService) {
            await onSaveUpdate(editingService.id_servicios, payload);
        } else {
            await onSaveCreate(payload);
        }

        onClose();
    };

    const handleDelete = () => {
        if (editingService) {
            onDelete(editingService.id_servicios);
        }
        onClose();
    };

    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
            onRequestClose={onClose}
        >
            <Pressable style={styles.backdrop} onPress={onClose} />

            <View style={styles.modalCard}>
                <ScrollView
                    contentContainerStyle={styles.modalContent}
                    showsVerticalScrollIndicator={false}
                >
                    <Text style={styles.modalTitle}>
                        {isEdit ? 'Editar servicio' : 'Nuevo servicio'}
                    </Text>

                    {isEdit ? (
                        <Text style={styles.modalSubtitle}>
                            ID #{editingService?.id_servicios} · Creado el{' '}
                            {editingService &&
                                new Date(editingService.added_at).toLocaleDateString()}
                        </Text>
                    ) : (
                        <Text style={styles.modalSubtitle}>
                            Registra un nuevo servicio disponible en la clínica.
                        </Text>
                    )}

                    <View style={styles.formGroup}>
                        <Input
                            label="Nombre del servicio"
                            value={name}
                            onChangeText={setName}
                            iconName="person"
                        />

                        <TextArea
                            label='Proporciona una descripcion'
                            value={descripcion}
                            onChangeText={setDescripcion}
                        />
                    </View>

                    <View style={styles.formGroup}>
                        <Input
                            label="Duración (minutos)"
                            value={duration}
                            onChangeText={setDuration}
                            keyboardType="numeric"
                            iconName="stop"
                        />
                    </View>

                    <View style={styles.formGroup}>
                        <Select
                            label="Estado"
                            value={isDisabled}
                            onValueChange={(val) => setIsDisabled(val as 'true' | 'false')}
                            items={[
                                { label: 'Activo', value: 'false' },
                                { label: 'Deshabilitado', value: 'true' },
                            ]}
                        />
                    </View>

                    {/* ACCIONES */}
                    <View style={styles.actionsWrapper}>
                        <Button
                            text={saving ? 'GUARDANDO...' : isEdit ? 'GUARDAR CAMBIOS' : 'CREAR SERVICIO'}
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

                        {isEdit && (
                            <Button
                                text="ELIMINAR SERVICIO"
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
                        )}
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

export default ServiciosModal;
