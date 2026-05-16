import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { COLORS } from '../utils/colors';
import { isPositiveNumber } from '../utils/validators';
import { addWorkout } from '../services/firestoreService';

export default function WorkoutLogger({ uid, workouts }) {
  const [type, setType] = useState('');
  const [duration, setDuration] = useState('');
  const [calories, setCalories] = useState('');

  const save = async () => {
    if (!type.trim()) {
      Alert.alert('Ошибка', 'Укажите тип активности');
      return;
    }
    if (!isPositiveNumber(duration)) {
      Alert.alert('Ошибка', 'Длительность должна быть положительным числом');
      return;
    }
    if (!isPositiveNumber(calories)) {
      Alert.alert('Ошибка', 'Калории должны быть положительным числом');
      return;
    }
    try {
      await addWorkout(uid, {
        type: type.trim(),
        duration: Number(duration),
        calories: Number(calories),
      });
      setType('');
      setDuration('');
      setCalories('');
    } catch (e) {
      Alert.alert('Ошибка', e?.message || 'Не удалось сохранить');
    }
  };

  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Лог тренировки</Text>

      <TextInput
        style={styles.input}
        placeholder="Тип (бег, йога...)"
        placeholderTextColor={COLORS.muted}
        value={type}
        onChangeText={setType}
        maxLength={30}
      />
      <TextInput
        style={styles.input}
        placeholder="Длительность (мин)"
        placeholderTextColor={COLORS.muted}
        keyboardType="numeric"
        value={duration}
        onChangeText={setDuration}
        maxLength={5}
      />
      <TextInput
        style={styles.input}
        placeholder="Калории сожжено"
        placeholderTextColor={COLORS.muted}
        keyboardType="numeric"
        value={calories}
        onChangeText={setCalories}
        maxLength={5}
      />

      <TouchableOpacity style={styles.btn} onPress={save}>
        <Text style={styles.btnText}>Сохранить</Text>
      </TouchableOpacity>

      {workouts && workouts.length > 0 ? (
        <View style={{ marginTop: 12 }}>
          <Text style={styles.subTitle}>Последние:</Text>
          {workouts.slice(0, 3).map((w) => (
            <View key={w.id} style={styles.row}>
              <Text style={styles.rowText}>
                {w.type} • {w.duration} мин • {w.calories} ккал
              </Text>
            </View>
          ))}
        </View>
      ) : null}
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
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.black,
    color: COLORS.black,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 8,
    backgroundColor: COLORS.white,
  },
  btn: {
    backgroundColor: COLORS.black,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 4,
  },
  btnText: { color: COLORS.white, fontWeight: '700' },
  subTitle: {
    color: COLORS.black,
    fontWeight: '700',
    marginBottom: 4,
  },
  row: {
    borderTopWidth: 1,
    borderTopColor: COLORS.black,
    paddingVertical: 6,
  },
  rowText: { color: COLORS.black, fontSize: 13 },
});
