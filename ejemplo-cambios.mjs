// ejemplo-cambios.mjs — comprobacion minima de entradas antes de aceptar un cambio
// Uso: node ejemplo-cambios.mjs
// No tiene dependencias externas.

function sumaSegura(items = []) {
  if (!Array.isArray(items)) throw new TypeError("Se esperaba un arreglo");
  return items.reduce((total, item) => {
    const valor = Number(item);
    if (!Number.isFinite(valor)) throw new TypeError("Valor no numerico: " + item);
    return total + valor;
  }, 0);
}

// Casos felices y de borde que toda revision deberia probar
const casos = [
  { entrada: [1, 2, 3], esperado: 6 },
  { entrada: ["4", "5.5"], esperado: 9.5 },
  { entrada: [], esperado: 0 },
];

for (const caso of casos) {
  const resultado = sumaSegura(caso.entrada);
  const ok = resultado === caso.esperado;
  console.log(ok ? "OK" : "FALLA", JSON.stringify(caso.entrada), "=>", resultado);
  if (!ok) process.exitCode = 1;
}
