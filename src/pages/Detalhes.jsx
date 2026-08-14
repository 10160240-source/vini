import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
 
const API = 'http://localhost:3000/animais';
 
function Detalhes() {
 const { id } = useParams(); // pega o :id da URL atual
 const [animal, setAnimal] = useState(null);
 
 useEffect(() => {
  fetch(`${API}/${id}`)
   .then(res => res.json())
   .then(dados => setAnimal(dados));
 }, [id]); // refaz a busca sempre que o id da URL mudar
 
 if (!animal) return <p>Carregando...</p>;
 return (
  <div>
   <Link to="/">← Voltar para o catálogo</Link>
   <h1>{animal.nome}</h1>
   <p>Espécie: <em>{animal.especie}</em></p>
   <p>Habitat: {animal.habitat}</p>
  </div>
 );
}
 
export default Detalhes;
