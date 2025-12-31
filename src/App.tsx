import { Header } from './components/Header'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { HomePage } from './pages/HomePage'
import { AdminDashboard } from './pages/AdminDashboard'
import { StudentExam } from './pages/StudentExam'

function App() {

  return (
    <BrowserRouter>
      <Header />
      <main className="p-8 max-w-7xl mx-auto w-full">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/room/:quizId" element={<StudentExam />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
