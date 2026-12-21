import React, { useState } from 'react'
import './Login.css'
import { Link, useNavigate } from 'react-router-dom';

export default function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const loginForm = async (e) => {
    e.preventDefault();

    try {

      const response = await fetch("http://localhost:3000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: email,
          password: password
        })
      })

      //do not forget the await 
      const data = await response.json()

      if (response.ok) {
        setMessage(data.user.name+": "+data.message)
        setTimeout(() => {
          setMessage("")
          navigate("/home")
        }, 2000);

      } else {

        setError(data.message)
      }

    } catch (error) {

      console.log("Error:", error);

    }
  }

  return (
    <main className="login-page">
      <section className="login-card" aria-labelledby="login-title">
        <div className="login-heading">
          <h1 id="login-title">Welcome back</h1>
          <p style={{ color: "red" }}>{error}</p>
        </div>

        <form className="login-form" onSubmit={loginForm}>
          <label htmlFor="login-email">Email address</label>
          <input
            id="login-email"
            name="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            name="password"
            type="password"
            placeholder="Enter your password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">Sign in</button>
        </form>

        <p>
          Don't have an account?
          <Link to="/"> Create Account</Link>
        </p>
      </section>

      {/* message ------------------------------------------------------------- */}
      {message && (
        <div className="success-message">
          <span>✓</span>
          {message}
        </div>
      )}
    </main>
  )
}
