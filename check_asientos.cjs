const fs = require('fs');
const path = require('path');

function extractAsientosFromFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const results = [];

  const ejemploRegex = /ejemplos:\s*\[([\s\S]*?)\],\s*(?:evaluacion|evaluaciÃ³n):/g;
  let match;
  while ((match = ejemploRegex.exec(content)) !== null) {
    const ejemplosContent = match[1];
    const ejRegex = /\{\s*titulo:\s*"([^"]+)"[\s\S]*?asiento:\s*\[([\s\S]*?)\]\s*,\s*cuentasT/g;
    let ejMatch;
    while ((ejMatch = ejRegex.exec(ejemplosContent)) !== null) {
      const titulo = ejMatch[1];
      const asientoContent = ejMatch[2];
      const entryRegex = /\{\s*"cuenta":\s*"[^"]+"\s*,\s*"debe":\s*([\d.]+)\s*,\s*"haber":\s*([\d.]+)\s*\}/g;
      let entryMatch;
      let totalDebe = 0, totalHaber = 0;
      while ((entryMatch = entryRegex.exec(asientoContent)) !== null) {
        totalDebe += parseFloat(entryMatch[1]);
        totalHaber += parseFloat(entryMatch[2]);
      }
      if (totalDebe > 0 || totalHaber > 0) {
        results.push({ titulo, debe: totalDebe, haber: totalHaber, diff: Math.abs(totalDebe - totalHaber) });
      }
    }
  }
  return results;
}

function scanDirectory(dir) {
  const files = fs.readdirSync(dir);
  let allResults = [];
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      allResults = allResults.concat(scanDirectory(fullPath));
    } else if (file.endsWith('.js') && !file.includes('node_modules')) {
      try {
        const results = extractAsientosFromFile(fullPath);
        if (results.length > 0) {
          allResults = allResults.concat(results.map(r => ({ ...r, file: fullPath })));
        }
      } catch (e) {
        // ignore parse errors
      }
    }
  }
  return allResults;
}

const materiasDir = 'F:/app_estudio_contable/src/data/materias';
const allAsientos = scanDirectory(materiasDir);

let total = 0;
let unbalanced = 0;
console.log('=== BARRIDO GENERAL DE ASIENTOS ===\n');

const byFile = {};
allAsientos.forEach(a => {
  if (!byFile[a.file]) byFile[a.file] = [];
  byFile[a.file].push(a);
  total++;
  if (a.diff > 0.01) unbalanced++;
});

Object.entries(byFile).forEach(([file, asientos]) => {
  const relPath = file.replace('F:/app_estudio_contable/src/data/materias/', '');
  console.log('\n📁 ' + relPath);
  asientos.forEach(a => {
    const status = a.diff > 0.01 ? '❌ DESCUADRADO' : '✓';
    console.log('  ' + status + ' | ' + a.titulo + ' | Debe: ' + a.debe.toFixed(2) + ' | Haber: ' + a.haber.toFixed(2) + (a.diff > 0.01 ? ' | DIFF: ' + a.diff.toFixed(2) : ''));
  });
});

console.log('\n=== RESUMEN ===');
console.log('Total asientos analizados: ' + total);
console.log('Asientos cuadrados: ' + (total - unbalanced));
console.log('Asientos descuadrados: ' + unbalanced);