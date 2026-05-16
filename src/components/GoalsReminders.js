import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Switch,
  StyleSheet,
  Alert,
} from 'react-native';
import { COLORS } from '../utils/colors';
import { isPositiveNumber } from '../utils/validators';
import { updateGoals } from '../services/firestoreService';
import {
  requestNotificationPermissions,
  scheduleDailyReminder,
  cancelAllReminders,
} from '../services/notificationService';

export default function GoalsReminders({ uid, profile }) {
  const [calorieGoal, setCalorieGoal] = useState(
    profile?.dailyCalorieGoal ? String(profile.dailyCalorieGoal) : '2000'
  );
  const [workoutGoal, setWorkoutGoal] = useState(
    profile?.dailyWorkoutGoal ? String(profile.dailyWorkoutGoal) : '30'
  );
  const [reminderOn, setReminderOn] = useState(!!profile?.reminderEnabled);

  useEffect(() => {
    if (profile) {
      if (profile.dailyCalorieGoal) setCalorieGoal(String(profile.dailyCalorieGoal));
      if (profile.dailyWorkoutGoal) setWorkoutGoal(String(profile.dailyWorkoutGoal));
      if (typeof profile.reminderEnabled === 'boolean')
        setReminderOn(profile.reminderEnabled);
    }
  }, [profile]);

  const saveGoals = async () => {
    if (!isPositiveNumber(calorieGoal) || !isPositiveNumber(workoutGoal)) {
      Alert.alert('Ошибка', 'Цели должны быть положительными числами');
      return;
    }
    try {
      await updateGoals(uid, {
        dailyCalorieGoal: Number(calorieGoal),
        dailyWorkoutGoal: Number(workoutGoal),
      });
      Alert.alert('Готово', 'Цели сохранены');
    } catch (e) {
      Alert.alert('Ошибка', e?.message || 'Не удалось сохранить');
    }
  };

  const toggleReminder = async (value) => {
    setReminderOn(value);
    try {
      if (value) {
        const ok = await requestNotificationPermissions();
        if (!ok) {
          setReminderOn(false);
          Alert.alert('Уведомления', 'Разрешение не получено');
          return;
        }
        await scheduleDailyReminder(9, 0);
      } else {
        await cancelAllReminders();
      }
      await updateGoals(uid, { reminderEnabled: value });
    } catch (e) {
      Alert.alert('Ошибка', e?.message || 'Не удалось обновить напоминание');
    }
  };

  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Цели и напоминания</Text>

      <Text style={styles.label}>Цель калорий в день</Text>
      <TextInput
        style={styles.input}
        value={calorieGoal}
        onChangeText={setCalorieGoal}
        keyboardType="numeric"
        maxLength={5}
        placeholderTextColor={COLORS.muted}
      />

      <Text style={styles.label}>Цель минут тренировки в день</Text>
      <TextInput
        style={styles.input}
        value={workoutGoal}
        onChangeText={setWorkoutGoal}
        keyboardType="numeric"
        maxLength={4}
        placeholderTextColor={COLORS.muted}
      />

      <TouchableOpacity style={styles.btn} onPress={saveGoals}>
        <Text style={styles.btnText}>Сохранить цели</Text>
      </TouchableOpacity>

      <View style={styles.switchRow}>
        <Text style={styles.switchLabel}>Ежедневное напоминание (09:00)</Text>
        <Switch
          value={reminderOn}
          onValueChange={toggleReminder}
          trackColor={{ false: COLORS.muted, true: COLORS.black }}
          thumbColor={COLORS.white}
        />
      </View>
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
  cardTitle: {
    color: COLORS.black,
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 8,
  },
  label: { color: COLORS.black, fontSize: 12, marginBottom: 4, marginTop: 8 },
  input: {
    borderWidth: 1,
    borderColor: COLORS.black,
    color: COLORS.black,
    paddingHorizontal: 10,
    paddingVertical: 8,
    backgroundColor: COLORS.white,
  },
  btn: {
    backgroundColor: COLORS.black,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 12,
  },
  btnText: { color: COLORS.white, fontWeight: '700' },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  switchLabel: { color: COLORS.black, flex: 1, paddingRight: 8 },
});
