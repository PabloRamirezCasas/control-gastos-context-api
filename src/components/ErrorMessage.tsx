import type { ReactNode } from "react"

 
type ErrorMessageProsp = {
    children : ReactNode
}
export default function ErrorMessage({children} : ErrorMessageProsp) {
  return (
    <p className="bg-red-600 p-2 text-white font-bold text-sm text-center">
        {children}
    </p>
  )
}
