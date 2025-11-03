import { useFullUserData } from '@/hooks/useFullUserData';
import { supabase } from '@/lib/supabase';
import { Ionicons } from '@expo/vector-icons';
import {
    DrawerContentComponentProps,
    DrawerContentScrollView,
    DrawerItemList,
} from '@react-navigation/drawer';
import React, { useMemo } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from '../ui/Button';

const roleLabelById: Record<number, string> = {
    1: 'Paciente',
    2: 'Empleado',
    3: 'Administrador',
};

const CustomDrawer = (props: DrawerContentComponentProps) => {
    const insets = useSafeAreaInsets();
    const { firstName, lastName, roleId } = useFullUserData();

    const roleText = useMemo(() => {
        if (!roleId) return 'Sin rol';
        return roleLabelById[roleId] ?? `Rol #${roleId}`;
    }, [roleId]);

    const handleLogout = async () => {
        // opcional: cerrar el drawer antes de navegar
        props.navigation.closeDrawer?.();

        const { error } = await supabase.auth.signOut();

        if (error) {
            console.error('Error al cerrar sesión:', error.message);
            Alert.alert('Error', 'No se pudo cerrar sesión.');
            return;
        }

        // navegar al stack de auth
        // ajusta la ruta si tu login está en otra parte, ej: '/(auth)/login
    };

    return (
        <DrawerContentScrollView
            {...props}
            scrollEnabled={true}
            contentContainerStyle={[
                styles.container,
                { paddingTop: insets.top, paddingBottom: insets.bottom },
            ]}
        >
            {/* HEADER USUARIO */}
            <View style={styles.profileHeader}>
                <View style={styles.avatarWrapper}>
                    <View style={styles.avatarCircle}>
                        <Ionicons name="person-outline" size={40} color="#0A0A0A" />
                    </View>
                </View>

                <View style={styles.profileTextWrapper}>
                    <Text style={styles.profileName} numberOfLines={1}>
                        {firstName ?? '...'} {lastName ?? ''}
                    </Text>
                    <Text style={styles.profileRole} numberOfLines={1}>
                        {roleText}
                    </Text>
                </View>
            </View>

            {/* LISTA DE ITEMS DEL DRAWER */}
            <View style={styles.drawerSectionWrapper}>
                <View style={styles.drawerSectionCard}>
                    <DrawerItemList {...props} />
                </View>
            </View>

            {/* FOOTER / LOGOUT */}
            <View style={styles.footerWrapper}>
                <Button
                    onPress={handleLogout}
                    text="Cerrar sesión"
                    stylesButton={styles.logoutButton}
                    stylesText={styles.logoutText}
                />
            </View>
        </DrawerContentScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        backgroundColor: '#F4F4F5',
    },

    /***************
     * PROFILE HEADER
     ***************/
    profileHeader: {
        backgroundColor: '#07D0F8',
        paddingHorizontal: 16,
        paddingVertical: 24,
        borderBottomLeftRadius: 16,
        borderBottomRightRadius: 16,
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatarWrapper: {
        marginRight: 12,
    },
    avatarCircle: {
        height: 60,
        width: 60,
        borderRadius: 30,
        backgroundColor: 'rgba(255,255,255,0.8)',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.1)',
    },
    profileTextWrapper: {
        flex: 1,
    },
    profileName: {
        fontSize: 18,
        fontWeight: '600',
        color: '#0A0A0A',
    },
    profileRole: {
        marginTop: 2,
        fontSize: 14,
        fontWeight: '400',
        color: '#1F1F1F',
        opacity: 0.8,
    },

    /***************
     * DRAWER SECTION
     ***************/
    drawerSectionWrapper: {
        paddingHorizontal: 16,
        paddingTop: 24,
        flexGrow: 1,
    },
    drawerSectionCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        paddingVertical: 4,
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 4 },
        elevation: 3,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.05)',
        overflow: 'hidden',
    },

    /***************
     * FOOTER
     ***************/
    footerWrapper: {
        marginTop: 32,
        paddingHorizontal: 16,
        paddingBottom: 16,
        gap: 12,
    },
    logoutButton: {
        backgroundColor: '#0A0A0A',
        borderRadius: 12,
        paddingVertical: 14,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOpacity: 0.12,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 4 },
        elevation: 4,
    },
    logoutText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
        textAlign: 'center',
    },
});

export default CustomDrawer;
