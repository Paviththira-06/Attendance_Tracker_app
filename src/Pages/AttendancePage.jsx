import { useState } from "react";
import Header from "../Components/Header";
import AttendanceForm from "../Components/AttendanceForm";
import AttendanceTable from "../Components/AttendanceTable";

const initialStudents = [
  { id: 1, roll: "001", name: "Alice Johnson", status: "present", remarks: "" },
  { id: 2, roll: "002", name: "Bob Smith", status: "absent", remarks: "Sick leave" },
  { id: 3, roll: "003", name: "Ekwade Alize", status: "present", remarks: "" },
];

function AttendancePage() {
  const [students, setStudents] = useState(initialStudents);
  const [search, setSearch] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  // Filter by name OR roll number
  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.roll.toLowerCase().includes(search.toLowerCase())
  );

  const toggleStatus = (id) => {
    setStudents((prev) =>
      prev.map((s) =>
        s.id === id
          ? { ...s, status: s.status === "present" ? "absent" : "present" }
          : s
      )
    );
  };

  const updateRemarks = (id, value) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, remarks: value } : s))
    );
  };

  return (
    <>
      <Header setShowPopup={setShowPopup} />

      <div className="max-w-7xl mx-auto px-4 py-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Attendance Page
        </h2>

        {/* Pass search and setSearch to AttendanceForm */}
        <AttendanceForm search={search} setSearch={setSearch} />

        <AttendanceTable
          students={filteredStudents}
          toggleStatus={toggleStatus}
          updateRemarks={updateRemarks}
        />
      </div>

      {/* Popup for new attendance */}
     
{showPopup && (
  <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
    <div className="bg-white p-6 rounded-lg w-96">
      <h2 className="text-lg font-semibold mb-4">New Attendance</h2>

      <div className="mb-4">
        <label className="block mb-2">Roll No</label>
        <input
          type="text"
          className="w-full px-3 py-2 border rounded"
          placeholder="Enter Roll No"
        />
      </div>

      <div className="mb-4">
        <label className="block mb-2">Name</label>
        <input
          type="text"
          className="w-full px-3 py-2 border rounded"
          placeholder="Enter Name"
        />
      </div>

      <div className="mb-4">
        <label className="block mb-2">Status</label>
        <select className="w-full px-3 py-2 border rounded">
          <option value="present">Present</option>
          <option value="absent">Absent</option>
        </select>
      </div>

      <div className="mb-4">
        <label className="block mb-2">Remarks</label>
        <textarea
          className="w-full px-3 py-2 border rounded"
          placeholder="Enter remarks"
        />
      </div>

      <div className="flex justify-end gap-3">
        <button
          className="px-4 py-2 border rounded"
          onClick={() => setShowPopup(false)}
        >
          Cancel
        </button>
        <button
          className="bg-indigo-600 text-white px-4 py-2 rounded"
          onClick={() => setShowPopup(false)}
        >
          Confirm
        </button>
      </div>
    </div>
  </div>
)}

    </>
  );
}

export default AttendancePage;
