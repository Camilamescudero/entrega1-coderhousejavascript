
// --- Datos y configuración ---
const monedaBase = 'ARS'; // moneda local por defecto
const monedas = [
  { code: 'USD', nombre: 'Dólar estadounidense', tasa: 0.0055 }, 
  { code: 'EUR', nombre: 'Euro', tasa: 0.0050 },
  { code: 'BRL', nombre: 'Real brasileño', tasa: 0.030 },
  { code: 'CLP', nombre: 'Peso chileno', tasa: 0.45 }
];

// variable para contar operaciones durante la sesión
let operacionesRealizadas = 0;

// --- Funciones principales ---
function mostrarOpciones() {
  console.clear();
  console.log('--- Monedas disponibles ---');
  let textoOpciones = '';
  for (let i = 0; i < monedas.length; i++) {
    const m = monedas[i];
    console.log((i + 1) + '. ' + m.code + ' - ' + m.nombre + ' (tasa: ' + m.tasa + ')');
    textoOpciones += (i + 1) + '. ' + m.code + ' - ' + m.nombre + '\n';
  }
  return textoOpciones;
}

function solicitarConversion(textoOpciones) {
  let elegido = prompt('Ingrese el número de la moneda destino:\n\n' + textoOpciones + '\n0. Cancelar');
  if (elegido === null) {
    alert('Operación cancelada por el usuario.');
    return null;
  }
  elegido = elegido.trim();
  if (elegido === '' || isNaN(elegido)) {
    alert('Entrada inválida. Debe ingresar un número.');
    return null;
  }
  const idx = Number(elegido) - 1;
  if (idx < 0 || idx >= monedas.length) {
    alert('Opción fuera de rango.');
    return null;
  }

  // Ingresar monto a convertir
  let montoStr = prompt('Ingrese el monto en ' + monedaBase + ' que desea convertir a ' + monedas[idx].code + ':');
  if (montoStr === null) {
    alert('Operación cancelada por el usuario.');
    return null;
  }
  montoStr = montoStr.replace(',', '.').trim();
  const monto = Number(montoStr);
  if (isNaN(monto) || monto <= 0) {
    alert('Monto inválido. Debe ingresar un número mayor a 0.');
    return null;
  }

  return { indiceMoneda: idx, montoARS: monto };
}

function calcularConversion(indiceMoneda, montoARS) {
  const moneda = monedas[indiceMoneda];
  const montoDestino = montoARS * moneda.tasa;
  let resultadoFormateado;
  if (montoDestino >= 100) {
    resultadoFormateado = montoDestino.toFixed(2);
  } else if (montoDestino >= 1) {
    resultadoFormateado = montoDestino.toFixed(4);
  } else {
    resultadoFormateado = montoDestino.toFixed(6);
  }
  return { moneda: moneda.code, nombre: moneda.nombre, montoDestino: Number(resultadoFormateado) };
}

function mostrarResultado(montoARS, resultado) {
  operacionesRealizadas += 1;
  const mensaje = 'Resultado de la conversión:\n' +
                  montoARS + ' ' + monedaBase + ' -> ' + resultado.montoDestino + ' ' + resultado.moneda + '\n' +
                  '(' + resultado.nombre + ')\n\n' +
                  'Operaciones realizadas en esta sesión: ' + operacionesRealizadas;
  console.log(mensaje);
  alert(mensaje);
}

function iniciarSimulador() {
  alert('Bienvenido/a al Simulador de Cambio de Moneda. La interacción será mediante cuadros de diálogo y la consola.');
  let repetir = true;

  while (repetir) {
    // Mostrar opciones y pedir datos
    const opcionesTexto = mostrarOpciones();
    const datos = solicitarConversion(opcionesTexto);

    if (datos !== null) {
      // Procesamiento
      const resultado = calcularConversion(datos.indiceMoneda, datos.montoARS);
      // Salida
      mostrarResultado(datos.montoARS, resultado);
    } else {
      console.log('No se realizó una conversión en este ciclo.');
    }
    repetir = confirm('¿Desea realizar otra conversión? Presione Aceptar para sí o Cancelar para no.');
    if (!repetir) {
      alert('Gracias por usar el Simulador. ¡Hasta luego!');
    }
  }

  console.log('Sesión finalizada. Total de operaciones: ' + operacionesRealizadas);
}

function validarIndice(idx) {
  if (typeof idx !== 'number' || isNaN(idx)) {
    return false;
  }
  if (idx < 0 || idx >= monedas.length) {
    return false;
  }
  return true;
}

function mostrarHistorialSimple() {
  console.log('--- Historial (simulado) ---');
  for (let i = 1; i <= operacionesRealizadas; i++) {
    console.log('Operación #' + i + ' (datos no persistidos en esta versión).');
  }
}

