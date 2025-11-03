// src/components/profile/ProfileHome.tsx
import { useFullUserData } from '@/hooks/useFullUserData'
import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import React, { useMemo } from 'react'
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native'

const ROLE_MAP: Record<number, { label: string; tint: string; bg: string }> = {
  1: { label: 'Paciente', tint: '#0E7490', bg: 'rgba(14,116,144,0.12)' },
  2: { label: 'Empleado', tint: '#7C3AED', bg: 'rgba(124,58,237,0.12)' },
  3: { label: 'Administrador', tint: '#16A34A', bg: 'rgba(22,163,74,0.12)' },
}

export default function ProfileHome() {
  const router = useRouter()
  const { firstName, lastName, username, phoneNumber, roleId, loading, error, refresh } = useFullUserData()

  const fullName = useMemo(() => {
    const fn = firstName?.trim() ?? ''
    const ln = lastName?.trim() ?? ''
    const joined = [fn, ln].filter(Boolean).join(' ')
    return joined || username || 'Usuario'
  }, [firstName, lastName, username])

  const roleInfo = roleId ? ROLE_MAP[roleId] : undefined
  const initials = useMemo(() => {
    const a = (firstName?.[0] ?? '').toUpperCase()
    const b = (lastName?.[0] ?? '').toUpperCase()
    return (a + b) || '👤'
  }, [firstName, lastName])

  if (loading) {
    return (
      <View style={[styles.card, { alignItems: 'center', justifyContent: 'center', paddingVertical: 40 }]}>
        <ActivityIndicator />
        <Text style={{ marginTop: 8, color: '#6C6C6C' }}>Cargando perfil…</Text>
      </View>
    )
  }

  if (error) {
    return (
      <View style={[styles.card, { padding: 20 }]}>
        <Text style={{ color: '#b91c1c', fontWeight: '700', marginBottom: 8 }}>No se pudo cargar tu perfil</Text>
        <Text style={{ color: '#6C6C6C', marginBottom: 12 }}>{error}</Text>
        <Pressable onPress={refresh} style={[styles.button, { backgroundColor: '#0EA5E9' }]}>
          <Ionicons name="refresh" size={16} color="#fff" />
          <Text style={styles.buttonText}>Reintentar</Text>
        </Pressable>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      {/* Card de información */}
      <View style={styles.card}>
        <View style={styles.cardBody}>
          <View style={styles.avatarCircle}>
            <Text style={styles.initials}>{initials}</Text>
          </View>

          <View style={styles.infoContainer}>
            <Text style={styles.userName}>{fullName}</Text>

            {roleInfo && (
              <View style={[styles.rolePill, { backgroundColor: roleInfo.bg }]}>
                <Ionicons name="shield-checkmark-outline" size={14} color={roleInfo.tint} />
                <Text style={[styles.roleText, { color: roleInfo.tint }]}>{roleInfo.label}</Text>
              </View>
            )}

            {phoneNumber ? (
              <>
                <Text style={styles.muted}>Número de teléfono</Text>
                <Text style={styles.phone}>{phoneNumber}</Text>
              </>
            ) : (
              <Text style={styles.muted}>Sin número registrado</Text>
            )}

            {username && <Text style={styles.username}>@{username}</Text>}
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Acciones rápidas</Text>
        <View style={styles.grid}>
          {(!roleId || roleId === 1) && (
            <>
              <Action onPress={() => router.push('/drawer/citas')} icon="time-outline" label="Mis citas" />
              <Action onPress={() => router.push('/drawer/expediente')} icon="folder-open-outline" label="Mis expedientes" />
            </>
          )}

          {roleId === 2 && (
            <>
              <Action onPress={() => router.push('/drawer/citasManagment')} icon="settings-outline" label="Gestionar citas" />
              <Action onPress={() => router.push('/drawer/servicios')} icon="briefcase-outline" label="Servicios" />
            </>
          )}

          {roleId === 3 && (
            <>
              <Action onPress={() => router.push('/drawer/managment')} icon="construct-outline" label="Panel Administrador" />
              <Action onPress={() => router.push('/usuarios')} icon="people-outline" label="Gestionar Usuarios" />
              <Action onPress={() => router.push('/servicios')} icon="medkit-outline" label="Gestionar Servicios" />
              <Action onPress={() => router.push('/drawer/servicios')} icon="calendar-number-outline" label="Servicios Disponibles" />
            </>
          )}
        </View>
      </View>
    </View>
  )
}

function Action({
  icon,
  label,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap
  label: string
  onPress: () => void
}) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.actionCard, pressed && { opacity: 0.7 }]}>
      <View style={styles.actionIconWrap}>
        <Ionicons name={icon} size={20} color="#0A0A0A" />
      </View>
      <Text style={styles.actionLabel}>{label}</Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 24,
    paddingHorizontal: 16,
    flex: 1,
  },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.06)',
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  cardBody: {
    alignItems: 'center',
    paddingVertical: 28,
    paddingHorizontal: 16,
  },
  avatarCircle: {
    height: 112,
    width: 112,
    borderRadius: 56,
    backgroundColor: '#F3FAFF',
    borderWidth: 1,
    borderColor: '#07D0F8',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  initials: {
    fontSize: 36,
    fontWeight: '800',
    color: '#0A0A0A',
  },
  infoContainer: {
    alignItems: 'center',
  },
  userName: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0A0A0A',
    textAlign: 'center',
  },
  rolePill: {
    marginTop: 8,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
    flexDirection: 'row',
    gap: 6,
    alignItems: 'center',
  },
  roleText: {
    fontSize: 13,
    fontWeight: '700',
  },
  muted: {
    fontSize: 13,
    color: '#6C6C6C',
    marginTop: 10,
  },
  phone: {
    fontSize: 16,
    color: '#07D0F8',
    fontWeight: '700',
    marginTop: 2,
  },
  username: {
    marginTop: 6,
    fontSize: 13,
    color: '#6C6C6C',
  },
  section: {
    marginTop: 18,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0A0A0A',
    marginBottom: 10,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionCard: {
    width: '47.5%',
    backgroundColor: '#fff',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.06)',
    padding: 14,
  },
  actionIconWrap: {
    height: 34,
    width: 34,
    borderRadius: 10,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  actionLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0A0A0A',
  },
  button: {
    alignSelf: 'flex-start',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    flexDirection: 'row',
    gap: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
})
