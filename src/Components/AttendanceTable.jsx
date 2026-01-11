
import StudentRow from "./StudentRow";

function AttendanceTable({ students, toggleStatus, updateRemarks }) {
  return (
    <>
      {/* Action Buttons */}
      <div className="bg-gray-50 px-6 py-4 flex justify-end gap-3">
        <button className="border px-6 py-2 rounded-lg">Export CSV</button>
        <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg">
          Save Attendance
        </button>
      </div>

      {/* Attendance Table */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-indigo-600 text-white">
              <th className="px-6 py-4 text-left">Roll No</th>
              <th className="px-6 py-4 text-left">Student Name</th>
              <th className="px-6 py-4 text-center">Status</th>
              <th className="px-6 py-4 text-left">Remarks</th>
            </tr>
          </thead>
          <tbody>
            {students.length > 0 ? (
              students.map((student) => (
                <StudentRow
                  key={student.id}
                  student={student}
                  toggleStatus={toggleStatus}
                  updateRemarks={updateRemarks}
                />
              ))
            ) : (
              <tr>
                <td colSpan={4} className="px-6 py-4 text-center">
                  No students found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default AttendanceTable;
