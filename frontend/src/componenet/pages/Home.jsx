import React, { useEffect, useState } from 'react'
import './Home.css'

export default function Home() {

    // [] this is important in setState 
    const [users, setUsers] = useState([]);

    let getUser = async () => {
        const response = await fetch("http://localhost:3000/api/auth/home")

        const data = await response.json();

        if (response.ok) {
            setUsers(data.users)
        }
    }

    useEffect(() => {
        getUser()
    }, [])

    // delete user ----------------------------------------------------------------------
    const deleteuser = async (id) => {

        try {
            const response = await fetch(`http://localhost:3000/api/auth/userDelete/${id}`, {
                method: "DELETE"
            });

            const data = await response.json();

            if (response.ok) {
                alert(data.message);

                setUsers(users.filter((item) => item._id !== id));
            } else {
                alert(data.message);
            }

        } catch (error) {
            console.log("the error is :", error);

        }

    }

    // upadte user ------------------------------------------------------------------
    const [showPopup, setShowPopup] = useState(false);
    const [editId, setEditId] = useState("");
    const [editName, setEditName] = useState("");
    const [editEmail, setEditEmail] = useState("");

    const updateUser = async () => {

    }


    return (
        <main className="home-page">
            <header className="home-heading">
                <div>
                    <p className="home-eyebrow">DIRECTORY</p>
                    <h1>All users</h1>
                    <p className="home-subtitle">Browse and manage your users.</p>
                </div>
                <span className="user-count">{users.length} {users.length === 1 ? 'user' : 'users'}</span>
            </header>

            {users.length > 0 ? (
                <>
                    <section className="user-grid" aria-label="All users">
                        {users.map((user) => (
                            <>
                                <article className="user-card" key={user._id}>
                                    <div className="user-card-top">
                                        <div className="user-avatar" aria-hidden="true">
                                            {user.name?.charAt(0)?.toUpperCase() || '?'}
                                        </div>
                                        <span className="user-status">User</span>
                                    </div>
                                    <div className="user-details">
                                        <h2>{user.name}</h2>
                                        <p>{user.email}</p>
                                        <p>{user.password}</p>
                                    </div>
                                    <div className="user-actions">

                                        <button onClick={() => {
                                            setShowPopup(true);
                                            setEditId(user._id);
                                            setEditName(user.name)
                                            setEditEmail(user.email)

                                        }}
                                            className="edit-button"
                                            type="button">Edit</button>

                                        <button onClick={() => deleteuser(user._id)} className="delete-button" type="button">Delete</button>
                                    </div>

                                </article >

                            </>
                        ))}
                    </section>

                </>
            ) : (
                <div className="empty-users">
                    <span className="empty-users-icon" aria-hidden="true">◎</span>
                    <h2>No users yet</h2>
                    <p>When users are available, they’ll appear here.</p>
                </div>

            )
            }

            {/* EDIT BAR------------------------------------------------------------------------------            */}

            {
                showPopup && (
                    <div className='upadteUser'>
                        name:
                        <input
                            type="text"
                            placeholder={editName}
                            onChange={(e) => setEditName(e.target.value)}
                        />

                        email:
                        <input
                            type="text "
                            placeholder={editEmail}
                            onChange={(e) => setEditEmail(e.target.value)}
                        />

                        <button
                            onClick={() =>
                                setShowPopup(false)
                            }
                        >cancel</button>
                        <button
                            type="button"
                            onClick={updateUser}
                        >upadte</button>
                    </div>
                )
            }

        </main >
    )
}
