import React from 'react';
import { View } from 'react-native';

import { ScrollView } from 'react-native-gesture-handler';
import { ThemedText } from '../themed-text';
import { ThemedView } from '../themed-view';
import { Collapsible } from '../ui/collapsible';



const ServiciosHome = () => {
    return (
        <ScrollView>
            <View style={{ flex: 1, padding: 25, marginTop: 25 }}>
                <ThemedView style={{
                    gap: 8,
                    backgroundColor: '#D9D9D9',
                    borderWidth: 2,
                    borderRadius: 10,
                    padding: 10
                }}>
                    <ThemedText
                        type="title"
                        style={{
                            textAlign: 'center',
                            color: 'black',
                        }}>
                        Servicios Disponibles
                    </ThemedText>
                </ThemedView>
                <View style={{
                    marginTop: 20
                }}>
                    <Collapsible

                        title="Lesiones Deportivas">
                        <ThemedText
                            style={{
                                color: 'black',
                                lineHeight: 30
                            }}
                        >
                            Atendemos y tratamos lesiones derivadas de la práctica deportiva,
                            como esguinces, desgarres, tendinitis y fracturas. Nuestro objetivo es
                            ayudarte a recuperar tu movilidad y rendimiento físico de manera segura,
                            mediante diagnóstico especializado, terapias personalizadas y programas de
                            rehabilitación adaptados a cada paciente.
                        </ThemedText>
                    </Collapsible>
                    <Collapsible title="Lesiones Neurológicas">
                        <ThemedText style={{
                            color: 'black',
                            lineHeight: 30
                        }}>
                            Brindamos terapias enfocadas en la rehabilitación de personas con
                            enfermedades o daños en el sistema nervioso, como parálisis facial,
                            accidentes cerebrovasculares o neuropatías. Nuestros tratamientos buscan
                            mejorar el control motor, la coordinación y la calidad de vida del paciente
                            a través de ejercicios guiados y técnicas de estimulación neuromuscular.
                        </ThemedText>
                    </Collapsible>
                    <Collapsible title="Dolor de rodilla">
                        <ThemedText style={{
                            color: 'black',
                            lineHeight: 30
                        }}>
                            Tratamos dolores en la articulación de la rodilla ocasionados por lesiones,
                            desgaste articular o inflamaciones. A través de ejercicios terapéuticos,
                            electroestimulación y masajes específicos, ayudamos a reducir la inflamación
                            y recuperar la estabilidad y movilidad articular.
                        </ThemedText>
                    </Collapsible>
                    <Collapsible title="Dolor de hombro">
                        <ThemedText style={{
                            color: 'black',
                            lineHeight: 30
                        }}>
                            Ofrecemos tratamientos personalizados para aliviar el dolor en hombros
                            causado por tendinitis, bursitis o lesiones musculares. Se emplean técnicas
                            de fisioterapia, fortalecimiento progresivo y estiramientos para recuperar
                            la movilidad y prevenir futuras molestias.
                        </ThemedText>
                    </Collapsible>
                    <Collapsible title="Dolor de espalda">
                        <ThemedText style={{
                            color: 'black',
                            lineHeight: 30
                        }}>
                            Contamos con terapias diseñadas para reducir el dolor lumbar, dorsal o
                            cervical producido por malas posturas, sobreesfuerzos o estrés. Se aplican
                            masajes terapéuticos, ejercicios de fortalecimiento y técnicas de corrección
                            postural que mejoran la salud de la columna y previenen recaídas.
                        </ThemedText>
                    </Collapsible>
                    <Collapsible title="Dolor de Cuello">
                        <ThemedText style={{
                            color: 'black',
                            lineHeight: 30
                        }}>
                            Nuestros especialistas tratan contracturas y rigidez cervical derivadas
                            del estrés o el uso prolongado de dispositivos electrónicos. Utilizamos
                            terapias manuales, ejercicios de movilidad y calor local para aliviar el
                            dolor y mejorar la flexibilidad del cuello.
                        </ThemedText>
                    </Collapsible>
                    <Collapsible title="Acondicionamiento">
                        <ThemedText style={{
                            color: 'black',
                            lineHeight: 30
                        }}>
                            Este servicio está dirigido a personas que desean mejorar su condición
                            física general, prevenir lesiones y mantener un estilo de vida saludable.
                            Incluye rutinas de fortalecimiento, estiramiento y control postural
                            adaptadas a las capacidades de cada usuario.
                        </ThemedText>
                    </Collapsible>
                    <Collapsible title="Masajes">
                        <ThemedText style={{
                            color: 'black',
                            lineHeight: 30
                        }}>
                            Ofrecemos masajes de relajación, descarga muscular y descontracturantes
                            enfocados en aliviar la tensión acumulada, reducir el estrés y favorecer la
                            circulación sanguínea. Ideales tanto para deportistas como para quienes
                            buscan bienestar físico y mental.
                        </ThemedText>
                    </Collapsible>
                </View>
            </View>
        </ScrollView>
    )
}

export default ServiciosHome

