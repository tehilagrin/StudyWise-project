
  import { Routes, Route, Link } from "react-router-dom"
  import Home from "./components/Home"
  import RegistrationStudent from "./components/RegistrationStudent"
  import RegistrationTeach from "./components/RegistrationTeach"
  import ManagementPage from "./components/ManagementPage"
  import SubmittingAnExercise from "./components/Submit-exercise"
  import AddExerciseForm from "./components/AddExerciseForm"
  import LogInStudent from "./components/logInStudent"
  import LogInTeach from "./components/logInTeach"
  import { useState } from 'react'
  import './App.css'

  function App() {
    // משתה  שסופר את מספר התרגילים שהוגשו
    const [Submittedexercises, setSubmittedExercises] = useState(1029)
    //משתנה שסופר את מספר התלמידים
    const [Students, setStudents] = useState(250)    
    //משתנה שמכיל את רשימת התלמידים
    const [listOfStudents, setListOfStudents] = useState([
      { id: 1, name: "Alice", email: "alice@gmail.com" }
    ])
    //משתנה שמכיל את רשימת המורים
    const [listOfTeachers, setListOfTeachers] = useState([
      { id: 1, name: "Mr. Smith", email: "mr.smith@gmail.com", subject: "Math" }
    ])
    //פונקציה שמוסיפה תלמיד חדש לרשימת התלמידים ומעדכנת את מספר התלמידים
    const addStudent = (newStudent) => {

      setStudents(prev => prev + 1)
      setListOfStudents([...listOfStudents, newStudent])

    }
    //פונקציה שמוסיפה מורה חדש לרשימת המורים
    const AddTeacher = (newTeacher) => {
      setListOfTeachers([...listOfTeachers, newTeacher])
    }

    // 1. רשימת התרגילים המרכזית
  const [exerciseList, setExerciseList] = useState([
   { id: 1, text: " גאוגרפיה", question: "באיזה יבשת נמצאת ברזיל", answer: "דרום אמריקה" },
    { id: 2, text: "תורה", question: " כמה ילדים היו לאהרון הכהן?", answer: "4" }
  ]);

  // 2. פונקציה להוספת תרגיל חדש (עבור טופס המורה)
  const AddExercise = (newExercise) => {
    setExerciseList((prev) => [...prev, newExercise]);
  };

    return (
      <div className="app">
        {/* Sidebar */}
        <div className="sidebar">
          <div className="sidebar-logo">
            <h2>StudyWise</h2>
            <span>פלטפורמת למידה חכמה</span>
          </div>
          <Link to="LogInTeach">👨‍🏫 התחברות מורה</Link>
          <Link to="LogInStudent">👩‍🎓 התחברות תלמיד</Link>
          <Link to="Home">🏠 דף הבית</Link>
          <Link to="RegistrationStudent">רישום לתלמידה</Link>
          <Link to="RegistrationTeach">👨‍🏫 רישום למורה</Link>
          <Link to="AddExerciseForm">✅ הוספת תרגיל</Link>
          <Link to="Submit-exercise">📤 הגשת  תרגיל</Link>
          <Link to="ManagementPage">⚙️ ניהול</Link>
        </div>


     <Routes>
        <Route path="LogInTeach" element={<LogInTeach listOfTeachers={listOfTeachers} />} />
        <Route path="LogInStudent" element={<LogInStudent listOfStudents={listOfStudents} />} />
        <Route path="/" element={<Home Students={Students} Submittedexercises={Submittedexercises} />} />
        <Route path="Home" element={<Home Students={Students} Submittedexercises={Submittedexercises} />} />
        <Route path="RegistrationStudent" element={<RegistrationStudent addStudent={addStudent} />} />
        <Route path="RegistrationTeach" element={<RegistrationTeach AddTeacher={AddTeacher} />} />
        <Route path="ManagementPage" element={<ManagementPage listOfStudents={listOfStudents} listOfTeachers={listOfTeachers} />} />
        <Route path="Submit-exercise" element={<SubmittingAnExercise exerciseList={exerciseList} onAddExercise={AddExercise} setSubmittedExercises={setSubmittedExercises} />} />
        <Route path="AddExerciseForm" element={<AddExerciseForm onAddExercise={AddExercise} exerciseList={exerciseList} />} />
      </Routes>

      </div>
    )
  }

  export default App