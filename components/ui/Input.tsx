import {
    TextInput,
    type BlurEvent,
    type KeyboardTypeOptions,
    type StyleProp,
    type TextStyle,
} from 'react-native';

interface Props {
    value?: string;
    placeholder?: string;
    secureText?: boolean;
    onBlur?: (e: BlurEvent) => void;
    stylesInput?: StyleProp<TextStyle>;
    keyboardType?: KeyboardTypeOptions;
    onChangeText?: (text: string) => void;
}

export const Input = (props: Props) => {
    return (
        <TextInput
            value={props.value}
            style={[
                {
                    height: 56,
                    width: '100%',
                    borderWidth: 1,
                    borderRadius: 16,
                    paddingVertical: 16,
                    borderColor: 'gray',
                    paddingHorizontal: 8,
                },
                props.stylesInput,
            ]}
            placeholderTextColor="gray"
            placeholder={props.placeholder}
            onChangeText={props.onChangeText}
            keyboardType={props.keyboardType}
            secureTextEntry={props.secureText}
            onBlur={props.onBlur}
        />
    );
};