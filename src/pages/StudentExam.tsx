import { useParams } from "react-router-dom"

export const StudentExam = () => {
    const { quizId } = useParams()
    return (
        <div>
            <h1>Examen en cours</h1>
            <p>Quiz ID: {quizId}</p>
        </div>
    )
}