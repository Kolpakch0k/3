// Валидаторы пользовательского ввода

export const MAX_LEN = 30;

export const isValidUsername = (value) => {
  if (!value) return false;
  const v = value.trim();
  return v.length > 0 && v.length <= MAX_LEN;
};

export const isValidPassword = (value) => {
  if (!value) return false;
  return value.length >= 6 && value.length <= MAX_LEN;
};

export const isPositiveNumber = (value) => {
  if (value === '' || value == null) return false;
  const n = Number(value);
  return Number.isFinite(n) && n > 0;
};

// Преобразование username -> deterministic email для Firebase Auth
export const usernameToEmail = (username) =>
  `${username.trim().toLowerCase()}@fittrack.local`;
