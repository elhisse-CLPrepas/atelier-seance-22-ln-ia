import './style.css';
import slides from './diapositives.json';
import { meta, parcours, prompts, quiz, champs, groupes, controles, ressources } from './data.js';
import { nouveauCarnet, serialiser, lireCarnet, contenuPresent, produirePieces, coherence, maxJsonBytes } from './carnet.js';
import { createZip } from './zip.js';

const esc = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $ = id => document.getElementById(id);
const rubriques=[['accueil','Vue d’ensemble'],['presentation','Présentation'],['atelier','Atelier guidé'],['prompts','Prompts'],['carnet','Mon dossier'],['quiz','Vérifier mes repères'],['ressources','Ressources']];
const head=(eyebrow,title,description)=>`<p class="eyebrow">${eyebrow}</p><h1 tabindex="-1">${title}</h1><p class="intro">${description}</p>`;
const field=id=>{
 const c=champs.find(x=>x.id===id);
 const label=`<label for="champ-${id}">${esc(c.label)}</label>`;
 const attrs=`id="champ-${id}" name="${id}" data-field maxlength="${c.max}"`;
 if(c.type==='select')return `<div class="field">${label}<select ${attrs}><option value="">Choisir</option>${c.choices.map(x=>`<option>${esc(x)}</option>`).join('')}</select></div>`;
 if(c.type==='input')return `<div class="field">${label}<input ${attrs} autocomplete="off" placeholder="${esc(c.placeholder||'')}"></div>`;
 return `<div class="field wide">${label}<textarea ${attrs} rows="${['prompt','reponseV1','reponseV2'].includes(id)?7:4}" placeholder="${esc(c.placeholder||'')}"></textarea></div>`;
};

const app=$('app');
app.innerHTML=`
 <a class="skip-link" href="#contenu">Aller au contenu</a>
 <aside class="sidebar">
  <a class="logo" href="#accueil" aria-label="Accueil LN-IA"><img src="assets/logo-LN-IA.png" alt="Logo LN-IA" width="220" height="110"></a>
  <div class="series">CHALLENGE 100 JOURS<br><span>Automne 2026</span></div>
  <button id="menu-toggle" class="mobile-menu" aria-controls="navigation" aria-expanded="false">Menu de l’atelier</button>
  <nav id="navigation" aria-label="Rubriques">${rubriques.map(([id,t],i)=>`<a href="#${id}" data-nav="${id}"><span class="nav-num">0${i+1}</span>${t}</a>`).join('')}</nav>
  <div class="sidebar-bottom"><span class="session-chip">MODULE 06 / S22</span><p>L’IA propose.<br>L’humain contrôle.<br>LN-IA valide.</p><small>Prof. Abderrahman EL HISSE</small></div>
 </aside>
 <main id="contenu" tabindex="-1">
 <div class="topbar"><span>Semaine 11 <span class="sep">/</span> Séance 22</span><span>${meta.date}</span></div>

 <section data-section="accueil" class="page">
  <div class="hero">
   <div><p class="eyebrow light">Atelier de production numérique</p><h1 tabindex="-1">Une action limitée.<br>Un résultat vérifié.<br><span>Une preuve conservée.</span></h1>
   <p class="hero-lead">${meta.titre}</p><p>Améliorez le README de votre copie de projet. Pilotez la demande, relisez les différences et enregistrez un commit local que vous pouvez expliquer.</p>
   <div class="actions"><a class="button gold" href="#presentation">Ouvrir la présentation</a><a class="button light-outline" href="#atelier">Commencer l’atelier</a></div></div>
   <div class="hero-art" aria-label="Trois états d’un travail vérifiable"><span class="hero-index">22</span><div><small>DEMANDE</small><strong>Je définis le résultat</strong></div><div><small>CONTRÔLE</small><strong>Je compare avant et après</strong></div><div><small>PREUVE</small><strong>Je garde la trace</strong></div></div>
  </div>
  <div class="facts"><div><span>Format</span><strong>90 min + 30 min</strong></div><div><span>Mission</span><strong>README.md</strong></div><div><span>Résultat</span><strong>Commit local et preuve 22</strong></div></div>
  <div class="section-title"><p class="eyebrow">Votre point de départ</p><h2>Reprendre ce que vous avez préparé en S21</h2></div>
  <div class="grid two"><article class="panel"><h3>Avec votre projet</h3><p>Ouvrez votre copie de travail et retrouvez l’arborescence, la convention de nommage et la preuve 21. Lisez son README et notez ce qui manque à un nouveau lecteur.</p></article><article class="panel"><h3>Avec le cas fourni</h3><p>Le mini-site fictif « Mon atelier numérique » permet de pratiquer la même méthode. Il sert de remplacement pédagogique et possède son propre README à améliorer.</p><a href="ressources/Demonstration-S22.zip" download>Prendre le cas de remplacement</a></article></div>
  <div class="section-title"><p class="eyebrow">Déroulement</p><h2>Produire, relire, expliquer</h2></div>
  <ol class="timeline">${parcours.map(([t,n,d])=>`<li><span>${t}<small>minutes</small></span><div><h3>${n}</h3><p>${d}</p></div></li>`).join('')}</ol>
  <div class="quote-band">Apprendre en produisant. Produire avec méthode. Partager avec valeur. Avancer avec conscience.</div>
 </section>

 <section data-section="presentation" class="page" hidden>
  ${head('Support de projection','La séance en 24 vues','Les flèches du clavier changent de vue. Les notes proposent des questions et des gestes pour animer la séance.')}
  <div class="presentation-bar"><div class="actions"><button id="prev-slide" class="button secondary">Précédente</button><button id="next-slide" class="button">Suivante</button></div><label class="slide-chooser">Vue <select id="slide-select" aria-label="Choisir une diapositive">${slides.map((s,i)=>`<option value="${i}">${i+1}. ${esc(s.title)}</option>`).join('')}</select></label><button id="projection" class="button secondary" aria-pressed="false">Mode projection</button></div>
  <div id="slide" class="slide" aria-live="polite"></div>
  <div class="slide-track"><progress id="slide-progress" value="1" max="${slides.length}"></progress><span id="slide-count"></span></div>
  <details id="speaker-notes" class="panel"><summary>Notes du formateur et sources</summary><div id="notes"></div></details>
 </section>

 <section data-section="atelier" class="page" hidden>
  ${head('Pratique guidée','Clarifier le README de votre copie','Le README doit permettre à un autre candidat de comprendre le projet, de le lancer et de savoir ce qui a été vérifié.')}
  <div class="mission"><span>MISSION S22</span><p>Modifier README.md uniquement. Conserver l’application et ses ressources dans leur état de départ.</p></div>
  <div class="grid two">
  <article class="panel step"><span class="step-no">01</span><h2>Établir la référence</h2><p>Confirmez la racine ouverte et consultez l’état Git. Retrouvez la copie ou le commit qui contient le README de départ.</p><pre>git rev-parse --show-toplevel\ngit status --short\ngit ls-files -- README.md</pre><p>Un README non suivi n’apparaît pas dans le diff ordinaire. Préparez sa référence avec le formateur avant de le modifier. La procédure est dans le guide de démonstration.</p></article>
  <article class="panel step"><span class="step-no">02</span><h2>Écrire une demande précise</h2><p>Décrivez l’objectif, le contexte, les fichiers autorisés et les critères de fin. Demandez d’abord un diagnostic et un plan.</p><p>Le plan doit expliquer les rubriques ajoutées, les vérifications et le retour possible.</p><a href="#prompts">Utiliser 22-A puis 22-B</a></article>
  <article class="panel step"><span class="step-no">03</span><h2>Appliquer le plan relu</h2><p>Après la décision humaine, complétez les informations attestées par le projet. Conservez la réponse initiale et toute correction demandée.</p><p>Rubriques attendues : objectif, structure, lancement local, contrôles disponibles, limites.</p><a href="#carnet">Garder la demande et les réponses</a></article>
  <article class="panel step"><span class="step-no">04</span><h2>Comparer les résultats</h2><pre>git diff -- README.md</pre><p>Vérifiez les liens du README. Rejouez les mêmes gestes dans l’application avant et après. Notez l’attendu, l’observé et le statut de chaque contrôle.</p><p>Le changement documentaire doit rester cohérent avec les fonctions présentes.</p></article>
  <article class="panel step"><span class="step-no">05</span><h2>Relire tout l’index</h2><pre>git add -- README.md\ngit status --short\ngit diff --staged</pre><p>Le diff indexé montre le contenu préparé pour le prochain commit. Si un autre travail est déjà dans l’index, conservez son état et faites clarifier le périmètre.</p><p>Après accord sur ce contenu, créez le commit local :</p><pre>git commit -m "docs: clarifier le README"\ngit log -1 --oneline\ngit status --short</pre></article>
  <article class="panel step"><span class="step-no">06</span><h2>Construire la preuve 22</h2><p>Reliez mission, action, différences, tests et commit réel. Renseignez aussi ce qui reste à faire.</p><p>La trace comprend le dossier d’atelier, la demande et les réponses, le journal, le rapport après action et la preuve du portfolio.</p><a class="button" href="#carnet">Ouvrir mon dossier</a></article>
  </div>
  <div class="panel"><h2>Continuer malgré un blocage</h2><div class="grid two"><div><h3>Codex indisponible</h3><p>Faites le diagnostic et la correction manuellement dans VS Code. Conservez votre prompt et indiquez « NON EXÉCUTÉ AVEC CODEX » dans les limites.</p></div><div><h3>Git indisponible</h3><p>Conservez une copie avant et une copie après. Préparez la preuve avec « NON RÉALISÉ » pour le commit. Le contrôle Git reste une étape à reprendre.</p></div></div></div>
 </section>

 <section data-section="prompts" class="page" hidden>
  ${head('Piloter la production','Six prompts à adapter','Renseignez les éléments entre crochets avec les faits de votre copie. Collez le prompt dans la conversation de l’assistant, puis gardez sa réponse dans votre dossier.')}
  <p id="prompt-message" class="message" role="status"></p>
  ${prompts.map((p,i)=>`<article class="panel prompt"><div class="prompt-heading"><div><span class="eyebrow">${p.id}</span><h2>${p.titre}</h2></div><button class="button secondary" data-copy="${i}">Copier</button></div><pre id="prompt-${i}" tabindex="0">${esc(p.texte)}</pre></article>`).join('')}
 </section>

 <section data-section="carnet" class="page" hidden>
  ${head('Conserver le travail','Mon dossier S22','Ce carnet conserve vos observations. Les actions sur votre projet se font dans VS Code. Renseignez seulement les résultats réellement obtenus.')}
  <div class="carnet-toolbar"><button id="export-json" class="button secondary">Sauvegarder le JSON</button><button id="choose-import" class="button secondary">Importer un JSON</button><button id="export-zip" class="button">Exporter mon dossier ZIP</button><input id="import-json" type="file" accept=".json,application/json" hidden></div>
  <p id="save-status" class="message" role="status"></p><button id="recover-json" class="button secondary" hidden>Récupérer la sauvegarde précédente</button><p id="export-status" class="message" role="status"></p>
  <p class="small">La saisie reste dans ce navigateur quand son stockage est disponible. Le JSON permet de la reprendre sur un autre poste. L’export inclut cinq pièces Markdown et le JSON, à relire avant partage.</p>
  <form id="carnet-form" onsubmit="return false">${groupes.map(([title,ids],i)=>`<details class="panel form-group" ${i===0?'open':''}><summary>${title}</summary><div class="form-grid">${ids.map(field).join('')}</div></details>`).join('')}
  <details class="panel form-group"><summary>7. Contrôle de complétude</summary><p>Chaque case décrit un contrôle que vous déclarez avoir réalisé.</p>${controles.map(([id,t])=>`<label class="check"><input type="checkbox" data-control="${id}"><span>${t}</span></label>`).join('')}</details></form>
  <div class="panel"><h2>Après l’export</h2><p>Décompressez le dossier, relisez les cinq fichiers et joignez vos captures réelles. Ajoutez ces pièces dans les dossiers 06-workflows et 07-portfolio après relecture. Le projet et ses fichiers restent conservés séparément.</p></div>
 </section>

 <section data-section="quiz" class="page" hidden>
  ${head('Révision','Vérifier mes repères','Huit situations pour préparer la relecture. Les réponses expliquées servent à apprendre. La validation du livrable appartient au relecteur.')}
  <form id="quiz-form">${quiz.map(([q,options],i)=>`<fieldset class="panel"><legend><span>${i+1}.</span> ${esc(q)}</legend>${options.map((opt,j)=>`<label class="quiz-option"><input type="radio" name="q${i}" value="${j}"><span>${esc(opt)}</span></label>`).join('')}<p id="feedback-${i}" class="feedback" hidden></p></fieldset>`).join('')}<div class="actions"><button class="button" type="submit">Vérifier mes réponses</button><button class="button secondary" type="reset">Recommencer</button></div></form><p id="quiz-result" class="message" tabindex="-1" role="status"></p>
 </section>

 <section data-section="ressources" class="page" hidden>
  ${head('Supports à emporter','Tous les documents de la séance','Conservez le dossier complet après décompression. Les sources du mini-site permettent de poursuivre le travail dans VS Code.')}
  <div class="resource-list">${ressources.map(([cat,file,label])=>`<a href="ressources/${file}" download class="resource"><span class="resource-kind">${cat}</span><span><strong>${label}</strong><small>${file}</small></span><span aria-hidden="true">↓</span></a>`).join('')}</div>
  <div class="panel"><h2>Le relais du module 06</h2><table><thead><tr><th>Séance</th><th>Date</th><th>Capacité</th></tr></thead><tbody><tr><td>S21</td><td>4 décembre</td><td>Observer, nommer et organiser</td></tr><tr class="active-row"><td>S22</td><td>7 décembre</td><td>Piloter une action jusqu’au commit local</td></tr><tr><td>S23</td><td>11 décembre</td><td>Approfondir Git et GitHub</td></tr><tr><td>S24</td><td>14 décembre</td><td>Formaliser le workflow et les preuves</td></tr></tbody></table></div>
  <div class="panel"><h2>Sources du cadrage</h2><p>La progression reprend le pack S21 du 2 décembre et le cadrage S22 du dépôt Challenge-01-juin-2026. Le document Sources et décisions précise les versions et les adaptations.</p><ul><li><a href="https://github.com/elhisse-CLPrepas/challenge-01-juin-2026" target="_blank" rel="noopener noreferrer">Dépôt pédagogique Challenge</a></li><li><a href="https://chatgpt.com/space/page_5f843ca94eec8191b32d80c602d33a0c" target="_blank" rel="noopener noreferrer">Page de pilotage LN-IA</a></li><li><a href="https://git-scm.com/docs/git-diff" target="_blank" rel="noopener noreferrer">Documentation Git : différences et index</a></li></ul></div>
 </section>
 <footer><span>LAB-NUMÉRIQUE-IA</span><span>Prof. Abderrahman EL HISSE</span><span>${meta.statut}</span></footer>
 </main>
 <dialog id="replace-dialog"><form method="dialog"><h2>Remplacer la saisie affichée ?</h2><p>Un carnet contient déjà des informations. Vous pouvez annuler pour télécharger sa sauvegarde avant de le remplacer.</p><div class="actions"><button class="button secondary" value="cancel">Conserver mon carnet</button><button class="button" value="replace">Importer le nouveau carnet</button></div></form></dialog>`;

const message=(id,t,type='')=>{const e=$(id);e.textContent=t;e.dataset.type=type;};
const storageKey='ln-ia-s22-carnet-v1';
let carnet=nouveauCarnet(), pending=null, knownRaw=null, protectedRaw=null, saveBlocked=false;
function blockSave(raw,reason){saveBlocked=true;protectedRaw=raw;$('recover-json').hidden=!raw;message('save-status',reason+' Votre saisie actuelle reste à l’écran. Téléchargez son JSON avant de fermer cet onglet.','notice');}
try{knownRaw=localStorage.getItem(storageKey);if(knownRaw){try{carnet=lireCarnet(knownRaw);message('save-status','Votre carnet local a été repris.');}catch{blockSave(knownRaw,'Une sauvegarde locale illisible a été conservée sans modification.');}}else message('save-status','Votre saisie sera enregistrée dans ce navigateur.');}catch{message('save-status','Reprise locale indisponible. Importez une sauvegarde JSON si vous en avez une.','notice');}
function fill(){for(const c of champs)$(`champ-${c.id}`).value=carnet.champs[c.id];for(const [id]of controles)app.querySelector(`[data-control="${id}"]`).checked=carnet.controles[id];}
function save(){if(saveBlocked)return false;try{const current=localStorage.getItem(storageKey);if(current!==knownRaw){blockSave(current,'Une autre saisie a modifié la sauvegarde locale. L’enregistrement automatique est suspendu dans cet onglet.');return false;}const raw=serialiser(carnet);localStorage.setItem(storageKey,raw);knownRaw=raw;message('save-status','Saisie enregistrée dans ce navigateur.');return true;}catch{message('save-status','Stockage indisponible. La saisie reste à l’écran : téléchargez le JSON pour la conserver.','notice');return false;}}
window.addEventListener('storage',e=>{if((e.key===storageKey||e.key===null)&&e.newValue!==knownRaw)blockSave(e.newValue,'Une autre saisie a modifié la sauvegarde locale. L’enregistrement automatique est suspendu dans cet onglet.');});
function download(name,blob){const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),30000);}
function exportJson(){download('carnet-S22.json',new Blob([serialiser(carnet)],{type:'application/json;charset=utf-8'}));message('export-status','Sauvegarde JSON préparée. Vous pouvez la réimporter dans ce carnet.');}
function onField(e){const el=e.target;if(el.hasAttribute('data-field')){carnet.champs[el.name]=el.value;save();}else if(el.dataset.control){carnet.controles[el.dataset.control]=el.checked;save();}}
$('carnet-form').addEventListener('input',onField);
$('carnet-form').addEventListener('change',onField);
$('export-json').addEventListener('click',exportJson);
$('recover-json').addEventListener('click',()=>{if(protectedRaw)download('carnet-S22-sauvegarde-precedente.json',new Blob([protectedRaw],{type:'application/json;charset=utf-8'}));});
$('choose-import').addEventListener('click',()=>$('import-json').click());
$('import-json').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{if(f.size>maxJsonBytes)throw new Error('Fichier trop volumineux.');const n=lireCarnet(await f.text());if(contenuPresent(carnet)){pending=n;$('replace-dialog').returnValue='cancel';$('replace-dialog').showModal();}else{carnet=n;fill();const ok=save();message('export-status',ok?'Carnet importé.':'Carnet importé. Conservez une sauvegarde JSON.');}}catch(err){message('export-status',`Import refusé : ${err.message} Votre saisie est conservée.`,'error');}});
$('replace-dialog').addEventListener('close',()=>{if(pending&&$('replace-dialog').returnValue==='replace'){carnet=pending;fill();const ok=save();message('export-status',ok?'Carnet importé.':'Carnet importé à l’écran. Conservez sa sauvegarde JSON.');}pending=null;});
$('export-zip').addEventListener('click',()=>{const issues=coherence(carnet);if(issues.length){message('export-status',issues.join(' ')+' Corrigez ces déclarations avant l’export du dossier. Le JSON reste disponible.','error');return;}download('S22-Mon-dossier.zip',createZip(produirePieces(carnet)));message('export-status','Dossier ZIP préparé : cinq pièces Markdown, votre JSON et un guide de reprise.');});

let page='accueil',slideIndex=0;
function renderSlide(i){slideIndex=Math.max(0,Math.min(slides.length-1,i));const s=slides[slideIndex];$('slide').innerHTML=`<div class="slide-kicker">${esc(s.kicker||'LN-IA / S22')}</div><h2>${esc(s.title)}</h2>${s.subtitle?`<p class="slide-subtitle">${esc(s.subtitle)}</p>`:''}<ul class="slide-points">${(s.points||[]).map(t=>`<li>${esc(t)}</li>`).join('')}</ul>${s.before&&s.after?`<div class="before-after"><div><h3>Avant</h3><pre>${esc(s.before)}</pre></div><div><h3>Après</h3><pre>${esc(s.after)}</pre></div></div>`:''}${s.code?`<pre class="slide-code">${esc(s.code)}</pre>`:''}<div class="slide-brand">LN-IA <span>${String(slideIndex+1).padStart(2,'0')}</span></div>`;$('slide-count').textContent=`${slideIndex+1} / ${slides.length}`;$('slide-progress').value=slideIndex+1;$('slide-select').value=String(slideIndex);$('prev-slide').disabled=slideIndex===0;$('next-slide').disabled=slideIndex===slides.length-1;$('notes').innerHTML=`<ul>${(s.notes||[]).map(t=>`<li>${esc(t)}</li>`).join('')}</ul><p class="small">Sources</p><ul class="small">${(Array.isArray(s.source)?s.source:[s.source]).filter(Boolean).map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`;}
function projection(on){document.body.classList.toggle('projection',on);$('projection').setAttribute('aria-pressed',String(on));$('projection').textContent=on?'Quitter la projection':'Mode projection';}
function setSlide(i){renderSlide(i);history.replaceState(null,'',`#presentation/${slideIndex+1}`);}
function route(focus=false){const [target,n]=location.hash.slice(1).split('/');const current=rubriques.find(x=>x[0]===target)||rubriques[0];page=current[0];app.querySelectorAll('[data-section]').forEach(e=>e.hidden=e.dataset.section!==page);app.querySelectorAll('[data-nav]').forEach(e=>{if(e.dataset.nav===page)e.setAttribute('aria-current','page');else e.removeAttribute('aria-current');});$('navigation').classList.remove('open');$('menu-toggle').setAttribute('aria-expanded','false');document.title=`${current[1]} | Atelier S22 LN-IA`;if(page==='presentation')renderSlide(/^\d+$/.test(n||'')?Number(n)-1:0);else projection(false);if(focus){app.querySelector(`[data-section="${page}"] h1`).focus({preventScroll:true});window.scrollTo(0,0);}}
$('menu-toggle').addEventListener('click',()=>{const on=$('menu-toggle').getAttribute('aria-expanded')!=='true';$('menu-toggle').setAttribute('aria-expanded',String(on));$('navigation').classList.toggle('open',on);});
window.addEventListener('hashchange',()=>route(true));
$('prev-slide').addEventListener('click',()=>setSlide(slideIndex-1));$('next-slide').addEventListener('click',()=>setSlide(slideIndex+1));$('slide-select').addEventListener('change',e=>setSlide(Number(e.target.value)));$('projection').addEventListener('click',()=>projection(!document.body.classList.contains('projection')));
window.addEventListener('keydown',e=>{if(e.key==='Escape')projection(false);if(page!=='presentation'||e.altKey||e.ctrlKey||e.metaKey||e.target.closest('input,textarea,select,[contenteditable],#speaker-notes'))return;const map={ArrowLeft:slideIndex-1,ArrowRight:slideIndex+1,Home:0,End:slides.length-1};if(Object.hasOwn(map,e.key)){e.preventDefault();setSlide(map[e.key]);}});
app.addEventListener('click',async e=>{const b=e.target.closest('[data-copy]');if(!b)return;const i=Number(b.dataset.copy);try{await navigator.clipboard.writeText(prompts[i].texte);message('prompt-message',`Prompt ${prompts[i].id} copié.`);}catch{const target=$(`prompt-${i}`);target.focus();window.getSelection()?.selectAllChildren(target);message('prompt-message','Texte sélectionné. Copiez-le avec Ctrl+C ou Cmd+C.','notice');}});
$('quiz-form').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target);let total=0;quiz.forEach(([,options,answer,why],i)=>{const v=f.get(`q${i}`),ok=v!==null&&Number(v)===answer;total+=Number(ok);const p=$(`feedback-${i}`);p.hidden=false;p.dataset.type=ok?'ok':'notice';p.textContent=`${ok?'Repère acquis.':v===null?'Sans réponse.':'À revoir.'} ${options[answer]}. ${why}`;});message('quiz-result',`${total} repères corrects sur ${quiz.length}. Relisez les explications puis examinez votre propre livrable.`);$('quiz-result').focus();});
$('quiz-form').addEventListener('reset',()=>{quiz.forEach((_,i)=>$(`feedback-${i}`).hidden=true);message('quiz-result','');});
fill();route();
