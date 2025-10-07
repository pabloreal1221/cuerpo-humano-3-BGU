const preguntas = [
  {
    pregunta: "¿Cuál es el órgano que bombea la sangre en el cuerpo humano?",
    opciones: ["Pulmones", "Corazón", "Cerebro", "Hígado"],
    respuesta: "Corazón",
    explicacion: "✔️ El corazón bombea sangre a todo el cuerpo. ❌ Los pulmones solo oxigenan la sangre."
  },
  {
    pregunta: "¿Qué sistema controla todas las funciones del cuerpo?",
    opciones: ["Digestivo", "Nervioso", "Respiratorio", "Circulatorio"],
    respuesta: "Nervioso",
    explicacion: "✔️ El sistema nervioso controla y coordina las funciones del cuerpo. ❌ Los otros sistemas cumplen tareas específicas."
  },
  {
    pregunta: "¿Cuántos huesos tiene un adulto promedio?",
    opciones: ["206", "210", "180", "300"],
    respuesta: "206",
    explicacion: "✔️ El cuerpo adulto tiene 206 huesos. ❌ Los bebés tienen unos 300, pero varios se fusionan al crecer."
  },
  {
    pregunta: "¿Qué parte del cuerpo produce insulina?",
    opciones: ["Páncreas", "Hígado", "Riñones", "Pulmones"],
    respuesta: "Páncreas",
    explicacion: "✔️ El páncreas produce insulina para regular el azúcar en la sangre. ❌ Los otros órganos no cumplen esa función."
  },
  {
    pregunta: "¿Qué órgano nos permite pensar?",
    opciones: ["Cerebro", "Corazón", "Estómago", "Pulmones"],
    respuesta: "Cerebro",
    explicacion: "✔️ El cerebro controla el pensamiento y las emociones. ❌ El corazón bombea sangre, pero no piensa."
  },
  {
    pregunta: "¿Qué sistema se encarga de la respiración?",
    opciones: ["Digestivo", "Respiratorio", "Circulatorio", "Nervioso"],
    respuesta: "Respiratorio",
    explicacion: "✔️ El sistema respiratorio lleva oxígeno al cuerpo. ❌ El digestivo procesa los alimentos."
  },
  {
    pregunta: "¿Dónde se encuentran los alveolos?",
    opciones: ["Corazón", "Pulmones", "Hígado", "Riñones"],
    respuesta: "Pulmones",
    explicacion: "✔️ Los alveolos son pequeñas bolsas donde ocurre el intercambio de oxígeno y dióxido de carbono."
  },
  {
    pregunta: "¿Cuál es el órgano más grande del cuerpo?",
    opciones: ["Piel", "Hígado", "Cerebro", "Corazón"],
    respuesta: "Piel",
    explicacion: "✔️ La piel es el órgano más grande y protege todo el cuerpo. ❌ El hígado es el órgano interno más grande."
  },
  {
    pregunta: "¿Qué parte del cuerpo contiene la médula espinal?",
    opciones: ["Cerebro", "Columna vertebral", "Craneo", "Tórax"],
    respuesta: "Columna vertebral",
    explicacion: "✔️ La médula espinal se encuentra dentro de la columna vertebral. ❌ Está protegida por las vértebras."
  },
  {
    pregunta: "¿Qué función tiene el estómago?",
    opciones: ["Respirar", "Digestionar alimentos", "Bombear sangre", "Pensar"],
    respuesta: "Digestionar alimentos",
    explicacion: "✔️ El estómago descompone los alimentos con ácidos. ❌ Las otras funciones corresponden a otros órganos."
  },
  {
    pregunta: "¿Qué líquido transporta nutrientes y oxígeno?",
    opciones: ["Agua", "Sangre", "Saliva", "Orina"],
    respuesta: "Sangre",
    explicacion: "✔️ La sangre transporta oxígeno y nutrientes. ❌ El agua y la saliva no circulan por todo el cuerpo."
  },
  {
    pregunta: "¿Qué hueso protege el cerebro?",
    opciones: ["Craneo", "Fémur", "Costillas", "Columna"],
    respuesta: "Craneo",
    explicacion: "✔️ El cráneo protege el cerebro. ❌ Los otros huesos protegen o sostienen otras partes del cuerpo."
  },
  {
    pregunta: "¿Qué sistema se encarga de eliminar desechos del cuerpo?",
    opciones: ["Excretor", "Digestivo", "Respiratorio", "Circulatorio"],
    respuesta: "Excretor",
    explicacion: "✔️ El sistema excretor elimina desechos como la orina. ❌ Los otros no cumplen esa función."
  },
  {
    pregunta: "¿Cuál es el músculo principal usado para respirar?",
    opciones: ["Diafragma", "Tríceps", "Pectoral", "Abdominal"],
    respuesta: "Diafragma",
    explicacion: "✔️ El diafragma permite que el aire entre y salga de los pulmones. ❌ Los demás no participan en la respiración."
  },
  {
    pregunta: "¿Cuántos sentidos tiene el ser humano?",
    opciones: ["5", "6", "4", "7"],
    respuesta: "5",
    explicacion: "✔️ Vista, oído, olfato, gusto y tacto. ❌ A veces se habla de un 'sexto sentido', pero no es biológico."
  }
];

let nivel = 0;
let aciertos = 0;
let errores = 0;

const nivelTexto = document.getElementById("nivel");
const preguntaTexto = document.getElementById("pregunta");
const opcionesDiv = document.getElementById("opciones");
const siguienteBtn = document.getElementById("siguiente");
const explicacionTexto = document.getElementById("explicacion");
const aciertosTexto = document.getElementById("aciertos");
const erroresTexto = document.getElementById("errores");

function cargarPregunta() {
  const actual = preguntas[nivel];
  nivelTexto.textContent = `Nivel ${nivel + 1}`;
  preguntaTexto.textContent = actual.pregunta;
  opcionesDiv.innerHTML = "";
  explicacionTexto.textContent = "";
  siguienteBtn.disabled = true;

  actual.opciones.forEach(opcion => {
    const btn = document.createElement("button");
    btn.textContent = opcion;
    btn.onclick = () => verificarRespuesta(opcion);
    opcionesDiv.appendChild(btn);
  });
}

function verificarRespuesta(opcion) {
  const actual = preguntas[nivel];
  if (opcion === actual.respuesta) {
    aciertos++;
  } else {
    errores++;
  }
  explicacionTexto.textContent = actual.explicacion;
  aciertosTexto.textContent = aciertos;
  erroresTexto.textContent = errores;
  siguienteBtn.disabled = false;
}

siguienteBtn.addEventListener("click", () => {
  nivel++;
  if (nivel < preguntas.length) {
    cargarPregunta();
  } else {
    preguntaTexto.textContent = "🎉 ¡Has completado todos los niveles del cuerpo humano!";
    opcionesDiv.innerHTML = "";
    siguienteBtn.style.display = "none";
    explicacionTexto.textContent = "";
  }
});

cargarPregunta();
