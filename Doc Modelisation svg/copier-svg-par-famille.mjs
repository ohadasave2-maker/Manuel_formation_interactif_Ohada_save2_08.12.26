#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Charger le catalogue depuis Modelisation svg
const catalogPath = path.join(__dirname, '..', 'Modelisation  svg', 'svg-catalog.json');
const catalogArray = JSON.parse(fs.readFileSync(catalogPath, 'utf-8'));
const catalog = { files: catalogArray };

// Dossiers sources
const sourceFolders = [
  path.join(__dirname, '..', 'Modelisation  svg', 'Graphique intelligent - 1 a 2 node'),
  path.join(__dirname, '..', 'Modelisation  svg', 'Graphique intelligent - 3 node'),
  path.join(__dirname, '..', 'Modelisation  svg', 'Graphique intelligent - 4 node'),
  path.join(__dirname, '..', 'Modelisation  svg', 'Graphique intelligent - 5 node'),
  path.join(__dirname, '..', 'Modelisation  svg', 'Graphique intelligent - 6 et plus')
];

// Mapping famille -> dossier destination
const familyFolders = {
  'pyramide': 'SVG-Pyramide',
  'grille': 'SVG-Grille',
  'timeline': 'SVG-Timeline',
  'comparaison': 'SVG-Comparaison',
  'cycle': 'SVG-Cycle',
  'hub': 'SVG-Hub',
  'venn': 'SVG-Venn',
  'flux-chevrons': 'SVG-Flux-Chevrons',
  'arbre': 'SVG-Arbre',
  'cartes': 'SVG-Cartes',
  'autre': 'SVG-Autre'
};

console.log('=== Copie des SVG dans la structure par famille ===\n');

let totalCopied = 0;
let totalNotFound = 0;

for (const item of catalog.files) {
  const family = item.family || 'autre';
  const targetFolder = familyFolders[family];
  
  // Extraire le nom du fichier depuis path
  const filename = item.path ? path.basename(item.path) : item.filename;
  
  if (!filename) {
    console.log(`⚠️  Pas de nom de fichier pour: ${JSON.stringify(item).slice(0, 50)}`);
    continue;
  }
  
  if (!targetFolder) {
    console.log(`⚠️  Famille inconnue: ${family} pour ${filename}`);
    continue;
  }
  
  // Chercher le fichier dans les dossiers sources
  let sourceFile = null;
  for (const sourceFolder of sourceFolders) {
    const candidatePath = path.join(sourceFolder, filename);
    if (fs.existsSync(candidatePath)) {
      sourceFile = candidatePath;
      break;
    }
  }
  
  if (!sourceFile) {
    totalNotFound++;
    console.log(`❌ Non trouvé: ${filename}`);
    continue;
  }
  
  // Créer le dossier de destination si nécessaire
  const targetFolderPath = path.join(__dirname, targetFolder);
  if (!fs.existsSync(targetFolderPath)) {
    fs.mkdirSync(targetFolderPath, { recursive: true });
  }
  
  // Copier le fichier
  const targetFile = path.join(targetFolderPath, filename);
  fs.copyFileSync(sourceFile, targetFile);
  totalCopied++;
  
  if (totalCopied % 20 === 0) {
    console.log(`   ${totalCopied} fichiers copiés...`);
  }
}

console.log('\n=== Résumé ===');
console.log(`Total fichiers dans le catalogue: ${catalog.files.length}`);
console.log(`Fichiers copiés: ${totalCopied}`);
console.log(`Fichiers non trouvés: ${totalNotFound}`);

// Résumé par famille
console.log('\n=== Répartition par famille ===');
const familyCount = {};
for (const item of catalog.files) {
  const family = item.family || 'autre';
  familyCount[family] = (familyCount[family] || 0) + 1;
}

for (const [family, count] of Object.entries(familyCount).sort((a, b) => b[1] - a[1])) {
  const folderName = familyFolders[family] || 'inconnu';
  console.log(`   ${folderName}: ${count} SVG`);
}

console.log('\n✨ Organisation terminée !');
