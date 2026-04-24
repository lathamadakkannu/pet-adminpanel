import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { loginSuccess, loginFailure } from "../../redux/slices/authSlice";
import { useHistory } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import "./Login.scss";
import LoadingComman from "../LoadingComman/LoadingComman";
import axios from "axios";
import { API_URL } from "../../services/useAxiosInstance";

const Login = () => {
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [loadingComman, setLoadingComman] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [identifierError, setIdentifierError] = useState("");
  const [identifier, setIdentifier] = useState("");
  const dispatch = useDispatch();
  const history = useHistory();

  const validateEmail = (email) => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
  };

  const validatePhoneNumber = (mobileNumber) => {
    const phonePattern = /^\d{10}$/;
    return phonePattern.test(mobileNumber);
  };

  const validateForm = () => {
    let isValid = true;
    setIdentifierError("");
    setPasswordError("");

    if (identifier.trim() === "") {
      setIdentifierError("Email or phone number is required.");
      isValid = false;
    } else if (validateEmail(identifier)) {
    } else if (validatePhoneNumber(identifier)) {
    } else {
      setIdentifierError("Please enter a valid email or 10-digit phone number.");
      isValid = false;
    }

    if (password.trim() === "") {
      setPasswordError("Password is required.");
      isValid = false;
    }

    return isValid;
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoadingComman(true);
    setLoginError("");

    try {
      const response = await axios.post(`${API_URL}/api/login-api/login`,
        {
          mobileNumber: identifier,
          password,
        }
      );

      if (response.status === 200) {
        const userData = await response.data;
        dispatch(loginSuccess(userData));
        history.push("/main");
      }
      const userData = await response.data;
      console.log(userData);
      dispatch(loginSuccess(userData));
      history.push("/main");
    } catch (error) {
      console.error("Login error:", error);
      setLoginError("Invalid mobile number or password. Please try again.");
      dispatch(loginFailure(error.message));
    } finally {
      setLoadingComman(false);
    }
  };

  return (
    <div className="LoginContainer">
      {loadingComman && <LoadingComman />}
      <div className="login-form">
        <div className="login-h2">
          <h2>Welcome</h2>
        </div>
        <form onSubmit={handleLogin}>
          <div className="login-input">
            <label>Email or Phone:</label>
            <input
              type="text"
              value={identifier}
              className={identifierError ? "input-error" : ""}
              onChange={(e) => {
                setIdentifier(e.target.value);
                setIdentifierError("");
              }}
            />
            {identifierError && <p className="error-message">{identifierError}</p>}
          </div>
          <div className="login-input">
            <label>Password:</label>
            <div className="password-container">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                className={passwordError ? "input-error" : ""}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setPasswordError("");
                }}
              />
              <span onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <FaEye /> : <FaEyeSlash />}
              </span>
            </div>
            {passwordError && <p className="error-message">{passwordError}</p>}
          </div>
          {loginError && <p className="error-message login-error">{loginError}</p>}
          <button type="submit" className="btn-signin">
            LOG IN
          </button>
        </form>
      </div>
      <div className="image-side">
        <div className="logo-head">
          <img src={require('../../assets/sidenav.png')} className="head-logo" alt="Logo" />
        </div>
        <div className="logo-body">
          <img src={require('../../assets/login.png')} className="body-logo" alt="Logo" />

        </div>
      </div>

    </div>
  );
};

export default Login;
