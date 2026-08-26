import { useState } from 'react';
import '../App.css';

export const AddExerciseForm = ({ onAddExercise, exerciseList }) => {
  // משתני State לשדות הטופס
  const [title, setTitle] = useState('');
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');

  // פונקציית השליחה
  const handleSubmit = (e) => {
    e.preventDefault(); // מניעת רענון של הדף

    // בדיקה שכל השדות מולאו
    if (!title.trim() || !question.trim() || !answer.trim()) {
      alert('אנא מילאי את כל השדות');
      return;
    }

    // יצירת אובייקט תרגיל חדש
    const newExercise = {
      id: exerciseList.length + 1, 
      text: title,
      question: question,
      answer: answer
    };

    // שליחת האובייקט לפונקציה שקיבלנו מ-App
    onAddExercise(newExercise);

    // ניקוי השדות לאחר ההוספה
    setTitle('');
    setQuestion('');
    setAnswer('');
  };

  return (
    <div className="main">
      <div className="page">
        <div className="card">
          <div className="card-title"><span>➕ הוספת תרגיל חדש (מורה)</span></div>

          <form onSubmit={handleSubmit} className="form">
            <div className="form-group">
              <label>כותרת התרגיל:</label>
              <input
                type="text"
                placeholder="למשל: תרגיל 3"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>השאלה:</label>
              <input
                type="text"
                placeholder="הקלידי את השאלה..."
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>תשובה נכונה:</label>
              <input
                type="text"
                placeholder="הקלידי את התשובה הצפויה..."
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
              />
            </div>

            <button type="submit" className="btn-secondary">
              הוספי תרגיל
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddExerciseForm;