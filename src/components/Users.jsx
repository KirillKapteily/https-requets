import React, { Component, useEffect, useState } from "react";
import axios from "axios";
axios.defaults.baseURL = "https://jsonplaceholder.typicode.com";

const UsersList = ({ users }) => {
    return (
        <ul>
            {
                users.map(({ id, username, email }) => (
                    <li key={id}>
                        <h2>{username}</h2>
                        <a href={email}>{username}'s Email!</a>
                    </li>
                ))
            }
        </ul>
    )
}

export default function Users() {
    const [users, setUsers] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {

        const fetchUsers = async () => {
            setIsLoading(true)
            try {
                const response = await axios.get("/users")
                setUsers(response.data)
                setIsLoading(false);
            } catch (err) {
                console.log(err);
                setError(err)
            } finally{
            setIsLoading(false);
            }
        }

        fetchUsers();

    }, [])

    return (
    <>
        <div>
            {error && <p>"I think there's been a glitch, oh, yeah"</p>}
            {isLoading ? <p>Loading...</p> : <UsersList users={users} />}
        </div>
    </>

    )
}