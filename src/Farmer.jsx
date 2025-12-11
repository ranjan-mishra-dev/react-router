import React from 'react'
import { useParams } from 'react-router-dom'


const Farmer = () => {
    const {id} = useParams()
  return (
    <div>
      <p>Framer id: {id}</p>
    </div>
  )
}

export default Farmer
