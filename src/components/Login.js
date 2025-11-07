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
      setError("All fields are required");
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

    // Check if user already exists
    const existingUser = localStorage.getItem(`user_${formData.username}`);
    if (existingUser) {
      setError("Username already exists");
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
    alert("Account created successfully! Please login.");
    setMode("login");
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
      setError("Username and password are required");
      return;
    }

    // Check user credentials
    const userData = localStorage.getItem(`user_${formData.username}`);
    if (!userData) {
      setError("User not found");
      return;
    }

    const user = JSON.parse(userData);
    if (user.password !== formData.password) {
      setError("Invalid password");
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

    alert("Password reset successfully! Please login with your new password.");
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

  const styles = {
    container: {
      maxWidth: "400px",
      margin: "50px auto",
      padding: "20px",
      border: "1px solid #ddd",
      borderRadius: "8px",
      backgroundColor: "#f9f9f9",
    },
    form: {
      display: "flex",
      flexDirection: "column",
      gap: "15px",
    },
    input: {
      padding: "10px",
      border: "1px solid #ccc",
      borderRadius: "4px",
      fontSize: "16px",
    },
    button: {
      padding: "12px",
      backgroundColor: "#007bff",
      color: "white",
      border: "none",
      borderRadius: "4px",
      fontSize: "16px",
      cursor: "pointer",
    },
    linkButton: {
      background: "none",
      border: "none",
      color: "#007bff",
      cursor: "pointer",
      textDecoration: "underline",
      fontSize: "14px",
    },
    error: {
      color: "red",
      fontSize: "14px",
      marginTop: "5px",
    },
    puzzle: {
      padding: "10px",
      backgroundColor: "#e9ecef",
      border: "1px solid #ced4da",
      borderRadius: "4px",
      textAlign: "center",
      fontSize: "18px",
      fontWeight: "bold",
    },
  };

  return (
    <div style={styles.container}>
      {mode === "signup" && (
        <form onSubmit={handleSignup} style={styles.form}>
          <h2>Sign Up</h2>
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleInputChange}
            placeholder="First Name"
            style={styles.input}
          />
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleInputChange}
            placeholder="Last Name"
            style={styles.input}
          />
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleInputChange}
            placeholder="Username"
            style={styles.input}
          />
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            placeholder="Password (min 6 characters)"
            style={styles.input}
          />
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleInputChange}
            placeholder="Confirm Password"
            style={styles.input}
          />
          {error && <div style={styles.error}>{error}</div>}
          <button type="submit" style={styles.button}>
            Sign Up
          </button>
          <button
            type="button"
            onClick={() => setMode("login")}
            style={styles.linkButton}
          >
            Already have an account? Login
          </button>
        </form>
      )}

      {mode === "login" && (
        <form onSubmit={handleLogin} style={styles.form}>
          <h2>Login</h2>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleInputChange}
            placeholder="Username"
            style={styles.input}
          />
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            placeholder="Password"
            style={styles.input}
          />
          {error && <div style={styles.error}>{error}</div>}
          <button type="submit" style={styles.button}>
            Login
          </button>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <button
              type="button"
              onClick={() => setMode("signup")}
              style={styles.linkButton}
            >
              Create Account
            </button>
            <button
              type="button"
              onClick={() => setMode("reset")}
              style={styles.linkButton}
            >
              Forgot Password?
            </button>
          </div>
        </form>
      )}

      {mode === "reset" && (
        <form onSubmit={handleResetPassword} style={styles.form}>
          <h2>Reset Password</h2>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleInputChange}
            placeholder="Username"
            style={styles.input}
          />

          {puzzle.question && (
            <>
              <div style={styles.puzzle}>
                Solve this puzzle: {puzzle.question}
              </div>
              <input
                type="number"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                placeholder="Your answer"
                style={styles.input}
              />
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="New Password (min 6 characters)"
                style={styles.input}
              />
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                placeholder="Confirm New Password"
                style={styles.input}
              />
            </>
          )}

          {error && <div style={styles.error}>{error}</div>}
          <button type="submit" style={styles.button}>
            {puzzle.question ? "Reset Password" : "Generate Puzzle"}
          </button>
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
            style={styles.linkButton}
          >
            Back to Login
          </button>
        </form>
      )}
    </div>
  );
}

export default Login;
