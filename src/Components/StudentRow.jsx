// function StudentRow({student}) {
//   return (
//     <>
   
//     <tr className="border-b">
//       <td className="px-6 py-4">{student.roll}</td>
//       <td className="px-6 py-4">{student.name}</td>
//       <td className="px-6 py-4 text-center">{student.status}</td>
//       <td className="px-6 py-4">{student.remarks}</td>
//     </tr>
  


    
//     </>
//   )
// }


// export default StudentRow;
// import StudentRow from "./StudentRow";

// function AttendanceTable({ students, toggleStatus, updateRemarks }) {
//   return (
//     <>
//       {/* Action Buttons */}
//       <div className="bg-gray-50 px-6 py-4 flex justify-end gap-3">
//         <button className="border px-6 py-2 rounded-lg">Export CSV</button>
//         <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg">
//           Save Attendance
//         </button>
//       </div>

//       {/* Attendance Table */}
//       <div className="bg-white rounded-xl shadow-lg overflow-hidden">
//         <table className="w-full">
//           <thead>
//             <tr className="bg-indigo-600 text-white">
//               <th className="px-6 py-4 text-left">Roll No</th>
//               <th className="px-6 py-4 text-left">Student Name</th>
//               <th className="px-6 py-4 text-center">Status</th>
//               <th className="px-6 py-4 text-left">Remarks</th>
//             </tr>
//           </thead>

//           <tbody>
//             {students.map((student) => (
//               <StudentRow
//                 key={student.id}
//                 student={student}
//                 toggleStatus={toggleStatus}
//                 updateRemarks={updateRemarks}
//               />
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </>
//   );
// }

// export default AttendanceTable;
function StudentRow({ student, toggleStatus, updateRemarks }) {
  return (
    <tr className="border-b">
      <td className="px-6 py-4">{student.roll}</td>
      <td className="px-6 py-4">{student.name}</td>
      <td className="px-6 py-4 text-center">
        <button
          onClick={() => toggleStatus(student.id)}
          className={`px-3 py-1 rounded text-white ${
            student.status === "present" ? "bg-green-600" : "bg-red-600"
          }`}
        >
          {student.status}
        </button>
      </td>
      <td className="px-6 py-4">
        <input
          value={student.remarks}
          onChange={(e) => updateRemarks(student.id, e.target.value)}
          className="w-full border px-2 py-1 rounded"
        />
      </td>
    </tr>
  );
}

export default StudentRow;
