import { useFullUserData } from '@/hooks/useFullUserData';
import { supabase } from '@/lib/supabase';
import { Ionicons } from '@expo/vector-icons';
import { DrawerContentComponentProps, DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import React from 'react';
import { Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from '../ui/Button';


const CustomDrawer = (props: DrawerContentComponentProps) => {
    const insets = useSafeAreaInsets();

    const { firstName, lastName } = useFullUserData()

    const logout = () => supabase.auth.signOut();

    return (
        <DrawerContentScrollView
            {...props}
            scrollEnabled={false}
            contentContainerStyle={{ flex: 1, paddingTop: insets.top, paddingBottom: insets.bottom }}
        >
            <View style={{ flex: 1, justifyContent: 'space-between' }}>
                <View style={{ alignItems: 'center', paddingVertical: 16 }}>
                    <Ionicons name="person-outline" size={80} />
                    <Text style={{ paddingTop: 6 }}>{firstName} {lastName}</Text>
                </View>

                <View style={{ flex: 1, justifyContent: 'center', paddingHorizontal: 16 }}>
                    <View style={{ paddingVertical: 8 }}>
                        <DrawerItemList {...props} />
                    </View>
                </View>

                <View style={{ paddingHorizontal: 16 }}>
                    <Button
                        onPress={logout}
                        text='Cerrar Sesión'
                        stylesButton={{
                            marginTop: 25,
                            backgroundColor: '#07D0F8'
                        }}
                        stylesText={{
                            color: 'black',
                            fontSize: 20,
                            fontWeight: 'bold'
                        }}
                    />

                </View>
            </View>
        </DrawerContentScrollView>
    );
};

export default CustomDrawer;
