import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useExpedientePaciente } from '@/hooks/useExpedientePaciente';
import { useFullUserData } from '@/hooks/useFullUserData';

import { Button } from '@/components/ui/Button';
import {
  Card,
  CardBody,
  CardContainer,
  CardContent,
  CardFooter,
  CardHeader,
  CardIcon,
} from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { TextArea } from '@/components/ui/TextArea';

export default function ExpedienteHome() {
  const { userId, firstName, lastName } = useFullUserData();

  const {
    loading,
    saving,
    expediente,
    catalogoAlergias,
    idsSeleccionados,
    crearExpediente,
    guardarDatos,
    guardarAlergias,
  } = useExpedientePaciente(userId);

  // Inputs controlados
  const [peso, setPeso] = useState('');
  const [estatura, setEstatura] = useState('');
  const [notas, setNotas] = useState('');

  // Selección de alergias (chips)
  const [sel, setSel] = useState<Set<number>>(new Set());

  useEffect(() => {
    if (expediente) {
      setPeso(expediente.peso_kg != null ? String(expediente.peso_kg) : '');
      setEstatura(expediente.estatura_cm != null ? String(expediente.estatura_cm) : '');
      setNotas(expediente.notas ?? '');
    } else {
      setPeso('');
      setEstatura('');
      setNotas('');
    }
  }, [expediente]);

  useEffect(() => {
    setSel(new Set(idsSeleccionados));
  }, [idsSeleccionados]);

  const toggle = (id: number) => {
    setSel(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  async function onCrear() {
    await crearExpediente();
  }

  async function onGuardarDatos() {
    const p = peso.trim() === '' ? null : Number(peso);
    const e = estatura.trim() === '' ? null : Number(estatura);

    if (p != null && (isNaN(p) || p < 0 || p > 500)) {
      return; // UX mínima; ya lo pulimos luego con helperText
    }
    if (e != null && (isNaN(e) || e < 0 || e > 300)) {
      return;
    }

    await guardarDatos({ peso_kg: p, estatura_cm: e, notas });
  }

  async function onGuardarAlergias() {
    await guardarAlergias([...sel]);
  }

  const nombreCompleto = useMemo(
    () =>
      `${firstName ?? ''} ${lastName ?? ''}`.trim() || 'Mi expediente',
    [firstName, lastName]
  );

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: 20,
          paddingBottom: Platform.OS === 'ios' ? 40 : 24,
          gap: 16,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header card */}
        <Card>
          <CardContainer
            stylesContainer={[
              styles.card,
              { minHeight: undefined, alignItems: 'flex-start', gap: 12 },
            ]}
          >
            <CardIcon name="file-badge" size={28} />
            <CardBody>
              <CardHeader>{nombreCompleto}</CardHeader>
              <CardContent>
                <Text>
                  {expediente
                    ? 'Edita tu expediente: datos generales y alergias.'
                    : `Hola ${firstName} aún no tienes expediente. Créalo para registrar tus alergias y datos de salud. Gracias a esto haras que te conozcamos mejor y tus consultas sean mas rapidas y efectivas
                    `}
                </Text>
              </CardContent>
              <CardFooter>
                {expediente
                  ? `Creado el ${new Date(expediente.added_at).toLocaleDateString()}`
                  : '—'}
              </CardFooter>
            </CardBody>
          </CardContainer>
        </Card>

        {/* Estado de carga */}
        {loading && (
          <View style={styles.state}>
            <ActivityIndicator size="large" color="#07D0F8" />
            <Text style={{ color: '#4B5563' }}>Cargando…</Text>
          </View>
        )}

        {/* CTA crear expediente */}
        {!loading && !expediente && (
          <View style={styles.panel}>
            <Text style={styles.panelTitle}>Crear expediente</Text>
            <Text style={styles.panelText}>
              Al crearlo podrás seleccionar tus alergias del catálogo y agregar datos básicos.
            </Text>

            <Button
              text={saving ? 'CREANDO…' : 'CREAR EXPEDIENTE'}
              onPress={onCrear}
              disabled={saving}
              iconName="add"
              color="#111827"
              stylesButton={{ marginTop: 8 }}
            />
          </View>
        )}

        {/* Datos + Alergias */}
        {!loading && expediente && (
          <>
            {/* Datos */}
            <View style={styles.panel}>
              <Text style={styles.panelTitle}>Datos generales</Text>

              <View style={{ gap: 12, marginTop: 8 }}>
                <Input
                  label="Peso (kg)"
                  value={peso}
                  onChangeText={setPeso}
                  keyboardType="decimal-pad"
                />
                <Input
                  label="Estatura (cm)"
                  value={estatura}
                  onChangeText={setEstatura}
                  keyboardType="number-pad"
                />
                <TextArea
                  label="Notas / Observaciones"
                  value={notas}
                  onChangeText={setNotas}
                  textAreaHeight={120}
                />
              </View>

              <Button
                text={saving ? 'GUARDANDO…' : 'GUARDAR DATOS'}
                onPress={onGuardarDatos}
                disabled={saving}
                color="#111827"
                stylesButton={{ marginTop: 12 }}
              />
            </View>

            {/* Alergias */}
            <View style={styles.panel}>
              <Text style={styles.panelTitle}>Alergias</Text>
              {catalogoAlergias.length === 0 ? (
                <Text style={styles.muted}>No hay catálogo de alergias disponible.</Text>
              ) : (
                <View style={styles.tagsWrap}>
                  {catalogoAlergias.map((a) => {
                    const active = sel.has(a.id_alergias);
                    return (
                      <Pressable
                        key={a.id_alergias}
                        onPress={() => toggle(a.id_alergias)}
                        style={[styles.tag, active && styles.tagActive]}
                      >
                        <Text style={[styles.tagText, active && styles.tagTextActive]}>
                          {a.name}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              )}

              <Button
                text={saving ? 'GUARDANDO…' : 'GUARDAR ALERGIAS'}
                onPress={onGuardarAlergias}
                disabled={saving}
                iconName="check"
                color="#111827"
                stylesButton={{ marginTop: 12 }}
              />
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
    height: 120
  },

  state: {
    alignItems: 'center',
    gap: 8,
    paddingVertical: 20,
  },

  panel: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.06)',
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  panelTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0A0A0A',
  },
  panelText: {
    marginTop: 4,
    color: '#4B5563',
  },
  muted: {
    color: '#6B7280',
    marginTop: 6,
  },

  tagsWrap: {
    marginTop: 10,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    backgroundColor: '#F3F4F6',
  },
  tagActive: {
    borderColor: '#07D0F8',
    backgroundColor: '#CFF5FF',
  },
  tagText: {
    fontWeight: '700',
    color: '#111827',
  },
  tagTextActive: {
    color: '#0A0A0A',
  },
});
