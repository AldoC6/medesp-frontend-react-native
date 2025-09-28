import CustomDrawer from '@/components/drawer/CustomDrawer';
import { Ionicons } from '@expo/vector-icons';
import { Drawer } from 'expo-router/drawer';

const DrawerLayout = () => {
    {
        return (
            <Drawer
                drawerContent={CustomDrawer}
                screenOptions={{
                    overlayColor: 'rgba(0,0,0,0.4)',
                    drawerInactiveTintColor: 'black', // Cambiar color si es necesario
                    headerShadowVisible: false,
                    drawerStyle: {
                        backgroundColor: '#D9D9D9'
                    },
                    sceneStyle: {
                        backgroundColor: 'white'
                    },
                }}
            >
                <Drawer.Screen
                    name="index"
                    options={{
                        drawerLabel: 'Inicio',
                        title: 'Inicio',
                        drawerIcon: ({ color, size }) => (
                            <Ionicons name='home-outline' color={color} size={size} />
                        ),
                    }}
                />
                <Drawer.Screen
                    name="servicios/index"
                    options={{
                        drawerLabel: 'Servicios',
                        title: 'Servicios',
                        drawerIcon: ({ color, size }) => (
                            <Ionicons name='accessibility-outline' color={color} size={size} />
                        ),
                    }}
                />
                <Drawer.Screen
                    name="expediente/index"
                    options={{
                        drawerLabel: 'Expediente',
                        title: 'Expediente',
                        drawerIcon: ({ color, size }) => (
                            <Ionicons name='reader-outline' color={color} size={size} />
                        ),
                    }}
                />
                <Drawer.Screen
                    name="citas/index" // This is the name of the page and must match the url from root
                    options={{
                        drawerLabel: 'Citas',
                        title: 'Citas',
                        drawerIcon: ({ color, size }) => (
                            <Ionicons name='calendar-clear-outline' color={color} size={size} />
                        ),
                    }}
                />
            </Drawer>
        )
    };
};

export default DrawerLayout