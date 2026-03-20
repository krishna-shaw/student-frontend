"use client"

import Link from "next/link"
import { addStudent } from "../../../services/studentService"
import { Student } from "../../../types/Student"

export default function AddStudent() {

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {

    e.preventDefault()

    const form = e.currentTarget

    const student: Student = {
      id: Number((form.elements.namedItem("id") as HTMLInputElement).value),
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      age: Number((form.elements.namedItem("age") as HTMLInputElement).value)
    }

    await addStudent(student)

    alert("Student Added")
    form.reset()
  }

  return (

    <div style={styles.container}>

      <div style={styles.card}>

        <div style={styles.topBar}>
          <Link href="/" style={styles.homeButton}>
            ← Home
          </Link>
        </div>

        <h2 style={styles.title}>Add Student</h2>

        <form onSubmit={handleSubmit} style={styles.form}>

          <input
            name="id"
            placeholder="Student ID"
            style={styles.input}
          />

          <input
            name="name"
            placeholder="Student Name"
            style={styles.input}
          />

          <input
            name="age"
            placeholder="Age"
            style={styles.input}
          />

          <button style={styles.button}>
            Add Student
          </button>

        </form>

      </div>

    </div>

  )

}

const styles = {

  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    background: "#f5f6fa"
  },

  topBar :{

    marginBottom : "10x"

  },

  homeButton:{

    textDecoration: "none",
    padding: "8px 14px",
    background: "#2563eb",
    color: "white",
    borderRadius: "6px",
    fontSize: "14px"

  },

  card: {
    background: "white",
    padding: "30px",
    borderRadius: "10px",
    width: "320px",
    boxShadow: "0 5px 20px rgba(0,0,0,0.1)"
  },

  title: {
    textAlign: "center" as const,
    marginBottom: "20px"
  },

  form: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "12px"
  },

  input: {
    padding: "10px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    fontSize: "14px"
  },

  button: {
    padding: "10px",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold"
  }

}