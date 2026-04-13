import React from 'react';

interface FormButtonsProps {
  isFormValid: boolean;
  onSubmit: (e: React.FormEvent) => void;
  onReset: () => void;
  submitText?: string;
  resetText?: string;
}

const FormButtons: React.FC<FormButtonsProps> = ({
  isFormValid,
  onSubmit,
  onReset,
  submitText = "Рассчитать",
  resetText = "Очистить поля"
}) => {
  return (
    <div className="form__btns">
      <button 
        className="form__submit btn" 
        type="submit"
        disabled={!isFormValid}
      >
        {submitText}
      </button>
      <button 
        className="form__reset btn btn_transparent" 
        type="button"
        onClick={onReset}
      >
        {resetText}
      </button>
    </div>
  );
};

export default FormButtons;