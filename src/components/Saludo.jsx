
import React from 'react'

function Saludo(props) {
  
  if (!props.nombre) {
    return <></>
  }
  
  return (<>
      <div className='alert alert-info'>
        <h1>Hola como estas?</h1>
        <h2>{props.nombre}</h2>
      </div>
    </>
  )
}

export default Saludo
