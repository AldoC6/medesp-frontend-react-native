import CustomDrawer from '@/components/drawer/CustomDrawer';
import { Ionicons } from '@expo/vector-icons';
import { DrawerToggleButton } from '@react-navigation/drawer';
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
                    headerLeft: ({ tintColor }) => (
                        <DrawerToggleButton
                            tintColor='black'


                        />
                    ),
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
                        headerTransparent: false,
                        headerTitleStyle: {
                            color: 'black',
                            fontSize: 25
                        },
                        headerStyle: {
                            backgroundColor: '#D9D9D9'
                        }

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
                        headerTransparent: false,
                        headerTitleStyle: {
                            color: 'black',
                            fontSize: 25
                        },
                        headerStyle: {
                            backgroundColor: '#D9D9D9'
                        }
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
                        headerTransparent: false,
                        headerTitleStyle: {
                            color: 'black',
                            fontSize: 25
                        },
                        headerStyle: {
                            backgroundColor: '#D9D9D9'
                        }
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
                        headerTransparent: false,
                        headerTitleStyle: {
                            color: 'black',
                            fontSize: 25
                        },
                        headerStyle: {
                            backgroundColor: '#D9D9D9'
                        }
                    }}
                />
            </Drawer>
        )
    };
};

export default DrawerLayout