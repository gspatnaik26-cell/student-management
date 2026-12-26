function StudentDetails({ student }) {
  if (!student) return null;

  return (
    <div className="student-details">
      <p>
        <strong>Student Name:</strong> {student.name}
      </p>

      <p>
        <strong>Register Number:</strong> {student.registerNumber}
      </p>

      <p>
        <strong>Department:</strong> {student.department}
      </p>

      <p>
        <strong>CGPA:</strong> {student.cgpa}
      </p>

      <p>
        <strong>Academic Status:</strong> {student.status}
      </p>
    </div>
  );
}

export default StudentDetails;