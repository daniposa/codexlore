import "./Body.css";

function Body({ personaje }) {
  return (
    <div className="Body">
      <h1>{personaje?.name || "No se encontró el personaje"}</h1>
      <img src={personaje?.sprites?.front_default} alt={personaje?.name} />
    </div>
  );
}

export default Body;
