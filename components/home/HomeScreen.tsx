import React from 'react';
import { Platform, Text, View } from 'react-native';

const HomeScreen = () => {
    return (
        <View style={{ flex: 1, padding: 20 }}>
            <View style={{

                backgroundColor: '#D9D9D9',
                borderWidth: 1,
                borderRadius: 16,
                height: Platform.OS === 'ios' ? '40%' : '50%'
            }}
            >

                <View style={{ padding: 10 }}>
                    <Text style={{
                        textAlign: 'center',
                        fontWeight: 'bold',
                        fontSize: 30
                    }}>Cultura Organizacional</Text>
                    <Text style={{
                        marginTop: 10,
                        lineHeight: 25,
                        textAlign: 'center'
                    }}>
                        Medesp es una clínica de fisioterapia fundada el 1 de febrero del 2019,
                        que a su corto trayecto ha podido ofrecer a la sociedad una opción seria y responsable
                        para tratar padecimientos físicos que requieren atención terapéutica
                    </Text>
                </View>

            </View>
            <View style={{
                marginTop: 35,
                backgroundColor: '#D9D9D9',
                borderWidth: 1,
                borderRadius: 16,
                height: Platform.OS === 'ios' ? '40%' : '50%'
            }}>
                <View style={{
                    padding: 10,
                }} >
                    <Text style={{
                        textAlign: 'center',
                        fontWeight: 'bold',
                        fontSize: 30,
                    }}>Misión</Text>
                    <Text style={{
                        marginTop: 10,
                        lineHeight: 25,
                        textAlign: 'center',

                    }}>
                        “Nuestra misión como centro de rehabilitación es otorgar la mayor calidad
                        en cada tratamiento para brindar un servicio de excelencia, profesional y de
                        vanguardia que les permita a nuestros pacientes la mejor y mas pronta recuperación”
                    </Text>
                </View>

            </View>
        </View >
    )
}

export default HomeScreen