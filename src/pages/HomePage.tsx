import { Link } from 'react-router-dom'

export const HomePage = () => {
    return (
        <div>
            <h1>Bienvenue sur ExamBuilder</h1>
            <div className="flex gap-4">
                <Link to="/admin" className="bg-blue-600 text-white px-4 py-2 rounded m-2">Accéder au Dashboard</Link>
            </div>
        </div>
    )
}