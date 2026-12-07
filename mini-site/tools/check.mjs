import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { nouveauCarnet,serialiser,lireCarnet,produirePieces,coherence } from '../src/carnet.js';
import { createZip } from '../src/zip.js';
import { ressources,prompts } from '../src/data.js';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const slides=JSON.parse(await fs.readFile(path.join(root,'src/diapositives.json'),'utf8'));
assert.equal(slides.length,24,'24 vues attendues');
assert.equal(new Set(prompts.map(p=>p.id)).size,6);
const c=nouveauCarnet();c.champs.alias='Essai pédagogique';c.champs.prompt='Première ligne\nDeuxième ligne : été & <texte>';c.champs.reponseV1='Réponse initiale conservée';c.champs.reponseV2='Réponse corrigée';
assert.deepEqual(lireCarnet(serialiser(c)),c,'Aller-retour JSON');
assert.throws(()=>lireCarnet('{}'));
const wrong=JSON.parse(serialiser(c));wrong.carnet.champs.statutAvant='VALIDE AUTOMATIQUE';assert.throws(()=>lireCarnet(JSON.stringify(wrong)));
const pieces=produirePieces(c);assert.equal(pieces.length,7);assert(pieces.some(p=>p.name==='07-portfolio/preuve-22-atelier-numerique.md'));assert(pieces.find(p=>p.name.includes('prompt-et-reponse')).data.includes(c.champs.prompt));
const zip=Buffer.from(await createZip(pieces).arrayBuffer());assert.equal(zip.readUInt32LE(0),0x04034b50,'Signature ZIP');assert.equal(zip.readUInt32LE(zip.length-22),0x06054b50,'Fin ZIP');
c.champs.statutAvant='RÉUSSI';assert(coherence(c).length>0,'Observation requise pour réussite');c.champs.testAvant='Contrôle réellement observé';assert.equal(coherence(c).length,0);c.champs.statutCommit='RÉALISÉ';assert(coherence(c).length>0,'Hash requis pour commit déclaré');
for(const [,file]of ressources){await fs.access(path.join(root,'public/ressources',file));await fs.access(path.join(root,'dist/ressources',file));}
await fs.access(path.join(root,'dist/ouvrir-sans-installation.html'));
console.log('S22 : contenu, aller-retour JSON, refus JSON invalide, réponses conservées, ZIP et ressources vérifiés.');

// Contrats V2 : navigation, cinq traces exactes, ressources synchronisées et V1 figée.
const {rubriques}=await import('../src/navigation.js');
const {flashcards,piecesPortfolio}=await import('../src/complements.js');
assert.deepEqual(rubriques.map(([,label])=>label),['Accueil','Présentation','Méthode','Démonstration','Carnet d’essai','Prompts','Flashcards','Quiz','Validation','Portfolio','Ressources']);
assert.equal(new Set(rubriques.map(([id])=>id)).size,11);
assert(flashcards.length>=8&&flashcards.every(card=>card.length===3&&card.every(text=>text.trim().length>0)),'Cartes avec question, réponse et explication');
assert.deepEqual(pieces.filter(p=>p.name.endsWith('.md')&&!p.name.startsWith('LIRE-')).map(p=>p.name),piecesPortfolio.map(([name])=>name),'Cinq chemins des traces conservés');
for(const [source,dest]of [['../README.md','README-V2.md'],['../NOTE-V2.md','NOTE-V2.md'],['../05-demonstration/GUIDE-DEMO.md','GUIDE-DEMO.md'],['../03-candidat/Checklist-grille-S22.md','Checklist-grille-S22.md']]){
 assert.equal(await fs.readFile(path.resolve(root,source),'utf8'),await fs.readFile(path.join(root,'public/ressources',dest),'utf8'),'Copie ressource synchronisée : '+dest);
}
const archive=JSON.parse(await fs.readFile(path.join(root,'public/v1/ARCHIVE.json'),'utf8'));
assert.equal(archive.sourceCommit,'78d084f2bfe9ae8db75cb6e7a0e81eb0050db9b7');
const {createHash}=await import('node:crypto');
for(const [file,hash]of Object.entries(archive.sourceHashes)){
 const data=await fs.readFile(path.join(root,'public/v1',file));
 if(!['index.html','ouvrir-sans-installation.html'].includes(file))assert.equal(createHash('sha256').update(data).digest('hex'),hash,'V1 inchangée : '+file);
 assert.deepEqual(await fs.readFile(path.join(root,'dist/v1',file)),data,'V1 copiée dans dist : '+file);
}
await fs.access(path.join(root,'dist/comparaison.html'));
console.log('S22 V2 : onze rubriques, flashcards, cinq chemins, documentation synchronisée et archive V1 vérifiés.');
