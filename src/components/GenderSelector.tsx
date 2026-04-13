import React from 'react';
import type { Gender } from '../types';

interface GenderSelectorProps {
  value: Gender;
  onChange: (gender: Gender) => void;
}

const GenderSelector: React.FC<GenderSelectorProps> = ({ value, onChange }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value as Gender);
  };

  return (
    <fieldset className="form__group">
      <legend className="form__legend h2">Пол</legend>
      <div className="form__btn-radios">
        <div className="form__btn-radio">
          <input 
            type="radio" 
            id="male" 
            name="gender" 
            value="male" 
            checked={value === 'male'}
            onChange={handleChange}
          />
          <label htmlFor="male">Мужской</label>
        </div>
        <div className="form__btn-radio">
          <input 
            type="radio" 
            id="female" 
            name="gender" 
            value="female"
            checked={value === 'female'}
            onChange={handleChange}
          />
          <label htmlFor="female">Женский</label>
        </div>
      </div>
    </fieldset>
  );
};

export default GenderSelector;