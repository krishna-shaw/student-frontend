"use client"

import { useState } from "react"
import { getById } from "@/services/studentService"
import Link from "next/link"
import { Student } from "@/types/Student"

export default function GetById() {

  const [id, setId] = useState("")
  const [student, setStudent] = useState<Student | null>(null)

  async function searchStudent() {
    const data = await getById(Number(id))
    setStudent(data)
  }

  return (
    <div>

      <Link href="/">← Home</Link>

      <h2>Get Student By ID</h2>

      <input
        type="number"
        placeholder="Enter ID"
        value={id}
        onChange={(e) => setId(e.target.value)}
      />

      <button onClick={searchStudent}>Search</button>

      {student && (
        <div>
          <p>ID: {student.id}</p>
          <p>Name: {student.name}</p>
          <p>Age: {student.age}</p>
        </div>
      )}

    </div>
  )
}