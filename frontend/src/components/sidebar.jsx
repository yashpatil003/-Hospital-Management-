function Sidebar() {
  return (
    <div className="bg-dark text-white min-vh-100 p-3">
      <h3 className="mb-4">Hospital</h3>

      <ul className="nav flex-column">

        <li className="nav-item mb-3">
          <a href="#" className="nav-link text-white">
            Dashboard
          </a>
        </li>

        <li className="nav-item mb-3">
          <a href="#" className="nav-link text-white">
            Patients
          </a>
        </li>

        <li className="nav-item mb-3">
          <a href="#" className="nav-link text-white">
            Doctors
          </a>
        </li>

      </ul>
    </div>
  )
}

export default Sidebar