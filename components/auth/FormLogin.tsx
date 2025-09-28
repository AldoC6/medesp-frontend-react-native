import { supabase } from '@/lib/supabase';
import { useRouter } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { Alert, Text, TouchableOpacity, View } from 'react-native';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

type FormData = {
    email: string;
    password: string;
};

export const FormLogin = () => {
    const router = useRouter();
    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<FormData>();

    const onSubmit = async (data: FormData) => {
        const { error: loginError } = await supabase.auth.signInWithPassword({
            email: data.email,
            password: data.password
        });

        if (loginError) {
            Alert.alert(
                "Usuario no encontrado, verifique sus credenciales"
            );
        };

    };
    return (

        <View
            style={{
                gap: 20,
                width: 340,
                display: 'flex',
                flexDirection: 'column',

            }}
        >
            <View style={{
                padding: 50
            }}>
                <Text style={{
                    fontSize: 40,
                    textAlign: 'center',
                    fontWeight: '600'

                }}>Iniciar Sesión</Text>
            </View>

            <Controller
                control={control}
                name="email"
                rules={{ required: true }}
                render={({ field: { onChange, onBlur, value } }) => (
                    <Input
                        stylesInput={{
                            backgroundColor: 'white',
                        }}
                        value={value}
                        onBlur={onBlur}
                        placeholder="Correo Electronico"
                        keyboardType="default"
                        onChangeText={onChange}
                    />
                )}
            />
            {errors.email && (
                <Text style={{ color: 'red' }}>Usuario es requerido</Text>
            )}
            <Controller
                control={control}
                name="password"
                rules={{ required: true }}
                render={({ field: { onChange, onBlur, value } }) => (
                    <Input
                        stylesInput={{
                            backgroundColor: 'white',
                        }}
                        value={value}
                        onBlur={onBlur}
                        secureText={true}
                        keyboardType="default"
                        placeholder="Contraseña"
                        onChangeText={onChange}
                    />
                )}
            />
            {errors.password && (
                <Text style={{ color: 'red' }}>Contraseña es requerida</Text>
            )}
            <Button
                text="Ingresar"
                stylesButton={{
                    alignItems: 'center',
                    backgroundColor: '#07D0F8',
                    justifyContent: 'center',
                }}
                stylesText={{
                    fontWeight: 'bold',
                    color: 'black'
                }}
                onPress={handleSubmit(onSubmit)}
            />
            {/* <Button
                text=" ¿No tienes cuenta? Registrate aqui"
                stylesButton={{
                    alignItems: 'center',
                    backgroundColor: 'transparent',
                    justifyContent: 'center',
                }}
                stylesText={{
                    fontWeight: 'bold',
                    color: 'black'
                }}
                onPress={handleSubmit(unRegister)}
            /> */}

            <TouchableOpacity style={{
                alignItems: 'center',
                backgroundColor: 'transparent',
                justifyContent: 'center',
            }}
                onPress={() => router.push('/(auth)/signUp')}
            >
                <Text style={{
                    fontWeight: 'bold',
                    color: 'black'
                }}>¿No tienes cuenta? Registrate aqui</Text>
            </TouchableOpacity>
        </View>
    );
};