export default function Boton({ texto, accion }:any) {
  return (
    <button 
      onClick={accion} 
      style={{ padding: "10px", fontSize: "16px", margin: "3px" }}
    >
      {texto}
    </button>
  )
}
