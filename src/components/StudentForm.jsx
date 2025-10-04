
import React, { useState } from 'react'
import { createStudent } from '../api/studentApi'
import { useNavigate } from 'react-router-dom'

function fileToDataUrl(file){
  return new Promise((res, rej) => {
    const reader = new FileReader()
    reader.onload = e => res(e.target.result)
    reader.onerror = rej
    reader.readAsDataURL(file)
  })
}

export default function StudentForm({ onNew }){
  const [form, setForm] = useState({ name:'', age:'', standard:'', parentName:'', contact:'', notes:'' })
  const [photoFile, setPhotoFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [msg, setMsg] = useState('')
  const navigate = useNavigate()

  const handleChange = e => setForm({...form, [e.target.name]: e.target.value})

  const submit = async e => {
    e.preventDefault()
    setLoading(true)
    try{
      let photo = null
      if(photoFile){ photo = await fileToDataUrl(photoFile) }
      const payload = { ...form, age:Number(form.age)||null, standard:Number(form.standard)||null, photo }
      const student = await createStudent(payload)
      setMsg('Enrolled successfully')
      setForm({ name:'', age:'', standard:'', parentName:'', contact:'', notes:'' })
      setPhotoFile(null)
      if(onNew) onNew(student)
      navigate(`/students/${student.id}`)
    }catch(err){
      console.error(err)
      setMsg('Failed to enroll')
    }finally{ setLoading(false) }
  }

  return (
    <form onSubmit={submit} className="bg-white shadow rounded-lg p-6">
      <h2 className="text-lg font-semibold mb-4">Enroll Student</h2>
      <div className="grid grid-cols-1 gap-3">
        <input name="name" value={form.name} onChange={handleChange} placeholder="Student name" className="p-3 border rounded" required />
        <div className="flex gap-3">
          <input name="age" value={form.age} onChange={handleChange} placeholder="Age" className="flex-1 p-3 border rounded" required />
          <input name="standard" value={form.standard} onChange={handleChange} placeholder="Std (1-10)" className="w-28 p-3 border rounded" required />
        </div>
        <input name="parentName" value={form.parentName} onChange={handleChange} placeholder="Parent / Guardian" className="p-3 border rounded" />
        <input name="contact" value={form.contact} onChange={handleChange} placeholder="Contact number" className="p-3 border rounded" />
        <textarea name="notes" value={form.notes} onChange={handleChange} placeholder="Notes (optional)" className="p-3 border rounded" />
        <div>
          <label className="text-sm text-gray-600">Upload photo (optional)</label>
          <input type="file" accept="image/*" onChange={e => setPhotoFile(e.target.files && e.target.files[0])} className="mt-2" />
        </div>
        <div className="flex items-center justify-between">
          <small className="text-gray-500">We'll never share contact details.</small>
          <button className="px-4 py-2 rounded bg-indigo-600 text-white disabled:opacity-60" disabled={loading}>{loading ? 'Enrolling...' : 'Enroll'}</button>
        </div>
        {msg && <div className="text-sm text-green-600">{msg}</div>}
      </div>
    </form>
  )
}
