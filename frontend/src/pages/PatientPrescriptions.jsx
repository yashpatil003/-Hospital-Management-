import { useEffect, useState } from "react"
import axios from "axios"

function PatientPrescriptions() {

    const [prescriptions, setPrescriptions] =
        useState([])

    useEffect(() => {

        fetchData()

    }, [])

    const fetchData = async () => {

        try {

            const response =
                await axios.get(

                    "http://127.0.0.1:8000/api/prescriptions/",

                    {

                        headers: {

                            Authorization:
                                `Bearer ${localStorage.getItem("access")}`

                        }

                    }

                )

            setPrescriptions(
                response.data
            )

        }

        catch (error) {

            console.log(error)

        }

    }

    return (

        <div className="container mt-5">

            <h2 className="mb-4">
                My Prescriptions
            </h2>

            {

                prescriptions.length === 0 ?

                    <div className="alert alert-info">

                        No prescriptions found

                    </div>

                    :

                    prescriptions.map((item) => (

                        <div
                            key={item.id}
                            className="card p-3 mb-3 shadow"
                        >

                            <h5>
                                Prescription #{item.id}
                            </h5>

                            <hr />

                            <h6>
                                Medicines
                            </h6>

                            <p>
                                {item.medicines}
                            </p>

                            <h6>
                                Notes
                            </h6>

                            <p>
                                {item.notes}
                            </p>

                            <button
                                className="btn btn-primary"
                                onClick={() =>
                                    window.open(
                                        `http://127.0.0.1:8000/api/prescriptions/${item.id}/pdf/`,
                                        "_blank"
                                    )
                                }
                            >
                                Download PDF
                            </button>

                        </div>

                    ))

            }

        </div>

    )

}

export default PatientPrescriptions