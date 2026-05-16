import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../utils/colors';
import {
  isValidUsername,
  isValidPassword,
  MAX_LEN,
} from '../utils/validators';
import { loginWithUsername, registerWithUsername } from '../services/authService';

export default function AuthScreen() {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!isValidUsername(username)) {
      Alert.alert('Ошибка', 'Имя: 1-30 символов');
      return;
    }
    if (!isValidPassword(password)) {
      Alert.alert('Ошибка', 'Пароль: 6-30 символов');
      return;
    }
    setLoading(true);
    try {
      if (mode === 'login') {
        await loginWithUsername(username, password);
      } else {
        await registerWithUsername(username, password);
      }
    } catch (e) {
      Alert.alert('Ошибка', e?.message || 'Не удалось выполнить');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.container}>
          <Text style={styles.title}>FitTrack</Text>
          <Text style={styles.subtitle}>
            {mode === 'login' ? 'Вход' : 'Регистрация'}
          </Text>

          <View style={styles.toggle}>
            <TouchableOpacity
              style={[
                styles.toggleBtn,
                mode === 'login' && styles.toggleBtnActive,
              ]}
              onPress={() => setMode('login')}
            >
              <Text
                style={[
                  styles.toggleText,
                  mode === 'login' && styles.toggleTextActive,
                ]}
              >
                Войти
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.toggleBtn,
                mode === 'register' && styles.toggleBtnActive,
              ]}
              onPress={() => setMode('register')}
            >
              <Text
                style={[
                  styles.toggleText,
                  mode === 'register' && styles.toggleTextActive,
                ]}
              >
                Регистрация
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>Имя пользователя</Text>
          <TextInput
            style={styles.input}
            value={username}
            onChangeText={setUsername}
            placeholder="Никнейм"
            placeholderTextColor={COLORS.muted}
            maxLength={MAX_LEN}
            autoCapitalize="none"
            autoCorrect={false}
          />

          <Text style={styles.label}>Пароль</Text>
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            placeholder="Пароль"
            placeholderTextColor={COLORS.muted}
            maxLength={MAX_LEN}
            secureTextEntry
            autoCapitalize="none"
          />

          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={handleSubmit}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color={COLORS.white} />
            ) : (
              <Text style={styles.primaryBtnText}>
                {mode === 'login' ? 'Войти' : 'Создать аккаунт'}
              </Text>
            )}
          </TouchableOpacity>

          <Text style={styles.hint}>
            Лимит: 30 символов на поле. Только латиница и цифры рекомендуются.
          </Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  container: { flex: 1, padding: 24, justifyContent: 'center' },
  title: {
    fontSize: 36,
    fontWeight: '900',
    color: COLORS.black,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.black,
    textAlign: 'center',
    marginBottom: 24,
    marginTop: 8,
  },
  toggle: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: COLORS.black,
    marginBottom: 24,
  },
  toggleBtn: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: COLORS.white,
  },
  toggleBtnActive: { backgroundColor: COLORS.black },
  toggleText: { color: COLORS.black, fontWeight: '600' },
  toggleTextActive: { color: COLORS.white },
  label: {
    color: COLORS.black,
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 4,
    marginTop: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.black,
    color: COLORS.black,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: COLORS.white,
  },
  primaryBtn: {
    marginTop: 24,
    backgroundColor: COLORS.black,
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryBtnText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: 16,
  },
  hint: {
    color: COLORS.muted,
    fontSize: 12,
    textAlign: 'center',
    marginTop: 16,
  },
});
