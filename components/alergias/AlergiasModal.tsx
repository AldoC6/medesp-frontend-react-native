import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Alergia } from '@/hooks/useAlergias';
import React, { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';


type Props = {
    visible: boolean;
    onClose: () => void;

    editing: Alergia | null;

    onSaveCreate: (data: { name: string }) => Promise<void>;
    onSaveUpdate: (id_alergias: number, data: { name: string }) => Promise<void>;
    onDelete: (id_alergias: number) => Promise<void> | void;

    saving: boolean;
};

const AlergiasModal = ({
    visible, onClose, editing, onSaveCreate, onSaveUpdate, onDelete, saving,
}: Props) => {
    const isEdit = !!editing;
    const [name, setName] = useState('');

    useEffect(() => {
        if (editing) setName(editing.name ?? '');
        else setName('');
    }, [editing, visible]);

    const handleSave = async () => {
        const payload = { name: name.trim() };
        if (isEdit && editing) await onSaveUpdate(editing.id_alergias, payload);
        else await onSaveCreate(payload);
        onClose();
    };

    const handleDelete = async () => {
        if (editing) await onDelete(editing.id_alergias);
        onClose();
    };

    return (
        <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
            <Pressable style={styles.backdrop} onPress={onClose} />

            <KeyboardAvoidingView
                style={{ flex: 1, justifyContent: 'flex-end' }}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0}
            >
                <View style={styles.card}>
                    <ScrollView
                        contentContainerStyle={styles.content}
                        showsVerticalScrollIndicator={false}
                        keyboardShouldPersistTaps="handled"
                    >
                        <Text style={styles.title}>{isEdit ? 'Editar alergia' : 'Nueva alergia'}</Text>
                        {isEdit ? (
                            <Text style={styles.subtitle}>ID #{editing?.id_alergias}</Text>
                        ) : (
                            <Text style={styles.subtitle}>Registra una alergia en el catálogo.</Text>
                        )}

                        <View style={{ gap: 8 }}>
                            <Input label="Nombre" value={name} onChangeText={setName} />
                        </View>

                        <View style={{ gap: 12, marginTop: 8 }}>
                            <Button
                                text={saving ? 'GUARDANDO…' : isEdit ? 'GUARDAR CAMBIOS' : 'CREAR ALERGIA'}
                                onPress={handleSave}
                                disabled={saving}
                                color="#07D0F8"
                                stylesButton={{ borderRadius: 12, height: 48 }}
                                stylesText={{ color: 'black', fontSize: 15, fontWeight: 'bold' }}
                            />

                            {isEdit && (
                                <Button
                                    text="ELIMINAR"
                                    variant="outlined"
                                    color="#EF4444"
                                    onPress={handleDelete}
                                    stylesButton={{ borderRadius: 12, height: 48 }}
                                    stylesText={{ fontSize: 15, fontWeight: 'bold' }}
                                />
                            )}
                        </View>

                        <Button
                            text="CERRAR"
                            variant="text"
                            color="#6B7280"
                            onPress={onClose}
                            stylesButton={{ marginTop: 8 }}
                            stylesText={{ fontSize: 14, fontWeight: '600', color: '#6B7280' }}
                        />
                    </ScrollView>
                </View>
            </KeyboardAvoidingView>
        </Modal>

    );
};

const styles = StyleSheet.create({
    backdrop: { backgroundColor: '#00000055' },
    card: {
        position: 'absolute', left: 0, right: 0, bottom: 250, maxHeight: '85%',
        backgroundColor: '#FFFFFF', borderTopLeftRadius: 20, borderTopRightRadius: 20,
        shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 16, shadowOffset: { width: 0, height: -4 }, elevation: 10,
    },
    content: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: Platform.OS === 'ios' ? 32 : 20, gap: 16 },
    title: { fontSize: 18, fontWeight: '700', color: '#0A0A0A' },
    subtitle: { fontSize: 13, color: '#6B7280' },
});

export default AlergiasModal;
