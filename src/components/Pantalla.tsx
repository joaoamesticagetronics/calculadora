export default function Pantalla({ valor }:any) {
  return (
    <input 
      value={valor} 
      readOnly 
      style={{ width: "100%", textAlign: "right", fontSize: "18px" }} 
    />
  )
}
