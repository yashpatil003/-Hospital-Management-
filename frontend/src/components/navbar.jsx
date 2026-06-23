import { useEffect,useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"

function Navbar(){

const [user,setUser]=useState(null)

const navigate=useNavigate()

useEffect(()=>{

fetchUser()

},[])


const fetchUser=async()=>{

try{

const token=
localStorage.getItem(
"access"
)

const response=
await axios.get(

"http://127.0.0.1:8000/api/profile/",

{

headers:{

Authorization:
`Bearer ${token}`

}

}

)

setUser(
response.data
)

}

catch(error){

console.log(error)

}

}


const handleLogout=()=>{

localStorage.removeItem(
"access"
)

localStorage.removeItem(
"refresh"
)

navigate("/")

}


return(

<nav
className=
"navbar navbar-expand-lg bg-white shadow px-4 py-3"
>

<div>

<h4 className="fw-bold">

🏥 Hospital ERP

</h4>

</div>


<div
className=
"d-flex align-items-center gap-2"
>

<span>

Welcome

<b>

{" "}
{user?.username}

</b>

{" "}
({user?.role})

</span>


{

user?.role==="patient"

&&

<>

<button
className="btn btn-primary"
onClick={()=>
navigate(
"/appointments"
)
}
>

Book Appointment

</button>


<button
className="btn btn-warning"
onClick={()=>
navigate(
"/myappointments"
)
}
>

My Appointments

</button>

</>

}



{

user?.role==="doctor"

&&

<button
className="btn btn-info"
onClick={()=>
navigate(
"/doctor"
)
}
>

Doctor Dashboard

</button>

}


<button
className="btn btn-danger"
onClick={
handleLogout
}
>

Logout

</button>

</div>

</nav>

)

}

export default Navbar