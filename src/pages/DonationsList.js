import {useEffect,useState} from "react";
import Navbar from "../components/Navbar";

function DonationsList(){

const [donations,setDonations]=useState([]);

const user=
JSON.parse(localStorage.getItem("user"));

useEffect(()=>{
setDonations(
JSON.parse(localStorage.getItem("donations"))||[]
)
},[]);

const updateStatus=(i,status)=>{
let data=[...donations];

data[i].status=status;

if(status==="Claimed"){
data[i].claimedBy=user.name;
}

localStorage.setItem(
"donations",
JSON.stringify(data)
);

setDonations(data);
};

const getRemaining=(d)=>{
const end=
d.createdAt+(d.expiry*3600000);

const left=end-Date.now();

if(left<=0) return "Expired";

const hrs=
Math.floor(left/3600000);

return hrs+" hrs left";
};

const getColor=(d)=>{
const end=
d.createdAt+(d.expiry*3600000);

const left=end-Date.now();

if(left<3600000) return "red";
if(left<7200000) return "orange";

return "green";
};

return(
<div>
<Navbar/>

<div className="container mt-5">

<h2 className="text-success">
Food List
</h2>

{donations.map((d,i)=>(

<div key={i} className="card-box mb-3">

<h4>{d.food}</h4>

<p>Qty: {d.quantity}</p>
<p>Location: {d.location}</p>
<p>Donor: {d.donor}</p>

<p style={{color:getColor(d)}}>

⏳ {getRemaining(d)}

</p>

<p>Status: {d.status}</p>

{d.claimedBy &&
<p>Claimed By: {d.claimedBy}</p>}

{user.role==="receiver" &&
d.status==="Available" &&
getRemaining(d)!=="Expired" &&(

<button
onClick={()=>updateStatus(i,"Claimed")}
>
Claim
</button>

)}

{user.role==="receiver" &&
d.status==="Claimed" &&
d.claimedBy===user.name &&(

<button
onClick={()=>updateStatus(i,"Picked Up")}
>
Picked Up
</button>

)}

{user.role==="receiver" &&
d.status==="Picked Up" &&
d.claimedBy===user.name &&(

<button
onClick={()=>updateStatus(i,"Delivered")}
>
Delivered
</button>

)}

</div>

))}

</div>
</div>
)

}

export default DonationsList;