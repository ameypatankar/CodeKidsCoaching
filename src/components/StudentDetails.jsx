
import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getStudent } from '../api/studentApi'

export default function StudentDetails(){
  const { id } = useParams()
  const [student, setStudent] = useState(null)

  useEffect(()=>{
    let isMounted = true
    getStudent(id).then(s => { if(isMounted) setStudent(s) })
    return ()=> isMounted = false
  }, [id])

  if(!student) return <div className="p-6">Loading…</div>

  return (
    <div className="max-w-3xl mx-auto p-6">
      <Link to="/" className="text-sm text-indigo-600 hover:underline">← Back</Link>
      <div className="bg-white shadow rounded-lg p-6 mt-3">
        <div className="flex gap-6">
          <div className="w-28 h-28 rounded overflow-hidden bg-gray-100 flex items-center justify-center">
            {student.photo ? <img src={student.photo} alt={student.name} className="w-full h-full object-cover" /> : <div className="text-gray-400">No photo</div>}
          </div>
          <div>
            <h2 className="text-2xl font-bold">{student.name}</h2>
            <div className="text-sm text-gray-500">Std {student.standard} • Age {student.age}</div>
            <div className="mt-3">
              <div><strong>Parent:</strong> {student.parentName}</div>
              <div><strong>Contact:</strong> {student.contact}</div>
            </div>
          </div>
        </div>
        <div className="mt-6">
          <h3 className="font-semibold">Notes</h3>
          <p className="text-gray-700 mt-2">{student.notes || '—'}</p>
        </div>
      </div>
    </div>
  )
}
