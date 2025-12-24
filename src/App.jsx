import { useState } from 'react'
import './App.css'
import Header from './components/Header.jsx'
import Count from './components/Count.jsx'
import UserCard from './components/UserCard.jsx'

const usersInfo = [
  { id: 1, name: "John Doe", email: "john@example.com" },
  { id: 2, name: "Jane Smith", email: "jane@example.com" },
  { id: 3, name: "Mike Johnson", email: "mike@example.com" },
  { id: 4, name: "Sara Wilson", email: "sara@example.com" },
  { id: 5, name: "Alex Brown", email: "alex@example.com" },
];
function App() {
  const [darkMode, setDarkMode] = useState(false)

  const [users, setUsers] = useState(usersInfo)

  const updateUserEmail = (id, newEmail) => {
    setUsers(prevUsers =>
      prevUsers.map(user =>
        user.id === id ? { ...user, email: newEmail } : user
      )
    );
  }

  const addUser =()=>{
    const newUser = { id: users.length + 1, name: `New User ${users.length + 1}`, email: `newuser${users.length + 1}@example.com` };
    setUsers([...users, newUser]);
  }


  return (
    <>
      <div className={`app ${darkMode ? "dark" : ""}`}>
        <button onClick={() => setDarkMode(!darkMode)}>Toggle Dark Mode</button>
        Hello
        <Header />
        <Count />
        {users.map(user => (
          <div key={user.id}>
            <button onClick={() => updateUserEmail(user.id, `updated_${user.email}`)}>Update {user.name}'s Email</button>
            <UserCard user={user} />
          </div>
        ))}
        <button onClick={addUser}>Add User</button>
      </div>
    </>
  )
}

export default App
