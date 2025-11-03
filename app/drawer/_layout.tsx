// app/(app)/_layout.tsx
import CustomDrawer from '@/components/drawer/CustomDrawer';
import { useFullUserData } from '@/hooks/useFullUserData';
import { Ionicons } from '@expo/vector-icons';
import { DrawerToggleButton } from '@react-navigation/drawer';
import { Drawer } from 'expo-router/drawer';

const DrawerLayout = () => {
    const { roleId } = useFullUserData();

    return (
        <Drawer
            initialRouteName="index"
            drawerContent={CustomDrawer}
            screenOptions={{
                overlayColor: 'rgba(0,0,0,0.4)',
                drawerInactiveTintColor: 'black',
                headerShadowVisible: false,
                drawerStyle: {
                    backgroundColor: '#F4F4F5',
                },
                sceneStyle: {
                    backgroundColor: 'white',
                },
                headerLeft: () => (
                    <DrawerToggleButton tintColor="black" />
                ),
                headerStyle: {
                    backgroundColor: '#F4F4F5',
                },
                headerTitleStyle: {
                    color: 'black',
                    fontSize: 25,
                },
            }}
        >
            <Drawer.Screen
                name="index"
                options={{
                    drawerLabel: 'Inicio',
                    title: 'Inicio',
                    drawerIcon: ({ color, size }) => (
                        <Ionicons name="home-outline" color={color} size={size} />
                    ),
                }}
            />

            <Drawer.Screen
                name="servicios/index"
                options={{
                    drawerLabel: 'Servicios',
                    title: 'Servicios',
                    drawerIcon: ({ color, size }) => (
                        <Ionicons name="accessibility-outline" color={color} size={size} />
                    ),
                }}
            />

            <Drawer.Screen
                name="expediente/index"
                options={{
                    drawerLabel: 'Expediente',
                    title: 'Expediente',
                    drawerIcon: ({ color, size }) => (
                        <Ionicons name="reader-outline" color={color} size={size} />
                    ),
                    drawerItemStyle:
                        roleId === 2 || roleId === 3 ? { display: 'none' } : undefined,
                }}
            />

            <Drawer.Screen
                name="citas/index"
                options={{
                    drawerLabel: 'Citas',
                    title: 'Citas',
                    drawerIcon: ({ color, size }) => (
                        <Ionicons name="calendar-clear-outline" color={color} size={size} />
                    ),
                    drawerItemStyle:
                        roleId === 2 || roleId === 3 ? { display: 'none' } : undefined,
                }}
            />

            <Drawer.Screen
                name="citasManagment/index"
                options={{
                    drawerLabel: 'Gestionar Citas',
                    title: 'Citas',
                    drawerIcon: ({ color, size }) => (
                        <Ionicons name="calendar-clear-outline" color={color} size={size} />
                    ),
                    drawerItemStyle:
                        roleId === 1 || roleId === 3 ? { display: 'none' } : undefined,
                }}
            />

            <Drawer.Screen
                name="managment/index"
                options={{
                    drawerLabel: 'Panel de Administrador',
                    title: 'Panel Administrador',
                    drawerIcon: ({ color, size }) => (
                        <Ionicons name="shield-checkmark-outline" color={color} size={size} />
                    ),
                    drawerItemStyle:
                        roleId === 1 || roleId === 2 ? { display: 'none' } : undefined,
                }}
            />
            <Drawer.Screen
                name="profile/index"
                options={{
                    drawerLabel: 'Perfil',
                    title: 'Perfil',
                    drawerIcon: ({ color, size }) => (
                        <Ionicons name="person-outline" color={color} size={size} />
                    ),
                }}
            />
        </Drawer>
    );
};

export default DrawerLayout;
