import AuthProvider from '@/provider/AuthProvider';
import { RefreshProvider } from '@/provider/RefreshProvider';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function RootLayout() {
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  if (!loaded) return null;

  return (
    <AuthProvider>
      <RefreshProvider>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <Stack
            screenOptions={{
              headerBackTitle: 'Regresar',
              headerStyle: { backgroundColor: '#D9D9D9' },
              headerTitleStyle: { color: 'black', fontSize: 20, fontWeight: '600' },
              headerTintColor: 'black', // color de la flecha back
            }}
          >
            {/* Esta es la app principal con drawer */}
            <Stack.Screen
              name="drawer"
              options={{
                headerShown: false, // el Drawer ya pinta su propio header
              }}
            />

            <Stack.Screen
              name="(auth)/signIn/index"
              options={{
                headerShown: false
              }}
            />
            <Stack.Screen
              name="(auth)/signUp/index"
              options={{
                headerShown: false
              }}
            />

            {/* Estas ya NO están dentro del Drawer, y sí tendrán flecha de regreso */}
            <Stack.Screen
              name="usuarios/index"
              options={{
                title: 'Lista Usuarios',
              }}
            />

            <Stack.Screen
              name="servicios/index"
              options={{
                title: 'Lista Servicios',
              }}
            />
            <Stack.Screen
              name="expediente-peek/[userId]"
              options={{
                title: 'Informacion del Paciente',
              }}
            />
            <Stack.Screen
              name="alergias/index"
              options={{
                title: 'Lista de Alergias',
              }}
            />
          </Stack>
        </GestureHandlerRootView>
      </RefreshProvider>
    </AuthProvider>
  );
}
