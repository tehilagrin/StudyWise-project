export const Home = ({ Students, Submittedexercises }) => {
  return (
    <div className="main">
      <div className="page">

        <div className="hero">
          <div className="hero-content">
            <div className="hero-badge">✦ פלטפורמת למידה חכמה</div>
            <h1>ברוכות הבאות ל<span>StudyWise</span> 🌸</h1>
            <p>פתרי תרגילים, קבלי ציונים מיידיים ועקבי אחרי ההתקדמות שלך</p>
          </div>
        </div>

        <div className="stats">
          <div className="stat">
            <div className="stat-icon">👩‍🎓</div>
            <span>{Students}</span>
            <p>תלמידות</p>
          </div>
          <div className="stat">
            <div className="stat-icon">📝</div>
            <span>{Submittedexercises}</span>
            <p>הגשות</p>
          </div>
          <div className="stat">
            <div className="stat-icon">⭐</div>
            <span>85</span>
            <p>ממוצע ציון</p>
          </div>
        </div>

        <div className="home-cards">
          <div className="home-feature-card pink">
            <div className="home-feature-icon">🎯</div>
            <h3>תרגילים חכמים</h3>
            <p>תרגילים מותאמים אישית לרמה שלך</p>
          </div>
          <div className="home-feature-card purple">
            <div className="home-feature-icon">⚡</div>
            <h3>בדיקה מיידית</h3>
            <p>קבלי ציון ופידבק בשניות</p>
          </div>
          <div className="home-feature-card blue">
            <div className="home-feature-icon">📊</div>
            <h3>מעקב התקדמות</h3>
            <p>ראי איך את משתפרת עם הזמן</p>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Home
