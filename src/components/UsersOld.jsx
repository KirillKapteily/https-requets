import React, { Component } from "react";
import axios from "axios";
axios.defaults.baseURL = "https://jsonplaceholder.typicode.com";

const UsersList = ({ users }) => {
    return (
        <ul>
            {users.map(({ id, username, email }) => (
                <li key={id}>
                    <h2>{username}</h2>
                    <a href={email}>{username}'s Email!</a>
                </li>

            ))}
        </ul>
    )
}

export default class UsersOld extends Component {
    state = {
        users: [],
        setLoading: false
    }

    async componentDidMount() {
        try {
            this.setState({ isLoading: true })
            const response = await axios.get("/users");
            this.setState({
                users: response.data,
                isLoading: false
            })
        } catch (err) {
            console.log(err);
        }

    }
    render() {
        const { users, isLoading } = this.state
        return (
            <div>
                {isLoading ? <h1>Loading</h1> : <UsersList users={users} />}
            </div>
        )
    }
}