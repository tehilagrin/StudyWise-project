import { Routes, Route, Link, Navigate } from "react-router-dom"
import { useState } from 'react'
import { AuthProvider, useAuth } from "./components/Authcontext"

import Home from "./components/Home"
import RegistrationStudent from "./components/RegistrationStudent"
import RegistrationTeach from "./components/RegistrationTeach"
import ManagementPage from "./components/ManagementPage"
import SubmittingAnExercise from "./components/Submit-exercise"
import Exercise from "./components/Exercise"
import AddExerciseForm from "./components/AddExerciseForm"
import LogInStudent from "./components/logInStudent"
import LogInTeach from "./components/logInTeach"
import './App.css'

function MainLayout() {
  const { currentUser, logout } = useAuth();

  // מצב תצוגה במסך הכניסה: 'loginStudent' | 'loginTeacher' | 'regStudent' | 'regTeacher'
  const [authMode, setAuthMode] = useState('loginStudent');

  const [Submittedexercises, setSubmittedExercises] = useState(1029);
  const [Students, setStudents] = useState(250);
  
  const [listOfStudents, setListOfStudents] = useState([
    { id: 1, name: "Alice", password: "1234", email: "alice@gmail.com", role: 'student' }
  ]);
  
  const [listOfTeachers, setListOfTeachers] = useState([
    { id: 1, name: "Mr. Smith", password: "1234", subject: "Math", role: 'teacher' }
  ]);

  const addStudent = (newStudent) => {
    setStudents(prev => prev + 1);
    setListOfStudents(prev => [...prev, newStudent]);
    setAuthMode('loginStudent'); // מעבר להתחברות לאחר הרשמה מצלחת
  };

  const AddTeacher = (newTeacher) => {
    setListOfTeachers(prev => [...prev, newTeacher]);
    setAuthMode('loginTeacher'); // מעבר להתחברות לאחר הרשמה מצלחת
  };

  const [exerciseList, setExerciseList] = useState([
    { id: 1, text: "חשבון", question: "כמה זה 5 * 5?", answer: "25" }
  ]);

  const AddExercise = (newExercise) => {
    setExerciseList((prev) => [...prev, newExercise]);
  };

  // 1. במידה והמשתמשת אינה מחוברת - הצגת מסך התחברות / הרשמה בלבד
  if (!currentUser) {
    return (
      <div className="auth-wrapper">
        <div className="auth-card">
          {/* תפריט ניווט מהיר בין התחברות להרשמה */}
          <div className="auth-tabs">
            <button onClick={() => setAuthMode('loginStudent')} className={authMode === 'loginStudent' ? 'btn-primary' : 'btn-secondary'}>👩🎓 כניסת תלמידה</button>
            <button onClick={() => setAuthMode('loginTeacher')} className={authMode === 'loginTeacher' ? 'btn-primary' : 'btn-secondary'}>👨🏫 כניסת מורה</button>
            <button onClick={() => setAuthMode('regStudent')}   className={authMode === 'regStudent'   ? 'btn-primary' : 'btn-secondary'}>📝 הרשמת תלמידה</button>
            <button onClick={() => setAuthMode('regTeacher')}   className={authMode === 'regTeacher'   ? 'btn-primary' : 'btn-secondary'}>✏️ הרשמת מורה</button>
          </div>

          {/* הצגת הרכיב המתאים לפי הבחירה */}
          {authMode === 'loginStudent' && <LogInStudent listOfStudents={listOfStudents} />}
          {authMode === 'loginTeacher' && <LogInTeach listOfTeachers={listOfTeachers} />}
          {authMode === 'regStudent' && <RegistrationStudent addStudent={addStudent} />}
          {authMode === 'regTeacher' && <RegistrationTeach AddTeacher={AddTeacher} />}
        </div>
      </div>
    );
  }

  // 2. במידה והמשתמשת מחוברת - הצגת המערכת והסרגל הצידי לפי תפקיד
  return (
    <div className="app">
      <div className="sidebar">
        <div className="sidebar-logo">
          <h2>StudyWise</h2>
          <span>שלום, {currentUser.name} 👋</span>
        </div>

        <Link to="Home">🏠 דף הבית</Link>

        {currentUser.role === 'teacher' && (
          <>
            <Link to="AddExerciseForm">✅ הוספת תרגיל</Link>
            <Link to="ManagementPage">⚙️ ניהול ורשימות</Link>
          </>
        )}

        {currentUser.role === 'student' && (
          <Link to="Submit-exercise">📤 פתירת תרגיל</Link>
        )}

        <button 
          onClick={logout} 
          className="btn-secondary" 
          style={{ marginTop: 'auto', width: '100%' }}
        >
          🚪 התנתקות
        </button>
      </div>

      <Routes>
        <Route path="/" element={<Home Students={Students} Submittedexercises={Submittedexercises} />} />
        <Route path="Home" element={<Home Students={Students} Submittedexercises={Submittedexercises} />} />

        {currentUser.role === 'teacher' ? (
          <>
            <Route path="ManagementPage" element={<ManagementPage listOfStudents={listOfStudents} listOfTeachers={listOfTeachers} />} />
            <Route path="AddExerciseForm" element={<AddExerciseForm onAddExercise={AddExercise} exerciseList={exerciseList} />} />
            <Route path="*" element={<Navigate to="/Home" replace />} />
          </>
        ) : (
          <>
            <Route path="Submit-exercise" element={<SubmittingAnExercise exerciseList={exerciseList} />} />
            <Route path="exercise/:id" element={<Exercise exerciseList={exerciseList} setSubmittedExercises={setSubmittedExercises} />} />
            <Route path="*" element={<Navigate to="/Home" replace />} />
          </>
        )}
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <MainLayout />
    </AuthProvider>
  );
}