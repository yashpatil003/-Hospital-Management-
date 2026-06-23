import {
BrowserRouter,
Routes,
Route
}
from "react-router-dom"

import Login from "./pages/Login"
import Register from "./pages/Register"
import Dashboard from "./pages/Dashboard"
import DoctorDashboard from "./pages/DoctorDashboard"
import Appointments from "./pages/Appointments"
import MyAppointments from "./pages/MyAppointments"
import DoctorPrescription from "./pages/DoctorPrescription"
import PatientPrescriptions from "./pages/PatientPrescriptions"
import DoctorSchedule from "./pages/DoctorSchedule" 



function App(){

return(

<BrowserRouter>

<Routes>

<Route
path="/"
element={<Login/>}
/>

<Route
path="/register"
element={<Register/>}
/>

<Route
path="/dashboard"
element={<Dashboard/>}
/>

<Route
path="/doctor"
element={<DoctorDashboard/>}
/>


<Route
path="/doctor/schedule"
element={<DoctorSchedule/>}
/>


<Route
path="/appointments"
element={<Appointments/>}
/>

<Route
path="/myappointments"
element={<MyAppointments/>}
/>

<Route
path="/doctor/prescription"
element={<DoctorPrescription/>}
/>

<Route
path="/prescriptions"
element={<PatientPrescriptions/>}
/>



</Routes>



</BrowserRouter>

)

}

export default App