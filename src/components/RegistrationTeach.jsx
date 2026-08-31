import React, { useState } from 'react';

export const RegistrationTeach = ({ AddTeacher }) => {
  const [formData, setFormData] = useState({
    name: '',
    id: '',
    password: '',
    subject: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
     if (!formData.name.trim() || !formData.id.trim() || !formData.password.trim()) return alert("יש למלא את כל השדות");
      if (!/^[a-zA-Z\u0590-\u05FF\s]+$/.test(formData.name.trim())) return alert("השם חייב להכיל רק אותיות בעברית או באנגלית");
     if (formData.id.trim().length !== 9 || isNaN(formData.id.trim())) return alert("מספר זהות חייב להכיל 9 ספרות");
      if (formData.password.length < 6) return alert("הסיסמה חייבת להכיל לפחות 6 תווים");

    AddTeacher(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <h3>הרשמת מורה 📝</h3>
      <p className="subtitle">צרי חשבון חדש למורה במערכת</p>

      {/* גריד שיוצר 2 שדות בשורה ומקצר את הגובה */}
      <div className="form-grid">
        <div className="form-group">
          <label>שם מלא</label>
          <input 
            type="text" 
            placeholder="שם המורה..."
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            required 
          />
        </div>

        <div className="form-group">
          <label>תעודת זהות</label>
          <input 
            type="text" 
            placeholder="תעודת זהות..."
            value={formData.id}
            onChange={(e) => setFormData({...formData, id: e.target.value})}
            required 
          />
        </div>

        <div className="form-group">
          <label>סיסמה</label>
          <input 
            type="password" 
            placeholder="סיסמה..."
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            required 
          />
        </div>

        <div className="form-group">
          <label>מקצוע לימוד</label>
          <input 
            type="text" 
            placeholder="לדוגמה: מתמטיקה"
            value={formData.subject}
            onChange={(e) => setFormData({...formData, subject: e.target.value})}
            required 
          />
        </div>
      </div>

      <button type="submit" className="btn-primary">הירשמי כמורה ←</button>
    </form>
  );
};

export default RegistrationTeach;