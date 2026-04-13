import React from 'react';

interface InputFieldProps {
  label: string;              // "Возраст", "Рост", "Вес"
  unit: string;               // "лет", "см", "кг"
  value: string;
  error: string;
  touched: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur: () => void;
  min?: number;
  max?: number;
  id: string;
}

const InputField: React.FC<InputFieldProps> = ({
  label,
  unit,
  value,
  error,
  touched,
  onChange,
  onBlur,
  min,
  max,
  id
}) => {
  return (
    <div className="form__group">
      <label className="form__label h2" htmlFor={id}>
        {label} <span className="text-light">{unit}</span>
      </label>
      <input 
        className={`form__control ${error ? 'form__control_error' : ''}`}
        type="number" 
        id={id}
        name={id}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        min={min}
        max={max}
      />
      {touched && error && <span className="form__error">{error}</span>}
    </div>
  );
};

export default InputField;