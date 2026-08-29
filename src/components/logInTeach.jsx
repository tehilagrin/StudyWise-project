import '../App.css'
import { useState } from 'react'
import { useAuth } from './Authcontext';

export const LogInTeach = ({ listOfTeachers }) => {
  const { login } = useAuth();
  const [teacherId, setTeacherId] = useState('');
  const [teacherPassword, setTeacherPassword] = useState('');

  const checkTeacher = (e) => {
    e.preventDefault();
    const teacher = listOfTeachers.find(t => String(t.id) === teacherId && t.password === teacherPassword);
    if (teacher) {
      login('teacher', { name: teacher.name, id: teacher.id });
    } else {
      alert('ת"ז או סיסמה שגויים, אנא נסי שוב');
    }
  }

  return (
    <div className="auth-card">
      <h3>👨🏫 התחברות מורה</h3>
      <p className="subtitle">ברוכה השבה! הכנסי את הפרטים שלך</p>
      <form onSubmit={checkTeacher} className="form">
        <div className="form-group">
          <label>תעודת זהות</label>
          <input type="text" placeholder="הכניסי מזהה..." value={teacherId} onChange={(e) => setTeacherId(e.target.value)} />
        </div>
        <div className="form-group">
          <label>סיסמה</label>
          <input type="password" placeholder="הכניסי סיסמה..." value={teacherPassword} onChange={(e) => setTeacherPassword(e.target.value)} />
        </div>
        <button type="submit" className="btn-primary">התחברי →</button>
      </form>
    </div>
  );
}

export default LogInTeach;
