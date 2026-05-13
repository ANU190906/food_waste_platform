import { useState } from "react";
import Navbar from "../components/Navbar";

function CreateDonation() {
  const [food, setFood] = useState("");
  const [quantity, setQuantity] = useState("");
  const [location, setLocation] = useState("");
  const [expiry, setExpiry] = useState("");

  const handleDonate = () => {
    if (!food || !quantity || !location || !expiry) {
      alert("Fill all fields");
      return;
    }

    const donations =
      JSON.parse(localStorage.getItem("donations")) || [];

    const user =
      JSON.parse(localStorage.getItem("user"));

    donations.push({
      food,
      quantity,
      location,
      donor: user.name,
      status: "Available",
      claimedBy: null,
      expiry,
      createdAt: Date.now()
    });

    localStorage.setItem(
      "donations",
      JSON.stringify(donations)
    );

    alert("Donation Added");

    setFood("");
    setQuantity("");
    setLocation("");
    setExpiry("");
  };

  return (
    <div>
      <Navbar />

      <div className="container mt-5">
        <div className="card-box">

          <h2 className="text-success">
            Donate Food
          </h2>

          <input
            placeholder="Food"
            value={food}
            onChange={(e)=>setFood(e.target.value)}
          />

          <input
            placeholder="Quantity"
            value={quantity}
            onChange={(e)=>setQuantity(e.target.value)}
          />

          <input
            placeholder="Location"
            value={location}
            onChange={(e)=>setLocation(e.target.value)}
          />

          <input
            type="number"
            placeholder="Expiry Hours"
            value={expiry}
            onChange={(e)=>setExpiry(e.target.value)}
          />

          <button onClick={handleDonate}>
            Donate
          </button>

        </div>
      </div>
    </div>
  );
}

export default CreateDonation;