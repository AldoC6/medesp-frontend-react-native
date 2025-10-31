import { MaterialIcons } from '@expo/vector-icons';
import {
    Pressable,
    Text,
    TextStyle,
    type GestureResponderEvent,
    type StyleProp,
    type ViewStyle,
} from 'react-native';

interface Props {
    text?: string;
    disabled?: boolean;
    onPress?: (event: GestureResponderEvent) => void;
    variant?: 'filled' | 'outlined' | 'text';
    iconName?: keyof typeof MaterialIcons.glyphMap;
    color?: string;
    stylesButton?: StyleProp<ViewStyle>;
    stylesText?: StyleProp<TextStyle>;
}

export const Button = (props: Props) => {
    const {
        variant = 'filled',
        disabled = false,
        color = '#EF4444',
        text,
        iconName,
        onPress,
        stylesButton,
        stylesText,
    } = props;

    let containerStyle: StyleProp<ViewStyle> = {};
    let textStyle: StyleProp<TextStyle> = {};
    let iconColor = '';

    switch (variant) {
        case 'outlined':
            containerStyle = {
                backgroundColor: 'transparent',
                borderWidth: 1,
                borderColor: disabled ? '#D1D5DB' : color,
            };
            textStyle = { color: disabled ? '#D1D5DB' : color };
            iconColor = disabled ? '#D1D5DB' : color;
            break;
        case 'text':
            containerStyle = { backgroundColor: 'transparent' };
            textStyle = { color: disabled ? '#D1D5DB' : color };
            iconColor = disabled ? '#D1D5DB' : color;
            break;
        case 'filled':
        default:
            containerStyle = {
                backgroundColor: disabled ? '#FCA5A5' : color,
                elevation: 2,
            };
            textStyle = { color: disabled ? '#F87171' : '#FFFFFF' };
            iconColor = disabled ? '#F87171' : '#FFFFFF';
            break;
    }

    return (
        <Pressable
            disabled={disabled}
            onPress={onPress}
            android_ripple={{ color: '#FFFFFF40' }}
            style={({ pressed }) => [
                {
                    height: 48,
                    width: '100%',
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: 100,
                    gap: 8,
                },
                containerStyle,
                stylesButton,
                pressed && { opacity: 0.8 },
            ]}
        >
            {iconName && <MaterialIcons name={iconName} size={22} color={iconColor} />}
            {text && (
                <Text
                    style={[
                        { fontSize: 15, fontWeight: 'bold', letterSpacing: 0.5 },
                        textStyle,
                        stylesText,
                    ]}
                >
                    {text.toUpperCase()}
                </Text>
            )}
        </Pressable>
    );
};
