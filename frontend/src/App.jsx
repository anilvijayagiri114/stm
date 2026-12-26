import { useState ,useEffect} from 'react'

import StudentList from './components/StudentList'
import Loading from './components/Loading'
import ErrorMessage from './components/ErrorMessage'
import { getStudents } from './services/studentService'

import './App.css'

function App() {
  const [students, setStudents] = useState([]); //storing
  const [loading, setLoading] = useState(true); //tracing
  const [error, setError] = useState(null); //tracing error
  const [search, setSearch] = useState(''); //searching


  async function fetchStudents() {
    try {
      setLoading(true);
      const data = await getStudents();
      setStudents(data); //update the react state
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchStudents();
  }, []);

const filteredStudents = students.filter(student =>{
  return (
    student.name.toLowerCase().includes(search.toLowerCase())
 ||

    student.email.toLowerCase().includes(search.toLowerCase())
  );
});


  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={() => window.location.reload()} />;
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1>Student Directory</h1>
        <p>Search for students by name or email:</p>
      </header>
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <div className="dashboard">
        <div className="stats-card">
          <h2>Student Statistics</h2>
          <p>Total Students: {filteredStudents.length}</p>
        </div>
        <div className="stats-card">
          <h2>{filteredStudents.length}</h2>
          <p>Students Found</p>
        </div>
      </div>
      <div className="search-container">
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button onClick={fetchStudents}>Refresh</button>
      </div>
      <StudentList students={filteredStudents} />
    </div>
  );
}

export default App
