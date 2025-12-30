import React from 'react'

function PetList({pets}) {
  return (
    <div>
      <h1>Pet List</h1>
      {
        !pets.length ? 
        <div>NO pet found</div>
        :
        <ul>
        {
            pets.map((pet) => 
        <li key={pet._id}>{pet.name}</li>
            )
        }
      </ul>}
    </div>
  )
}

export default PetList
