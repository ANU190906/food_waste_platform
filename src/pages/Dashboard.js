import Navbar from "../components/Navbar";

function Dashboard(){

const user=
JSON.parse(localStorage.getItem("user"));

const donations=
JSON.parse(localStorage.getItem("donations"))||[];

const my=
donations.filter(d=>d.donor===user.name);

const available=
donations.filter(d=>d.status==="Available");

return(
<div>
<Navbar/>

<div className="container mt-5">

<h2 className="text-success">
Welcome {user.name}
</h2>

{user.role==="donor" ? (

<div className="row">

<div className="col-md-6">
<div className="card-box">
<h4>Total Donations</h4>
<h1>{my.length}</h1>
</div>
</div>

<div className="col-md-6">
<div className="card-box">
<h4>Meals Saved</h4>
<h1>{my.length*5}</h1>
</div>
</div>

</div>

):(

<div className="row">

<div className="col-md-6">
<div className="card-box">
<h4>Food Available</h4>
<h1>{available.length}</h1>
</div>
</div>

<div className="col-md-6">
<div className="card-box">
<h4>Meals Ready</h4>
<h1>{available.length*4}</h1>
</div>
</div>

</div>

)}

</div>
</div>
)

}

export default Dashboard;