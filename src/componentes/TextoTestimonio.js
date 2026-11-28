import {Testimonio} from './Testimonio.js';

export function TextosTestimonios(){
return(
<div>
<Testimonio 
      nombre='Shawn Wang'
      pais='Singapur'
      cargo='Ingeniero de Software'
      empresa='Amazon'
      testimonio={
        <>
        Da miedo cambiar de carrera. Solo gané confianza en que podía codificar trabajando en los cientos de horas de lecciones gratuitas en freeCodeCamp. En un año tuve un trabajo de seis cifras como Ingeniero de Software. <strong> freeCodeCamp cambió mi vida.</strong>
        </>
      } 
      imagen='shawn'
      />

     <Testimonio 
      nombre='Sarah Chima'
      pais='Nigeria'
      cargo='Ingeniero de software'
      empresa='ChatDesk'
      testimonio={
        <>
        <strong>freeCodeCamp fue la puerta de entrada a mi carrera</strong> como desarrollador de software. El plan de estudios bien estructurado llevó mi conocimiento de codificación de un nivel de principiante total a un nivel muy seguro. Era todo lo que necesitaba para conseguir mi primer trabajo de desarrollo en una empresa increíble.
        </>
      }
      imagen='sarah'
      />

      <Testimonio 
      nombre='Emma Bostian'
      pais='Suecia'
      cargo='Ingeniero de Software'
      empresa='Spotify'
      testimonio={
        <>
        Siempre he luchado con el aprendizaje de JavaScript. He tomado muchos cursos, pero el curso de freeCodeCamp fue el que se quedó. Estudiar JavaScript, así como estructuras de datos y algoritmos en <strong>freeCodeCamp me dio las habilidades</strong> y la confianza que necesitaba para conseguir el trabajo de mis sueños como ingeniero de software en Spotify.
        </>
      }
      imagen='emma'
      />

            <Testimonio 
      nombre='Hitori Gotō'
      pais='Japon'
      cargo='Ingeniero de Software'
      empresa='STARRY'
      testimonio={
        <>
        E-eh... bu-bueno... y-yo...
        A-antes de conocerlas, mi vida era básicamente tocar la guitarra sola en mi armario oscuro y... y hablar con el moho de la pared. No tenía amigos, me daba pánico hasta pedir una bebida en una cafetería y cada vez que alguien me miraba sentía que me iba a derretir como un cubo de hielo al sol o que me iba a dar un ataque al corazón.
        </>
      }
      imagen='bocchi'
      />
      
      </div>
);
    }