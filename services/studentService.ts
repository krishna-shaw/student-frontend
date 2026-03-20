import { Student } from "../types/Student"

const BASE_URL = "http://localhost:8080/students"

export async function getStudents(): Promise<Student[]> {

  const res = await fetch(`${BASE_URL}/get`)
  return res.json()

}

export async function getById(id: number){
  const res = await fetch(`${BASE_URL}/get/${id}`)
  if(res.ok){
  return res.json()
  }
  else {
    return null;
  }

}

export async function addStudent(student: Student) {

  await fetch(`${BASE_URL}/insert`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(student)
  })

}

export async function deleteStudent(id: number) {

  await fetch(`${BASE_URL}/remove/${id}`, {
    method: "DELETE"
  })

}