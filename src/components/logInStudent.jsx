import '../App.css'
import { useState } from 'react'
import { useAuth } from './Authcontext';

export const LogInStudent = ({ listOfStudents }) => {
  const { login } = useAuth();
  const [studentId, setStudentId] = useState('');
  const [studentPassword, setStudentPassword] = useState('');

  const checkStudent = (e) => {
    e.preventDefault();
    const student = listOfStudents.find(s => String(s.id) === studentId && s.password === studentPassword);
    if (student) {
      login('student', { name: student.name, id: student.id });
    } else {
      alert('ת"ז או סיסמה שגויים, אנא נסי שוב');
    }
  }

  return (
    <div className="auth-card">
      <h3>👩🎓 התחברות תלמידה</h3>
      <p className="subtitle">ברוכה השבה! הכנסי את הפרטים שלך</p>
      <form onSubmit={checkStudent} className="form">
        <div className="form-group">
          <label>מספר זהות</label>
          <input type="text" placeholder="הכניסי מספר זהות..." value={studentId} onChange={(e) => setStudentId(e.target.value)} />
        </div>
        <div className="form-group">
          <label>סיסמה</label>
          <input type="password" placeholder="הכניסי סיסמה..." value={studentPassword} onChange={(e) => setStudentPassword(e.target.value)} />
        </div>
        <button type="submit" className="btn-primary">התחברי →</button>
      </form>
    </div>
  );
}

export default LogInStudent;
