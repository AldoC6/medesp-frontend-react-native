import DateTimePicker from '@react-native-community/datetimepicker';
import React, { useEffect, useMemo, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import {
    KeyboardAvoidingView,
    Modal,
    Platform,
    ScrollView,
    Text,
    View
} from 'react-native';

import type { Cita, NuevaCitaCrearInput } from '@/hooks/useCitas';
import { useCitas } from '@/hooks/useCitas';
import { useFullUserData } from '@/hooks/useFullUserData';

import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';

export interface ModalCitasProps {
    visible: boolean;
    onClose: () => void;
    mode: 'create' | 'edit';
    initialValues?: Partial<Cita> | null;
    onSubmit: (values: NuevaCitaCrearInput) => void | Promise<void>;
}

export const CitasModal = ({
    visible,
    onClose,
    mode,
    initialValues,
    onSubmit,
}: ModalCitasProps) => {
    const isEdit = mode === 'edit';

    // pickers fecha/hora
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [showTimePicker, setShowTimePicker] = useState(false);

    // user data (paciente)
    const { userId, firstName, lastName, phoneNumber } = useFullUserData();

    // selects
    const { fetchServicios, fetchEmpleados } = useCitas();
    const [serviciosOptions, setServiciosOptions] = useState<
        { label: string; value: string }[]
    >([]);
    const [empleadosOptions, setEmpleadosOptions] = useState<
        { label: string; value: string }[]
    >([]);

    // form
    const {
        control,
        handleSubmit,
        reset,
        watch,
        setValue,
        formState: { errors },
    } = useForm<NuevaCitaCrearInput & { end_time?: string }>({
        defaultValues: {
            cliente_id: '',
            empleado_id: '',
            servicio_id: undefined as any,
            start_time: '',
            notas: '',
            end_time: '', // solo lectura en modo edit
        },
    });

    // helpers ------------------------------

    function pad2(n: number) {
        return String(n).padStart(2, '0');
    }

    // valor que mandamos al backend
    function toDbTimestamp(d: Date) {
        const year = d.getFullYear();
        const month = pad2(d.getMonth() + 1); // 0-11
        const day = pad2(d.getDate());
        const hours = pad2(d.getHours());
        const mins = pad2(d.getMinutes());
        return `${year}-${month}-${day}T${hours}:${mins}`;
    }

    // cómo mostrarlo al humano
    function prettyDate(d: Date) {
        const day = d.getDate();
        const monthShort = d.toLocaleString('default', { month: 'short' }); // "Oct"
        const year = d.getFullYear();
        return `${day} ${monthShort} ${year}`;
    }

    function prettyTime(d: Date) {
        const h = pad2(d.getHours());
        const m = pad2(d.getMinutes());
        return `${h}:${m}`;
    }

    function prettyDateTime(d: Date) {
        // "2 nov 2025 · 15:30"
        const day = d.getDate();
        const monthShort = d.toLocaleString('default', { month: 'short' });
        const year = d.getFullYear();
        const hm = `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
        return `${day} ${monthShort} ${year} · ${hm}`;
    }


    const startTimeValue = watch('start_time') || '';
    const endTimeValue = watch('end_time') || '';

    const parsedEnd = useMemo(() => {
        if (!endTimeValue) return null;
        return new Date(endTimeValue);
    }, [endTimeValue]);

    const humanEnd = parsedEnd ? prettyDateTime(parsedEnd) : '---';


    const parsedStart = useMemo(() => {
        if (!startTimeValue) return null;
        return new Date(startTimeValue);
    }, [startTimeValue]);

    const humanDate = parsedStart ? prettyDate(parsedStart) : 'Selecciona fecha';
    const humanTime = parsedStart ? prettyTime(parsedStart) : 'Selecciona hora';

    // handlers pickers ---------------------

    function handlePickDate(_event: any, selectedDate?: Date) {
        setShowDatePicker(false);
        if (!selectedDate) return;

        // si ya teníamos hora previa, la conservamos
        let base = selectedDate;
        if (startTimeValue) {
            const prev = new Date(startTimeValue);
            base.setHours(prev.getHours(), prev.getMinutes(), 0, 0);
        }

        setValue('start_time', toDbTimestamp(base));
        // luego pedimos hora
        setShowTimePicker(true);
    }

    function handlePickTime(_event: any, selectedTime?: Date) {
        setShowTimePicker(false);
        if (!selectedTime) return;

        const base = startTimeValue ? new Date(startTimeValue) : new Date();
        base.setHours(
            selectedTime.getHours(),
            selectedTime.getMinutes(),
            0,
            0
        );

        setValue('start_time', toDbTimestamp(base));
    }

    // cargar selects cuando abre modal
    useEffect(() => {
        if (!visible) return;
        (async () => {
            try {
                const [serv, emp] = await Promise.all([
                    fetchServicios(),
                    fetchEmpleados(),
                ]);
                setServiciosOptions(serv || []);
                setEmpleadosOptions(emp || []);
            } catch (e) {
                console.log('error cargando opciones', e);
            }
        })();
    }, [visible, fetchServicios, fetchEmpleados]);

    // setear valores iniciales cuando abre modal
    useEffect(() => {
        if (!visible) return;

        if (isEdit && initialValues) {
            // modo ver/editar cita ya creada
            reset({
                cliente_id: initialValues.cliente_id ?? '',
                empleado_id: initialValues.empleado_id ?? '',
                servicio_id: initialValues.servicio_id as any,
                start_time: initialValues.start_time ?? '',
                notas: initialValues.notas ?? '',
                end_time: initialValues.end_time ?? '',
            });
        } else {
            // modo crear nueva cita
            reset({
                cliente_id: userId ?? '',
                empleado_id: '',
                servicio_id: undefined as any,
                start_time: '',
                notas: '',
                end_time: '',
            });
        }
    }, [visible, isEdit, initialValues, userId, reset]);

    const title = isEdit ? 'Cita' : 'Agendar cita';
    const primaryLabel = isEdit ? '' : 'Confirmar cita';

    // submit (sin end_time, lo calcula trigger en DB)
    const submitHandler = (formVals: NuevaCitaCrearInput & { end_time?: string }) => {
        const payload: NuevaCitaCrearInput = {
            cliente_id: formVals.cliente_id,
            empleado_id: formVals.empleado_id,
            servicio_id: Number(formVals.servicio_id),
            start_time: formVals.start_time,
            notas: formVals.notas ?? '',
        };
        onSubmit(payload);
    };

    // datos paciente
    const fullNameDisplay =
        ((firstName ?? '') + ' ' + (lastName ?? '')).trim() || '---';
    const phoneDisplay = phoneNumber ?? '---';

    // UI -----------------------------------

    return (
        <Modal visible={visible} animationType="slide" transparent>
            <View style={{ flex: 1, }}>

                <KeyboardAvoidingView style={{
                    flex: 1,
                    paddingTop: 60,
                    paddingBottom: 10,
                    alignItems: 'center',
                }}
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
                >

                    <View
                        style={{
                            backgroundColor: 'white',
                            paddingTop: 12,
                            width: '90%',
                            height: '85%',
                            borderRadius: 16,
                            shadowColor: '#000',
                            shadowOffset: { width: 0, height: 2 },
                            shadowOpacity: 0.25,
                            shadowRadius: 4,
                            elevation: 5,
                        }}
                    >
                        {/* HEADER */}
                        <View
                            style={{
                                paddingHorizontal: 16,
                                paddingBottom: 8,
                                flexDirection: 'row',
                                alignItems: 'center',
                                gap: 8,
                            }}
                        >
                            <Button
                                onPress={onClose}
                                text="<"
                                stylesButton={{
                                    width: 50,
                                    height: 50,
                                    backgroundColor: 'black',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    borderRadius: 12,
                                }}
                                stylesText={{
                                    color: 'white',
                                    fontSize: 18,
                                    fontWeight: 'bold',
                                }}
                            />

                            <Text
                                style={{
                                    flex: 1,
                                    textAlign: 'center',
                                    fontSize: 22,
                                    fontWeight: '700',
                                    color: '#111827',
                                }}
                            >
                                {title}
                            </Text>
                            <View style={{ width: 50 }} />
                        </View>

                        {/* BODY */}
                        <View style={{ padding: 20, flex: 1 }}>
                            <ScrollView
                                contentContainerStyle={{
                                    paddingVertical: 10,
                                    gap: 20,
                                }}
                                keyboardShouldPersistTaps="handled"
                                showsVerticalScrollIndicator={false}
                            >
                                {/* PACIENTE */}
                                <View>
                                    <Text
                                        style={{
                                            fontSize: 16,
                                            fontWeight: '600',
                                            color: '#000',
                                            marginBottom: 6,
                                        }}
                                    >
                                        Paciente
                                    </Text>
                                    <Input
                                        value={fullNameDisplay}
                                        onChangeText={() => { }}
                                        label="Nombre"
                                        readonly
                                    />
                                </View>

                                <View>
                                    <Text
                                        style={{
                                            fontSize: 16,
                                            fontWeight: '600',
                                            color: '#000',
                                            marginBottom: 6,
                                        }}
                                    >
                                        Teléfono
                                    </Text>
                                    <Input
                                        value={phoneDisplay}
                                        onChangeText={() => { }}
                                        label="Teléfono"
                                        readonly
                                    />
                                </View>

                                <View>
                                    <Text
                                        style={{
                                            fontSize: 16,
                                            fontWeight: '600',
                                            color: '#000',
                                            marginBottom: 6,
                                        }}
                                    >
                                        Servicio
                                    </Text>
                                    <Controller
                                        control={control}
                                        name="servicio_id"
                                        rules={{ required: true }}
                                        render={({ field: { onChange, value } }) => (
                                            <Select
                                                items={serviciosOptions}
                                                value={value ? String(value) : ''}
                                                onValueChange={(v) => onChange(Number(v))}
                                                label="Selecciona servicio"
                                                disabled={isEdit}
                                            />
                                        )}
                                    />
                                    {errors.servicio_id && (
                                        <Text style={{ color: 'red', marginTop: 4 }}>
                                            Seleccionar servicio es obligatorio
                                        </Text>
                                    )}
                                </View>

                                {/* ESPECIALISTA */}
                                <View>
                                    <Text
                                        style={{
                                            fontSize: 16,
                                            fontWeight: '600',
                                            color: '#000',
                                            marginBottom: 6,
                                        }}
                                    >
                                        Especialista
                                    </Text>
                                    <Controller
                                        control={control}
                                        name="empleado_id"
                                        rules={{ required: true }}
                                        render={({ field: { onChange, value } }) => (
                                            <Select
                                                items={empleadosOptions}
                                                value={value ? String(value) : ''}
                                                onValueChange={(v) => onChange(v)}
                                                label="Quién te atenderá"
                                                disabled={isEdit}
                                            />
                                        )}
                                    />
                                    {errors.empleado_id && (
                                        <Text style={{ color: 'red', marginTop: 4 }}>
                                            Seleccionar especialista es obligatorio
                                        </Text>
                                    )}
                                </View>

                                {/* FECHA / HORA INICIO */}
                                <View>
                                    {/* Botón abrir pickers SOLO cuando estamos creando */}
                                    {!isEdit && (
                                        <View style={{ marginTop: 12 }}>
                                            <Button
                                                text={
                                                    startTimeValue
                                                        ? 'CAMBIAR FECHA/HORA'
                                                        : 'SELECCIONAR FECHA/HORA'
                                                }
                                                onPress={() => {
                                                    setShowDatePicker(true);
                                                }}
                                                stylesButton={{
                                                    backgroundColor: '#06C3EE',
                                                    borderRadius: 999,
                                                    paddingVertical: 14,
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                }}
                                                stylesText={{
                                                    color: 'black',
                                                    fontSize: 16,
                                                    fontWeight: '700',
                                                }}
                                            />
                                        </View>
                                    )}

                                    {/* Chips fecha/hora bonitos */}
                                    <View
                                        style={{
                                            flexDirection: 'row',
                                            flexWrap: 'wrap',
                                            gap: 8,
                                            marginTop: 12,
                                        }}
                                    >
                                        <View
                                            style={{
                                                backgroundColor: '#E5E7EB',
                                                borderRadius: 8,
                                                paddingVertical: 6,
                                                paddingHorizontal: 10,
                                            }}
                                        >
                                            <Text
                                                style={{
                                                    color: '#111827',
                                                    fontSize: 15,
                                                    fontWeight: '500',
                                                }}
                                            >
                                                {humanDate}
                                            </Text>
                                        </View>

                                        <View
                                            style={{
                                                backgroundColor: '#E5E7EB',
                                                borderRadius: 8,
                                                paddingVertical: 6,
                                                paddingHorizontal: 10,
                                            }}
                                        >
                                            <Text
                                                style={{
                                                    color: '#111827',
                                                    fontSize: 15,
                                                    fontWeight: '500',
                                                }}
                                            >
                                                {humanTime}
                                            </Text>
                                        </View>
                                    </View>

                                    {errors.start_time && (
                                        <Text
                                            style={{
                                                color: 'red',
                                                marginTop: 6,
                                                fontSize: 13,
                                            }}
                                        >
                                            Fecha/hora requerida
                                        </Text>
                                    )}

                                    {/* Picker FECHA */}
                                    {showDatePicker && (
                                        <DateTimePicker
                                            style={{
                                                backgroundColor: 'black',
                                                marginTop: 25
                                            }}

                                            value={parsedStart ? parsedStart : new Date()}
                                            mode="date"
                                            display={Platform.OS === 'ios' ? 'inline' : 'default'}
                                            onChange={handlePickDate}
                                            minimumDate={new Date()} // bloquea pasado
                                        />
                                    )}

                                    {/* Picker HORA */}
                                    {showTimePicker && (
                                        <DateTimePicker
                                            style={{
                                                backgroundColor: 'black',
                                                marginTop: 25
                                            }}
                                            value={parsedStart ? parsedStart : new Date()}
                                            mode="time"
                                            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                                            onChange={handlePickTime}
                                        />
                                    )}
                                </View>

                                {/* HORA FIN (solo lectura en modo edit) */}
                                {isEdit && (
                                    <View>
                                        <Text
                                            style={{
                                                fontSize: 16,
                                                fontWeight: '600',
                                                color: '#000',
                                                marginBottom: 8,
                                            }}
                                        >
                                            Duración estimada
                                        </Text>

                                        <View
                                            style={{
                                                flexDirection: 'row',
                                                flexWrap: 'wrap',
                                                gap: 8,
                                            }}
                                        >
                                            <View
                                                style={{
                                                    backgroundColor: '#E5E7EB',
                                                    borderRadius: 8,
                                                    paddingVertical: 6,
                                                    paddingHorizontal: 10,
                                                }}
                                            >
                                                <Text
                                                    style={{
                                                        color: '#111827',
                                                        fontSize: 15,
                                                        fontWeight: '500',
                                                    }}
                                                >
                                                    Inicio: {humanDate} {humanTime}
                                                </Text>
                                            </View>

                                            <View
                                                style={{
                                                    backgroundColor: '#E5E7EB',
                                                    borderRadius: 8,
                                                    paddingVertical: 6,
                                                    paddingHorizontal: 10,
                                                }}
                                            >
                                                <Text
                                                    style={{
                                                        color: '#111827',
                                                        fontSize: 15,
                                                        fontWeight: '500',
                                                    }}
                                                >
                                                    Fin: {humanEnd}
                                                </Text>
                                            </View>
                                        </View>
                                    </View>
                                )}


                                {/* NOTAS */}
                                <View>
                                    <Text
                                        style={{
                                            fontSize: 16,
                                            fontWeight: '600',
                                            color: '#000',
                                            marginBottom: 6,
                                        }}
                                    >
                                        Notas (opcional)
                                    </Text>
                                    <Controller
                                        control={control}
                                        name="notas"
                                        render={({ field: { onChange, onBlur, value } }) => (
                                            <Input
                                                value={value ?? ''}
                                                onBlur={onBlur}
                                                onChangeText={onChange}
                                                label="Notas"
                                                readonly={isEdit}
                                            />
                                        )}
                                    />
                                </View>

                                {/* CONFIRMAR (solo crear) */}
                                {!isEdit && (
                                    <Button
                                        text={primaryLabel}
                                        onPress={handleSubmit(submitHandler)}
                                        stylesButton={{
                                            backgroundColor: '#111827',
                                            borderRadius: 12,
                                            paddingVertical: 14,
                                            alignItems: 'center',
                                        }}
                                        stylesText={{
                                            color: 'white',
                                            fontSize: 16,
                                            fontWeight: '700',
                                        }}
                                    />
                                )}
                            </ScrollView>
                        </View>
                    </View>
                </KeyboardAvoidingView>
            </View>
        </Modal>
    );
};
