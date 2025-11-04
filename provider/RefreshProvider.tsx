// src/provider/RefreshProvider.tsx
import { useFullUserData } from '@/hooks/useFullUserData';
import { supabase } from '@/lib/supabase';
import NetInfo from '@react-native-community/netinfo';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { AppState, AppStateStatus } from 'react-native';

type Ctx = {
    version: number;
    tick: () => void;
    isOnline: boolean;
    isSubscribed: boolean;
};

const RefreshContext = createContext<Ctx>({ version: 0, tick: () => { }, isOnline: true, isSubscribed: false });

export const RefreshProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { userId, roleId } = useFullUserData(); // 1 Paciente, 2 Empleado, 3 Admin
    const [version, setVersion] = useState(0);
    const [isOnline, setIsOnline] = useState(true);
    const [isSubscribed, setIsSubscribed] = useState(false);

    // debounce para no spamear renders
    const debounceTimer = useRef<NodeJS.Timeout | null>(null);
    const debouncedTick = useCallback(() => {
        if (debounceTimer.current) clearTimeout(debounceTimer.current);
        debounceTimer.current = setTimeout(() => setVersion(v => v + 1), 180);
    }, []);

    const tick = useCallback(() => setVersion(v => v + 1), []);

    // Guardamos el canal para limpieza
    const channelRef = useRef<ReturnType<typeof supabase.channel> | null>(null);

    // Helper filtros por usuario
    const isMine = useCallback(
        (payload: any) => {
            const row = payload?.new ?? payload?.old ?? payload ?? {};
            if (!userId) return false;
            switch (payload.table) {
                case 'citas':
                    return row.cliente_id === userId || row.empleado_id === userId || roleId === 3;
                case 'notifications':
                    return row.recipient_id === userId;
                case 'expedientes':
                    return row.user_id === userId || roleId === 3;
                case 'expediente_alergias':
                    // viene expediente_id -> hay que inferir por último expediente tocado; dejamos tick siempre y RLS protege lecturas
                    return true;
                case 'servicios':
                    return true; // catálogo global
                default:
                    return true;
            }
        },
        [userId, roleId]
    );

    // Suscripción Realtime (auth-aware + appstate-aware)
    const subscribe = useCallback(() => {
        if (!userId || !isOnline) return;

        // Limpia anterior
        if (channelRef.current) {
            supabase.removeChannel(channelRef.current);
            channelRef.current = null;
        }

        const ch = supabase
            .channel('refresh-bus')
            .on('postgres_changes', { event: '*', schema: 'public', table: 'citas' }, (p) => {
                if (isMine({ ...p, table: 'citas' })) debouncedTick();
            })
            .on('postgres_changes', { event: '*', schema: 'public', table: 'servicios' }, (p) => {
                if (isMine({ ...p, table: 'servicios' })) debouncedTick();
            })
            .on('postgres_changes', { event: '*', schema: 'public', table: 'notifications' }, (p) => {
                if (isMine({ ...p, table: 'notifications' })) debouncedTick();
            })
            .on('postgres_changes', { event: '*', schema: 'public', table: 'expedientes' }, (p) => {
                if (isMine({ ...p, table: 'expedientes' })) debouncedTick();
            })
            .on('postgres_changes', { event: '*', schema: 'public', table: 'expediente_alergias' }, (p) => {
                if (isMine({ ...p, table: 'expediente_alergias' })) debouncedTick();
            })
            .subscribe((status) => {
                setIsSubscribed(status === 'SUBSCRIBED');
            });

        channelRef.current = ch;
    }, [userId, isOnline, isMine, debouncedTick]);

    // Efecto: (re)subscribir cuando cambie usuario/online
    useEffect(() => {
        subscribe();
        // tick inicial para traer datos del nuevo usuario
        if (userId) tick();
        return () => {
            if (channelRef.current) {
                supabase.removeChannel(channelRef.current);
                channelRef.current = null;
            }
        };
    }, [subscribe]); // eslint-disable-line

    // AppState handling
    useEffect(() => {
        const onChange = (state: AppStateStatus) => {
            if (state === 'active') {
                subscribe();
                tick();
            }
            if (state === 'background') {
                if (channelRef.current) {
                    supabase.removeChannel(channelRef.current);
                    channelRef.current = null;
                    setIsSubscribed(false);
                }
            }
        };
        const sub = AppState.addEventListener('change', onChange);
        return () => sub.remove();
    }, [subscribe, tick]);

    // NetInfo
    useEffect(() => {
        const netSub = NetInfo.addEventListener((s) => {
            const online = !!s.isConnected && !!s.isInternetReachable;
            setIsOnline(online);
            if (online) {
                subscribe();
                tick();
            }
        });
        return () => netSub();
    }, [subscribe, tick]);

    const value = useMemo(() => ({ version, tick, isOnline, isSubscribed }), [version, tick, isOnline, isSubscribed]);

    return <RefreshContext.Provider value={value}>{children}</RefreshContext.Provider>;
};

export const useRefresh = () => useContext(RefreshContext);
