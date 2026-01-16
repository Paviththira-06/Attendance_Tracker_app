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
