import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [phone,setPhone]=useState("");
  const [password,setPassword]=useState("");

  const login=()=>{

    let users=
      JSON.parse(localStorage.getItem("users"))||[];

    const user=users.find(
      u=>u.phone===phone &&
      u.password===password
    );

    if(!user){
      alert("Invalid Login");
      return;
    }

    localStorage.setItem(
      "user",
      JSON.stringify(user)
    );

    navigate("/dashboard");
  };

  return(
    <div className="container mt-5">
      <div
        className="card-box mx-auto"
        style={{maxWidth:"400px"}}
      >
        <h2 className="text-success text-center">
          FoodShare Login
        </h2>

        <input
          autoComplete="off"
          placeholder="Phone"
          onChange={(e)=>setPhone(e.target.value)}
        />

        <input
          autoComplete="new-password"
          type="password"
          placeholder="Password"
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button onClick={login}>
          Login
        </button>

        <p
          className="text-success mt-3"
          style={{cursor:"pointer"}}
          onClick={()=>navigate("/signup")}
        >
          Create account
        </p>
      </div>
    </div>
  );
}

export default Login;