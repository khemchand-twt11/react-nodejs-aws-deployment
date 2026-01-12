import { useState } from "react";
import { register } from "../api/auth.api";
import { useNavigate } from "react-router-dom";
import "../index.css"

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate()
  async function handleRegister() {
    try {
      await register({email, password });
      alert("Registration successful. Please login.");
      navigate("/")
    } catch (err: any) {
      alert(err.message);
    }
  }

  return (
    <div className="middle-container">
      <div>
      <h2>Register</h2>
      <input
        className="input"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <br/>
      <br/>
      <input
       className="input"
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />
       <br/>
       <br/>
      <button className="button" onClick={handleRegister} style={{marginLeft:"0px"}}>Register</button>
      </div>
    </div>
  );
}
