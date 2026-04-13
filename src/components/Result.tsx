import React from 'react';

interface ResultProps {
  bmr: number;
  maintenance: number;
}

const Result: React.FC<ResultProps> = ({ bmr, maintenance }) => {
  return (
    <div className="counter-result counter-result_active wrapper">
      <h2 className="counter-result__title h2">Ваш результат</h2>
      <div className="counter-result__body">
        <p className="counter-result__text text">
          Суточная норма - <strong>{Math.round(bmr)} ккал</strong>, необходимая организму для нормального функционирования.
        </p>
        <p className="counter-result__text text">
          Для поддержания веса нужно употреблять <strong>{Math.round(maintenance)} ккал</strong> в день.
        </p>
      </div>
    </div>
  );
};

export default Result;