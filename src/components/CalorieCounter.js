import React, { useState, useMemo } from 'react';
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
import { addMeal } from '../services/firestoreService';

export default function CalorieCounter({ uid, meals, target }) {
  const [name, setName] = useState('');
  const [kcal, setKcal] = useState('');

  const todayTotal = useMemo(() => {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    return (meals || [])
      .filter((m) => (m.createdAt || 0) >= start)
      .reduce((s, m) => s + (Number(m.calories) || 0), 0);
  }, [meals]);

  const save = async () => {
    if (!name.trim()) {
      Alert.alert('Ошибка', 'Укажите название блюда');
      return;
    }
    if (!isPositiveNumber(kcal)) {
      Alert.alert('Ошибка', 'Калории должны быть положительным числом');
      return;
    }
    try {
      await addMeal(uid, { name: name.trim(), calories: Number(kcal) });
      setName('');
      setKcal('');
    } catch (e) {
      Alert.alert('Ошибка', e?.message || 'Не удалось сохранить');
    }
  };

  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Калории за сегодня</Text>
      <Text style={styles.total}>
        {todayTotal} / {target || 0} ккал
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Блюдо / перекус"
        placeholderTextColor={COLORS.muted}
        value={name}
        onChangeText={setName}
        maxLength={30}
      />
      <TextInput
        style={styles.input}
        placeholder="Калории"
        placeholderTextColor={COLORS.muted}
        value={kcal}
        onChangeText={setKcal}
        keyboardType="numeric"
        maxLength={5}
      />

      <TouchableOpacity style={styles.btn} onPress={save}>
        <Text style={styles.btnText}>Добавить</Text>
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
  cardTitle: {
    color: COLORS.black,
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 8,
  },
  total: {
    color: COLORS.black,
    fontSize: 22,
    fontWeight: '900',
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
  },
  btnText: { color: COLORS.white, fontWeight: '700' },
});
