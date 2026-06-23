import { useState } from "react"
import { useLocation } from "react-router-dom"
import axios from "axios"

function DoctorPrescription() {

    const location = useLocation()

    const [appointment, setAppointment] = useState(
        location.state?.appointmentId || ""
    )

    const [patient, setPatient] = useState(
        location.state?.patientId || ""
    )

    const [medicines, setMedicines] = useState("")

    const [notes, setNotes] = useState("")

    const handleSubmit = async () => {

        try {

            await axios.post(

                "http://127.0.0.1:8000/api/prescriptions/create/",

                {
                    appointment,
                    patient,
                    medicines,
                    notes
                },

                {
                    headers: {
                        Authorization:
                            `Bearer ${localStorage.getItem("access")}`
                    }
                }

            )

            alert("Prescription Created")

        }

       catch (error) {

    console.log(
        JSON.stringify(
            error.response?.data,
            null,
            2
        )
    )

    console.log(
        error.response?.status
    )

    alert(
        "Failed to create prescription"
    )

}

    }   // <-- THIS WAS MISSING

    return (

        <div className="container mt-5">

            <h2>
                Create Prescription
            </h2>

            <input
                className="form-control mb-3"
                placeholder="Appointment ID"
                value={appointment}
                readOnly
            />

            <input
                className="form-control mb-3"
                placeholder="Patient ID"
                value={patient}
                readOnly
            />

            <textarea
                className="form-control mb-3"
                placeholder="Medicines"
                onChange={(e) =>
                    setMedicines(e.target.value)
                }
            />

            <textarea
                className="form-control mb-3"
                placeholder="Notes"
                onChange={(e) =>
                    setNotes(e.target.value)
                }
            />

            <button
                className="btn btn-success"
                onClick={handleSubmit}
            >
                Save Prescription
            </button>

        </div>

    )

}

export default DoctorPrescription