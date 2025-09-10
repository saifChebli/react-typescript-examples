import React , { useEffect , useState } from 'react'
import axios from 'axios'
import { User } from "../types"

const UserList = () => {



const [users , setUsers] = useState<User[]>([])
const [loading , setLoading] = useState<boolean>(true)


const fetchUsers = async () =>{
    try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/users')
        setUsers(response.data)
    } catch (error) {
        console.log(error)
    } finally {
        setLoading(false)
    }
}


useEffect(() => {
    fetchUsers()
},[])

 if (loading) return <p>Loading ...</p>

  return (
    <ul className='space-y-3 p-4'>
        {
            users.map(user => (
                <li className='border p-3 rounded-lg' key={user.id}>
                    <p>{user.name}</p>
                    <p>{user.email}</p>
                </li>
            ))
        }
    </ul>
  )
}

export default UserList