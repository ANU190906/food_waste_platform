import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");

  const signup = () => {
    if (!name || !phone || !password || !role) {
      alert("Fill all fields");
      return;
    }

    let users =
      JSON.parse(localStorage.getItem("users")) || [];

    if (users.find((u) => u.phone === phone)) {
      alert("User already exists");
      return;
    }

    users.push({
      name,
      phone,
      password,
      role
    });

    localStorage.setItem(
      "users",
      JSON.stringify(users)
    );

    alert("Signup Success");
    navigate("/");
  };

  return (
    <div className="container mt-5">
      <div
        className="card-box mx-auto"
        style={{ maxWidth: "400px" }}
      >
        <h2 className="text-success text-center">
          Signup
        </h2>

        <input
          autoComplete="off"
          placeholder="Name"
          onChange={(e)=>setName(e.target.value)}
        />

        <input
          autoComplete="off"
          placeholder="Phone"
          maxLength="10"
          onChange={(e)=>setPhone(e.target.value)}
        />

        <input
          autoComplete="new-password"
          type="password"
          placeholder="Password"
          onChange={(e)=>setPassword(e.target.value)}
        />

        <select
          onChange={(e)=>setRole(e.target.value)}
        >
          <option>Select Role</option>
          <option value="donor">Donor</option>
          <option value="receiver">Receiver</option>
        </select>

        <button onClick={signup}>
          Create Account
        </button>
      </div>
    </div>
  );
}

export default Signup;