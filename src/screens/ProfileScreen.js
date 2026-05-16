import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../utils/colors';
import { useAuth } from '../context/AuthContext';
import { logout } from '../services/authService';
import { subscribeProfile } from '../services/firestoreService';

export default function ProfileScreen() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    if (!user) return;
    const unsub = subscribeProfile(user.uid, setProfile);
    return () => unsub && unsub();
  }, [user]);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (e) {
      Alert.alert('Ошибка', e?.message || 'Не удалось выйти');
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.container}>
        <Text style={styles.header}>Профиль</Text>

        <View style={styles.card}>
          <Text style={styles.label}>Никнейм</Text>
          <Text style={styles.nickname}>
            {profile?.nickname || user?.displayName || '—'}
          </Text>
        </View>

        <View style={{ flex: 1 }} />

        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Text style={styles.logoutText}>Выйти</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  container: { flex: 1, padding: 16 },
  header: {
    color: COLORS.black,
    fontSize: 28,
    fontWeight: '900',
    marginBottom: 16,
  },
  card: {
    borderWidth: 1,
    borderColor: COLORS.black,
    padding: 16,
    backgroundColor: COLORS.white,
  },
  label: { color: COLORS.muted, fontSize: 12, marginBottom: 4 },
  nickname: {
    color: COLORS.black,
    fontSize: 22,
    fontWeight: '900',
  },
  logoutBtn: {
    backgroundColor: COLORS.black,
    paddingVertical: 14,
    alignItems: 'center',
  },
  logoutText: { color: COLORS.white, fontWeight: '800', fontSize: 16 },
});
