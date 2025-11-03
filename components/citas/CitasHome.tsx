import React, { useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    TouchableOpacity,
    View
} from 'react-native';

import { useCitas, type Cita, type NuevaCitaCrearInput } from '@/hooks/useCitas';
import { useFullUserData } from '@/hooks/useFullUserData';
import { ThemedText } from '../themed-text';
import { ThemedView } from '../themed-view';
import { Button } from '../ui/Button';
import { Card, CardBody, CardContainer, CardContent, CardFooter, CardHeader, CardIcon } from '../ui/Card';
import { CitasModal } from './CitasModal';


const CitasHome = () => {
    const { citas, loading, createCita, refetch } = useCitas();
    const { userId } = useFullUserData();

    const [modalVisible, setModalVisible] = useState(false);
    const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
    const [selectedCita, setSelectedCita] = useState<Cita | null>(null);

    function abrirCrear() {
        setModalMode('create');
        setSelectedCita(null);
        setModalVisible(true);
    }

    function abrirDetalle(cita: Cita) {
        setModalMode('edit');
        setSelectedCita(cita);
        setModalVisible(true);
    }

    async function handleSubmitNuevaCita(valuesFromForm: NuevaCitaCrearInput) {
        if (!userId) {
            console.warn('No hay usuario logueado');
            return;
        }

        // 1. crear en la bd
        await createCita({
            ...valuesFromForm,
            cliente_id: userId,
        });

        // 2. volver a pedir todas las citas con los joins
        await refetch();

        // 3. cerrar modal
        setModalVisible(false);
    }

    const renderItem = ({ item }: { item: Cita }) => {
        const clienteNombre = item.cliente
            ? `${item.cliente.first_name} ${item.cliente.last_name}`
            : 'Cliente';
        const tel = item.cliente?.phone_number ?? '---';
        const servicioNombre = item.servicio?.name ?? 'Servicio';

        return (
            <TouchableOpacity onPress={() => abrirDetalle(item)}>
                <View style={{
                    marginBottom: 10
                }}>
                    <Card>
                        <CardContainer
                            stylesContainer={{
                                height: 120
                            }}
                        >
                            <CardIcon
                                name={'person'}
                                size={32}
                            />
                            <CardBody>
                                <CardHeader>
                                    Cita #{item.id_citas}
                                </CardHeader>
                                <CardContent>
                                    <View>
                                        <ThemedText style={{ color: '#555', fontSize: 15, }}>
                                            {clienteNombre} • {servicioNombre}
                                        </ThemedText>
                                        <ThemedText style={{ color: '#555', fontSize: 15 }}>
                                            Tel: {tel}
                                        </ThemedText>
                                    </View>
                                </CardContent>
                                <CardFooter>
                                    Agendado el: {' '}
                                    {new Date(
                                        item.added_at
                                    ).toLocaleDateString()}{' '}
                                    {new Date(item.added_at).toLocaleTimeString(
                                        [],
                                        { hour: '2-digit', minute: '2-digit' }
                                    )}
                                    Estado: {item.status}
                                </CardFooter>
                            </CardBody>
                        </CardContainer>
                    </Card>
                </View>
            </TouchableOpacity>
        );
    };
    return (
        <View
            style={{
                flex: 1,
                padding: 20,
            }}
        >
            <ThemedView
                style={{
                    gap: 8,
                    backgroundColor: '#D9D9D9',
                    borderWidth: 2,
                    borderRadius: 10,
                    padding: 10,
                }}
            >
                <ThemedText
                    type="title"
                    style={{
                        textAlign: 'center',
                        color: 'black',
                        fontSize: 30,
                        fontWeight: 'bold',
                    }}
                >
                    Historial de Citas
                </ThemedText>
            </ThemedView>

            <View
                style={{
                    marginTop: 20,
                    height: '80%',
                    borderWidth: 2,
                    padding: 10,
                    borderRadius: 16
                }}
            >
                {loading ? (
                    <ActivityIndicator />
                ) : (
                    <FlatList
                        data={citas}
                        renderItem={renderItem}
                        keyExtractor={(item) => String(item.id_citas)}
                        showsVerticalScrollIndicator={false}
                    />
                )}
            </View>

            <Button
                text="AGENDAR CITA"
                onPress={abrirCrear}
                stylesButton={{
                    marginTop: 25,
                    backgroundColor: '#07D0F8',
                    borderRadius: 999,
                    height: 65,
                    paddingVertical: 16,
                    alignItems: 'center',
                }}
                stylesText={{
                    color: 'black',
                    fontSize: 20,
                    fontWeight: 'bold',
                }}
            />
            <CitasModal
                visible={modalVisible}
                mode={modalMode}
                initialValues={selectedCita}
                onClose={() => setModalVisible(false)}
                onSubmit={handleSubmitNuevaCita}
            />
        </View>
    );
};

export default CitasHome;
