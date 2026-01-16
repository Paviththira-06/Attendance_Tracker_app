import { Link } from "react-router-dom";

function Dashboard() {


  return (
  <div className="max-w-7xl mx-auto px-4 py-20 text-center flex flex-col items-center">
  <h2 className="text-5xl font-bold text-gray-800 mb-8">
    Welcome to Student Attendance System
  </h2>

<div className="mt-12 flex justify-center">
  <Link to="/attendance">
    <button
      className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition">
      Go to Attendance
    </button>
  </Link>
</div>
</div>

  );
}

export default Dashboard;
