import '../App.css'
import { useState } from 'react'

  function RegisterTeacher( { AddTeacher } ) {
  // משתנים ייחודיים לדף הרשמת מורה
  const [teacherName, setTeacherName] = useState('');
  const [teacherEmail, setTeacherEmail] = useState('');
  const [teacherId, setTeacherId] = useState(''); // למשל: תעודת זהות
  const [subject, setSubject] = useState(''); // למשל: מקצוע הוראה

  const handleSubmit = () => {
    // 1. יצירת אובייקט מורה
    const newTeacher = {
      id: teacherId,
      name: teacherName,
      email: teacherEmail,
      subject: subject,
    };

    // 2. שליחה לרכיב הראשי
    AddTeacher(newTeacher);

    // 3. איפוס השדות בטופס המורה
    setTeacherName('');
    setTeacherEmail('');
    setSubject('');
  };

  return (
    <div className="main">
      <div className="auth-wrapper">
        <div className="auth-card">
          <h3>👨‍🏫 הרשמת מורה</h3>
          <p className="subtitle">צורי חשבון חדש למורה</p>
          <div className="form">
            <div className="form-group">
              <label>שם מלא</label>
              <input placeholder="שם המורה" value={teacherName} onChange={(e) => setTeacherName(e.target.value)} />
            </div>
            <div className="form-group">
              <label>תעודת זהות</label>
              <input placeholder="תעודת זהות" value={teacherId} onChange={(e) => setTeacherId(e.target.value)} />
            </div>
            <div className="form-group">
              <label>מייל</label>
              <input placeholder="מייל" value={teacherEmail} onChange={(e) => setTeacherEmail(e.target.value)} />
            </div>
            <div className="form-group">
              <label>מקצוע</label>
              <input placeholder="מקצוע הוראה" value={subject} onChange={(e) => setSubject(e.target.value)} />
            </div>
            <button className="btn-primary" onClick={handleSubmit}>רישום למורה  →</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RegisterTeacher;