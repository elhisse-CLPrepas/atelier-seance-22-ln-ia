from pathlib import Path
import re,json
root=Path.cwd();src=root/'mini-site/src';old=(src/'main.js').read_text(encoding='utf-8-sig')
# Garder les contenus S22 et leur logique, déplacer uniquement les points de rendu.
def section(key):
 m=re.search(r' <section data-section="'+key+r'".*?\n </section>',old,re.S)
 if not m:raise ValueError(key)
 return m.group(0)
accueil=(root/'production-refonte-S22/maquette-H2/index.html').read_text(encoding='utf-8')
accueil=re.search(r'<section class="page" data-page="accueil">(.*?)\n</section>',accueil,re.S).group(1)
accueil='<section data-section="accueil" class="page">'+accueil+'<section class="panel"><h2>Déroulé de la séance</h2><ol class="timeline">${parcours.map(([t,n,d])=>`<li><time>${t} min</time><div><strong>${n}</strong><p>${d}</p></div></li>`).join(\'\')}</ol></section></section>'
presentation=section('presentation').replace('id="slide" class="slide"','id="slide" class="vue"')
methode=section('atelier').replace('data-section="atelier"','data-section="methode"').replace("head('Pratique guidée','Clarifier le README de votre copie'","head('Pratique guidée','Méthode : clarifier le README'")
prompts=section('prompts').replace('</section>', '<div class="panel"><h2>Le prompt maître pédagogique</h2><p>Il concerne la mission README seul des participants. Le prompt de production du support V2 est distinct.</p><a class="button secondary" href="ressources/PROMPT-MAITRE-S22.md" download>Télécharger le prompt maître S22</a></div></section>')
carnet=section('carnet').replace("'Mon dossier S22'","'Carnet d’essai S22'")
carnet=carnet.replace("${groupes.map(([title,ids],i)=>", "${groupes.map(([title,ids],i)=>")
carnet=carnet.replace("${ids.map(field).join('')}","${ids.filter(id=>!['relecture','decision','relecteur','suite'].includes(id)).map(field).join('')}")
carnet=re.sub(r'  <details class="panel form-group"><summary>7\. Contrôle de complétude</summary>.*?</details></form>', '  </form><div class="callout"><strong>Poursuivre la relecture</strong><p>La checklist et la décision du relecteur sont dans <a href="#validation">Validation</a>. La prochaine action et les pièces à joindre sont dans <a href="#portfolio">Portfolio</a>.</p></div>',carnet,flags=re.S)
resources=section('ressources')
resources=resources.replace(' </section>',' <section class="panel"><h2>Comparer V1 et V2</h2><p>La V1 conserve ses sept rubriques. La V2 reprend les onze rubriques S21 avec les mêmes contenus S22 et le même format de carnet.</p><div class="actions"><a class="button primary" href="comparaison.html">Voir les différences</a><a class="button secondary" href="v1/ouvrir-sans-installation.html">V1 — Version initiale</a></div><p class="muted">Les deux versions partagent le stockage du carnet sur une même origine. Téléchargez le JSON avant vos essais comparatifs.</p></section></section>')
newpages=r'''
<section data-section="demonstration" class="page" hidden>
${head('Observer avant de pratiquer','Démonstration','Le cas fictif « Mon atelier numérique » remplace une copie personnelle indisponible. Il ne représente pas la PWA originale du Module 05.')}
<div class="callout"><strong>Une copie distincte pour l’exercice</strong><p>Copiez le dossier de démonstration, ouvrez projet-exercice dans VS Code et suivez le guide. Seul README.md de cette copie est modifiable. Les traces sont remplies hors du projet.</p></div>
<div class="actions"><a class="button primary" href="ressources/Demonstration-S22.zip" download>Télécharger le cas fictif</a><a class="button secondary" href="ressources/GUIDE-DEMO.md" download>Emporter le guide</a></div>
<div class="two-col"><section class="panel"><p class="eyebrow">ÉTAT INITIAL</p><h2>README avant</h2><pre>${esc(avant)}</pre></section><section class="panel"><p class="eyebrow">EXEMPLE DE CORRIGÉ</p><h2>README après</h2><p class="muted">Cet exemple est à adapter aux faits du projet. Il ne constitue pas un résultat candidat.</p><details><summary>Lire le README complet</summary><pre>${esc(apres)}</pre></details></section></div>
<section class="panel"><h2>Les gestes à observer</h2><ol><li>Lancer le cas par serveur HTTP local et observer titre, cartes, conseil et clavier.</li><li>Confirmer la racine Git et la référence du README ; le guide traite aussi un README non suivi.</li><li>Lire le diagnostic, faire relire le plan et clarifier le README.</li><li>Comparer les mêmes contrôles avant et après, relire le diff puis tout l’index.</li><li>Créer le commit local autorisé et conserver ses traces réelles.</li></ol></section>
<details class="panel"><summary>Guide reproductible complet · source S22</summary><pre class="guide-source">${esc(guide)}</pre></details>
<div class="actions"><a class="button secondary" href="#methode">Reprendre la méthode</a><a class="button primary" href="#carnet">Conserver mes observations</a></div></section>
<section data-section="flashcards" class="page" hidden>
${head('Réviser par questionnement','Flashcards','Retournez une carte pour lire la réponse et son explication. Au clavier, utilisez Tab puis Entrée ou Espace sur la question.')}
<div class="card-grid">${flashcards.map(([q,a,why],i)=>`<details class="panel flashcard"><summary><span class="eyebrow">CARTE ${String(i+1).padStart(2,'0')}</span>${esc(q)}</summary><p><strong>${esc(a)}</strong></p><p>${esc(why)}</p></details>`).join('')}</div><div class="actions"><a class="button primary" href="#quiz">Vérifier mes repères</a></div></section>
<section data-section="validation" class="page" hidden>
${head('Relire les traces','Validation','La checklist est déclarative. La grille aide à examiner le travail ; la décision pédagogique reste humaine et distincte du quiz.')}
<section class="panel"><h2>1. Contrôle de complétude</h2><p>Cochez seulement les contrôles réellement réalisés. Une case cochée ne certifie pas le résultat.</p><div class="checks">${controles.map(([id,t])=>`<label class="choice"><input type="checkbox" data-control="${id}"><span>${esc(t)}</span></label>`).join('')}</div></section>
<section class="panel"><h2>2. Grille qualitative S22</h2><p>Six critères repris de la grille du pack. Aucun calcul de note ni validation automatique.</p>${grilleTable()}<a href="ressources/Checklist-grille-S22.md" download>Emporter la checklist et la grille complète</a></section>
<form id="validation-form" class="panel"><h2>3. Décision du relecteur</h2><p>À renseigner après examen des traces, avec l’identité ou le code du relecteur et la date réelle.</p><div class="form-grid">${['relecture','decision','relecteur'].map(field).join('')}</div></form>
<div class="actions"><button type="button" class="button secondary" data-export="json">Sauvegarder le JSON</button><a class="button primary" href="#portfolio">Préparer la transmission</a></div></section>
<section data-section="portfolio" class="page" hidden>
${head('Transmettre une preuve lisible','Portfolio','Préparez la preuve 22 à partir de vos observations réelles. Le dossier exporté restitue vos déclarations et demande une relecture.')}
<div class="callout"><strong>Cinq pièces, une même histoire vérifiable</strong><p>Reliez le point de départ, la demande, la correction, le diff, les contrôles et le commit réel ou son blocage. Le ZIP ne contient ni le projet ni les captures.</p></div>
<div class="resource-list">${piecesPortfolio.map(([path,title,desc])=>`<section class="panel"><h2>${esc(title)}</h2><code>${esc(path)}</code><p>${esc(desc)}</p></section>`).join('')}</div>
<section class="panel"><h2>Préparer et relire mon dossier</h2><ol><li>Complétez le <a href="#carnet">carnet</a>, avec demande, réponse initiale et correction conservées.</li><li>Notez attendu, observé et statut pour les tests ; indiquez NON TESTÉ quand il manque une exécution.</li><li>Déclarez le commit RÉALISÉ avec son identifiant réel, ou NON RÉALISÉ / BLOQUÉ avec la cause.</li><li>Renseignez la <a href="#validation">relecture humaine</a>, sans inventer une décision.</li><li>Exportez le ZIP, ouvrez-le et relisez les cinq pièces ; joignez ensuite vos captures réelles et conservez votre projet séparément.</li></ol></section>
<form id="portfolio-form" class="panel"><h2>Relais S23</h2><div class="form-grid">${field('suite')}</div></form>
<div class="export-bar"><div><h2>Exporter les traces</h2><p>Cinq Markdown dans 06-workflows et 07-portfolio, un JSON et un guide.</p><p id="portfolio-status" class="message" role="status"></p></div><div class="actions"><button type="button" class="button secondary" data-export="json">Sauvegarder le JSON</button><button type="button" class="button gold" data-export="zip">Exporter mon dossier ZIP</button><a class="button outline-inverse" href="#carnet">Voir les messages du carnet</a></div></div></section>
'''
imports=r'''import slides from './diapositives.json';
import {meta,parcours,prompts,quiz,champs,groupes,controles,ressources} from './data.js';
import {flashcards,piecesPortfolio} from './complements.js';
import guide from '../../05-demonstration/GUIDE-DEMO.md?raw';
import avant from '../../05-demonstration/corrige/README-avant.md?raw';
import apres from '../../05-demonstration/corrige/README-apres-corrige.md?raw';
import grille from '../../03-candidat/Checklist-grille-S22.md?raw';
export const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const rubriques=[['accueil','Accueil'],['presentation','Présentation'],['methode','Méthode'],['demonstration','Démonstration'],['carnet','Carnet d’essai'],['prompts','Prompts'],['flashcards','Flashcards'],['quiz','Quiz'],['validation','Validation'],['portfolio','Portfolio'],['ressources','Ressources']];
const head=(eyebrow,title,description)=>`<header class="page-header"><p class="eyebrow">${eyebrow}</p><h1 tabindex="-1">${title}</h1><p>${description}</p></header>`;
const field=id=>{const c=champs.find(x=>x.id===id);const label=`<label for="champ-${id}">${esc(c.label)}</label>`;const attrs=`id="champ-${id}" name="${id}" data-field maxlength="${c.max}"`;if(c.type==='select')return `<div class="field">${label}<select ${attrs}><option value="">Choisir</option>${c.choices.map(x=>`<option>${esc(x)}</option>`).join('')}</select></div>`;if(c.type==='input')return `<div class="field">${label}<input type="text" ${attrs} autocomplete="off" placeholder="${esc(c.placeholder||'')}"></div>`;return `<div class="field wide">${label}<textarea ${attrs} rows="${['prompt','reponseV1','reponseV2'].includes(id)?7:4}" placeholder="${esc(c.placeholder||'')}"></textarea></div>`;};
function grilleTable(){const rows=grille.split('\n').filter(l=>l.startsWith('|')).map(l=>l.split('|').slice(1,-1).map(s=>s.trim()));return `<div class="table-scroll" tabindex="0" role="region" aria-label="Grille qualitative S22"><table><caption>À reprendre · À améliorer · Prêt pour contrôle humain</caption><thead><tr>${rows[0].map(s=>`<th scope="col">${esc(s)}</th>`).join('')}</tr></thead><tbody>${rows.slice(2).map(r=>`<tr>${r.map((s,i)=>i===0?`<th scope="row">${esc(s)}</th>`:`<td>${esc(s)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;}
export function rendrePages(){return `
<a class="skip-link" href="#contenu">Aller au contenu</a>
<header class="masthead"><a class="identity" href="#accueil"><img src="assets/logo-LN-IA.png" alt="LN-IA" width="90" height="45"><span>Atelier numérique · S22<small>Challenge 100 Jours · Automne 2026</small></span></a><div class="mast-actions"><span class="mast-meta">V2 — Atelier complet · À relire</span><button id="menu-toggle" class="button menu-button outline-inverse" aria-controls="navigation" aria-expanded="false">Menu</button><a class="button kit-link" href="comparaison.html">V1 / V2 ↗</a></div></header>
<div class="shell"><aside class="sidebar"><nav id="navigation" aria-label="Rubriques"><p class="nav-label">LE PARCOURS S22 · V2</p>${rubriques.map(([id,t],i)=>`<a href="#${id}" data-nav="${id}"><span class="nav-num">${String(i+1).padStart(2,'0')}</span> ${t}</a>`).join('')}</nav></aside><div class="body-column"><main id="contenu" tabindex="-1">
'''
# Group sections in required order, helpers stay imported from data.js.
blocks=[accueil,presentation,methode]
# newpages section split by data-section boundaries
extra={m.group(1):m.group(0) for m in re.finditer(r'<section data-section="([^\"]+)" class="page" hidden>.*?(?=\n<section data-section=|\Z)',newpages,re.S)}
blocks +=[extra['demonstration'],carnet,prompts,extra['flashcards'],section('quiz'),extra['validation'],extra['portfolio'],resources]
end='''
</main><footer class="site-footer"><span>LAB-NUMÉRIQUE-IA · Prof. Abderrahman EL HISSE</span><span>${meta.statut}</span><a href="v1/ouvrir-sans-installation.html">V1 — Version initiale</a></footer></div></div>
<dialog id="replace-dialog"><form method="dialog"><h2>Remplacer la saisie affichée ?</h2><p>Un carnet contient déjà des informations. Vous pouvez annuler pour télécharger sa sauvegarde avant de le remplacer.</p><div class="actions"><button class="button secondary" value="cancel">Conserver mon carnet</button><button class="button primary" value="replace">Importer le nouveau carnet</button></div></form></dialog>`;}
'''
pages=imports+'\n'.join(blocks)+end
# Normalize links and primary buttons from V1, maintaining explicit styles.
pages=pages.replace('href="#atelier"','href="#methode"').replace('class="button"','class="button primary"').replace('class="grid two"','class="two-col"')
(src/'pages.js').write_text(pages,encoding='utf-8')
runtime=old[old.index('const message='):]
runtime=runtime.replace("const message=(id,t,type='')=>{const e=$(id);e.textContent=t;e.dataset.type=type;};","const message=(id,t,type='')=>{const e=$(id);e.textContent=t;e.dataset.type=type;if(id==='export-status'){const p=$('portfolio-status');p.textContent=t;p.dataset.type=type;}};")
runtime=runtime.replace("$('carnet-form').addEventListener('input',onField);","app.addEventListener('input',onField);").replace("$('carnet-form').addEventListener('change',onField);","app.addEventListener('change',onField);")
runtime=runtime.replace("const [target,n]=location.hash.slice(1).split('/');","let [target,n]=location.hash.slice(1).split('/');if(target==='atelier')target='methode';")
runtime=runtime.replace(' | Atelier S22 LN-IA`',' | Atelier S22 LN-IA · V2`')
a=runtime.index('function renderSlide(');b=runtime.index('\nfunction projection(',a)
runtime=runtime[:a]+r'''function renderSlide(i){slideIndex=Math.max(0,Math.min(slides.length-1,i));const s=slides[slideIndex];$('slide').classList.toggle('cover-view',slideIndex===0);$('slide').innerHTML=`<p class="eyebrow vue-phase">${esc(s.kicker||'LN-IA / S22')}</p><h2>${esc(s.title).replaceAll('\n','<br>')}</h2>${s.subtitle?`<p class="vue-intro">${esc(s.subtitle)}</p>`:''}<ul class="vue-points items-${(s.points||[]).length}">${(s.points||[]).map(t=>`<li><strong>${esc(t)}</strong></li>`).join('')}</ul>${s.before&&s.after?`<div class="before-after"><div><h3>Avant</h3><pre>${esc(s.before)}</pre></div><div><h3>Après</h3><pre>${esc(s.after)}</pre></div></div>`:''}${s.code?`<pre class="slide-code">${esc(s.code)}</pre>`:''}<div class="vue-footer"><img src="assets/logo-LN-IA.png" alt="LN-IA" width="78" height="39"><span>Challenge 100 Jours · Module 06 · S22</span><span>${slideIndex+1} / ${slides.length}</span></div>`;$('slide-count').textContent=`${slideIndex+1} / ${slides.length}`;$('slide-progress').value=slideIndex+1;$('slide-select').value=String(slideIndex);$('prev-slide').disabled=slideIndex===0;$('next-slide').disabled=slideIndex===slides.length-1;$('notes').innerHTML=`<ul>${(s.notes||[]).map(t=>`<li>${esc(t)}</li>`).join('')}</ul><p class="small">Sources</p><ul class="small">${(Array.isArray(s.source)?s.source:[s.source]).filter(Boolean).map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`;}
''' + runtime[b:]
runtime=runtime.replace("fill();route();", "app.addEventListener('click',e=>{const b=e.target.closest('[data-export]');if(b)$(b.dataset.export==='json'?'export-json':'export-zip').click();});\nfor(const id of ['carnet-form','validation-form','portfolio-form'])$(id).addEventListener('submit',e=>e.preventDefault());\nfill();route();")
main="""import './style.css';
import slides from './diapositives.json';
import {prompts,quiz,champs,controles} from './data.js';
import {nouveauCarnet,serialiser,lireCarnet,contenuPresent,produirePieces,coherence,maxJsonBytes} from './carnet.js';
import {createZip} from './zip.js';
import {esc,rubriques,rendrePages} from './pages.js';
const $=id=>document.getElementById(id);
const app=$('app');app.innerHTML=rendrePages();
"""+runtime
(src/'main.js').write_text(main,encoding='utf-8')
p=src/'data.js';s=p.read_text(encoding='utf-8-sig').replace("statut: 'V1.0 · Support à relire par le formateur'","statut: 'V2 — Atelier complet · À relire par le formateur'");s=s.replace("export const ressources = [","export const ressources = [\n ['Comprendre','README-V2.md','Guide du mini-site V2 et comparaison des versions'],\n ['Comprendre','NOTE-V2.md','Repères de navigation V1 / V2'],\n ['Pratiquer','GUIDE-DEMO.md','Guide reproductible de démonstration'],\n ['Relire','Checklist-grille-S22.md','Checklist et grille qualitative'],")
p.write_text(s,encoding='utf-8')
for file in ['package.json','package-lock.json']:
 p=root/'mini-site'/file;s=p.read_text(encoding='utf-8-sig');s=s.replace('"version": "1.0.0"','"version": "2.0.0"');p.write_text(s,encoding='utf-8')
print('V2 intégrée : pages.js, main.js, complements.js ; format carnet inchangé')
