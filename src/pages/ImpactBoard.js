import Navbar from "../components/Navbar";

function ImpactBoard() {
  const donations =
    JSON.parse(localStorage.getItem("donations")) || [];

  const delivered = donations.filter(
    d => d.status === "Delivered"
  );

  const totalMeals = delivered.reduce(
    (sum, d) => sum + Number(d.quantity || 0),
    0
  );

  const foodSaved = totalMeals * 0.5;

  const carbonSaved = totalMeals * 0.8;

  return (
    <div>
      <Navbar />

      <div className="container mt-5">

        <h1
          className="text-center"
          style={{ color: "#14532d" }}
        >
          Community Impact 🌱
        </h1>

        <div className="row mt-5">

          <div className="col-md-4">
            <div
              className="card-box"
              style={{
                background: "#dcfce7",
                textAlign: "center"
              }}
            >
              <h3>Meals Delivered</h3>
              <h1>{totalMeals}</h1>
            </div>
          </div>

          <div className="col-md-4">
            <div
              className="card-box"
              style={{
                background: "#bbf7d0",
                textAlign: "center"
              }}
            >
              <h3>Food Saved (kg)</h3>
              <h1>{foodSaved}</h1>
            </div>
          </div>

          <div className="col-md-4">
            <div
              className="card-box"
              style={{
                background: "#86efac",
                textAlign: "center"
              }}
            >
              <h3>CO₂ Prevented</h3>
              <h1>{carbonSaved}</h1>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

export default ImpactBoard;