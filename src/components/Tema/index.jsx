import "./tema.estilos.css";

export function Tema({tema}) {
  return (
    <div>
      <h3 className="subtitle">{tema.nome}</h3>
    </div>
  );
   
}