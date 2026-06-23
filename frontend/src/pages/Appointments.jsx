import { useState, useEffect } from "react"
import Navbar from "../components/Navbar"
import axios from "axios"
import {
    FaCalendarAlt,
    FaUserMd,
    FaNotesMedical
} from "react-icons/fa"

function Appointments() {

    const [date, setDate] = useState("")
    const [notes, setNotes] = useState("")
    const [doctor, setDoctor] = useState("")
    const [doctors, setDoctors] = useState([])
    const [loading, setLoading] = useState(false)
    const [time, setTime] = useState("")    

    useEffect(() => {

        fetchDoctors()

    }, [])

    const fetchDoctors = async () => {

        try {

            const response =
                await axios.get(
                    "http://127.0.0.1:8000/api/doctors/"
                )

            setDoctors(response.data)

        }

        catch (error) {

            console.log(error)

        }

    }

    const handleSubmit = async () => {

        try {

            setLoading(true)

            const token =
            localStorage.getItem("access")

            await axios.post(

                "http://127.0.0.1:8000/api/appointments/",

                {

                    doctor,
                    appointment_date: date,
                    appointment_time: time,

                    notes

                },

                {

                    headers: {

                        Authorization:
                        `Bearer ${token}`

                    }

                }

            )

            alert(
            "Appointment booked successfully"
            )

            setDate("")
            setTime("") 
            setDoctor("")
            setNotes("")

        }

       catch(error){

console.log(
"FULL ERROR:",
error
)

console.log(
JSON.stringify(
error?.response?.data,
null,
2
))

alert(
JSON.stringify(
error?.response?.data,
null,
2
))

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

<div className="row justify-content-center">

<div className="col-lg-8">

<div
className="card border-0 shadow-lg"
style={{

borderRadius:"25px",
overflow:"hidden"

}}
>

<div
className="p-4 text-white"
style={{

background:
"linear-gradient(135deg,#2563eb,#1e40af)"

}}
>

<h2 className="fw-bold">

🏥 Book Hospital Appointment

</h2>

<p className="mb-0">

Schedule doctor visits quickly and securely

</p>

</div>


<div className="row g-0">

<div
className="col-md-5 p-5 text-white"
style={{

background:
"linear-gradient(180deg,#0f172a,#1e293b)"

}}
>

<h4 className="mb-4">

Healthcare Services

</h4>

<div className="mb-4">

<h6>✔ Specialists Available</h6>

<p className="small text-light">

Cardiology, Neurology,
Orthopedics and more

</p>

</div>


<div className="mb-4">

<h6>✔ Easy Booking</h6>

<p className="small text-light">

Book appointments instantly

</p>

</div>


<div>

<h6>✔ Email Notifications</h6>

<p className="small text-light">

Upcoming Celery reminders

</p>

</div>

</div>



<div className="col-md-7 p-5">

<div className="mb-3">

<label className="fw-bold">

<FaUserMd/>
{" "}
Select Doctor

</label>

<select
className="form-select mt-2"

value={doctor}

onChange={(e)=>
setDoctor(
e.target.value
)
}
>

<option value="">
Choose Doctor
</option>

{
doctors.map(
(doc)=>(

<option
key={doc.id}
value={doc.id}
>

Dr. {doc.username}

</option>

)
)
}

</select>

</div>



<div className="mb-3">

<label className="fw-bold">

<FaCalendarAlt/>
{" "}
Appointment Date

</label>

<input
type="date"
className="form-control mt-2"

value={date}

onChange={(e)=>
setDate(
e.target.value
)
}




/>

</div>


<div className="mb-3">

<label className="fw-bold">


Appointment Time
</label>

<input
type="time"
className="form-control mt-2"

value={time}

onChange={(e)=>
setTime(
e.target.value
)
}


/>

</div>  



<div className="mb-4">

<label className="fw-bold">

<FaNotesMedical/>
{" "}
Medical Notes

</label>

<textarea

rows="4"

className="form-control mt-2"

placeholder=
"Describe symptoms or additional notes..."

value={notes}

onChange={(e)=>
setNotes(
e.target.value
)
}
/>

</div>


<button

className=
"btn btn-primary w-100 py-3 fw-bold"

onClick={handleSubmit}

disabled={loading}

>

{
loading
?
"Booking..."
:
"Book Appointment"
}

</button>

</div>

</div>

</div>

</div>

</div>

</div>

</>

)

}

export default Appointments