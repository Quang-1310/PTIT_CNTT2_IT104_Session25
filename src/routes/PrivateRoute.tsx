import React, { type ReactNode } from 'react'
import { Navigate } from 'react-router-dom'

export default function PrivateRoute({children} : {children: ReactNode}) {
  return (
    // eslint-disable-next-line no-constant-condition
    true ? children : <Navigate to={"/"}></Navigate>
  )
}
