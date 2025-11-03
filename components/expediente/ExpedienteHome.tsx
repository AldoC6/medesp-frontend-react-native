import { supabase } from '@/lib/supabase';
import React, { useEffect, useState } from 'react';
import { Alert, Button, Pressable, Text, View } from 'react-native';
import { TextInput } from 'react-native-gesture-handler';
import { SafeAreaView } from 'react-native-safe-area-context';

interface Expediente {
  id_expedientes: number;
  user_id: string;
  added_at: string;
  valor: string;
  etiqueta: string;
}

export default function ExpedienteHome() {
  const [expedientes, setExpedientes] = useState<Expediente[]>([]);
  const [nuevaAlergia, setNuevaAlergia] = useState('');
  const [cargando, setCargando] = useState(false);
  const [mostrarLista, setMostrarLista] = useState(false);

  useEffect(() => {
    const fetchExpedientes = async () => {
      const { data, error } = await supabase
        .from('expedientes')
        .select('*');

      if (error) console.error(error);
      else setExpedientes(data || []);
    };

    fetchExpedientes();
  }, []);

    const agregarAlergia = async () => {
    if (!nuevaAlergia.trim()) {
      Alert.alert('Error', 'Por favor escribe una alergia antes de agregarla');
      return;
    }
  };

  return (
    <SafeAreaView>
      <View style={{ padding: 20 }}>
      
        <View>
          <Text style={{ fontSize: 25, fontWeight: 'bold', paddingTop: 20, paddingBottom: 20 }}>
            Citas anteriores
          </Text>
        </View> 

        <Pressable 
        onPress={() => setMostrarLista(!mostrarLista)}
        style = {{ 
          backgroundColor: "#CCC",
          borderRadius: 15,
          padding: 20,
          alignItems: 'center',
          marginBottom: 30,
        }}
        >
          <Text style={{ fontSize: 18, fontWeight: 'medium' }}>
            Lista de citas {mostrarLista}
          </Text>
        </Pressable>
        
        {mostrarLista && (
          <View style={{marginBottom: 20}}>
            {expedientes.length === 0 ?(
              <Text style ={{textAlign: 'center', color: '#777'}}>
                No hay expedientes registrados
              </Text>
            ) : (
              expedientes.map((exp) => (
                <View
                  key={exp.id_expedientes}
                  style={{
                    alignSelf: 'center',
                    backgroundColor: '#d4d4d4',
                    borderRadius: 10,
                    width: '80%',
                    marginBottom: 10,
                    padding: 10,
                }}
              >
                <Text style={{ fontSize: 20, fontWeight: 'bold' }}>
                  ID expediente: {exp.id_expedientes}
                </Text>
                <Text style={{ fontSize: 15, textAlign: 'right' }}>
                  Fecha: {new Date(exp.added_at).toLocaleDateString()}
                </Text>
              </View>
            ))
            )}
          </View>
          
        )}


        <View style={{marginTop: 20}}>
          <Text style={{fontSize: 25, fontWeight: 'bold', marginBottom: 20}}>Agregar nueva alergia</Text>
          <TextInput
          placeholder='Escribe el nombre de la alergia'
          value={nuevaAlergia}
          onChangeText={setNuevaAlergia}
          style={{ fontSize: 17, fontWeight: 'medium',borderColor: "#CCC", borderRadius: 10, paddingHorizontal: 20 , marginBottom: 30, backgroundColor: "#CCC"}}
          />
          <Button
          title={cargando ? 'Agregando alergia...': 'Agregar alergia'} onPress={agregarAlergia} disabled={cargando}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

