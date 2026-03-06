import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import logo from '../assets/logo.png';
import '../App.css';

const Register = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:8080/api/auth/register', {
        full_name: fullName,
        fullName: fullName,
        email: email,
        password: password
      });
      localStorage.setItem('full_name', fullName.trim());
      localStorage.setItem('userName', fullName.trim());
      console.log("Registration Success:", response.data);
      alert("Registration successful!");
      navigate('/login');
    } catch (error) {
      console.error("Registration error:", error);
      console.error("Error response:", error.response);
      const errorMessage = error.response?.data || error.message || "Registration failed. Please try again.";
      alert(errorMessage);
    }
  };

  return (
    <div className="login-modal-bg">
      <div className="login-modal">
        <img src={logo} alt="Logo" className="login-modal-logo" />
        <h3 className="login-modal-title">REGISTER</h3>
        <form onSubmit={handleRegister}>
          <div className="login-modal-field">
            <label>Full Name:</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          </div>
          <div className="login-modal-field">
            <label>Email:</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="login-modal-field">
            <label>Password:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="green-btn login-modal-btn">Register</button>
        </form>
        <p className="login-modal-register">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
        
