
import React, { useEffect, useState } from 'react'
import { listStudents, clearStudents } from '../api/studentApi'
import StudentCard from './StudentCard'
import Pagination from './Pagination'

export default function StudentList({ refreshTrigger }){
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(false)
  const [q, setQ] = useState('')
  const [standard, setStandard] = useState('')
  const [page, setPage] = useState(0)
  const [totalPages, setTotalPages] = useState(0)
  const [totalElements, setTotalElements] = useState(0)

  const size = 5

  const fetch = async () =>{
    setLoading(true)
    const res = await listStudents({ page, size, q: q.trim(), standard: standard || null })
    setStudents(res.content)
    setTotalPages(res.totalPages)
    setTotalElements(res.totalElements)
    setLoading(false)
  }

  useEffect(() => { fetch() }, [refreshTrigger, page, q, standard])

  const handleClearAll = async () => {
    await clearStudents()
    setPage(0)
    setQ('')
    setStandard('')
    fetch()
  }

  return (
    <div className="bg-white shadow rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">Enrolled Students</h2>
        <div className="text-sm text-gray-500">Total: {totalElements}</div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
        <input placeholder="Search by student or parent" value={q} onChange={e=>{ setQ(e.target.value); setPage(0) }} className="p-2 border rounded md:col-span-2" />
        <select value={standard} onChange={e=>{ setStandard(e.target.value); setPage(0) }} className="p-2 border rounded">
          <option value="">All standards</option>
          {Array.from({length:10}).map((_,i)=> <option key={i+1} value={i+1}>Std {i+1}</option>)}
        </select>
      </div>
      {loading && <div className="text-sm text-gray-500">Loading…</div>}
      {!loading && students.length===0 && <div className="text-sm text-gray-500">No students found.</div>}
      <div className="space-y-3">{students.map(s => <StudentCard key={s.id} student={s} />)}</div>
      <div className="mt-6 flex items-center justify-between">
        <Pagination page={page} totalPages={totalPages} onPage={setPage} />
        <button className="px-3 py-2 rounded border text-sm" onClick={handleClearAll}>Clear all (demo)</button>
      </div>
    </div>
  )
}
