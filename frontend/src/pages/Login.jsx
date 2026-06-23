import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import { FaHospital, FaUser, FaLock } from "react-icons/fa"

function Login() {

    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)

    const navigate = useNavigate()

    const handleLogin = async () => {

        if (!username || !password) {

            alert("Please enter username and password")
            return

        }

        setLoading(true)

        try {

            const response = await axios.post(

                "http://127.0.0.1:8000/api/token/",

                {

                    username: username.trim(),
                    password: password

                }

            )


            const accessToken =
            response.data.access


            localStorage.setItem(
                "access",
                accessToken
            )

            localStorage.setItem(
                "refresh",
                response.data.refresh
            )


            const profile =
            await axios.get(

                "http://127.0.0.1:8000/api/profile/",

                {

                    headers:{

                        Authorization:
                        `Bearer ${accessToken}`

                    }

                }

            )


            if(
                profile.data.role==="doctor"
            ){

                navigate(
                "/doctor"
                )

            }

            else{

                navigate(
                "/dashboard"
                )

            }

        }

        catch(error){

            console.log(
                error?.response?.data
            )

            alert(
                "Invalid Credentials"
            )

        }

        finally{

            setLoading(false)

        }

    }

    return (

        <div
            className="container-fluid"
            style={{
                minHeight: "100vh",
                background:
                "linear-gradient(135deg,#0f172a,#1e3a8a,#2563eb)"
            }}
        >

            <div className="row min-vh-100">

                <div className="col-md-7 d-none d-md-flex flex-column justify-content-center text-white p-5">

                    <h1 className="display-3 fw-bold mb-3">

                        <FaHospital />

                        {" "}

                        Hospital Management

                    </h1>

                    <h4 className="mb-4">

                        Smart Healthcare Platform

                    </h4>

                    <p className="lead">

                        Manage appointments,
                        doctors, patient records,
                        reports, analytics and
                        notifications from one place.

                    </p>

                </div>


                <div className="col-md-5 d-flex justify-content-center align-items-center">

                    <div
                        className="card border-0 shadow-lg p-5"
                        style={{

                            width:"430px",
                            borderRadius:"25px"

                        }}
                    >

                        <div className="text-center mb-4">

                            <div

                                className=
                                "rounded-circle mx-auto d-flex justify-content-center align-items-center"

                                style={{

                                    width:"80px",
                                    height:"80px",
                                    background:"#2563eb",
                                    color:"white",
                                    fontSize:"30px"

                                }}
                            >

                                <FaHospital/>

                            </div>

                            <h2
                            className="mt-3 fw-bold"
                            >

                                Welcome Back

                            </h2>

                            <p className="text-muted">

                                Login to continue

                            </p>

                        </div>


                        <div className="input-group mb-3">

                            <span
                            className="input-group-text"
                            >

                                <FaUser/>

                            </span>

                            <input

                                className="form-control"

                                placeholder="Username"

                                value={username}

                                onChange={(e)=>

                                setUsername(
                                e.target.value
                                )

                                }

                            />

                        </div>


                        <div className="input-group mb-4">

                            <span
                            className="input-group-text"
                            >

                                <FaLock/>

                            </span>

                            <input

                                type="password"

                                className="form-control"

                                placeholder="Password"

                                value={password}

                                onChange={(e)=>

                                setPassword(
                                e.target.value
                                )

                                }

                            />

                        </div>


                        <button

                            className=
                            "btn btn-primary w-100 py-2"

                            onClick={
                            handleLogin
                            }

                            disabled={
                            loading
                            }

                        >

                            {

                            loading

                            ?

                            "Signing In..."

                            :

                            "Login"

                            }

                        </button>


                        {/* NEW ADDED */}

                        <button

                        className=
                        "btn btn-outline-primary w-100 mt-3"

                        onClick={()=>
                        navigate(
                        "/register"
                        )
                        }

                        >

                        Create Account

                        </button>


                        <div className="text-center mt-4">

                            <small className="text-muted">

                                Hospital ERP • Django • React • AWS

                            </small>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    )

}

export default Login