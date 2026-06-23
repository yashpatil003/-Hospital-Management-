import {useState} from "react"
import axios from "axios"
import {useNavigate} from "react-router-dom"
import {
FaHospital,
FaUser,
FaLock,
FaEnvelope
}
from "react-icons/fa"

function Register(){

const navigate=
useNavigate()

const[
username,
setUsername
]=useState("")

const[
email,
setEmail
]=useState("")

const[
password,
setPassword
]=useState("")

const[
role,
setRole
]=useState(
"patient"
)

const handleRegister=
async()=>{

try{

await axios.post(

"http://127.0.0.1:8000/api/register/",

{

username,
email,
password,
role

}

)

alert(
"Registration Successful"
)

navigate("/")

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
)

)

}

}

return(

<div
className="container-fluid"
style={{

minHeight:"100vh",

background:
"linear-gradient(135deg,#0f172a,#1e3a8a,#2563eb)"

}}
>

<div
className="row min-vh-100 justify-content-center align-items-center"
>

<div
className="col-md-5"
>

<div
className="card p-5 shadow-lg border-0"
style={{

borderRadius:
"25px"

}}
>

<div
className="text-center mb-4"
>

<FaHospital
size={45}
/>

<h2
className="mt-3 fw-bold"
>

Register

</h2>

</div>


<div className="input-group mb-3">

<span className="input-group-text">

<FaUser/>

</span>

<input

className="form-control"

placeholder=
"Username"

value={username}

onChange={(e)=>
setUsername(
e.target.value
)
}

/>

</div>



<div className="input-group mb-3">

<span className="input-group-text">

<FaEnvelope/>

</span>

<input

className="form-control"

placeholder=
"Email"

value={email}

onChange={(e)=>
setEmail(
e.target.value
)
}

/>

</div>



<div className="input-group mb-3">

<span className="input-group-text">

<FaLock/>

</span>

<input

type="password"

className="form-control"

placeholder=
"Password"

value={password}

onChange={(e)=>
setPassword(
e.target.value
)
}

/>

</div>



<select

className=
"form-select mb-4"

value={role}

onChange={(e)=>
setRole(
e.target.value
)
}

>

<option
value="patient"
>

Patient

</option>

<option
value="doctor"
>

Doctor

</option>

</select>


<button

className=
"btn btn-primary w-100"

onClick={
handleRegister
}

>

Register

</button>

</div>

</div>

</div>

</div>

)

}

export default Register