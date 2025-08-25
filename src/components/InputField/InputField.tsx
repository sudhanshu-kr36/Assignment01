import React, { useState, useId } from 'react';
import './InputField.css';

export interface InputFieldProps {
  label: string;
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url';
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  disabled?: boolean;
  required?: boolean;
  error?: string;
  success?: string;
  helperText?: string;
  maxLength?: number;
  minLength?: number;
  pattern?: string;
  className?: string;
  onChange?: (value: string, event: React.ChangeEvent<HTMLInputElement>) => void;
  onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  onKeyDown?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
}

export const InputField: React.FC<InputFieldProps> = ({
  label,
  type = 'text',
  placeholder,
  value,
  defaultValue,
  disabled = false,
  required = false,
  error,
  success,
  helperText,
  maxLength,
  minLength,
  pattern,
  className = '',
  onChange,
  onFocus,
  onBlur,
  onKeyDown,
}) => {
  const [internalValue, setInternalValue] = useState(defaultValue || '');
  const [isFocused, setIsFocused] = useState(false);
  const inputId = useId();
  const helperTextId = useId();
  
  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;
  
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = event.target.value;
    
    if (!isControlled) {
      setInternalValue(newValue);
    }
    
    onChange?.(newValue, event);
  };
  
  const handleFocus = (event: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(true);
    onFocus?.(event);
  };
  
  const handleBlur = (event: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(false);
    onBlur?.(event);
  };
  
  const getValidationState = () => {
    if (error) return 'error';
    if (success) return 'success';
    return 'default';
  };
  
  const validationState = getValidationState();
  const hasContent = currentValue && currentValue.length > 0;
  
  const inputClasses = [
    'input-field__input',
    `input-field__input--${validationState}`,
    isFocused && 'input-field__input--focused',
    hasContent && 'input-field__input--has-content',
    disabled && 'input-field__input--disabled',
  ].filter(Boolean).join(' ');
  
  const containerClasses = [
    'input-field',
    `input-field--${validationState}`,
    isFocused && 'input-field--focused',
    disabled && 'input-field--disabled',
    className,
  ].filter(Boolean).join(' ');
  
  return (
    <div className={containerClasses}>
      <div className="input-field__input-container">
        <input
          id={inputId}
          type={type}
          value={currentValue}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          maxLength={maxLength}
          minLength={minLength}
          pattern={pattern}
          className={inputClasses}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onKeyDown={onKeyDown}
          aria-describedby={
            (error || success || helperText) ? helperTextId : undefined
          }
          aria-invalid={!!error}
          aria-required={required}
        />
        <label 
          htmlFor={inputId}
          className={`input-field__label ${(isFocused || hasContent) ? 'input-field__label--float' : ''}`}
        >
          {label}
          {required && <span className="input-field__required" aria-label="required">*</span>}
        </label>
        
        {/* Validation Icons */}
        {validationState === 'error' && (
          <div className="input-field__icon input-field__icon--error" aria-hidden="true">
            ❌
          </div>
        )}
        {validationState === 'success' && (
          <div className="input-field__icon input-field__icon--success" aria-hidden="true">
            ✅
          </div>
        )}
      </div>
      
      {/* Helper/Error/Success Text */}
      {(error || success || helperText) && (
        <div
          id={helperTextId}
          className={`input-field__helper-text input-field__helper-text--${validationState}`}
          role={error ? 'alert' : undefined}
        >
          {error || success || helperText}
        </div>
      )}
    </div>
  );
};