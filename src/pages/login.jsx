import React, { useEffect } from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import "../app.css";

function Login() {
    const navigate = useNavigate()
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
 
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);


   

useEffect(()=>{
async function Login() {
    setLoading(true);
    setError(false);
    try {
      const response = await fetch("https://dummyjson.com/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: name, password: password }),
        credentials: "include",
      });
      if (!response.ok) {
        throw new Error("not okkk");
      }
     const data = await response.json();
   console.log(data)
      const token= data.accessToken
localStorage.setItem("token",token ) 
 navigate('/dashboard');

      setLoading(false);
    } catch (error) {
      setError(error);
    }
  }
},[])

  if (loading) return <p>Loading....</p>;
  if (error) return <p>{error}</p>;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          marginTop: "43px",
          border: "1px solid #0003",
          width: "30%",
          display: "flex",
          flexDirection: "column",
          borderRadius: "5px",
        }}
      >
        <h1 style={{ padding: "10px", fontSize: "34px", textAlign: "center" }}>
          Login
        </h1>
        <form style={{ padding: "20px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
            <label>Enter Your Name</label>
            <input
              style={{ border: "1px solid #0003" }}
              type="text"
              id="name"
              name="name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
              }}
            ></input>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "3px",
              paddingTop: "10px",
            }}
          >
            <label>Enter Your Password</label>
            <input
              style={{ border: "1px solid #0003" }}
              type="text"
              id="name"
              name="name"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
              }}
            ></input>
          </div>
          <button style={{ border: "1px solid #0003" , backgroundColor:"black", color:"white" , padding:"4px 10px", marginTop:"20px"}} onClick={()=>Login()}> Login</button>
        </form>
      </div>
    </div>
  );
}

export default Login;
