// =====================================
// Sistema de Gestión de Tareas
// =====================================

/*
INSTRUCCIONES GENERALES:

1. Lee cuidadosamente cada sección.
2. Completa únicamente donde se indica con TODO.
3. No borres la estructura base.
4. Agrega comentarios explicando tu lógica.
5. Prueba cada función antes de continuar.
6. NO USAR INTELIGENCIA ARTIFICIAL.
*/


// =====================================
// 1. Arreglo inicial de tareas
// =====================================

/*
Cada tarea tiene:
- nombre: string
- prioridad: number (1 = alta, 2 = media, 3 = baja)
- completada: boolean
*/

const tareas = [
  { nombre: "Ir a la playa", prioridad: 1, completada: false },
  { nombre: "Estudiar JS", prioridad: 2, completada: true },
  { nombre: "Ver películas", prioridad: 3, completada: false }
];


// =====================================
// 2. Funciones
// =====================================

/*
TODO 1:
Crear una función que recorra el arreglo de tareas
y muestre en consola:
- nombre de la tarea
- estado: "Completada" o "Pendiente"
*/
function mostrarTareas(lista) {
  // recorro cada tarea con un for
  for (let i = 0; i < lista.length; i++) {
    let estado = "";
    // si completada es true muestro Completada, si no Pendiente
    if (lista[i].completada == true) {
      estado = "Completada";
    } else {
      estado = "Pendiente";
    }
    console.log("Tarea: " + lista[i].nombre + " | Estado: " + estado);
  }
}


/*
TODO 2:
Crear una función flecha que retorne
solo las tareas completadas.
Usar filter.
*/
const obtenerCompletadas = (lista) => {
  // filter para quedarme solo con las que esten completadas
  return lista.filter(tarea => tarea.completada == true);
};


/*
TODO 3:
Crear una función flecha que retorne
solo las tareas pendientes.
Usar filter.
*/
const obtenerPendientes = (lista) => {
  // filter para quedarme solo con las que no esten completadas
  return lista.filter(tarea => tarea.completada == false);
};


/*
TODO 4:
Crear una función flecha que retorne
solo los nombres de las tareas.
Usar map.
*/
const obtenerNombres = (lista) => {
  // map para sacar solo el nombre de cada tarea
  return lista.map(tarea => tarea.nombre);
};


/*
TODO 5:
Crear una función que retorne
el total de tareas.
*/
function contarTareas(lista) {
  // regreso cuantas tareas hay en el arreglo
  return lista.length;
}


// =====================================
// 3. Objeto sistema
// =====================================

/*
TODO 6:
Completar los métodos usando this.tareas

- mostrarTareas: debe llamar a la función mostrarTareas
- mostrarCompletadas: debe usar obtenerCompletadas
- mostrarPendientes: debe usar obtenerPendientes
*/

const sistema = {
  tareas: tareas,

  mostrarTareas: function() {
    // llamo la funcion que hice previamente 
    mostrarTareas(this.tareas);
  },

  mostrarCompletadas: function() {
    // uso obtenerCompletadas y muestro el resultado
    let completadas = obtenerCompletadas(this.tareas);
    console.log(completadas);
  },

  mostrarPendientes: function() {
    // uso obtenerPendientes y muestro el resultado
    let pendientes = obtenerPendientes(this.tareas);
    console.log(pendientes);
  }
};


// =====================================
// 4. Condicionales
// =====================================

/*
TODO 7:

- Si el arreglo tareas está vacío:
  mostrar "No hay tareas"

- Si todas las tareas están completadas:
  mostrar "Todas las tareas completadas"
*/

// primero reviso si no hay nada en el arreglo
if (tareas.length == 0) {
  console.log("No hay tareas");
} else if (obtenerCompletadas(tareas).length == tareas.length) {
  // si las completadas son igual al total entonces todas estan listas
  console.log("Todas las tareas completadas");
}


// =====================================
// 5. Switch
// =====================================

/*
TODO 8:

Usar la variable opcion para ejecutar:

1 -> mostrar todas las tareas
2 -> mostrar tareas completadas
3 -> mostrar tareas pendientes
default -> mostrar "Opción inválida"
*/

const opcion = 1;

switch (opcion) {
  case 1:
    // muestro todas las tareas
    mostrarTareas(tareas);
    break;

  case 2:
    // muestro solo las completadas
    console.log(obtenerCompletadas(tareas));
    break;

  case 3:
    // muestro solo las pendientes
    console.log(obtenerPendientes(tareas));
    break;

  default:
    console.log("Opción inválida");
}


// =====================================
// 6. Pruebas
// =====================================

/*
TODO 9:

Llamar funciones para comprobar que todo funciona correctamente.
Usar console.log donde sea necesario.
*/

// pruebo mostrarTareas
console.log("todas las tareas:");
mostrarTareas(tareas);

// pruebo obtenerCompletadas
console.log("completadas:");
console.log(obtenerCompletadas(tareas));

// pruebo obtenerPendientes
console.log("pendientes:");
console.log(obtenerPendientes(tareas));

// pruebo obtenerNombres
console.log("nombres:");
console.log(obtenerNombres(tareas));

// pruebo contarTareas
console.log("total de tareas: " + contarTareas(tareas));

// pruebo el objeto sistema
sistema.mostrarTareas();
sistema.mostrarCompletadas();
sistema.mostrarPendientes();
