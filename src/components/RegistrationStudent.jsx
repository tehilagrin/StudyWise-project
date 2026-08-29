import '../App.css'
import { useState } from 'react'

export const RegistrationStudent = ( { addStudent } ) => {
    const [userName, setUserName] = useState("")
    const [userId, setUserId] = useState("")
    const [userEmail, setUserEmail] = useState("")
    const [userPassword, setUserPassword] = useState("")

    const handleSubmit = () => {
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
