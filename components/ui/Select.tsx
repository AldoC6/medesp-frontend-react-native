import { MaterialIcons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';
import React, { useEffect, useRef, useState } from 'react';
import {
    Animated,
    Button,
    Modal,
    Platform,
    Pressable,
    StyleProp,
    Text,
    View,
    ViewStyle,
} from 'react-native';

interface Props {
    label?: string;
    items: { value: string; label: string }[];
    value?: string;
    onValueChange: (itemValue: string, itemIndex: number) => void;
    disabled?: boolean;
    error?: string;
    containerStyle?: StyleProp<ViewStyle>;
}

export const Select = (props: Props) => {
    const {
        label,
        items,
        value,
        onValueChange,
        disabled,
        error,
        containerStyle,
    } = props;
    const [modalVisible, setModalVisible] = useState(false);
    const pickerRef = useRef<Picker<string>>(null);
    const animatedIsFocused = useRef(new Animated.Value(value ? 1 : 0)).current;

    useEffect(() => {
        Animated.timing(animatedIsFocused, {
            toValue: !!value ? 1 : 0,
            duration: 200,
            useNativeDriver: false,
        }).start();
    }, [value]);

    const handlePress = () => {
        if (disabled) return;
        if (Platform.OS === 'android') {
            pickerRef.current?.focus();
        } else {
            setModalVisible(true);
        }
    };

    const selectedItem = items.find((item) => item.value === value);
    const borderColor = error ? '#EF4444' : '#D1D5DB';

    const labelStyle: StyleProp<any> = {
        position: 'absolute',
        left: 16,
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 4,
        zIndex: 1,
        top: animatedIsFocused.interpolate({
            inputRange: [0, 1],
            outputRange: [18, -10],
        }),
        fontSize: animatedIsFocused.interpolate({
            inputRange: [0, 1],
            outputRange: [16, 12],
        }),
        color: animatedIsFocused.interpolate({
            inputRange: [0, 1],
            outputRange: ['#6B7280', error ? '#EF4444' : '#3B82F6'],
        }),
    };

    const PickerItems = () => (
        <>
            {items.map((item) => (
                <Picker.Item
                    key={item.value}
                    label={item.label}
                    value={item.value}
                />
            ))}
        </>
    );

    return (
        <View style={containerStyle}>
            <Pressable onPress={handlePress} disabled={disabled}>
                <View
                    style={{
                        height: 58,
                        borderWidth: 1,
                        borderRadius: 8,
                        borderColor: borderColor,
                        justifyContent: 'center',
                        paddingHorizontal: 16,
                        backgroundColor: disabled ? '#F3F4F6' : '#FFFFFF',
                    }}
                >
                    {label && <Animated.Text style={labelStyle}>{label}</Animated.Text>}
                    <Text
                        style={{
                            fontSize: 16,
                            color: selectedItem ? '#111827' : '#9CA3AF',
                            opacity: disabled ? 0.5 : 1,
                        }}
                        numberOfLines={1}
                    >
                        {selectedItem ? selectedItem.label : ''}
                    </Text>
                    <MaterialIcons
                        name="arrow-drop-down"
                        size={24}
                        color="#6B7280"
                        style={{ position: 'absolute', right: 16 }}
                    />
                </View>
            </Pressable>
            {Platform.OS === 'android' && (
                <View style={{ width: 0, height: 0, opacity: 0 }}>
                    <Picker
                        ref={pickerRef}
                        selectedValue={value}
                        onValueChange={onValueChange}
                        enabled={!disabled}
                    >
                              {items.map((item) => (
                                    <Picker.Item
                                        key={item.value}
                                        label={item.label}
                                        value={item.value}
                                        color='black'
                                    />
                                ))}
                    </Picker>
                </View>
            )}
            {Platform.OS === 'ios' && (
                <Modal
                    transparent={true}
                    visible={modalVisible}
                    animationType="slide"
                    onRequestClose={() => setModalVisible(false)}
                >
                    <Pressable
                        style={{ flex: 1, justifyContent: 'flex-end' }}
                        onPress={() => setModalVisible(false)}
                    >
                        <View
                            style={{
                                backgroundColor: '#FFFFFF',
                                borderTopRightRadius: 16,
                                borderTopLeftRadius: 16,
                            }}
                        >
                            <View
                                style={{
                                    padding: 16,
                                    borderBottomWidth: 1,
                                    borderBottomColor: '#E5E7EB',
                                    alignItems: 'flex-end',
                                }}
                            >
                                <Button
                                    title="Hecho"
                                    onPress={() => setModalVisible(false)}
                                />
                            </View>
                            <Picker
                                selectedValue={value}
                                onValueChange={onValueChange}
                            >
                                {items.map((item) => (
                                    <Picker.Item
                                        key={item.value}
                                        label={item.label}
                                        value={item.value}
                                        color='black'
                                    />
                                ))}
                            </Picker>
                        </View>
                    </Pressable>
                </Modal>
            )}
        </View>
    );
};