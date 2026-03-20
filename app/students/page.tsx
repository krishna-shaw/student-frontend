import Link from "next/link"
import { getStudents } from "../../services/studentService"
import { Student } from "../../types/Student"

export default async function Students() {

  const students: Student[] = await getStudents()

  return (

    <div style={styles.container}>

      <div style={styles.card}>

        <div style={styles.topBar}>
          <Link href="/" style={styles.homeButton}>
            ← Home
          </Link>
        </div>

        <h1 style={styles.title}>Students</h1>

        <table style={styles.table}>

          <thead>
            <tr style={styles.headerRow}>
              <th style={styles.th}>ID</th>
              <th style={styles.th}>Name</th>
              <th style={styles.th}>Age</th>
            </tr>
          </thead>

          <tbody>
            {students.map((s) => (
              <tr key={s.id} style={styles.row}>
                <td style={styles.td}>{s.id}</td>
                <td style={styles.td}>{s.name}</td>
                <td style={styles.td}>{s.age}</td>
              </tr>
            ))}
          </tbody>

        </table>

      </div>

    </div>

  )

}

const styles = {

  container: {
    display: "flex",
    justifyContent: "center",
    padding: "40px",
    background: "#f5f6fa",
    minHeight: "100vh"
  },

  card: {
    background: "white",
    padding: "30px",
    borderRadius: "10px",
    width: "650px",
    boxShadow: "0 5px 20px rgba(0,0,0,0.1)"
  },

  topBar: {
    marginBottom: "10px"
  },

  homeButton: {
    textDecoration: "none",
    padding: "8px 14px",
    background: "#2563eb",
    color: "white",
    borderRadius: "6px",
    fontSize: "14px"
  },

  title: {
    textAlign: "center" as const,
    marginBottom: "20px"
  },

  table: {
    width: "100%",
    borderCollapse: "collapse" as const
  },

  headerRow: {
    background: "#2563eb",
    color: "white"
  },

  th: {
    padding: "12px",
    textAlign: "left" as const
  },

  row: {
    borderBottom: "1px solid #ddd"
  },

  td: {
    padding: "10px"
  }

}