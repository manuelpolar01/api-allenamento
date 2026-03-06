import React, { useState } from 'react'

const InputPrueba = () => {
  const [texto, setTexto] = useState('')

  const manejarCambio = (e) => {
    const valor = e.target.value

    // si contiene "manuel", NO lo dejamos
    if (valor.toLowerCase().includes('manuel')) {
      return
    }

    setTexto(valor)
  }

  return (
    <div>
      <input
        type="text"
        placeholder="no puedes escribir manuel"
        value={texto}
        onChange={manejarCambio}
      />
    </div>
  )
}

export default InputPrueba
                                                                                                                                                                   