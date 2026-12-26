import StudentCard from "./StudentCard";
function StudentList({ students }) {
    if (!students || students.length === 0) {
        return <h3>No students available.</h3>;
    }
    return (
        <div className="student-list">
            {students.map((student) => (
                <StudentCard key={student.id} student={student} />
            ))}
        </div>
    );
}
export default StudentList;