import React from 'react'


interface ButtonProps {
    label : string
    type?: "primary" | "secondary" | "danger" // restrict values
}

const Button : React.FC<ButtonProps> = ({ label , type }) => {

const styles = type === "primary" 
                ? "bg-blue-500 text-white hover:bg-blue-600" 
                : type === "secondary" 
                ? "bg-gray-200 text-gray-800 hover:bg-gray-300"
                : "bg-red-500 text-white hover:bg-red-600"


  return (
    <button className={`px-4 py-2 rounded-lg font-medium ${styles}`}>
        {label}
    </button>
  )
}

export default Button