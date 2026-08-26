import '../App.css'

export const ManagementPage = ({ listOfStudents = [] }) => {
    return (
        
        <div className="main">
            {console.log(listOfStudents)}
            <div className="page">
                <div className="page-header">
                    <h2>⚙️ ניהול תלמידות</h2>
                    <p>צפי בכל התלמידות הרשומות במערכת</p>
                </div>

                <div className="card">
                    <div className="card-title">
                        <span>רשימת תלמידות</span>
                    </div>
                    <div className="table-wrapper">
                        <table>
                            <tbody>
                                {listOfStudents.length === 0 ? (
                                    <tr><td colSpan={3} className="empty-table">אין תלמידות רשומות עדיין 🎓</td></tr>
                                
                                ) : (
                                    listOfStudents.map((student) => (
                                        <tr key={student.id}>
                                            <td>{student.name}</td>
                                            <td>{student.email}</td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ManagementPage
