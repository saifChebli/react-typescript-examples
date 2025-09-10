import React from 'react'
import Greeting from './components/Greeting'
import Counter from './components/Counter'
import Form from './components/Form'
import Button from './components/Button'
import UserList from './components/UserList'

const App = () => {
  return (
    <div className='space-y-6'>
      {/* Props using types */}
      <Greeting name={"John"} age={19} /> 
      {/* State using types */}
      <Counter />
      {/* Handling Events */}
      <Form />
      {/* Reusable Component */}
      <div>
        <h1>Reusable Component (Button)</h1>
        <Button label='Submit' type='danger' />
      </div>
      {/* UserList Component */}
      <UserList />
    </div>
  )
}

export default App