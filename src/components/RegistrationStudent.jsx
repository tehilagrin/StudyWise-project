import '../App.css'
import { useState } from 'react'

export const RegistrationStudent = ( { addStudent } ) => {
    const [userName, setUserName] = useState("")
    const [userId, setUserId] = useState("")
    const [userEmail, setUserEmail] = useState("")
    const [userPassword, setUserPassword] = useState("")

    const handleSubmit = () => {
      if (!userName.trim() || !userId.trim() || !userEmail.trim() || !userPassword.trim()) return alert("יש למלא את כל השדות");
      if (!/^[a-zA-Z\u0590-\u05FF\s]+$/.test(userName.trim())) return alert("השם חייב להכיל רק אותיות בעברית או באנגלית");
      if (userId.trim().length !== 9 || isNaN(userId.trim())) return alert("מספר זהות חייב להכיל 9 ספרות");
      if (!userEmail.includes('@') || !userEmail.includes('.')) return alert("כתובת מייל אינה תקינה");
      if (userPassword.length < 6) return alert("הסיסמה חייבת להכיל לפחות 6 תווים");

      const newStudent = {
        id: userId,
        name: userName,
        email: userEmail,
        password: userPassword,
        role: 'student'
      }
      setUserName("")
      setUserId("")
      setUserEmail("")
      setUserPassword("")
      addStudent(newStudent)
    }

  return (
    <div className="auth-card">
      <h3>📝 רישום תלמידה</h3>
      <p className="subtitle">צורי חשבון חדש</p>
      <div className="form">
        <div className="form-group">
          <label>שם מלא</label>
          <input type="text" value={userName} placeholder="הכניסי את שמך" onChange={(e) => setUserName(e.target.value)} />
        </div>
        <div className="form-group">
          <label>מספר זהות</label>
          <input type="text" value={userId} placeholder="הכניסי מספר זהות" onChange={(e) => setUserId(e.target.value)} />
        </div>
        <div className="form-group">
          <label>מייל</label>
          <input type="email" value={userEmail} placeholder="example@mail.com" onChange={(e) => setUserEmail(e.target.value)} />
        </div>
        <div className="form-group">
          <label>סיסמה</label>
          <input type="password" value={userPassword} placeholder="הכניסי סיסמה" onChange={(e) => setUserPassword(e.target.value)} />
        </div>
        <button className="btn-primary" onClick={handleSubmit}>הרשמה →</button>
      </div>
    </div>
  )
}

export default RegistrationStudent