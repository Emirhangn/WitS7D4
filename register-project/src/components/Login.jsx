import React, { useState, useEffect } from 'react';


const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

const Login = ({ onLoginSuccess }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    terms: false,
  });

  const [errors, setErrors] = useState({
    email: '',
    password: '',
  });

  const [isFormValid, setIsFormValid] = useState(false);

 
  useEffect(() => {
    const isEmailValid = emailRegex.test(formData.email);
    const isPasswordValid = passwordRegex.test(formData.password);
    const isTermsAccepted = formData.terms;

    
    setIsFormValid(isEmailValid && isPasswordValid && isTermsAccepted);
  }, [formData]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const val = type === 'checkbox' ? checked : value;

    setFormData({
      ...formData,
      [name]: val,
    });

    
    if (name === 'email') {
      setErrors({
        ...errors,
        email: emailRegex.test(val) ? '' : 'Geçerli bir email adresi giriniz.',
      });
    } else if (name === 'password') {
      setErrors({
        ...errors,
        password: passwordRegex.test(val) ? '' : 'Şifre en az 8 karakter, bir büyük harf, bir küçük harf ve bir sayı içermelidir.',
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFormValid) {
      onLoginSuccess();
    }
  };

  return (
    <div className="login-container">
      <h2>Giriş Yap</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="ornek@mail.com"
          />
          {errors.email && <p style={{ color: 'red', fontSize: '12px' }}>{errors.email}</p>}
        </div>

        <div>
          <label>Şifre:</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="********"
          />
          {errors.password && <p style={{ color: 'red', fontSize: '12px' }}>{errors.password}</p>}
        </div>

        <div>
          <label>
            <input
              type="checkbox"
              name="terms"
              checked={formData.terms}
              onChange={handleChange}
            />
            Şartları Kabul Ediyorum
          </label>
        </div>

        <button type="submit" disabled={!isFormValid}>
          Giriş Yap
        </button>
      </form>
    </div>
  );
};

export default Login;