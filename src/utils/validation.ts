export const validateAge = (value: string): string => {
  if (!value) return 'Возраст обязателен';
  const num = Number(value);
  if (isNaN(num)) return 'Введите число';
  if (num < 0) return 'Возраст не может быть отрицательным';
  if (num > 150) return 'Возраст не может быть больше 150';
  if (num === 0) return 'Возраст не может быть равен 0';
  return '';
};

export const validateHeight = (value: string): string => {
  if (!value) return 'Рост обязателен';
  const num = Number(value);
  if (isNaN(num)) return 'Введите число';
  if (num < 0) return 'Рост не может быть отрицательным';
  if (num === 0) return 'Рост не может быть равен 0';
  return '';
};

export const validateWeight = (value: string): string => {
  if (!value) return 'Вес обязателен';
  const num = Number(value);
  if (isNaN(num)) return 'Введите число';
  if (num < 0) return 'Вес не может быть отрицательным';
  if (num === 0) return 'Вес не может быть равен 0';
  return '';
};

export const clampValue = (value: string, min: number, max: number): string => {
  if (!value) return value;
  const num = Number(value);
  if (isNaN(num)) return value;
  if (num < min) return min.toString();
  if (num > max) return max.toString();
  return value;
};