import React from 'react'

interface GreetingProps {
    name : string
    age : number
}

const Greeting : React.FC<GreetingProps> = ({name , age}) => {
  return (
    <div className='p-4 bg-blue-50 border border-blue-200 shadow-lg'>
        <h2 className='text-2xl font-bold'>{name}</h2>
        <p className='text-gray-600'>{age}</p>
    </div>
  )
}

export default Greeting