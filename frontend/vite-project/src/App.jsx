// import heroImg from './assets/hero.png'
// import './App.css'
// import axios from 'axios'
// import { useEffect, useState } from 'react'

// function App(){

//   let [userlist, setUserlist] = useState([])

//   let getusers = async()=>{
//     let response = await axios.get("http://localhost:8000/users")
//     console.log(response.data)

//     let users = response.data
//     setUserlist([...users])
//   }

//   useEffect(()=>{
//     getusers()
//   },[])

//   return (
//     <>
//     <h1>Showing our users</h1>
//     <ul>

//       {
//         userlist.map((user , index)=>{
//           return 
//           <table border="1">
//       <thead>
//         <tr>
//           <th>ID</th>
//           <th>Name</th>
//           <th>Email</th>
//         </tr>
//       </thead>
//       <tbody>
//         {users.map((user) => (
//           <tr key={user.id}>
//             <td>{user.id}</td>
//             <td>{user.name}</td>
//             <td>{user.email}</td>
//           </tr>
//         ))}
//       </tbody>
//     </table>
//         })
//       }
//     </ul>
//     </>
//   )
// }
// export default App







// import axios from "axios"
// import { useEffect, useState } from "react"

// function App() {

//   const [userlist, setUserlist] = useState([])
//   const [name, setName] = useState("")
//   const [email, setEmail] = useState("")

//   const [isLogin, setIsLogin] = useState(false)
//   const [page, setPage] = useState("login") // login | signup | home

//   // ================= GET USERS =================
//   const getusers = async () => {
//     const res = await axios.get("http://localhost:8000/users")
//     setUserlist(res.data)
//   }

//   useEffect(() => {
//     if (isLogin) getusers()
//   }, [isLogin])

//   // ================= SIGNUP =================
//   const signup = async () => {
//     try {
//       await axios.post("http://localhost:8000/users/signup", {
//         name,
//         email
//       })

//       alert("Signup successful")

//       setName("")
//       setEmail("")

//       setPage("login")
//       getusers()   // ✅ ADD THIS (important)
//     } catch (err) {
//       alert(err.response.data.detail)
//     }
//   }
//   // ================= LOGIN =================
//   const login = async () => {
//     try {
//       await axios.post("http://localhost:8000/users/login", {
//         email
//       })

//       setIsLogin(true)
//       setPage("home")
//       getusers()   // ✅ ADD THIS
//     } catch (err) {
//       alert(err.response?.data?.detail || "Login failed")
//     }
//   }

//   // ================= LOGOUT =================
//   const logout = () => {
//     setIsLogin(false)
//     setPage("login")
//   }

//   // ================= UI =================

//   if (page === "signup") {
//     return (
//       <>
//         <h2>Signup</h2>
//         <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
//         <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
//         <button onClick={signup}>Signup</button>

//         <p onClick={() => setPage("login")}>Go to Login</p>
//       </>
//     )
//   }

//   if (page === "login") {
//     return (
//       <>
//         <h2>Login</h2>
//         <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
//         <button onClick={login}>Login</button>

//         <p onClick={() => setPage("signup")}>Create Account</p>
//       </>
//     )
//   }

//   const updateUser = async () => {
//     try {
//       await axios.put(`http://localhost:8000/users/${editUser.id}`, {
//         name: editName,
//         email: editEmail
//       })

//       alert("User updated")
//       setEditUser(null)
//       getusers()
//     } catch (err) {
//       alert("Update failed")
//     }
//   }


//   {
//     editUser && (
//       <div style={{
//         position: "fixed",
//         top: 0,
//         left: 0,
//         width: "100%",
//         height: "100%",
//         background: "rgba(0,0,0,0.5)",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center"
//       }}>
//         <div style={{ background: "#fff", padding: "20px" }}>
//           <h3>Edit User</h3>

//           <input
//             value={editName}
//             onChange={(e) => setEditName(e.target.value)}
//             placeholder="Name"
//           />

//           <input
//             value={editEmail}
//             onChange={(e) => setEditEmail(e.target.value)}
//             placeholder="Email"
//           />

//           <br /><br />

//           <button onClick={updateUser}>Update</button>
//           <button onClick={() => setEditUser(null)}>Cancel</button>
//         </div>
//       </div>
//     )
//   }



//   const deleteUser = async (id) => {
//     const confirmDelete = window.confirm("Are you sure you want to delete?")

//     if (!confirmDelete) return

//     try {
//       await axios.delete(`http://localhost:8000/users/${id}`)
//       alert("User deleted")
//       getusers()
//     } catch (err) {
//       alert("Delete failed")
//     }
//   }


//   // ================= HOME (CRUD PAGE) =================
//   return (
//     <>
//       <h1>Users Dashboard</h1>
//       <button onClick={logout}>Logout</button>
//       <a href="http://127.0.0.1:8000/docs" target="_blank">
//         <button>Add User (API Docs)</button>
//       </a>

//       <table border="1">
//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>Name</th>
//             <th>Email</th>
//             <th>Edit</th>
//           </tr>
//         </thead>

//         <tbody>
//           {userlist.map((u) => (
//             <tr key={u.id}>
//               <td>{u.id}</td>
//               <td>{u.name}</td>
//               <td>{u.email}</td>
//               <td><td>
//                 <button onClick={() => startEdit(u)}>Edit</button>
//                 <button onClick={() => deleteUser(u.id)}>Delete</button>
//               </td></td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </>
//   )
// }

// export default App




import axios from "axios"
import { useEffect, useState } from "react"

function App() {

  const [userlist, setUserlist] = useState([])
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")

  const [isLogin, setIsLogin] = useState(false)
  const [page, setPage] = useState("login")

  // EDIT STATES
  const [editUser, setEditUser] = useState(null)
  const [editName, setEditName] = useState("")
  const [editEmail, setEditEmail] = useState("")

  // ================= GET USERS =================
  const getusers = async () => {
    const res = await axios.get("http://localhost:8000/users")
    setUserlist(res.data)
  }

  useEffect(() => {
    if (isLogin) getusers()
  }, [isLogin])

  // ================= SIGNUP =================
  const signup = async () => {
    try {
      await axios.post("http://localhost:8000/users/signup", {
        name: name.trim(),
        email: email.trim()
      })

      alert("Signup successful")

      setName("")
      setEmail("")
      setPage("login")

    } catch (err) {
      alert(err.response?.data?.detail || "Signup failed")
    }
  }

  // ================= LOGIN =================
  const login = async () => {
    try {
      if (!email) {
        alert("Email required")
        return
      }

      await axios.post("http://localhost:8000/users/login", {
        email: email.trim()
      })

      setIsLogin(true)
      setPage("home")
      getusers()

    } catch (err) {
      alert(err.response?.data?.detail || "Login failed")
    }
  }

  // ================= LOGOUT =================
  const logout = () => {
    setIsLogin(false)
    setPage("login")
  }

  // ================= EDIT =================
  const startEdit = (user) => {
    setEditUser(user)
    setEditName(user.name)
    setEditEmail(user.email)
  }

  const updateUser = async () => {
    try {
      await axios.put(`http://localhost:8000/users/${editUser.id}`, {
        name: editName,
        email: editEmail
      })

      alert("User updated")
      setEditUser(null)
      getusers()

    } catch (err) {
      alert("Update failed")
    }
  }

  // ================= DELETE =================
  const deleteUser = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete?")

    if (!confirmDelete) return

    try {
      await axios.delete(`http://localhost:8000/users/${id}`)
      alert("User deleted")
      getusers()

    } catch (err) {
      alert("Delete failed")
    }
  }

  // ================= SIGNUP PAGE =================
  if (page === "signup") {
    return (
      <>
        <h2>Signup</h2>

        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <br /><br />

        <button onClick={signup}>Signup</button>

        <p onClick={() => setPage("login")} style={{ cursor: "pointer" }}>
          Go to Login
        </p>
      </>
    )
  }

  // ================= LOGIN PAGE =================
  if (page === "login") {
    return (
      <>
        <h2>Login</h2>

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <br /><br />

        <button onClick={login}>Login</button>

        <p onClick={() => setPage("signup")} style={{ cursor: "pointer" }}>
          Create Account
        </p>
      </>
    )
  }

  // ================= HOME PAGE =================
  return (
    <>
      <h1>Users Dashboard</h1>

      {/* <button style={width} onClick={logout}>Logout</button> */}
      <button style={{ width: "100px" , marginLeft: "25px"}} onClick={logout}>
  Logout
</button>

      <a href="http://127.0.0.1:8000/docs" target="_blank">
        <button>Add User</button>
      </a>

      <br /><br />

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {userlist.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>
                <button onClick={() => startEdit(u)}>Edit</button>
                <button onClick={() => deleteUser(u.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ================= EDIT POPUP ================= */}
      {editUser && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: "rgba(0,0,0,0.5)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}>
          <div style={{ background: "#fff", padding: "20px", borderRadius: "10px" }}>
            <h3>Edit User</h3>

            <input
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              placeholder="Name"
            />

            <br /><br />

            <input
              value={editEmail}
              onChange={(e) => setEditEmail(e.target.value)}
              placeholder="Email"
            />

            <br /><br />

            <button onClick={updateUser}>Update</button>
            <button onClick={() => setEditUser(null)}>Cancel</button>
          </div>
        </div>
      )}
    </>
  )
}

export default App