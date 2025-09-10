import React from 'react'

export default function HomePage() {
    const dataLocal = JSON.parse(localStorage.getItem("user") || "[]")
  return (
    <div>
        <h1>Home page</h1>
        <p>Email: {dataLocal.email}</p>
    </div>
  )
}
