console.log('Fase 1 - Modelado básico con interfaces');

// Modelado de la interface Student
export interface Student {
    readonly id: string;
    name: string;
    email?: string;      // Opcional
    progress: number;    // 0 ... 100
}

// Modelado de la interface Course
export interface Course {
    readonly id: string;
    title: string;
    units: number;       // horas o créditos
}

const stdnt1: Student = {
    id: 'stu-001',
    name: 'Ana',
    email: 'ana@ues.mx',
    progress: 82,
    // role: 'admin' // Error: la propiedad 'role' no existe en el tipo 'Student'
}

console.log(stdnt1);

console.log('Fase 2 - Inmutabilidad y colecciones legibles');

// Modelado de la interface Enrollment
export interface Enrollment {
    readonly studentId: string;
    readonly courseId: string;
    status: 'active' | 'completed' | 'dropped';
}

const e1: Enrollment = { studentId: 'stu-001', courseId: 'c-101', status: 'active' }; // Esta propiedad solo acepta estos tres valores
console.log(e1);

// Emplea readonly y ReadonlyArray<T> para expresar intención inmutable
export const students: ReadonlyArray<Student> = [
    {id: 'stu-001', name: 'Ana', progress: 82},
    {id: 'stu-002', name: 'Luis', progress: 71, email: 'luis@ues.mx' }
];

export const courses: ReadonlyArray<Course> = [
    {id: 'c-101', title: 'JS/TS Basics', units: 20},
    {id: 'c-102', title: 'Frontend Foundations', units: 24}
];

console.log('Fase 3 - Composición: extends y segregación de interfaces');

// Interfaces pequeñas y cohesionadas; extiende cuando haga sentido
export interface WithTimestamps {
    readonly createdAt: Date;
    readonly updatedAt: Date;
}

export interface EnrolledStudent extends Student, WithTimestamps {
    courseId: string;
}

const stdnt2: EnrolledStudent = {
    id: 'stu-003',
    name: 'Carla',
    progress: 90,
    courseId: 'c-101',
    createdAt: new Date(),
    updatedAt: new Date()
};

console.log(stdnt2);

console.log('Fase 4 - Funciones puras que consumen interfaces');

export function formatStudent(s: Student): string {
    const p = Math.max(0, Math.min(100, s.progress));
    return `${s.name} - ${p}%`;
}

export function findCourseById(
    list: ReadonlyArray<Course>, id: string): Course | undefined {
        return list.find(c => c.id === id);
}

export function computeWorkload(list: ReadonlyArray<Course>): number {
    return list.reduce((acc, c) => acc + c.units, 0);
}

console.log('Fase 5 - Contratos de resultado (interfaces + unión discriminada)');

// Maneja éxito/error de forma explícita y exhaustiva.
export interface Success<T> { ok: true; data: T; }
export interface Failure { ok: false; error: string; }
export type Result<T> = Success<T> | Failure;

export function getStudent(id: string): Result<Student> {
const found = students.find(s => s.id === id);
return found ? { ok: true, data: found } : { ok: false, error: 'Student not found' };
}

export function renderResult<T>(r: Result<T>, onOk: (v: T) => string): string {
switch (r.ok) {
case true: return onOk(r.data);
case false: return `⚠️ ${r.error}`;
// Exhaustividad cubierta por el discriminante booleano `ok`
  }
}

const findStudent = getStudent('stu--002');
console.log(findStudent);

console.log(renderResult(findStudent, s=> `Seleccionado: ${s.name} (${s.progress}%)`));

console.log('Fase 6 - Render minimalista en el DOM');

function renderList(title: string, items: ReadonlyArray<string>): string {
    return `
        <section class ="card">
            <h2>${title}</h2>
            <ul>${items.map(i => `<li>${i}</li>`).join('')}</ul>
        </section>
    `;
}

export function renderActivity5(): string {
    const listA = students.map(formatStudent);
    const workload = computeWorkload(courses);

    const studentBlock = renderList('Students', listA);
    const courseBlock = renderList('Courses', courses.map(c => `${c.title} - ${c.units}h`));

    const studentData = getStudent('stu-002');
    const details = renderResult(studentData, v => `Seleccionado: ${v.name} (${v.progress}%)`);
    const renderStudent = `<section class="card><p>${details}<p><p>Total carga: ${workload}h</p></section>`

    return `
        ${studentBlock}
        ${courseBlock}
        ${renderStudent}
    `
}
