import '../App.css'
import { useState } from 'react'

export const LogInTeach = ({ listOfTeachers }) => {
  const [teacherId, setTeacherId] = useState('');
  const [teacherName, setTeacherName] = useState('');

  const checkTeacher = (e) => {
    e.preventDefault();
    const teacherExists = listOfTeachers.some(teacher => String(teacher.id) === teacherId && teacher.name === teacherName);
    if (teacherExists) {
      alert(`ברוכה הבאה, ${teacherName}! 🎉`);
    } else {
      alert('אחד הנתונים שהזנת שגוי, אנא נסי שוב');
    }
  }

  return (
    <div className="main">
      <div className="auth-wrapper">
        <div className="auth-card">
          <h3>👨🏫 התחברות מורה</h3>
          <p className="subtitle">ברוכה השבה! הכנסי את הפרטים שלך</p>

          <form onSubmit={checkTeacher} className="form">
            <div className="form-group">
              <label>שם מלא</label>
              <input type="text" placeholder="הכניסי את שמך..." value={teacherName} onChange={(e) => setTeacherName(e.target.value)} />
            </div>
            <div className="form-group">
              <label>מזהה מורה</label>
              <input type="text" placeholder="הכניסי מזהה..." value={teacherId} onChange={(e) => setTeacherId(e.target.value)} />
            </div>
            <button type="submit" className="btn-primary">התחברי →</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default LogInTeach;
