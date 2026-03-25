"use client";
import React from "react";
import Link from "next/link";
function Home() {
  return (
    <main style={{ padding: "20px" }}>
      <h1>Hello Next.js 👋</h1>

      <p>This is a basic element example</p>

      <button onClick={() => alert("Button clicked!")}>
        Click Me
      </button>
      <Link href="student/add">add page</Link>
    </main>
  );
}

export default Home;