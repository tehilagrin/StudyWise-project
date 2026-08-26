import { useState } from 'react';
import '../App.css';

export const SubmittingAnExercise = ({ exerciseList, setSubmittedExercises }) => {
  // אם לא הועברה רשימה ב-Props, נגדיר ברירת מחדל כדי למנוע קריסה
  const exercises = exerciseList || [
    { id: 1, text: " גאוגרפיה", question: "באיזה יבשת נמצאת ברזיל", answer: "דרום אמריקה" },
    { id: 2, text: "תורה", question: " כמה ילדים היו לאהרון הכהן?", answer: "4" }
  ];

  // שמירת התרגיל שנבחר ב-select
  const [selectedId, setSelectedId] = useState(exercises[0]?.id || '');
  // שמירת תשובת המשתמש
  const [userAnswer, setUserAnswer] = useState('');
  // הודעת פידבק לתשובה
  const [feedback, setFeedback] = useState('');

  // מציאת התרגיל שנבחר כרגע
  const currentExercise = exercises.find((ex) => Number(ex.id) === Number(selectedId));

  // בדיקת הפתרון
  const handleSolve = () => {
    if (!userAnswer.trim()) {
      setFeedback('אנא הקלידי תשובה');
      return;
    }
      console.log('User answer:', `"${userAnswer}"`);
      console.log('Correct answer:', `"${currentExercise?.answer}"`);
    if (currentExercise && userAnswer.trim() == String(currentExercise.answer)) {
      setFeedback('תשובה נכונה! 🎉');
    } else {
      setFeedback('תשובה שגויה, נסי שוב ❌');
    }
    setSubmittedExercises(prev => prev + 1); // עדכון מספר התרגילים שהוגשו
  };

  return (
    <div className="main">
      <div className="page">
        <div className="page-header">
          <h2>📤 הגשת תרגיל</h2>
          <p>בחרי תרגיל והגישי את הפתרון שלך</p>
        </div>

        <div className="card">
          <div className="card-title"><span>בחרי תרגיל להגשה</span></div>

          <div className="form">
            <div className="form-group">
              <label>תרגיל</label>
              <select
                value={selectedId}
                onChange={(e) => {
                  setSelectedId(e.target.value);
                  setFeedback('');
                  setUserAnswer('');
                }}
              >
                {exercises.map((ex) => (
                  <option key={ex.id} value={ex.id}>
                    {ex.text}
                  </option>
                ))}
              </select>
            </div>

            {/* הצגת השאלה ושדה התשובה */}
            {currentExercise && (
              <div className="form-group" style={{ marginTop: '15px' }}>
                <label>שאלה: {currentExercise.question}</label>
                <input
                  type="text"
                  placeholder="הקלידי תשובה..."
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                />
              </div>
            )}

            <button className="btn-secondary" onClick={handleSolve}>
              פיתרי
            </button>

            {feedback && (
              <p style={{ marginTop: '10px', fontWeight: 'bold' }}>{feedback}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubmittingAnExercise;