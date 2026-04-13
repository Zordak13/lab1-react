import React, { useState } from 'react'; //убрали useEffect
import type { Gender, ActivityLevel, FormData, Errors } from '../types';
import { ACTIVITY_IDS } from '../utils/constants';
import { validateAge, validateHeight, validateWeight, clampValue } from '../utils/validation';
//импортируем новые компоненты
import GenderSelector from './GenderSelector';
import ActivitySelector from './ActivitySelector';
import InputField from './InputField';
import FormButtons from './FormButtons';

//здесь описывается, какие данные может принимать компонент FORM. нужно для правильности передачи данных
interface FormProps {  
  onCalculate: (data: FormData) => void; 
  onReset: () => void; //а эта будет вызываться только без аргументов для очистки формы
}


const Form: React.FC<FormProps> = ({ onCalculate, onReset }) => { 
  const [formData, setFormData] = useState<FormData>({ //здесь поля для ввода, по умолчанию 2 поля уже заполнено
    gender: 'male',
    age: '',
    height: '',
    weight: '',
    activity: 'minimal'
  });

  const [errors, setErrors] = useState<Errors>({ //тут храним состояния ошибок
    age: '',
    height: '',
    weight: ''
  });

  

  const handleGenderChange = (gender: 'male' | 'female') => { //обработчик изменения пола
    setFormData({ ...formData, gender });
  };

  const handleActivityChange = (activity: ActivityLevel) => { //обработчик изменения активности
    setFormData({ ...formData, activity });
  };

  const handleAgeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;
    if (value) {
      value = clampValue(value, 0, 150);
    }
    setFormData({ ...formData, age: value });
  
    setErrors(prev => ({ ...prev, age: '' }));
  };

  const handleHeightChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;
    if (value && Number(value) < 0) {
      value = '0';
    }
    setFormData({ ...formData, height: value });
    setErrors(prev => ({ ...prev, height: '' }));
  };

  const handleWeightChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;
    if (value && Number(value) < 0) {
      value = '0';
    }
    setFormData({ ...formData, weight: value });
    setErrors(prev => ({ ...prev, weight: '' }));
  };

  

  const handleSubmit = (e: React.FormEvent) => { //событие отправки формы 
    e.preventDefault(); 
    const ageError = validateAge(formData.age);
    const heightError = validateHeight(formData.height);
    const weightError = validateWeight(formData.weight);
    
    const newErrors = {
      age: ageError,
      height: heightError,
      weight: weightError
    };
    
    setErrors(newErrors); // показываем все ошибки сразу
    
    // Если ошибок нет - вызываем расчет
    if (!ageError && !heightError && !weightError && 
        formData.age !== '' && formData.height !== '' && formData.weight !== '') {
      onCalculate(formData); 
    }
  };

  const handleResetClick = () => { //сброс всего к начальным значениям
    setFormData({
      gender: 'male',
      age: '',
      height: '',
      weight: '',
      activity: 'minimal'
    });
    setErrors({ age: '', height: '', weight: '' }); // очищаем ошибки
    onReset();
  };

  // Форма валидна, если нет ошибок И все поля заполнены
  const isFormValid = !errors.age && !errors.height && !errors.weight && 
                      formData.age !== '' && formData.height !== '' && formData.weight !== '';

  return (
    <form className="form" onSubmit={handleSubmit}>
      {/* Компонент выбора пола */}
      <GenderSelector 
        value={formData.gender} 
        onChange={handleGenderChange} 
      />

      {/* Параметры человека - три поля ввода */}
      <fieldset className="form__group form__row">
        <legend className="visually-hidden">Параметры человека</legend>
        
        {/* Возраст */}
        <InputField
          id="age"
          label="Возраст"
          unit="лет"
          value={formData.age}
          error={errors.age}
          touched={true} 
          onChange={handleAgeChange}
          onBlur={() => {}} // пустая функция, можно вообще убрать onBlur из InputField
          min={0}
          max={150}
        />

        {/* Рост */}
        <InputField
          id="height"
          label="Рост"
          unit="см"
          value={formData.height}
          error={errors.height}
          touched={true}
          onChange={handleHeightChange}
          onBlur={() => {}}
          min={0}
        />

        {/* Вес */}
        <InputField
          id="weight"
          label="Вес"
          unit="кг"
          value={formData.weight}
          error={errors.weight}
          touched={true}
          onChange={handleWeightChange}
          onBlur={() => {}}
          min={0}
        />
      </fieldset>

      {/* Компонент выбора физической активности */}
      <ActivitySelector 
        value={formData.activity} 
        onChange={handleActivityChange} 
      />

      {/* Компонент кнопок */}
      <FormButtons
        isFormValid={isFormValid}
        onSubmit={handleSubmit}
        onReset={handleResetClick}
        submitText="Рассчитать"
        resetText="Очистить поля"
      />
    </form>
  );
};

export default Form; //сделать доступным для других файлов