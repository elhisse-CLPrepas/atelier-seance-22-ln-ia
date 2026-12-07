import { champs, controles } from './data.js';

export const schema = 'ln-ia-s22-carnet';
export const version = 1;
export const maxJsonBytes = 1500000;
export const nouveauCarnet = () => ({
  champs:Object.fromEntries(champs.map(c=>[c.id,c.default || ''])),
  controles:Object.fromEntries(controles.map(([id])=>[id,false])),
});
export const serialiser = carnet => JSON.stringify({schema,version,carnet},null,2);
const objet = x => x !== null && typeof x === 'object' && !Array.isArray(x);
function keys(x, attendues){
 if(!objet(x)||Object.keys(x).length!==attendues.length||attendues.some(k=>!Object.hasOwn(x,k))) throw new Error('Structure du carnet incorrecte.');
}
export function lireCarnet(texte){
 if(new TextEncoder().encode(texte).length>maxJsonBytes) throw new Error('Fichier trop volumineux.');
 let e;
 try{e=JSON.parse(texte.replace(/^\uFEFF/,''));}catch{throw new Error('JSON illisible.');}
 keys(e,['schema','version','carnet']);
 if(e.schema!==schema||e.version!==version) throw new Error('Ce fichier n’est pas un carnet S22 compatible.');
 keys(e.carnet,['champs','controles']);
 keys(e.carnet.champs,champs.map(c=>c.id));keys(e.carnet.controles,controles.map(c=>c[0]));
 for(const c of champs){const val=e.carnet.champs[c.id];if(typeof val!=='string'||val.length>c.max)throw new Error(`Champ invalide : ${c.label}.`);if(c.choices&&val!==''&&!c.choices.includes(val))throw new Error(`Choix inconnu : ${c.label}.`);}
 if(Object.values(e.carnet.controles).some(x=>typeof x!=='boolean'))throw new Error('Contrôles incorrects.');
 return e.carnet;
}
export function contenuPresent(c){return champs.some(f=>c.champs[f.id] !== (f.default||''))||Object.values(c.controles).some(Boolean);}
const valeur = t => t.trim() || 'À COMPLÉTER';
const section = (titre,texte)=>`## ${titre}\n\n${valeur(texte)}`;
export function coherence(c){
 const f=c.champs, manques=[];
 for(const [statut,description] of [['statutAvant','testAvant'],['statutApres','testApres'],['statutLiens','testLiens']]){
   if(f[statut]==='RÉUSSI'&&!f[description].trim())manques.push('Un contrôle est déclaré réussi sans observation.');
 }
 if(f.statutCommit==='RÉALISÉ'&&!/^[a-f0-9]{7,64}$/i.test(f.commit.trim()))manques.push('Le commit déclaré réalisé doit avoir un identifiant Git réel.');
 if(f.statutCommit==='RÉALISÉ'&&!f.messageCommit.trim())manques.push('Renseignez le message exact du commit réalisé.');
 if(f.decision==='VALIDÉ PAR LE RELECTEUR'&&!f.relecteur.trim())manques.push('La décision de validation doit identifier le relecteur et sa date.');
 return [...new Set(manques)];
}
export function produirePieces(c){
 const f=c.champs;
 const entete=`Challenge 100 Jours — LN-IA — Module 06 — S22\n\nProjet : ${valeur(f.projet)}\n\nAlias : ${valeur(f.alias)}\n\nDate du travail : ${valeur(f.date)}\n\nSupport : ${valeur(f.contexte)}\n\nCe document restitue les déclarations saisies dans le carnet. Les actions et décisions sont à contrôler avec leurs traces.`;
 const piece=(name,titre,sections)=>({name,data:`# ${titre}\n\n${entete}\n\n${sections.join('\n\n')}\n`});
 return [
 piece('06-workflows/dossier-atelier-vscode-codex.md','Dossier atelier VS Code / Codex',[
  section('Racine observée',f.racine),section('État initial et référence',f.etatInitial),section('Objectif',f.objectif),section('Périmètre',f.perimetre),section('Plan',f.plan),section('Décision sur le plan',f.accordPlan),section('Modification et diff',f.diff),section('Prochaine action',f.suite)]),
 piece('06-workflows/prompt-et-reponse-S22.md','Demande, réponse et correction',[
  section('Prompt initial',f.prompt),section('Réponse V1',f.reponseV1),section('Plan retenu',f.plan),section('Correction demandée ou faite',f.correction),section('Réponse V2 ou travail manuel',f.reponseV2)]),
 piece('06-workflows/journal-decisions.md','Journal des décisions S22',[
  section('Décision sur le plan',f.accordPlan),section('Décision sur le commit',f.accordCommit),section('Décisions et motifs',f.journal),section('Retour du relecteur',f.relecture),section('Décision saisie',f.decision),section('Relecteur et date',f.relecteur)]),
 piece('06-workflows/rapport-apres-action-S22.md','Rapport après action S22',[
  section('Fichiers modifiés et différences',f.diff),section(`Contrôle avant — ${f.statutAvant}`,f.testAvant),section(`Contrôle après — ${f.statutApres}`,f.testApres),section(`Contrôle documentaire — ${f.statutLiens}`,f.testLiens),section('Index complet relu',f.index),section(`Commit — ${f.statutCommit}`,f.commit),section('Message du commit',f.messageCommit),section('État Git final',f.etatFinal),section('Limites',f.limites)]),
 piece('07-portfolio/preuve-22-atelier-numerique.md','Preuve 22 — Atelier numérique',[
  section('Objectif et état initial',`${valeur(f.objectif)}\n\n${valeur(f.etatInitial)}`),section('Action et contrôle du diff',f.diff),section(`Avant — ${f.statutAvant}`,f.testAvant),section(`Après — ${f.statutApres}`,f.testApres),section(`Liens et commandes — ${f.statutLiens}`,f.testLiens),section('Trace indexée',f.index),section(`Commit — ${f.statutCommit}`,f.commit),section('Message du commit',f.messageCommit),section('État final',f.etatFinal),section('Limites',f.limites),section('Relecture',f.relecture),section('Décision humaine saisie',`${f.decision}\n\n${valeur(f.relecteur)}`),section('Relais S23',f.suite), '## Contrôles déclarés\n\n'+controles.map(([id,label])=>`- [${c.controles[id]?'x':' '}] ${label}`).join('\n'), '## Pièces associées\n\n[Dossier atelier](../06-workflows/dossier-atelier-vscode-codex.md)\n\n[Demande et réponses](../06-workflows/prompt-et-reponse-S22.md)\n\n[Journal](../06-workflows/journal-decisions.md)\n\n[Rapport](../06-workflows/rapport-apres-action-S22.md)']),
 {name:'carnet-S22.json',data:serialiser(c)},
 {name:'LIRE-MON-DOSSIER.md',data:'# Dossier S22 exporté\n\nRelisez vos cinq pièces Markdown. Le fichier carnet-S22.json permet de reprendre la saisie dans le mini-site S22 avec « Importer un JSON ». Cet export ne contient ni votre projet ni vos captures. Ajoutez vos traces réellement produites et conservez votre projet séparément.\n'},
 ];
}
