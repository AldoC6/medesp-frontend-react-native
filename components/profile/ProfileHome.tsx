import { useFullUserData } from '@/hooks/useFullUserData';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const ProfileScreen = () => {
    const { firstName, phoneNumber, lastName} = useFullUserData();

    return (
        
     <View style={styles.card}>
       <View style={styles.cardBody}>
         <View style={styles.avatarCircle}>
           <Ionicons name="person-outline" size={90} color="#0A0A0A" />
         </View>

         <View style={styles.infoContainer}>
           <Text style={styles.userName}>
             {firstName}{lastName}
           </Text>
           <Text style={styles.phoneLabel}>Número de teléfono</Text>
           <Text style={styles.phoneNumber}>{phoneNumber}</Text>
         </View>
       </View>
     </View>
        
    );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    marginTop: 40,
    marginHorizontal: 20,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  cardBody: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  avatarCircle: {
    height: 120,
    width: 120,
    borderRadius: 60,
    backgroundColor: '#F3FAFF',
    borderWidth: 1,
    borderColor: '#07D0F8',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  infoContainer: {
    alignItems: 'center',
  },
  userName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0A0A0A',
    textAlign: 'center',
  },
  phoneLabel: {
    fontSize: 14,
    color: '#6C6C6C',
    marginTop: 8,
  },
  phoneNumber: {
    fontSize: 18,
    color: '#07D0F8',
    fontWeight: '600',
    marginTop: 4,
  },
});

export default ProfileScreen;