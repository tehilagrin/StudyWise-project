import { useNavigate } from 'react-router-dom';
import '../App.css';

export const SubmittingAnExercise = ({ exerciseList }) => {
  const navigate = useNavigate();

  return (
    <div className="main">
      <div className="page">
        <div className="page-header">
          <h2>📤 הגשת תרגיל</h2>
          <p>בחרי תרגיל להגשה</p>
        </div>

        <div className="card">
          <div className="card-title"><span>רשימת תרגילים</span></div>
          <div className="form">
            {exerciseList.map((ex) => (
              <button key={ex.id} className="btn-secondary" onClick={() => navigate(`/exercise/${ex.id}`)}>
                {ex.text}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubmittingAnExercise;
