import React from 'react'
import './Register.css'
import { useState } from 'react'
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [emailError, setEmailError] = useState("");

    const [message, setMessage] = useState("");


    const navigate = useNavigate()

    const registerSubmit = async (e) => {
        e.preventDefault();

        const userData = {
            name: name,
            email: email,
            password: password
        }

        try {
            const response = await fetch("http://localhost:3000/api/auth/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(userData)
            })

            const data = await response.json();
            // console.log(data);

            if (response.ok) {
                setMessage(data.message);

                setTimeout(() => {
                    setMessage("")
                    navigate("/login")
                }, 2000);

            } else {
                setEmailError(data.message)
            }

        } catch (error) {

            console.log("the Error is:", error);
        }
    }
    return (
        <main className="register-page">
            <section className="register-card" aria-labelledby="register-title">
                <header className="register-heading">
                    <h1 id="register-title">Create your account</h1>
                    <p style={{ color: "red" }}>{emailError}</p>

                </header>

                <form className="register-form" onSubmit={registerSubmit}>
                    <label htmlFor="register-name">Full name</label>
                    <input
                        id="register-name"
                        name="name"
                        type="text"
                        placeholder="Your name"
                        autoComplete="name"
                        required
                        value={name}
                        onChange={(e) => { setName(e.target.value) }}
                    />

                    <label htmlFor="register-email">Email address</label>
                    <input
                        id="register-email"
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => { setEmail(e.target.value) }}
                    />

                    <label htmlFor="register-password">Password</label>
                    <input
                        id="register-password"
                        name="password"
                        type="password"
                        placeholder="Create a password"
                        autoComplete="new-password"
                        required
                        value={password}
                        onChange={(e) => { setPassword(e.target.value) }}
                    />

                    <button type="submit">Create account</button>
                </form>

                <p>
                    Already have account?
                    <Link to="/login">SignIn</Link>
                </p>
            </section>

            {/* message ------------------------------------------------------------------- */}
            {message ?
                <div className="success-message">
                    <span>✓</span>
                    {message}
                </div>

                :
                null
            }

        </main>
    )
}