import React, { useEffect } from 'react'
import { useState } from 'react'
import UsersList from '../componets/UsersList/UsersList'
import UsersForm from '../componets/UserForm/UserForm'
import "./UsersPage.css"

export default function UsersPage() {

    const [users, setUsers] = useState([])

    useEffect(() => {
        fetch("https://dummyjson.com/users")
        .then((res) => res.json())
        .then((data) => {
            setUsers(data.users)
        })
        .catch((error) => {console.log(error)
        })
    }, [])

    const addUser = (newUser) => {
        setUsers((prevUsers) => [newUser, ...prevUsers])
    }

    const [searchValue, setSearchValue] = useState("");

    const handleSearchChange = (event) => {
        setSearchValue(event.target.value);
    }

    const filteredUsers = users.filter((user) => {
        const firstName = user.firstName.toLowerCase();
        const lastName = user.lastName.toLowerCase();
        const email = user.email.toLowerCase();
        const query = searchValue.toLowerCase();

        return firstName.includes(query) || lastName.includes(query) || email.includes(query);
    })

  return (
    <div className='users-page'>
        <h1 className='users-page__title'>Users Forms</h1>

        <UsersForm addUser={addUser}/>

        <div className='users-page__search-container'>
            <input
                type="text"
                placeholder="Search users..."
                value={searchValue}
                onChange={handleSearchChange}
                className='users-page__search'
            />
        </div>

        {filteredUsers.length === 0 ? (
            <p>No users found</p>
        ) : (
            <UsersList users={filteredUsers} />
        )}
                 
    </div>
  )
}
