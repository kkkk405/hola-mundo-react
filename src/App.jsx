import { useState } from "react"
import Saludo from "./components/Saludo"
import SaludoForm from "./components/SaludoForm"



function App() {
  const [resultado, setResultado] = useState("")
  
  const handleSubmit = ()=>{

  }
  return <>
  <SaludoForm onSubmit={handleSubmit}></SaludoForm>
    <Saludo nombre={resultado}></Saludo>
  </>

  
    
}

export default App
