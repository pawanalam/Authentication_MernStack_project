import React from 'react'
import './Register.css'

export default function Register() {
    const registerSubmit = (e)=>{
      
    }
    return (
        <main className="register-page">
            <section className="register-card" aria-labelledby="register-title">
                <header className="register-heading">
                    <h1 id="register-title">Create your account</h1>
                    <p>Fill in your details to get started.</p>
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
                    />

                    <label htmlFor="register-email">Email address</label>
                    <input
                        id="register-email"
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        autoComplete="email"
                        required
                    />

                    <label htmlFor="register-password">Password</label>
                    <input
                        id="register-password"
                        name="password"
                        type="password"
                        placeholder="Create a password"
                        autoComplete="new-password"
                        required
                    />

                    <button type="submit">Create account</button>
                </form>

                <p className="register-footer">Your information will be kept private.</p>
            </section>
        </main>
    )
}