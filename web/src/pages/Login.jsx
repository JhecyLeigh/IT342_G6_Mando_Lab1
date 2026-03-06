import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import logo from '../assets/logo.png';
import '../App.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      // 1. Send data to Spring Boot
      const response = await axios.post('http://localhost:8080/api/auth/login', {
        email: email,
        password: password
      });

      const returnedName =
        response?.data?.full_name ||
        response?.data?.fullName ||
        response?.data?.name ||
        response?.data?.user?.full_name ||
        response?.data?.user?.fullName ||
        response?.data?.user?.name;

      if (returnedName) {
        localStorage.setItem('full_name', returnedName.trim());
        localStorage.setItem('userName', returnedName.trim());
      }

      // 2. If successful, save the user info/token and go to Dashboard
      console.log("Login Success:", response.data);
      alert("Welcome back!");
      navigate('/dashboard'); 
    } catch (error) {
      alert("Invalid credentials. Please try again.");
    }
  };

  return (
    <div className="login-modal-bg">
      <div className="login-modal">
        <img src={logo} alt="Logo" className="login-modal-logo" />
        <h3 className="login-modal-title">LOGIN</h3>
        <form onSubmit={handleLogin}>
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
          <button type="submit" className="green-btn login-modal-btn">Login</button>
        </form>
        <p className="login-modal-register">
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
