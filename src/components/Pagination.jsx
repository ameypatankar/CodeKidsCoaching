
import React from 'react'

export default function Pagination({ page, totalPages, onPage }){
  if(totalPages <= 1) return null
  const prev = () => onPage(Math.max(0, page - 1))
  const next = () => onPage(Math.min(totalPages - 1, page + 1))
  return (
    <div className="flex items-center gap-2">
      <button onClick={prev} className="px-3 py-1 border rounded">Prev</button>
      <div className="text-sm text-gray-600">Page {page + 1} / {totalPages}</div>
      <button onClick={next} className="px-3 py-1 border rounded">Next</button>
    </div>
  )
}
