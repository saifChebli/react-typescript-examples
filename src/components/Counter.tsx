import React , {useState} from 'react'

const Counter = () => {

    const [counter , setCounter] = useState<number>(0)

  return (
    <div className='p-6 bg-white shadow-lg rounded-lg text-center space-y-4'>
        <h2>Counter : {counter}</h2>
        <div className='flex justify-center gap-6'>
            <button
            onClick={() => setCounter(counter + 1)}
            className='px-4 py-2 bg-green-500 text-white rounded-lg'
            >
                Increase
            </button>
            <button
            onClick={() => setCounter(counter - 1)}
            className='px-4 py-2 bg-red-500 text-white rounded-lg'
            >
                Decrease
            </button>
        </div>
    </div>
  )
}

export default Counter