<<<<<<< HEAD
import React, { useState } from 'react';
import Form from './components/Form';
import Result from './components/Result';
import type { FormData, Result as ResultType } from './types';
import { ACTIVITY_COEFFICIENTS } from './utils/constants';

function App() {
 const [result, setResult] = useState<ResultType | null>(null);


  const calculateCalories = (data: FormData) => {
    const { gender, age, height, weight, activity } = data;
    
    const ageNum = Number(age);
    const heightNum = Number(height);
    const weightNum = Number(weight);
    
    let bmr = 0;
    
    if (gender === 'male') {
      
      bmr = 66.5 + (13.75 * weightNum) + (5.003 * heightNum) - (6.775 * ageNum);
    } else {
      
      bmr = 655.1 + (9.563 * weightNum) + (1.85 * heightNum) - (4.676 * ageNum);
    }
    
    const maintenance = bmr * ACTIVITY_COEFFICIENTS[activity];
    
    setResult({ bmr, maintenance });
  };

  const handleReset = () => {
    setResult(null);
  };

  return (
    <>
      {/* Фон */}
      <div className="bg">
        <div className="bg__overlay"></div>
        <picture className="bg__img">
          <source srcSet="/assets/images/bg.webp" type="image/webp" />
          <img src="/assets/images/bg.jpeg" alt="Фоновое изображение" />
        </picture>
      </div>

      {/* Основной контент */}
      <div className="counter">
        <h1 className="counter__title h1">Счетчик калорий</h1>
        <div className="counter__body wrapper">
          <Form onCalculate={calculateCalories} onReset={handleReset} />
        </div>
      </div>

      {/* Результат (показывается только после расчета) */}
      {result && <Result bmr={result.bmr} maintenance={result.maintenance} />}
    </>
  );
}

export default App;
=======
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
>>>>>>> 639f2e8f4ac60938a0c988924f1df657189f9485
