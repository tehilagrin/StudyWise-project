import '../App.css'
import { useState } from 'react'

export const LogInStudent = ({ listOfStudents }) => {
  const [studentId, setStudentId] = useState('');
  const [studentName, setStudentName] = useState('');

  const checkStudent = (e) => {
    e.preventDefault();
    const studentExists = listOfStudents.some(student => String(student.id) === studentId && student.name === studentName);
    if (studentExists) {
      alert(`ברוכה הבאה, ${studentName}! 🌸`);
    } else {
      alert('אחד הנתונים שהזנת שגוי, אנא נסי שוב');
    }
  }

  return (
    <div className="main">
      <div className="auth-wrapper">
        <div className="auth-card">
          <h3>👩🎓 התחברות תלמידה</h3>
          <p className="subtitle">ברוכה השבה! הכנסי את הפרטים שלך</p>

          <form onSubmit={checkStudent} className="form">
            <div className="form-group">
              <label>שם מלא</label>
              <input type="text" placeholder="הכניסי את שמך..." value={studentName} onChange={(e) => setStudentName(e.target.value)} />
            </div>
            <div className="form-group">
              <label>מספר זהות</label>
              <input type="text" placeholder="הכניסי מספר זהות..." value={studentId} onChange={(e) => setStudentId(e.target.value)} />
            </div>
            <button type="submit" className="btn-primary">התחברי →</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default LogInStudent;
