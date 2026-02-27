function Login() {
  return (
    <div style={style}>
      <h2>Student Login</h2>
      <form>
        <input type="email" placeholder="Email" required /><br/><br/>
        <input type="password" placeholder="Password" required /><br/><br/>
        <button>Login</button>
      </form>
    </div>
  )
}

const style = { padding: "20px", textAlign: "center" }
export default Login