import React from 'react';
import type { ActivityLevel } from '../types';
import { ACTIVITY_IDS } from '../utils/constants';

interface ActivitySelectorProps {
  value: ActivityLevel;
  onChange: (activity: ActivityLevel) => void;
}

const ActivitySelector: React.FC<ActivitySelectorProps> = ({ value, onChange }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const activity = ACTIVITY_IDS[e.target.id] || 'minimal';
    onChange(activity);
  };

  return (
    <fieldset className="form__group">
      <legend className="form__legend h2">Физическая активность</legend>
      
      <div className="form__radio">
        <input 
          type="radio" 
          name="activity" 
          id="min" 
          checked={value === 'minimal'}
          onChange={handleChange}
        />
        <label className="text" htmlFor="min">
          Минимальная 
          <span className="text-light">Сидячая работа, отсутствие физических нагрузок</span>
        </label>
      </div>
      
      <div className="form__radio">
        <input 
          type="radio" 
          name="activity" 
          id="low" 
          checked={value === 'low'}
          onChange={handleChange}
        />
        <label className="text" htmlFor="low">
          Низкая 
          <span className="text-light">Редкие, нерегулярные тренировки, активность в быту</span>
        </label>
      </div>
      
      <div className="form__radio">
        <input 
          type="radio" 
          name="activity" 
          id="mid" 
          checked={value === 'medium'}
          onChange={handleChange}
        />
        <label className="text" htmlFor="mid">
          Средняя 
          <span className="text-light">Тренировки 3-5 раз в неделю</span>
        </label>
      </div>
      
      <div className="form__radio">
        <input 
          type="radio" 
          name="activity" 
          id="high" 
          checked={value === 'high'}
          onChange={handleChange}
        />
        <label className="text" htmlFor="high">
          Высокая 
          <span className="text-light">Тренировки 6-7 раз в неделю</span>
        </label>
      </div>
      
      <div className="form__radio">
        <input 
          type="radio" 
          name="activity" 
          id="very-high" 
          checked={value === 'veryHigh'}
          onChange={handleChange}
        />
        <label className="text" htmlFor="very-high">
          Очень высокая 
          <span className="text-light">Больше 6 тренировок в неделю и физическая работа</span>
        </label>
      </div>
    </fieldset>
  );
};

export default ActivitySelector;