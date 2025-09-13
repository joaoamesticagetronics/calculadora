import { useState } from "react"
import Boton from "./components/Boton"
import Pantalla from "./components/Pantalla"

function App() {
  const [entrada, setEntrada] = useState("")

  const agregarValor = (valor:any) => {
    setEntrada(entrada + valor)
  }

  const calcular = () => {
    try {
      setEntrada(eval(entrada).toString())
    } catch {
      setEntrada("Error")
    }
  }

  const limpiar = () => {
    setEntrada("")
  }

  return (
    <div style={{ width: "220px", margin: "30px auto", textAlign: "center" }}>
      <h2>Calculadora</h2>
      
      <Pantalla valor={entrada} />

      <div style={{ marginTop: "10px" }}>
        {[1,2,3,4,5,6,7,8,9,0].map((num) => (
          <Boton key={num} texto={num} accion={() => agregarValor(num.toString())} />
        ))}

        {["+", "-", "*", "/"].map((op) => (
          <Boton key={op} texto={op} accion={() => agregarValor(op)} />
        ))}

        <Boton texto="=" accion={calcular} />
        <Boton texto="C" accion={limpiar} />
      </div>
    </div>
  )
}

export default App
