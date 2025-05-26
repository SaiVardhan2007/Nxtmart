import { useState } from "react";
import Cookies from "js-cookie";
import { useNavigate, Navigate } from "react-router";
import "./index.css";

const LoginForm = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showSubmitError, setShowSubmitError] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const jwtToken = Cookies.get("jwt_token");
  if (jwtToken != undefined) {
    return <Navigate to="/" />;
  }

  const togglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  const onChangename = (event) => {
    setUsername(event.target.value);
  };

  const onChangepass = (event) => {
    setPassword(event.target.value);
  };

  const onSubmitSuccess = (jwtToken) => {
    navigate("/", { replace: true });
    setShowSubmitError(false);
    setErrorMsg("");
    Cookies.set("jwt_token", jwtToken, { expires: 30 });
    setUsername("");
    setPassword("");
  };
  const onFailure = (errorMsg) => {
    setShowSubmitError(true);
    setErrorMsg(errorMsg);
  };

  const submitForm = async (event) => {
    event.preventDefault();
    const userDetails = { username, password };
    console.log(userDetails);
    const url = "https://apis.ccbp.in/login";
    const options = {
      method: "POST",
      body: JSON.stringify(userDetails),
    };
    const response = await fetch(url, options);
    const data = await response.json();
    if (response.ok === true) {
      onSubmitSuccess(data.jwt_token);
    } else {
      onFailure(data.error_msg);
    }
  };

  return (
    <div className="login-form">
      <div className="login-form-container">
        <div className="login-form__logo">
          <img
            src="https://res.cloudinary.com/dosz4fxdk/image/upload/v1747737691/6fad20838855997d164dd88d885fad87bdfa3be6_1_fqtb9f.png"
            alt="Logo"
            className="login-form__logo"
          />
        </div>
        <form className="login-form__form" onSubmit={submitForm}>
          <div className="login-form__input-group">
            <label htmlFor="username" className="login-form__label">
              Username
            </label>
            <input
              type="text"
              id="username"
              className="login-form__input"
              onChange={onChangename}
            />
          </div>

          <div className="login-form__input-group">
            <label htmlFor="password" className="login-form__label">
              Password
            </label>
            <div className="login-form__password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                className="login-form__input"
                onChange={onChangepass}
              />
              <button
                type="button"
                className="login-form__toggle-password"
                onClick={togglePassword}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>
          {showSubmitError && <p className="error-message">*{errorMsg}</p>}
          <button type="submit" className="login-form__button">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;
