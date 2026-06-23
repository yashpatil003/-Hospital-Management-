import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import Navbar from "../components/Navbar"
import axios from "axios"
import {
FaUserMd,
FaCalendarAlt
}
from "react-icons/fa"

function DoctorDashboard() {

const [
appointments,
setAppointments
] = useState([])

const [
loading,
setLoading
] = useState(true)

const navigate = useNavigate()

const [search,setSearch] = useState("")
const [statusFilter,setStatusFilter] = useState("")




useEffect(() => {

fetchAppointments()

}, [])

const fetchAppointments =
async () => {

try {

const token =
localStorage.getItem(
"access"
)

const response =
await axios.get(
"http://127.0.0.1:8000/api/appointments/doctor/",
{

headers: {

Authorization:
`Bearer ${token}`

}

}
)

setAppointments(
response.data
)

}

catch (error) {

console.log(error)

}

finally {

setLoading(false)

}

}

const updateStatus =
async (id, status) => {

try {

const token =
localStorage.getItem(
"access"
)

await axios.post(

`http://127.0.0.1:8000/api/appointments/update/${id}/`,

{
status
},

{
headers: {

Authorization:
`Bearer ${token}`

}
}

)

alert(
`Appointment ${status}`
)

fetchAppointments()

}

catch (error) {

console.log(error)

}

}


const filteredAppointments =
appointments.filter((item)=>{

const matchesSearch =

item.patient_name
.toLowerCase()
.includes(
search.toLowerCase()
)

const matchesStatus =

statusFilter === ""

?

true

:

item.status === statusFilter

return (

matchesSearch &&
matchesStatus

)

})


return (

<>

<Navbar />

<div
className="container-fluid py-5"
style={{

background:
"linear-gradient(to right,#eef2ff,#f8fafc)",

minHeight: "100vh"

}}
>

<div className="container">

<h2
className="fw-bold mb-4"
>

    <div className="row mb-4">

<div className="col-md-6">

<input

type="text"

className="form-control"

placeholder="Search Patient"

value={search}

onChange={(e)=>
setSearch(
e.target.value
)
}

/>

</div>

<div className="col-md-3">

<select

className="form-select"

value={statusFilter}

onChange={(e)=>
setStatusFilter(
e.target.value
)
}

>

<option value="">
All Status
</option>

<option value="pending">
Pending
</option>

<option value="approved">
Approved
</option>

<option value="rejected">
Rejected
</option>

</select>

</div>

</div>

    <div className="mb-4">

<button

className="btn btn-dark"

onClick={()=>
navigate(
"/doctor/schedule"
)
}
>

Manage Schedule

</button>

</div>

<FaUserMd />

{" "}
Doctor Dashboard

</h2>

{

loading ?

<div className="text-center">

<div
className="spinner-border"
></div>

<p className="mt-3">

Loading...

</p>

</div>

:

filteredAppointments.length===0 
?
<div
className=
"card p-5 shadow text-center"
>

<h4>

No appointments assigned

</h4>

</div>

:

<div className="row">

{

filteredAppointments.map(
(item) => (

<div
key={item.id}
className=
"col-md-6"
>

<div
className=
"card p-4 mb-4 shadow border-0"
style={{

borderRadius:
"20px"

}}
>

<h5
className=
"fw-bold"
>

Appointment
#{item.id}

</h5>

<hr />

<p>

<FaCalendarAlt />

{" "}
Date:

{" "}

{item.appointment_date}

</p>

<p>

Patient:

<b>

{" "}
{item.patient_name}

</b>

</p>

<p>

Status:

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

<div
className=
"d-flex gap-2 mt-3 flex-wrap"
>

<button

className=
"btn btn-success"

disabled={
item.status === "approved"
}

onClick={() =>
updateStatus(
item.id,
"approved"
)
}
>

Approve

</button>

<button

className=
"btn btn-danger"

disabled={
item.status === "rejected"
}

onClick={() =>
updateStatus(
item.id,
"rejected"
)
}
>

Reject

</button>

<button

className=
"btn btn-primary"

onClick={() =>

navigate(

"/doctor/prescription",

{

state: {

appointmentId:
item.id,

patientId:
item.patient

}

}

)

}

>

Add Prescription

</button>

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

export default DoctorDashboard