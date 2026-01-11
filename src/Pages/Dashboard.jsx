import { Link } from "react-router-dom";

function Dashboard() {


  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        Welcome to Student Attendance System
      </h2>

      <p className="text-gray-600 mb-6">
        Manage and track student attendance easily.
      </p>
     <Link to="/attendance">
      <button
        className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition">
        Go to Attendance
      </button>
      </Link>
    </div>
  );
}

export default Dashboard;
