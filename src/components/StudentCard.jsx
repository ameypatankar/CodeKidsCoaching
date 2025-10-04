
import React from 'react'
import { Link } from 'react-router-dom'

export default function StudentCard({ student }){
  return (
    <div className="p-3 border rounded flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-gray-100 overflow-hidden flex items-center justify-center">
          {student.photo ? <img src={student.photo} alt={student.name} className="w-full h-full object-cover" /> : <div className="text-gray-400 text-xs">No Photo</div>}
        </div>
        <div>
          <div className="font-medium">
            <Link to={`/students/${student.id}`} className="hover:underline">{student.name}</Link>
            <span className="text-sm text-gray-500"> • Std {student.standard}</span>
          </div>
          <div className="text-sm text-gray-500">Parent: {student.parentName} • {student.contact}</div>
        </div>
      </div>
      <div className="text-sm text-gray-400">#{student.id}</div>
    </div>
  )
}
