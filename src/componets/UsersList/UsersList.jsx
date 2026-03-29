import React from 'react'
import UserCard from '../UserCard/UserCard'
import "./UsersList.css"

export default function UsersList({users}) {
  return (

    <div className='users-list'>
        {users.map((user) => (
            <UserCard key={user.id} user={user} />
        ))}
    </div>
  )
}
