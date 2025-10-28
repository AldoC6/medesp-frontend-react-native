import { MaterialIcons } from '@expo/vector-icons';
import React, { useEffect, useRef, useState } from 'react';
import {
    Animated,
    TextInput,
    TouchableOpacity,
    View,
    type BlurEvent,
    type KeyboardTypeOptions,
    type StyleProp,
    type TextStyle,
    type ViewStyle,
} from 'react-native';

interface Props {
    value: string;
    onChangeText: (text: string) => void;
    label: string;
    iconName?: keyof typeof MaterialIcons.glyphMap;
    onIconPress?: () => void;
    readonly?: boolean;
    secureText?: boolean;
    onBlur?: (e: BlurEvent) => void;
    keyboardType?: KeyboardTypeOptions;
    containerStyle?: StyleProp<ViewStyle>;
    error?: string;
}

export const Input = (props: Props) => {
    const [isFocused, setIsFocused] = useState(false);
    const animatedIsFocused = useRef(new Animated.Value(props.value ? 1 : 0)).current;

    useEffect(() => {
        Animated.timing(animatedIsFocused, {
            toValue: isFocused || props.value ? 1 : 0,
            duration: 200,
            useNativeDriver: false,
        }).start();
    }, [isFocused, props.value]);

    const handleFocus = () => setIsFocused(true);
    const handleBlur = (e: BlurEvent) => {
        setIsFocused(false);
        props.onBlur?.(e);
    };

    const borderColor = props.error ? '#EF4444' : isFocused ? '#3B82F6' : '#D1D5DB';

    const labelStyle: Animated.AnimatedProps<TextStyle> = {
        position: 'absolute',
        left: props.iconName ? 48 : 16,
        backgroundColor: 'transparent',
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
            outputRange: ['#6B7280', borderColor],
        }),
    };

    return (
        <View
            style={[
                {
                    height: 58,
                    width: '100%',
                    borderWidth: 1,
                    borderRadius: 8,
                    backgroundColor: '#FFFFFF',
                    justifyContent: 'center',
                    position: 'relative',
                },
                { borderColor },
                props.containerStyle,
            ]}
        >
            {props.iconName && (
                <MaterialIcons
                    name={props.iconName}
                    size={24}
                    color="#6B7280"
                    style={{ position: 'absolute', left: 16 }}
                />
            )}
            <Animated.Text style={labelStyle} onPress={handleFocus}>
                {props.label}
            </Animated.Text>
            <TextInput
                value={props.value}
                onChangeText={props.onChangeText}
                onFocus={handleFocus}
                onBlur={handleBlur}
                readOnly={props.readonly}
                keyboardType={props.keyboardType}
                secureTextEntry={props.secureText}
                style={{
                    height: '100%',
                    fontSize: 16,
                    color: '#111827',
                    paddingLeft: props.iconName ? 48 : 16,
                    paddingRight: props.onIconPress ? 48 : 16,
                }}
            />
            {props.onIconPress && (
                <TouchableOpacity
                    onPress={props.onIconPress}
                    style={{ position: 'absolute', right: 16 }}
                >
                    <MaterialIcons
                        name={props.secureText ? 'visibility-off' : 'visibility'}
                        size={24}
                        color="#6B7280"
                    />
                </TouchableOpacity>
            )}
        </View>
    );
};