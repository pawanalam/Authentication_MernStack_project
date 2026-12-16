import React, { useEffect, useState } from 'react'

export default function Home() {
    const [user, setUser] =useState([])

    let getUser = () => {
        fetch("http://localhost:3000/api/auth/home")
            .then((res) => {
                return res.json()
            }).then((res) => {
                setUser(res)

            }).catch((error) => console.log(error));
    }

    useEffect(() => {
        getUser()
    }, [])

    return (
        <>
            {user.map((obj, index) => {
                return (
                    <>
                        <h1>{obj.name}</h1>
                        <h1>{obj.age}</h1>
                    </>
                )
            })}
        </>
    )
}
