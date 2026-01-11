// import Header from '../Components/Header';
// import AttendanceForm from "../Components/AttendanceForm";
// import AttendanceTable from "../Components/AttendanceTable";


// function AttendancePage() {const students = [
//   { id: 1, roll: '001', name: 'Alice Johnson', status: 'present', remarks: '' },
//   { id: 2, roll: '002', name: 'Bob Smith', status: 'absent', remarks: 'Sick leave' },
//   { id: 3, roll: '003', name: 'Ekwade alize', status: 'present', remarks: '' },
// ];
//   return (
//     <>
//     <Header/>
//     <div className="max-w-7xl mx-auto px-4 py-6">
//       <h2 className="text-2xl font-bold text-gray-800 mb-6">Attendance Page</h2>
//       <AttendanceForm />
//       <AttendanceTable students={students}/>
//     </div>
//     </>
//   );
// }

// // export default AttendancePage;
// import { useState, useEffect } from "react";


// import { useState, useEffect } from "react";
// import Header from "../Components/Header";
// import AttendanceForm from "../Components/AttendanceForm";
// import AttendanceTable from "../Components/AttendanceTable";

// const initialStudents = [
//   { id: 1, roll: "001", name: "Alice Johnson", status: "present", remarks: "" },
//   { id: 2, roll: "002", name: "Bob Smith", status: "absent", remarks: "Sick leave" },
//   { id: 3, roll: "003", name: "Ekwade alize", status: "present", remarks: "" },
// ];

// function AttendancePage() {
//   const [students, setStudents] = useState(() => {
//     const saved = localStorage.getItem("students");
//     return saved ? JSON.parse(saved) : initialStudents;
//   });

//   const [search, setSearch] = useState("");
//   const [showPopup, setShowPopup] = useState(false);

//   useEffect(() => {
//     localStorage.setItem("students", JSON.stringify(students));
//   }, [students]);

//   const filteredStudents = students.filter((s) =>
//     s.name.toLowerCase().includes(search.toLowerCase())
//   );

//   const toggleStatus = (id) => {
//     setStudents((prev) =>
//       prev.map((s) =>
//         s.id === id
//           ? { ...s, status: s.status === "present" ? "absent" : "present" }
//           : s
//       )
//     );
//   };

//   const updateRemarks = (id, value) => {
//     setStudents((prev) =>
//       prev.map((s) => (s.id === id ? { ...s, remarks: value } : s))
//     );
//   };

//   // ✅ REMOVE STUDENT
//   const removeStudent = (id) => {
//     setStudents((prev) => prev.filter((s) => s.id !== id));
//   };

//   return (
//     <>
//       <Header setShowPopup={setShowPopup} />

//       <div className="max-w-7xl mx-auto px-4 py-6">
//         <h2 className="text-2xl font-bold text-gray-800 mb-6">
//           Attendance Page
//         </h2>

//         <AttendanceForm
//           search={search}
//           setSearch={setSearch}
//           students={students}
//         />

//         <AttendanceTable
//           students={filteredStudents}
//           toggleStatus={toggleStatus}
//           updateRemarks={updateRemarks}
//           removeStudent={removeStudent}
//         />
//       </div>

//       {showPopup && (
//         <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
//           <div className="bg-white p-6 rounded-lg w-96">
//             <h2 className="text-lg font-semibold mb-4">New Attendance</h2>

//             <div className="mb-4">
//               <label className="block mb-2">Select Class</label>
//               <select className="w-full px-3 py-2 border rounded">
//                 <option>Class 1</option>
//                 <option>Class 2</option>
//                 <option>Class 3</option>
//               </select>
//             </div>

//             <div className="mb-4">
//               <label className="block mb-2">Attendance Date</label>
//               <input type="date" className="w-full px-3 py-2 border rounded" />
//             </div>

//             <div className="flex justify-end gap-3">
//               <button
//                 className="px-4 py-2 border rounded"
//                 onClick={() => setShowPopup(false)}
//               >
//                 Cancel
//               </button>
//               <button
//                 className="bg-indigo-600 text-white px-4 py-2 rounded"
//                 onClick={() => setShowPopup(false)}
//               >
//                 Confirm
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

// export default AttendancePage;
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
              <label className="block mb-2">Select Class</label>
              <select className="w-full px-3 py-2 border rounded">
                <option>Class 1</option>
                <option>Class 2</option>
                <option>Class 3</option>
              </select>
            </div>

            <div className="mb-4">
              <label className="block mb-2">Attendance Date</label>
              <input type="date" className="w-full px-3 py-2 border rounded" />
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
