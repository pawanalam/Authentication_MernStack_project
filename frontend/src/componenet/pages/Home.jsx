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
                setMessage(data.message);
                setUsers(users.filter((item) => item._id !== id));
                setTimeout(() => {
                    setMessage("");
                }, 3000);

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

    const [message, setMessage] = useState("");

    const updateUser = async () => {

        const response = await fetch(`http://localhost:3000/api/auth/updateUser/${editId}`, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name: editName,
                email: editEmail
            })
        })

        const data = await response.json();

        if (response.ok) {
            setMessage(data.message);

            setShowPopup(false);
            // do not miss this after execute 
            getUser();

            // Now the message will disappear automatically after 3 seconds.
            setTimeout(() => {
                setMessage("");
            }, 3000);

        } else {
            alert(data.message);
        }

    }

    // search bar -----------------------------------------------------------------

    const [search, setSearch] = useState("");
    const filteredUsers = users.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
    );

    console.log(filteredUsers);


    return (
        <main className="home-page">
            <header className="home-heading">
                <div>
                    <p className="home-eyebrow">DIRECTORY</p>
                    <h1>All users</h1>
                    <p className="home-subtitle">Browse and manage your users.</p>
                </div>
                <span className="user-count">{users.length} {users.length === 1 ? 'user' : 'users'}</span>

                <input
                    type="text"
                    placeholder="Search user by name..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </header>

            {filteredUsers.length > 0 ? (
                <>
                    <section className="user-grid" aria-label="All users">
                        {filteredUsers.map((user) => (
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
                    <div className="update-user-overlay">
                        <section
                            className="update-user-modal"
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="update-user-title"
                        >
                            <div className="update-user-header">
                                <span className="update-user-eyebrow">USER DETAILS</span>
                                <h2 id="update-user-title">Edit user</h2>
                                <p>Update this user's name and email address.</p>
                            </div>

                            <div className="update-user-fields">
                                <label htmlFor="edit-user-name">Name</label>
                                <input
                                    id="edit-user-name"
                                    type="text"
                                    value={editName}
                                    onChange={(e) => setEditName(e.target.value)}
                                />

                                <label htmlFor="edit-user-email">Email address</label>
                                <input
                                    id="edit-user-email"
                                    type="email"
                                    value={editEmail}
                                    onChange={(e) => setEditEmail(e.target.value)}
                                />
                            </div>

                            <div className="update-user-actions">
                                <button
                                    className="update-user-cancel"
                                    type="button"
                                    onClick={() => setShowPopup(false)}
                                >
                                    Cancel
                                </button>
                                <button
                                    className="update-user-save"
                                    type="button"
                                    onClick={updateUser}
                                >
                                    Save changes
                                </button>
                            </div>
                        </section>
                    </div>
                )
            }

            {/* message page -------------------------------------------------------------------- */}
            {message && (
                <div className="success-message">
                    <span>✓</span>
                    {message}
                </div>
            )}

        </main >
    )
}
