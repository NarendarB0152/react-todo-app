import { useState } from "react"

function Register() {

  const [student, setStudent] = useState({
    name: "",
    email: "",
    password: ""
  })

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert("Registration Successful!")
  }

  return (
    <div style={style}>
      <h2>Student Registration</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Name" onChange={handleChange} required /><br/><br/>
        <input type="email" name="email" placeholder="Email" onChange={handleChange} required /><br/><br/>
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required /><br/><br/>
        <button type="submit">Register</button>
      </form>
    </div>
  )
}

const style = { padding: "20px", textAlign: "center" }
export default Register