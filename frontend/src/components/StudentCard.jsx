function StudentCard({ student }) {
    return (
        <div className="student-card">
            <div className="student-header">
                <h2>{student.name}</h2>
                <span className="student-id">ID: {student.id}</span>
            </div>
            <p>Age: {student.age}</p>
            <p>Major: {student.major}</p>
            <p>Email: {student.email}</p>
        </div>
    );
}
export default StudentCard;