import { Button } from '@/components/ui/Button';
import {
    Card, CardBody, CardContainer, CardContent,
    CardHeader, CardIcon
} from '@/components/ui/Card';
import { Alergia, useAlergias } from '@/hooks/useAlergias';
import React, { useState } from 'react';
import { ActivityIndicator, FlatList, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import AlergiasModal from './AlergiasModal';

const AlergiasList = () => {
    const { alergias, loading, saving, createAlergia, updateAlergia, deleteAlergia } = useAlergias();

    const [showModal, setShowModal] = useState(false);
    const [editing, setEditing] = useState<Alergia | null>(null);

    const openCreate = () => { setEditing(null); setShowModal(true); };
    const openEdit = (item: Alergia) => { setEditing(item); setShowModal(true); };
    const close = () => setShowModal(false);

    const renderItem = ({ item }: { item: Alergia }) => (
        <View style={{ marginVertical: 10 }}>
            <TouchableOpacity activeOpacity={0.7} onPress={() => openEdit(item)}>
                <Card>
                    <CardContainer
                        stylesContainer={{
                            minHeight: 90,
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
                        <CardIcon name="person" size={28} />
                        <CardBody>
                            <CardHeader>{item.name || '(Sin nombre)'}</CardHeader>
                            <CardContent>
                                <Text style={{ fontSize: 12, color: '#4B5563' }}>
                                    ID #{item.id_alergias}
                                </Text>
                            </CardContent>
                        </CardBody>
                    </CardContainer>
                </Card>
            </TouchableOpacity>
        </View>
    );

    return (
        <View style={styles.wrapper}>
            {/* Header */}
            <View style={styles.headerBlock}>
                <Text style={styles.titleText}>Alergias</Text>
                <Text style={styles.subtitleText}>
                    Catálogo de alergias disponibles para asociar a los expedientes.
                </Text>

                <Button
                    text="NUEVA ALERGIA"
                    onPress={openCreate}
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
                    <Text style={styles.loadingText}>Cargando alergias…</Text>
                </View>
            ) : alergias.length === 0 ? (
                <View style={styles.emptyWrapper}>
                    <Text style={styles.emptyTitle}>No hay alergias</Text>
                    <Text style={styles.emptyText}>
                        No se ha registrado ninguna alergia. Agrega una nueva para comenzar.
                    </Text>
                </View>
            ) : (
                <FlatList
                    data={alergias}
                    keyExtractor={(i) => String(i.id_alergias)}
                    renderItem={renderItem}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: Platform.OS === 'ios' ? 60 : 40 }}
                />
            )}

            {/* Modal */}
            <AlergiasModal
                visible={showModal}
                onClose={close}
                editing={editing}
                saving={saving}
                onSaveCreate={createAlergia}
                onSaveUpdate={updateAlergia}
                onDelete={deleteAlergia}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    wrapper: { flex: 1, backgroundColor: 'transparent', paddingHorizontal: 20, paddingTop: 20 },
    headerBlock: { marginBottom: 16 },
    titleText: { fontSize: 22, fontWeight: '700', color: '#0A0A0A' },
    subtitleText: { marginTop: 6, fontSize: 14, lineHeight: 20, color: '#4A4A4A' },

    loadingWrapper: { flex: 1, alignItems: 'center', paddingTop: 60, gap: 12 },
    loadingText: { color: '#4B5563', fontSize: 14 },

    emptyWrapper: { flex: 1, alignItems: 'center', paddingTop: 80, gap: 8 },
    emptyTitle: { fontSize: 16, fontWeight: '600', color: '#111827' },
    emptyText: { fontSize: 14, color: '#6B7280', textAlign: 'center', paddingHorizontal: 24 },
});

export default AlergiasList;
