import { HomeLogin } from '@/components/auth/HomeLogin';
import { StatusBar } from 'expo-status-bar';
import { ImageBackground } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';


export default function Login() {
    return (
        <ImageBackground
            style={{
                flex: 1,
                width: '100%',
                height: '100%',
            }}
            source={require('@/assets/images/medesp-background.jpg')}
        >
            <SafeAreaProvider>
                <SafeAreaView style={{ flex: 1 }}>
                    <HomeLogin />
                    <StatusBar style="dark" />
                </SafeAreaView>
            </SafeAreaProvider>
        </ImageBackground>

    );
}
