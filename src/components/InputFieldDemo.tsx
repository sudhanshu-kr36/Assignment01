import React, { useState } from 'react';
import { InputField } from './InputField';

const InputFieldDemo: React.FC = () => {
  const [basicValue, setBasicValue] = useState('');
  const [emailValue, setEmailValue] = useState('');
  const [passwordValue, setPasswordValue] = useState('');
  const [numberValue, setNumberValue] = useState('');
  const [errorValue, setErrorValue] = useState('');
  const [successValue, setSuccessValue] = useState('hello@example.com');
  
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  const validateEmail = (email: string): string | null => {
    if (!email) return 'Email is required';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return 'Please enter a valid email address';
    return null;
  };

  const validatePassword = (password: string): string | null => {
    if (!password) return 'Password is required';
    if (password.length < 8) return 'Password must be at least 8 characters long';
    if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
      return 'Password must contain uppercase, lowercase, and number';
    }
    return null;
  };

  const handleEmailChange = (value: string) => {
    setEmailValue(value);
    const error = validateEmail(value);
    setValidationErrors(prev => ({
      ...prev,
      email: error || ''
    }));
  };

  const handlePasswordChange = (value: string) => {
    setPasswordValue(value);
    const error = validatePassword(value);
    setValidationErrors(prev => ({
      ...prev,
      password: error || ''
    }));
  };

  const handleErrorInputChange = (value: string) => {
    setErrorValue(value);
    setValidationErrors(prev => ({
      ...prev,
      errorDemo: value.length < 3 ? 'Must be at least 3 characters' : ''
    }));
  };

  return (
    <div style={{ display: 'grid', gap: '1.5rem', maxWidth: '600px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
        <InputField
          label="Full Name"
          placeholder="Enter your full name"
          value={basicValue}
          onChange={setBasicValue}
          helperText="This will be displayed on your profile"
        />

        <InputField
          label="Email Address"
          type="email"
          placeholder="your@email.com"
          value={emailValue}
          onChange={handleEmailChange}
          error={validationErrors.email}
          required
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
        <InputField
          label="Password"
          type="password"
          placeholder="Create a secure password"
          value={passwordValue}
          onChange={handlePasswordChange}
          error={validationErrors.password}
          required
        />

        <InputField
          label="Age"
          type="number"
          placeholder="25"
          value={numberValue}
          onChange={setNumberValue}
          helperText="Must be 18 or older"
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
        <InputField
          label="Username (Error Demo)"
          placeholder="Type less than 3 characters"
          value={errorValue}
          onChange={handleErrorInputChange}
          error={validationErrors.errorDemo}
        />

        <InputField
          label="Verified Email (Success)"
          type="email"
          value={successValue}
          onChange={setSuccessValue}
          success="Email verified successfully!"
        />
      </div>

      <InputField
        label="Disabled Field"
        placeholder="This field is disabled"
        disabled
        helperText="This field cannot be edited"
      />

      <div style={{ 
        marginTop: '2rem', 
        padding: '1rem', 
        background: '#f7fafc', 
        borderRadius: '8px',
        fontSize: '0.875rem',
        color: '#4a5568'
      }}>
        <h4 style={{ margin: '0 0 0.5rem 0', color: '#2d3748' }}>✨ Features Demonstrated:</h4>
        <ul style={{ margin: 0, paddingLeft: '1.5rem' }}>
          <li>Floating labels with smooth animations</li>
          <li>Real-time validation with error states</li>
          <li>Success states with positive feedback</li>
          <li>Different input types (text, email, password, number)</li>
          <li>Disabled states and helper text</li>
          <li>Responsive design and accessibility support</li>
          <li>Custom styling and hover effects</li>
        </ul>
      </div>
    </div>
  );
};

export default InputFieldDemo;