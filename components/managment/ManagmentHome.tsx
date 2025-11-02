// components/managment/ManagmentHome.tsx
import { router } from 'expo-router';
import React from 'react';
import { View } from 'react-native';
import { Button } from '../ui/Button';

const ManagmentHome = () => {
    return (
        <View style={{ padding: 16, gap: 12 }}>
            <Button
                text="Usuarios"
                onPress={() => router.push('/usuarios')}
            />
            <Button
                text="Servicios"
                onPress={() => router.push('/servicios')}
            />
        </View>
    );
};

export default ManagmentHome;
