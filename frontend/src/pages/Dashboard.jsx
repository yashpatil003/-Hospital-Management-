import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import Navbar from "../components/Navbar"
import axios from "axios"

import {
    FaCalendarCheck,
    FaClock,
    FaCheckCircle,
    FaTimesCircle,
    FaFilePrescription
}
from "react-icons/fa"

function Dashboard() {

    const navigate = useNavigate()

    const [stats, setStats] = useState({})

    const [history, setHistory] = useState({})

    useEffect(() => {

        fetchStats()

    }, [])

    const fetchStats = async () => {

        try {

            const token =
                localStorage.getItem(
                    "access"
                )

            const response =
                await axios.get(

                    "http://127.0.0.1:8000/api/appointments/stats/",

                    {

                        headers: {

                            Authorization:
                                `Bearer ${token}`

                        }

                    }

                )

            setStats(
                response.data
            )

            const historyResponse =
                await axios.get(

                    "http://127.0.0.1:8000/api/appointments/history/",

                    {

                        headers: {

                            Authorization:
                                `Bearer ${token}`

                        }

                    }

                )

            setHistory(
                historyResponse.data
            )

        }

        catch (error) {

            console.log(error)

        }

    }

    return (

        <>

            <Navbar />

            <div
                className="container py-5"
            >

                <h2
                    className="fw-bold mb-4"
                >

                    🏥 Patient Dashboard

                </h2>

                <div className="row g-4">

                    <div className="col-md-3">

                        <div className="card shadow border-0 p-4">

                            <h5>

                                <FaCalendarCheck />

                                {" "}

                                Total

                            </h5>

                            <h1>

                                {stats.total || 0}

                            </h1>

                        </div>

                    </div>

                    <div className="col-md-3">

                        <div className="card shadow border-0 p-4">

                            <h5>

                                <FaClock />

                                {" "}

                                Pending

                            </h5>

                            <h1>

                                {stats.pending || 0}

                            </h1>

                        </div>

                    </div>

                    <div className="col-md-3">

                        <div className="card shadow border-0 p-4">

                            <h5>

                                <FaCheckCircle />

                                {" "}

                                Approved

                            </h5>

                            <h1>

                                {stats.approved || 0}

                            </h1>

                        </div>

                    </div>

                    <div className="col-md-3">

                        <div className="card shadow border-0 p-4">

                            <h5>

                                <FaTimesCircle />

                                {" "}

                                Rejected

                            </h5>

                            <h1>

                                {stats.rejected || 0}

                            </h1>

                        </div>

                    </div>

                </div>

                <div className="row mt-5">

                    <div className="col-md-4">

                        <div
                            className="card shadow border-0 p-4 h-100"
                            style={{
                                borderRadius: "20px"
                            }}
                        >

                            <h4>

                                <FaFilePrescription />

                                {" "}

                                My Prescriptions

                            </h4>

                            <p className="text-muted">

                                View and download all prescriptions

                            </p>

                            <button
                                className="btn btn-primary"
                                onClick={() =>
                                    navigate(
                                        "/prescriptions"
                                    )
                                }
                            >

                                View Prescriptions

                            </button>

                        </div>

                    </div>

                    <div className="col-md-8">

                        <div
                            className="card shadow border-0 p-4"
                            style={{
                                borderRadius: "20px"
                            }}
                        >

                            <h3 className="mb-4">

                                📋 Medical History

                            </h3>

                            <div className="row text-center">

                                <div className="col-md-3">

                                    <h2 className="fw-bold">

                                        {history.total_appointments || 0}

                                    </h2>

                                    <p>

                                        Appointments

                                    </p>

                                </div>

                                <div className="col-md-3">

                                    <h2 className="fw-bold text-success">

                                        {history.approved || 0}

                                    </h2>

                                    <p>

                                        Approved

                                    </p>

                                </div>

                                <div className="col-md-3">

                                    <h2 className="fw-bold text-warning">

                                        {history.pending || 0}

                                    </h2>

                                    <p>

                                        Pending

                                    </p>

                                </div>

                                <div className="col-md-3">

                                    <h2 className="fw-bold text-primary">

                                        {history.prescriptions || 0}

                                    </h2>

                                    <p>

                                        Prescriptions

                                    </p>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </>

    )

}

export default Dashboard