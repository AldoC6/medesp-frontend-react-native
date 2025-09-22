import {
    Image,
    Keyboard,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    TouchableWithoutFeedback
} from 'react-native';
import { FormRegister } from './FormRegister';


export const HomeRegister = () => {
    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
            >
                <ScrollView
                    contentContainerStyle={{
                        paddingVertical: 40,
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                    keyboardShouldPersistTaps="handled"
                >
                    <Image
                        style={{
                            width: 147,
                            height: 156,
                        }}
                        source={require('@/assets/images/medesp-logo.png')}
                    />
                    <FormRegister />
                </ScrollView>
            </KeyboardAvoidingView>
        </TouchableWithoutFeedback>
    );
};
