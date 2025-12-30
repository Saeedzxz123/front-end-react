import { useState, useEffect } from 'react'
import './App.css'

import * as petService from './services/petService'

import PetList from './components/PetList'

function App() {

  const [pets, setPets] = useState([])

  
  useEffect(()=>{
    const getAllPets = async () => {
    try {  const data = await petService.index();
    setPets(data)
  }
  catch(err){
    console.log(err)
  }
}
    getAllPets()

  },[])

  return (
 <>

   <PetList pets={pets}/>   

   </>
  )
}

export default App
