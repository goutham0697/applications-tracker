import React, { useState } from "react";

function Login({ onLogin }) {
  const [mode, setMode] = useState("login"); // login, signup, reset
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    username: "",
    password: "",
    confirmPassword: "",
  });
  const [puzzle, setPuzzle] = useState({ question: "", answer: "" });
  const [userAnswer, setUserAnswer] = useState("");
  const [error, setError] = useState("");

  // Generate random math puzzle
  const generatePuzzle = () => {
    const num1 = Math.floor(Math.random() * 20) + 1;
    const num2 = Math.floor(Math.random() * 20) + 1;
    const operations = ["+", "-", "*"];
    const operation = operations[Math.floor(Math.random() * operations.length)];

    let answer;
    switch (operation) {
      case "+":
        answer = num1 + num2;
        break;
      case "-":
        answer = num1 - num2;
        break;
      case "*":
        answer = num1 * num2;
        break;
      default:
        answer = num1 + num2;
    }

    setPuzzle({
      question: `${num1} ${operation} ${num2} = ?`,
      answer: answer.toString(),
    });
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const handleSignup = (e) => {
    e.preventDefault();
    setError("");

    if (
      !formData.firstName ||
      !formData.lastName ||
      !formData.username ||
      !formData.password
    ) {
      setError("🚫 Oops! Please fill in all the required fields to continue.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError(
        "🔒 Passwords don't match. Please make sure both password fields are identical."
      );
      return;
    }

    if (formData.password.length < 6) {
      setError(
        "🛡️ For your security, please choose a password with at least 6 characters."
      );
      return;
    }

    // Check if user already exists
    const existingUser = localStorage.getItem(`user_${formData.username}`);
    if (existingUser) {
      setError(
        "👤 This username is already taken. Please try a different one!"
      );
      return;
    }

    // Save user data
    const userData = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      username: formData.username,
      password: formData.password,
    };

    localStorage.setItem(`user_${formData.username}`, JSON.stringify(userData));
    // Show success message and redirect to login
    setError(""); // Clear any errors
    setTimeout(() => {
      alert(
        "🎉 Account created successfully! Welcome to Job Application Tracker!"
      );
      setMode("login");
    }, 100);
    setFormData({
      firstName: "",
      lastName: "",
      username: "",
      password: "",
      confirmPassword: "",
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (!formData.username || !formData.password) {
      setError("🔑 Please enter both your username and password to sign in.");
      return;
    }

    // Check user credentials
    const userData = localStorage.getItem(`user_${formData.username}`);
    if (!userData) {
      setError(
        "❓ Hmm, we couldn't find an account with that username. Try signing up instead!"
      );
      return;
    }

    const user = JSON.parse(userData);
    if (user.password !== formData.password) {
      setError(
        "🚫 Incorrect password. Please try again or reset your password if you forgot it."
      );
      return;
    }

    onLogin(formData.username);
  };

  const handleResetPassword = (e) => {
    e.preventDefault();
    setError("");

    if (!formData.username) {
      setError("Please enter your username");
      return;
    }

    // Check if user exists
    const userData = localStorage.getItem(`user_${formData.username}`);
    if (!userData) {
      setError("User not found");
      return;
    }

    if (!puzzle.question) {
      generatePuzzle();
      return;
    }

    if (userAnswer !== puzzle.answer) {
      setError("Incorrect answer. Try again.");
      generatePuzzle();
      setUserAnswer("");
      return;
    }

    if (!formData.password || !formData.confirmPassword) {
      setError("Please enter new password");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    // Update password
    const user = JSON.parse(userData);
    user.password = formData.password;
    localStorage.setItem(`user_${formData.username}`, JSON.stringify(user));

    alert(
      "🔐 Password reset successfully! You can now login with your new password."
    );
    setMode("login");
    setFormData({
      firstName: "",
      lastName: "",
      username: "",
      password: "",
      confirmPassword: "",
    });
    setPuzzle({ question: "", answer: "" });
    setUserAnswer("");
  };

  return (
    <div className="auth-container">
      <div className="auth-card fade-in">
        {mode === "signup" && (
          <form onSubmit={handleSignup}>
            <div className="auth-header">
              <h2 className="auth-title">Create Account</h2>
              <p className="auth-subtitle">
                Join us to track your job applications
              </p>
            </div>

            <div className="form-group">
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
                placeholder="First Name"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleInputChange}
                placeholder="Last Name"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleInputChange}
                placeholder="Username"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Password (min 6 characters)"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                placeholder="Confirm Password"
                className="form-input"
              />
            </div>

            {error && <div className="error-message">{error}</div>}

            <button type="submit" className="btn btn-primary btn-full">
              Create Account
            </button>

            <div className="btn-group">
              <button
                type="button"
                onClick={() => setMode("login")}
                className="btn-link"
              >
                Already have an account? Sign In
              </button>
            </div>
          </form>
        )}

        {mode === "login" && (
          <form onSubmit={handleLogin}>
            <div className="auth-header">
              <h2 className="auth-title">Welcome Back</h2>
              <p className="auth-subtitle">
                Sign in to access your job tracker
              </p>
            </div>

            <div className="form-group">
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleInputChange}
                placeholder="Username"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Password"
                className="form-input"
              />
            </div>

            {error && <div className="error-message">{error}</div>}

            <button type="submit" className="btn btn-primary btn-full">
              Sign In
            </button>

            <div className="btn-group">
              <button
                type="button"
                onClick={() => setMode("signup")}
                className="btn-link"
              >
                Create Account
              </button>
              <button
                type="button"
                onClick={() => setMode("reset")}
                className="btn-link"
              >
                Forgot Password?
              </button>
            </div>
          </form>
        )}

        {mode === "reset" && (
          <form onSubmit={handleResetPassword}>
            <div className="auth-header">
              <h2 className="auth-title">Reset Password</h2>
              <p className="auth-subtitle">
                Solve the puzzle to reset your password
              </p>
            </div>

            <div className="form-group">
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleInputChange}
                placeholder="Enter your username"
                className="form-input"
              />
            </div>

            {puzzle.question && (
              <>
                <div className="puzzle-container">
                  <div className="puzzle-question">🧮 {puzzle.question}</div>
                  <div className="puzzle-hint">
                    Solve this math problem to continue
                  </div>
                </div>

                <div className="form-group">
                  <input
                    type="number"
                    value={userAnswer}
                    onChange={(e) => setUserAnswer(e.target.value)}
                    placeholder="Enter your answer"
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder="New Password (min 6 characters)"
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    placeholder="Confirm New Password"
                    className="form-input"
                  />
                </div>
              </>
            )}

            {error && <div className="error-message">{error}</div>}

            <button type="submit" className="btn btn-primary btn-full">
              {puzzle.question
                ? "🔐 Reset Password"
                : "🧩 Generate Security Puzzle"}
            </button>

            <div className="btn-group">
              <button
                type="button"
                onClick={() => {
                  setMode("login");
                  setPuzzle({ question: "", answer: "" });
                  setUserAnswer("");
                  setFormData({
                    firstName: "",
                    lastName: "",
                    username: "",
                    password: "",
                    confirmPassword: "",
                  });
                }}
                className="btn-link"
              >
                ← Back to Sign In
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default Login;
