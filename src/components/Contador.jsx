import { useState } from 'react'

export default function Contador() {
  const [count, setCount] = useState(0)

  const incrementarContador = () => {
    setCount((valorAtual) => valorAtual + 1)
  }

  return (
    <div className="contador">
      <h1>Contador: {count}</h1>
      <button type="button" onClick={incrementarContador}>
        Clique aqui
      </button>
    </div>
  )
}
