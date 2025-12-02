import { useState } from "react";
import "./AuthForm.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";

const AuthForm = ({ isSignIn, onSubmit }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ name, email, password });
  };

  const title = isSignIn ? "Sign In" : "Sign Up";

  return (
    <div>
      <form onSubmit={handleSubmit}>
        {!isSignIn && (
          <div className="text-field">
            <label>Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required={!isSignIn}
              placeholder="Eg. Alex"
            />
          </div>
        )}
        <div className="text-field">
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="Example@email.com"
          />
        </div>
        <div className="text-field">
          <label>Password</label>

          <div style={{ position: "relative" }}>
            <input
              id="password-input"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={8}
              required
              placeholder="At least 8 characters"
              style={{ paddingRight: "50px", width: "85%" }}
            />
            <button
              type="button"
              onClick={togglePasswordVisibility}
              style={{
                position: "absolute",
                right: "10px",
                top: "50%",
                transform: "translateY(-50%)",
                border: "none",
                background: "none",
                cursor: "pointer",
                padding: "0",
                color: "#6c757d",
                fontSize: "1.1em",
              }}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <FontAwesomeIcon icon={faEye} />
              ) : (
                <FontAwesomeIcon icon={faEyeSlash} />
              )}
            </button>
          </div>
        </div>
        {isSignIn && (
          <p
            style={{
              textAlign: "right",
              color: "blue",
              marginBottom: "30px",
              cursor: "pointer",
              fontSize: "0.9rem",
            }}
          >
            Forget Password?
          </p>
        )}
        <button className="SignInBtn" type="submit">
          {title}
        </button>
      </form>
    </div>
  );
};

export default AuthForm;
