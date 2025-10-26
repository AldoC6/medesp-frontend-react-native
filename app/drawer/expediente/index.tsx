import ExpedienteHome from '@/components/expediente/ExpedienteHome'
import { StatusBar } from 'expo-status-bar'
import React from 'react'
import { ImageBackground } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'

const ExpedienteScreen = () => {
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
                    <ExpedienteHome />
                    <StatusBar style="dark" />
                </SafeAreaView>
            </SafeAreaProvider>
        </ImageBackground>
    )
}

export default ExpedienteScreen