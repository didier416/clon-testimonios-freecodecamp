import './App.css';
import { TextosTestimonios } from './componentes/TextoTestimonio.js';

function App() {
  return (
    <div className="App">
      <div className='contenedor-principal'>
      <h1>Esto es lo que dicen nuestros exalumnos sobre freeCodeCamp:</h1>
      <TextosTestimonios className="contenedor-testimonios" />
      </div>
    </div>
  );
}

export default App;
