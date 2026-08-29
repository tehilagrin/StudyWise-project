import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../App.css';

export const Exercise = ({ exerciseList, setSubmittedExercises }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const exercise = exerciseList.find((ex) => String(ex.id) === id);

  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState('');

  if (!exercise) return <div className="main"><p>תרגיל לא נמצא</p></div>;

  const handleSolve = () => {
    if (!userAnswer.trim()) { setFeedback('אנא הקלידי תשובה'); return; }
    if (userAnswer.trim() === String(exercise.answer)) {
      setFeedback('תשובה נכונה! 🎉');
      setSubmittedExercises(prev => prev + 1);
    } else {
      setFeedback('תשובה שגויה, נסי שוב ❌');
    }
  };

  return (
    <div className="main">
      <div className="page">
        <div className="page-header">
          <h2>📝 {exercise.text}</h2>
          <p>{exercise.question}</p>
        </div>

        <div className="card">
          <div className="form">
            <div className="form-group">
              <label>תשובה</label>
              <input
                type="text"
                placeholder="הקלידי תשובה..."
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
              />
            </div>
            <button className="btn-primary" onClick={handleSolve}>הגישי</button>
            {feedback && <p style={{ textAlign: 'center', fontWeight: 'bold', marginTop: '8px' }}>{feedback}</p>}
            <button className="btn-secondary" onClick={() => navigate('/Submit-exercise')}>חזרה לרשימה</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Exercise;
