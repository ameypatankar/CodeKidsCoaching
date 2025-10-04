
import React from 'react'
export default function Header(){
  return (
    <header className="flex items-center justify-between py-6">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">CodeKids Coaching</h1>
        <p className="text-sm text-gray-500">Coding classes for Std 1 — 10 • Enroll quickly</p>
      </div>
      <div className="text-right">
        <div className="text-sm text-gray-500">Contact</div>
        <div className="font-medium">+91 98XXXXXXX0</div>
      </div>
    </header>
  )
}
