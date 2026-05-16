# FitTrack — Минималистичный фитнес-трекер

Мобильное приложение на **React Native (Expo)** для логирования тренировок,
подсчёта калорий, визуализации прогресса и установки целей с напоминаниями.

## 🎨 Дизайн
- Строго **чёрно-белая** палитра (#000000 / #FFFFFF), #666666 — placeholder
- Никаких градиентов и теней
- Плоский дизайн, 8dp сетка

## 🛠 Стек
- React Native + Expo (Managed)
- JavaScript (ES6+)
- Firebase Auth + Cloud Firestore
- React Navigation (Bottom Tabs)
- react-native-chart-kit (форсированные B/W цвета)
- expo-notifications

## 🚀 Установка и запуск

```bash
npm install
npx expo start
```

Откройте проект через Expo Go (iOS/Android) или в эмуляторе.

## 🔥 Настройка Firebase

1. Создайте проект на https://console.firebase.google.com/
2. Включите **Authentication → Email/Password**
3. Создайте базу **Cloud Firestore** (в тестовом или production режиме)
4. Скопируйте конфиг (Project Settings → Web App) и вставьте в
   `src/services/firebaseConfig.js`:

```js
export const firebaseConfig = {
  apiKey: "...",
  authDomain: "...",
  projectId: "...",
  storageBucket: "...",
  messagingSenderId: "...",
  appId: "..."
};
```

### Правила безопасности Firestore

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## 📁 Структура

```
src/
  screens/        # AuthScreen, HomeScreen, ProfileScreen
  components/     # WorkoutLogger, CalorieCounter, GoalsReminders
    charts/       # BWChart (B/W chart-kit wrapper)
  services/       # firebaseConfig, authService, firestoreService, notificationService
  navigation/     # AppNavigator, TabNavigator
  context/        # AuthContext
  utils/          # validators, colors
```

## ✅ Функционал
- Аутентификация (Login / Register) с лимитом 30 символов
- 2 вкладки: **Home** (по умолчанию) и **Profile**
- Лог тренировок с сохранением в Firestore
- Счётчик калорий и сравнение с целью
- График недели (чёрно-белый)
- Цели и ежедневные напоминания через `expo-notifications`
- Заглушки для Google Fit / HealthKit (требуют Dev Client)
