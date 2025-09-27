import { useRouter } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { Text, TouchableOpacity, View } from 'react-native';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

type FormData = {
    username: string;
    first_name: string;
    last_name: string;
    password: string;
    email: string;
    phone_number: string;
};

export const FormRegister = () => {
    const router = useRouter();
    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<FormData>();

    const onSubmit = (data: FormData) => {
        router.push('/(tabs)/explore')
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

                }}>Registrate</Text>
            </View>

            <Controller
                control={control}
                name="username"
                rules={{ required: true }}
                render={({ field: { onChange, onBlur, value } }) => (
                    <Input
                        stylesInput={{
                            backgroundColor: 'white',
                        }}
                        value={value}
                        onBlur={onBlur}
                        placeholder="Usuario"
                        keyboardType="default"
                        onChangeText={onChange}
                    />
                )}
            />
            {errors.username && (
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
            <Controller
                control={control}
                name="first_name"
                rules={{ required: true }}
                render={({ field: { onChange, onBlur, value } }) => (
                    <Input
                        stylesInput={{
                            backgroundColor: 'white',
                        }}
                        value={value}
                        onBlur={onBlur}
                        placeholder="Nombre"
                        keyboardType="default"
                        onChangeText={onChange}
                    />
                )}
            />
            {errors.first_name && (
                <Text style={{ color: 'red' }}>Nombre es requerido</Text>
            )}
            <Controller
                control={control}
                name="last_name"
                rules={{ required: true }}
                render={({ field: { onChange, onBlur, value } }) => (
                    <Input
                        stylesInput={{
                            backgroundColor: 'white',
                        }}
                        value={value}
                        onBlur={onBlur}
                        placeholder="Apellido"
                        keyboardType="default"
                        onChangeText={onChange}
                    />
                )}
            />
            {errors.last_name && (
                <Text style={{ color: 'red' }}>Apellido es requerido</Text>
            )}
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
                        placeholder="Correo"
                        keyboardType="default"
                        onChangeText={onChange}
                    />
                )}
            />
            {errors.email && (
                <Text style={{ color: 'red' }}>Correo es requerido</Text>
            )}
            <Controller
                control={control}
                name="phone_number"
                rules={{ required: true }}
                render={({ field: { onChange, onBlur, value } }) => (
                    <Input
                        stylesInput={{
                            backgroundColor: 'white',
                        }}
                        value={value}
                        onBlur={onBlur}
                        placeholder="Número de teléfono"
                        keyboardType="default"
                        onChangeText={onChange}
                    />
                )}
            />
            {errors.phone_number && (
                <Text style={{ color: 'red' }}>Número de Teléfono es requerido</Text>
            )}
            <Button
                text="Registrarse"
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
                onPress={() => router.push('/')}
            >
                <Text style={{
                    fontWeight: 'bold',
                    color: 'black'
                }}>¿Tienes cuenta? Inicia Sesión aqui</Text>
            </TouchableOpacity>
        </View>
    );
};