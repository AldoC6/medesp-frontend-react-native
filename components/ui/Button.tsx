import { Ionicons } from '@expo/vector-icons';
import {
    Text,
    TextStyle,
    TouchableOpacity,
    View,
    type GestureResponderEvent,
    type StyleProp,
    type ViewStyle,
} from 'react-native';

interface Props {
    size?: number
    text?: string;
    disabled?: boolean;
    stylesText?: StyleProp<TextStyle>;
    stylesButton?: StyleProp<ViewStyle>;
    stylesIcon?: StyleProp<TextStyle>;
    icon?: keyof typeof Ionicons.glyphMap
    onPress?: (event: GestureResponderEvent) => void;
    color?: string | import('react-native').OpaqueColorValue
}

export const Button = (props: Props) => {
    return (
        <TouchableOpacity
            disabled={props.disabled}
            style={[
                {
                    height: 48,
                    width: '100%',
                    display: 'flex',
                    borderRadius: 16,
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#2C2C2C',
                    flexDirection: 'row',
                },
                props.stylesButton,
            ]}
            onPress={props.onPress}
        >

            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                {props.icon && (
                    <Ionicons
                        name={props.icon}
                        size={props.size}
                        color={props.color}
                        style={[props.stylesIcon]}
                    />
                )}
                <Text style={[{ color: '#ffffff', fontSize: 16, }, props.stylesText,]}>
                    {props.text}
                </Text>
            </View>
        </TouchableOpacity>
    );
}