import Link from "next/link"

export default function Home() {

  return (

    <div style={styles.container}>

      <div style={styles.card}>

        <h1 style={styles.title}>Student Sys</h1>

        <p style={styles.subtitle}>
          View And Insert Students
        </p>

        <div style={styles.buttonGroup}>

          <Link href="/students" style={styles.button}>
            View Students
          </Link>

          <Link href="/students/add" style={styles.buttonSecondary}>
            Add Student
          </Link>

          <Link href ="/students/getbyid" style={styles.smallButton}> Search Students By ID</Link>

          <Link href={"/student"}>student page</Link>

        </div>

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
    background: "#f4f6f9"
  },

  card: {
    background: "white",
    padding: "40px",
    borderRadius: "12px",
    width: "400px",
    textAlign: "center" as const,
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)"
  },

  title: {
    marginBottom: "10px"
  },

  subtitle: {
    color: "#666",
    marginBottom: "30px"
  },

  buttonGroup: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "12px"
  },

  button: {
    padding: "12px",
    background: "#2563eb",
    color: "white",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "bold",
    display: "block",
    textAlign: "center" as const
  },

  buttonSecondary: {
    padding: "12px",
    background: "#10b981",
    color: "white",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "bold",
    display: "block",
    textAlign: "center" as const
  },
  smallButton:{
    padding: "6px",
    background:"#285344",
    color: "white",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "bold",
    textAlign: "center" as const
  }

}