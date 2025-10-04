
import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import StudentForm from './components/StudentForm'
import StudentList from './components/StudentList'
import StudentDetails from './components/StudentDetails'

export default function App() {
  const [refresh, setRefresh] = useState(0)
  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        <Header />
        <Routes>
          <Route path="/" element={
            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <StudentForm onNew={() => setRefresh(r => r + 1)} />
              <StudentList refreshTrigger={refresh} />
            </div>
          } />
          <Route path="/students/:id" element={<StudentDetails />} />
        </Routes>
      </div>
    </div>
  )
}
