import React, { useState } from 'react'
import './Login.css'

export default function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginForm = async (e) => {
       e.preventDefault();

    try {

      const response = await fetch("http://localhost:3000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({email:email, password:password})
      })

    } catch (error) {

      console.log("Error:", error);

    }
  }


  return (
    <main className="login-page">
      <section className="login-card" aria-labelledby="login-title">
        <div className="login-heading">
          <h1 id="login-title">Welcome back</h1>
          <p>Sign in to your account to continue.</p>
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

        <p className="login-footer">Enter your details to sign in securely.</p>
      </section>
    </main>
  )
}
