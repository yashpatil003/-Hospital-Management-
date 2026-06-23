import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import Navbar from "../components/Navbar"
import axios from "axios"

import {
FaCalendarCheck,
FaUserMd,
FaClock,
FaFilePrescription
}
from "react-icons/fa"

function MyAppointments(){

const navigate = useNavigate()

const [
appointments,
setAppointments
] = useState([])

const [
loading,
setLoading
] = useState(true)

useEffect(()=>{

fetchAppointments()

},[])

const fetchAppointments = async()=>{

try{

const token =
localStorage.getItem(
"access"
)

const response =
await axios.get(

"http://127.0.0.1:8000/api/appointments/",

{

headers:{

Authorization:
`Bearer ${token}`

}

}

)

setAppointments(
response.data
)

}

catch(error){

console.log(error)

}

finally{

setLoading(false)

}

}

return(

<>

<Navbar/>

<div
className="container-fluid py-5"
style={{

background:
"linear-gradient(to right,#eef2ff,#f8fafc)",

minHeight:"100vh"

}}
>

<div className="container">

<div className="d-flex justify-content-between mb-4">

<div>

<h2 className="fw-bold">

<FaCalendarCheck />

{" "}

My Appointments

</h2>

<p className="text-muted">

Track all scheduled consultations

</p>

</div>

</div>

{

loading ?

<div className="text-center mt-5">

<div
className="spinner-border"
></div>

<p className="mt-3">

Loading appointments...

</p>

</div>

:

appointments.length === 0 ?

<div
className="card p-5 text-center shadow"
>

<h4>

No Appointments Found

</h4>

<p className="text-muted">

Book your first appointment

</p>

</div>

:

<div className="row">

{

appointments.map(
(item)=>(

<div
className="col-md-6 col-lg-4 mb-4"
key={item.id}
>

<div
className="card border-0 shadow-lg h-100"
style={{
borderRadius:"20px"
}}
>

<div
className="card-body"
>

<h5
className="fw-bold"
>

Appointment
#{item.id}

</h5>

<hr />

<p>

<FaCalendarCheck />

{" "}

{item.appointment_date}

<br />

{item.appointment_time}         

</p>

<p>

<FaUserMd />

{" "}

Doctor:
Dr. {item.doctor_name}

</p>

<p>

<FaClock />

{" "}

<span
className={

item.status === "approved"

?

"badge bg-success"

:

item.status === "rejected"

?

"badge bg-danger"

:

"badge bg-warning"

}
>

{item.status}

</span>

</p>

{

item.status === "approved" && (

<button

className="btn btn-primary w-100 mt-3"

onClick={() =>
navigate(
"/prescriptions"
)
}
>

<FaFilePrescription />

{" "}

View Prescription

</button>

)

}

</div>

</div>

</div>

)

)

}

</div>

}

</div>

</div>

</>

)

}

export default MyAppointments