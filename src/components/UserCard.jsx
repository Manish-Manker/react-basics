import React from 'react'

const UserCard = ({user}) => {
    console.log("1");
    
  return (
    <div className="user-card">
      <h3>{user.name}</h3>
      <p>{user.email}</p>
    </div>
  )
}

export default UserCard