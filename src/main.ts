//import './style.css'
/*import './base/01-const-let'
import './base/02-template-string'
import './base/03-objetos-literales'
import './base/04-Interfaces'
import './base/05-arrays'
import './base/06-funcion'*/
/*import './actividades/actividad3/01-template-html'
import './actividades/actividad4/objetos-literales'
import { renderFase4TemplateHtml } from './actividades/actividad3/01-template-html';
import { renderListHTML} from './actividades/actividad4/objetos-literales';
import './actividades/actividad5/interfaces.ts';
import { formatStudent, findCourseById, courses, computeWorkload } from './actividades/actividad5/interfaces.ts';
import { renderActivity5 } from './actividades/actividad5/interfaces.ts';
import './actividades/actividad6/arrays.ts'
import './actividades/actividad7/functions.ts'
import './actividades/actividad8/desestructuracion.ts'
import './actividades/actividad9/arrays-desestructuracion.ts'*/
// import './actividades/actividad10/interfaces-enumeraciones.ts'
// import { getHeroByID, getHeroByOnwer} from './actividades/actividad10/interfaces-enumeraciones.ts'
// import { Owner } from './actividades/actividad10/heroes.data.ts'

/*document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div>
    ${renderFase4TemplateHtml()}
  </div>
`;

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div>
    ${renderListHTML()}
  </div>
`;

const curse = findCourseById(courses, 'c-102');
const hours = computeWorkload(courses);

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div>
  
    <section id='format-student'>
      ${ formatStudent({id: 'stu-002', name: 'Luis', progress: 71})}
    </section>

    <section id='find-course'>
      <p> Curso: ${ curse?.id } </p>
      <p> Titulo: ${ curse?.title } </p>
      <p> Horas del curso: ${ curse?.units } </p>
    </section>

    <section id='compute-Work-load'>
      <p> Horas totales de los cursos: ${ hours } </p>
    </section>

    <section>
    ${renderActivity5()}
    </section>

  </div>
`;  */

// console.log(getHeroByID(2));
// console.log(getHeroByOnwer(Owner.DC));

// import './actividades/actividad11/promise.ts'

import './actividades/actividad12/fetch-api.ts'

import './actividades/actividad13/async-await.ts'

