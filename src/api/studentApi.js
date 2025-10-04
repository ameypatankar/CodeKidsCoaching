
const STORAGE_KEY = 'coaching_students_v2'

function loadAll(){
  const raw = localStorage.getItem(STORAGE_KEY)
  return raw ? JSON.parse(raw) : []
}

function saveAll(list){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
}

;(function seed(){
  const exists = loadAll()
  if(exists.length === 0){
    const sample = [
      { id: 1, name: 'Aarav Patil', age: 8, standard: 3, parentName: 'Mr. Patil', contact: '9876543210', photo: null, notes: 'Loves puzzles' },
      { id: 2, name: 'Maya Sharma', age: 12, standard: 7, parentName: 'Mrs. Sharma', contact: '9123456780', photo: null, notes: '' },
      { id: 3, name: 'Rohan Desai', age: 10, standard: 5, parentName: 'Mr. Desai', contact: '9988776655', photo: null, notes: 'Has basic Scratch experience' }
    ]
    saveAll(sample)
  }
})()

export async function listStudents({page = 0, size = 5, q = '', standard = null} = {}){
  await new Promise(r => setTimeout(r, 150))
  let all = loadAll()
  if(q){ const qq = q.toLowerCase()
    all = all.filter(s => (s.name||'').toLowerCase().includes(qq) || (s.parentName||'').toLowerCase().includes(qq))
  }
  if(standard){ all = all.filter(s => String(s.standard) === String(standard)) }
  const totalElements = all.length
  const totalPages = Math.ceil(totalElements / size)
  const start = page * size
  const content = all.slice(start, start + size)
  return { content, page, size, totalElements, totalPages }
}

export async function createStudent(payload){
  await new Promise(r => setTimeout(r, 100))
  const all = loadAll()
  const id = all.length ? Math.max(...all.map(s => s.id)) + 1 : 1
  const student = { id, ...payload }
  all.unshift(student)
  saveAll(all)
  return student
}

export async function getStudent(id){
  await new Promise(r => setTimeout(r, 80))
  const all = loadAll()
  return all.find(s => Number(s.id) === Number(id))
}

export async function clearStudents(){
  localStorage.removeItem(STORAGE_KEY)
  return true
}
