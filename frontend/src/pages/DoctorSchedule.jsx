import { useState, useEffect } from "react"
import Navbar from "../components/Navbar"
import axios from "axios"

function DoctorSchedule() {

    const [day, setDay] = useState("")
    const [startTime, setStartTime] = useState("")
    const [endTime, setEndTime] = useState("")
    const [schedules, setSchedules] = useState([])

    useEffect(() => {

        fetchSchedules()

    }, [])

    const fetchSchedules = async () => {

        try {

            const token =
            localStorage.getItem(
                "access"
            )

            const response =
            await axios.get(

                "http://127.0.0.1:8000/api/schedules/",

                {

                    headers: {

                        Authorization:
                        `Bearer ${token}`

                    }

                }

            )

            setSchedules(
                response.data
            )

        }

        catch(error){

            console.log(
                error.response?.data
            )

        }

    }

    const saveSchedule = async () => {

        try {

            const token =
            localStorage.getItem(
                "access"
            )

            console.log(
                "TOKEN:",
                token
            )

            const response =
            await axios.post(

                "http://127.0.0.1:8000/api/schedules/",

                {

                    day,
                    start_time: startTime,
                    end_time: endTime

                },

                {

                    headers: {

                        Authorization:
                        `Bearer ${token}`

                    }

                }

            )

            console.log(
                response.data
            )

            alert(
                "Schedule Saved Successfully"
            )

            setDay("")
            setStartTime("")
            setEndTime("")

            fetchSchedules()

        }

        catch(error){

            console.log(
    JSON.stringify(
        error.response?.data,
        null,
        2
    )
)

alert(
    JSON.stringify(
        error.response?.data,
        null,
        2
    )
)

            console.log(
                "DATA:",
                error.response?.data
            )

            alert(

                JSON.stringify(

                    error.response?.data,

                    null,

                    2

                )

            )

        }

    }

    return(

        <>

        <Navbar/>

        <div className="container mt-5">

            <div className="card shadow border-0 p-4">

                <h2 className="mb-4">
                    Doctor Schedule
                </h2>

                <div className="mb-3">

                    <label className="form-label">
                        Select Day
                    </label>

                    <select
                    className="form-select"
                    value={day}
                    onChange={(e)=>
                    setDay(e.target.value)}
                    >

                        <option value="">
                            Choose Day
                        </option>

                        <option>Monday</option>
                        <option>Tuesday</option>
                        <option>Wednesday</option>
                        <option>Thursday</option>
                        <option>Friday</option>
                        <option>Saturday</option>
                        <option>Sunday</option>

                    </select>

                </div>

                <div className="mb-3">

                    <label className="form-label">
                        Start Time
                    </label>

                    <input
                    type="time"
                    className="form-control"
                    value={startTime}
                    onChange={(e)=>
                    setStartTime(e.target.value)}
                    />

                </div>

                <div className="mb-3">

                    <label className="form-label">
                        End Time
                    </label>

                    <input
                    type="time"
                    className="form-control"
                    value={endTime}
                    onChange={(e)=>
                    setEndTime(e.target.value)}
                    />

                </div>

                <button
                className="btn btn-primary"
                onClick={saveSchedule}
                >
                    Save Schedule
                </button>

            </div>

            <div className="card shadow border-0 p-4 mt-4">

                <h3 className="mb-3">
                    My Schedules
                </h3>

                {

                    schedules.length === 0 ?

                    <p>
                        No schedules added yet.
                    </p>

                    :

                    schedules.map((item)=>(

                        <div
                        key={item.id}
                        className="border rounded p-3 mb-3"
                        >

                            <h5>
                                {item.day}
                            </h5>

                            <p className="mb-0">

                                {item.start_time}

                                {" - "}

                                {item.end_time}

                            </p>

                        </div>

                    ))

                }

            </div>

        </div>

        </>

    )

}

export default DoctorSchedule