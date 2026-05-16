import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../utils/colors';
import { useAuth } from '../context/AuthContext';
import {
  subscribeWorkouts,
  subscribeMeals,
  subscribeProfile,
} from '../services/firestoreService';
import WorkoutLogger from '../components/WorkoutLogger';
import CalorieCounter from '../components/CalorieCounter';
import GoalsReminders from '../components/GoalsReminders';
import HealthIntegration from '../components/HealthIntegration';
import BWChart from '../components/charts/BWChart';

const DAY_MS = 24 * 60 * 60 * 1000;
const DAY_LABELS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

export default function HomeScreen() {
  const { user } = useAuth();
  const [workouts, setWorkouts] = useState([]);
  const [meals, setMeals] = useState([]);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    if (!user) return;
    const u1 = subscribeWorkouts(user.uid, setWorkouts);
    const u2 = subscribeMeals(user.uid, setMeals);
    const u3 = subscribeProfile(user.uid, setProfile);
    return () => {
      u1 && u1();
      u2 && u2();
      u3 && u3();
    };
  }, [user]);

  const weekly = useMemo(() => {
    // Последние 7 дней
    const now = new Date();
    const startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const dayStart = startToday - i * DAY_MS;
      const dayEnd = dayStart + DAY_MS;
      const d = new Date(dayStart);
      const label = DAY_LABELS[(d.getDay() + 6) % 7]; // Пн=0
      const cal = meals
        .filter((m) => m.createdAt >= dayStart && m.createdAt < dayEnd)
        .reduce((s, m) => s + (Number(m.calories) || 0), 0);
      const wkMin = workouts
        .filter((w) => w.createdAt >= dayStart && w.createdAt < dayEnd)
        .reduce((s, w) => s + (Number(w.duration) || 0), 0);
      days.push({ label, cal, wkMin });
    }
    return days;
  }, [meals, workouts]);

  if (!user) return null;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.header}>Главная</Text>
        <Text style={styles.greeting}>
          Привет, {profile?.nickname || user.displayName || 'Пользователь'}
        </Text>

        <CalorieCounter
          uid={user.uid}
          meals={meals}
          target={profile?.dailyCalorieGoal}
        />

        <WorkoutLogger uid={user.uid} workouts={workouts} />

        <BWChart
          title="Калории за неделю"
          labels={weekly.map((d) => d.label)}
          values={weekly.map((d) => d.cal)}
        />

        <BWChart
          title="Минуты тренировок за неделю"
          labels={weekly.map((d) => d.label)}
          values={weekly.map((d) => d.wkMin)}
        />

        <GoalsReminders uid={user.uid} profile={profile} />

        <HealthIntegration />

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  container: { padding: 16 },
  header: {
    color: COLORS.black,
    fontSize: 28,
    fontWeight: '900',
    marginBottom: 4,
  },
  greeting: {
    color: COLORS.black,
    fontSize: 14,
    marginBottom: 16,
  },
});
