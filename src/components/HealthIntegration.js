// Заглушка для Google Fit / Apple HealthKit.
// ВАЖНО: нативные Health API недоступны в Expo Go.
// Для реальной интеграции потребуется Expo Dev Client + EAS Build
// и пакеты: react-native-health (iOS), react-native-google-fit (Android),
// либо нативный модуль через config plugin.
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Platform } from 'react-native';
import { COLORS } from '../utils/colors';

export const syncWithHealthService = async () => {
  // Здесь будет вызов нативного SDK после интеграции через Dev Client.
  // Возвращаем заглушку.
  return {
    steps: 0,
    calories: 0,
    note: 'Health API доступно только в Dev Client / production build.',
  };
};

export default function HealthIntegration() {
  const onPress = () => {
    Alert.alert(
      'Health-интеграция',
      `Платформа: ${Platform.OS}. Требуется Expo Dev Client (eas build) для подключения ${Platform.OS === 'ios' ? 'HealthKit' : 'Google Fit'}.`
    );
  };
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Интеграция со здоровьем</Text>
      <Text style={styles.desc}>
        Подключение Google Fit / HealthKit требует Expo Dev Client.
      </Text>
      <TouchableOpacity style={styles.btn} onPress={onPress}>
        <Text style={styles.btnText}>Подробнее</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: COLORS.black,
    padding: 16,
    backgroundColor: COLORS.white,
    marginBottom: 16,
  },
  title: {
    color: COLORS.black,
    fontWeight: '800',
    fontSize: 16,
    marginBottom: 6,
  },
  desc: { color: COLORS.black, fontSize: 13, marginBottom: 8 },
  btn: {
    backgroundColor: COLORS.black,
    paddingVertical: 10,
    alignItems: 'center',
  },
  btnText: { color: COLORS.white, fontWeight: '700' },
});
