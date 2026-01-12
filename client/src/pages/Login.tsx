import { useState } from "react";
import { login } from "../api/auth.api";
import '../index.css';

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin() {
    try {
      const loggedinUser  = await login({ email, password });
      if(loggedinUser.userId){
        localStorage.setItem("userInfo", JSON.stringify(loggedinUser.userId));
      }
      alert("Login successful");
    } catch (err: any) {
      alert(err.message);
    }
  }

  return (
    <div  className="middle-container ">
      <div>
      <h2>Login</h2>
      <input className="input" onChange={e => setEmail(e.target.value)} />
      <br/>
      <br/>
      <input className="input" type="password" onChange={e => setPassword(e.target.value)} />
      <br/>
      <br/>
      <button className="button" onClick={handleLogin} style={{marginLeft:"0px"}}>Login</button>
      </div>
     
    </div>
  );
}
