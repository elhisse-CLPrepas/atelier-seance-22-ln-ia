export const meta = {
  titre: 'Manipuler dans l’atelier VS Code / Codex',
  date: 'Lundi 7 décembre 2026',
  edition: 'Challenge 100 Jours · Automne 2026',
  duree: '90 min + 30 min au choix',
  statut: 'V2 — Atelier complet · Support validé à H3 le 7 décembre 2026',
};

export const parcours = [
  ['00–10', 'Reprendre S21', 'Ouvrir la copie. Identifier la racine, le README et l’état initial.'],
  ['10–25', 'Observer la démonstration', 'Lire le diagnostic, le plan et un exemple de différence.'],
  ['25–40', 'Cadrer votre mission', 'Écrire objectif, contexte, contraintes et critères. Faire relire le plan.'],
  ['40–60', 'Modifier et tester', 'Clarifier uniquement README.md. Comparer le fonctionnement avant et après.'],
  ['60–75', 'Enregistrer avec Git', 'Relire le diff, sélectionner README.md, examiner tout l’index, puis créer le commit local autorisé.'],
  ['75–90', 'Conserver la preuve', 'Renseigner la trace, exporter le dossier et préparer S23.'],
  ['90–120', 'Approfondir', 'Relecture en binôme, quiz et proposition de règles AGENTS.md. Le distant reste un prolongement contrôlé.'],
];

export const prompts = [
  {id:'22-A',titre:'Lire le projet',texte:`Tu es assistant de production LN-IA.
Lis uniquement la copie pédagogique [CHEMIN]. Confirme sa racine et lis les instructions applicables.
Repère le README, les points d’entrée, les documents S21 et les commandes déjà présentes.
Distingue faits observés, hypothèses et informations manquantes.
Signale les catégories de données sensibles sans recopier leurs valeurs.
Ne modifie aucun fichier. N’installe rien. Termine par un diagnostic court.`},
  {id:'22-B',titre:'Proposer un plan',texte:`OBJECTIF : permettre à un autre candidat de comprendre et lancer le projet.
CONTEXTE : la copie issue de S21, son README et les fichiers observés.
FICHIER AUTORISÉ : README.md uniquement.
FICHIERS PROTÉGÉS : tous les autres fichiers du projet.
CONTRAINTES : conserver les fonctionnalités, les données et les images. Aucune publication.
FINI LORSQUE : le README décrit l’objectif, la structure, le lancement local, les tests réellement disponibles et les limites.
Propose diagnostic, étapes, tests et retour possible. Ne crée ni fichier ni commit.
Attends la décision humaine sur ce plan.`},
  {id:'22-C',titre:'Appliquer et vérifier',texte:`Voici le plan que j’ai relu et autorisé : [PLAN].
Applique uniquement les modifications prévues à README.md dans [COPIE].
Vérifie les liens et les commandes présents. Exécute seulement les tests autorisés : [LISTE].
Donne pour chaque test l’attendu, l’observé et RÉUSSI, ÉCHEC ou NON TESTÉ.
Présente les différences et les limites. Ne crée aucun commit. Ne publie rien.
Si un autre fichier devient nécessaire, explique pourquoi et attends une décision.`},
  {id:'22-F',titre:'Préparer le commit local',texte:`La modification de README.md a été relue. Prépare le contrôle Git en lecture seule.
Montre la racine Git, git status --short, git diff -- README.md et git diff --staged.
Vérifie si README.md était suivi avant cette modification. Signale les fichiers non suivis.
Si l’index contient un travail étranger à la mission, conserve-le et demande une décision.
Propose git add -- README.md puis une relecture globale de git diff --staged avant le commit.
Propose un message exact. N’exécute add ou commit qu’après mon accord explicite.
Aucun remote, push, reset ou nettoyage n’est demandé.`},
  {id:'22-E',titre:'Rédiger la preuve',texte:`À partir de [OBSERVATIONS RÉELLES], prépare le dossier d’atelier, le journal, le rapport et preuve-22-atelier-numerique.md.
Conserve demande, réponse initiale, plan, correction, fichiers modifiés, tests, diff relu et identifiant réel du commit s’il existe.
Sépare l’état attendu du résultat observé. Écris NON TESTÉ ou NON RÉALISÉ quand il manque une observation.
Identifie clairement un exercice fictif ou une opération faite manuellement sans Codex.
Ne crée pas de résultat, de commit ni de validation humaine. Laisse la décision du relecteur à compléter.
Présente le texte pour relecture avant de l’enregistrer dans 06-workflows/ et 07-portfolio/.`},
  {id:'22-D',titre:'Proposer des règles de projet',texte:`Approfondissement : propose dans la conversation un AGENTS.md court adapté à [PROJET].
Décris objectif, fichiers utiles, périmètre protégé, commandes vérifiées et critères de fin.
N’invente aucune commande. Signale ce qui reste à confirmer.
N’écris pas le fichier dans cette mission limitée à README.md.
La proposition pourra devenir une tâche distincte après décision humaine.`},
];

export const quiz = [
  ['Que faites-vous avant de demander une modification ?', ['Confirmer la racine et l’état initial', 'Publier la copie', 'Choisir une couleur'], 0, 'La racine fixe le périmètre. L’état initial permet la comparaison.'],
  ['Quelle demande correspond à la mission S22 ?', ['Améliore tout le projet', 'Clarifie README.md selon les critères relus', 'Réorganise tous les dossiers'], 1, 'Un fichier autorisé et un résultat observable rendent l’action contrôlable.'],
  ['Que montre git diff sans option ?', ['Tous les fichiers y compris les non suivis', 'Les modifications suivies non indexées', 'Le site public'], 1, 'Consultez aussi git status pour voir les fichiers non suivis.'],
  ['Pourquoi lire git diff --staged sans limiter le chemin ?', ['Pour voir tout ce qui entrera dans le commit normal', 'Pour publier', 'Pour supprimer les autres fichiers'], 0, 'Le commit sans chemin enregistre le contenu de l’index.'],
  ['Un fichier étranger est déjà indexé. Que faites-vous ?', ['Le supprimer', 'Commiter rapidement', 'Conserver son état et demander une décision'], 2, 'Un autre travail ne doit pas entrer silencieusement dans le commit S22.'],
  ['Un test prévu n’a pas été exécuté. Quel statut ?', ['RÉUSSI', 'NON TESTÉ', 'ÉCHEC'], 1, 'L’absence d’exécution ne prouve ni succès ni échec.'],
  ['Codex ne démarre pas. Comment poursuivre ?', ['Faire la lecture et la correction à la main en le précisant', 'Inventer sa réponse', 'Effacer les réglages'], 0, 'L’objectif reste le cycle de production et de contrôle.'],
  ['Qu’atteste un export du carnet ?', ['Une publication GitHub', 'La validation du formateur', 'La conservation des informations saisies'], 2, 'L’export n’exécute ni Git ni Codex et ne certifie pas la preuve.'],
];

export const champs = [
  {id:'alias',label:'Votre alias',type:'input',max:100,placeholder:'Candidat-01'},
  {id:'date',label:'Date de votre travail',type:'input',max:80,placeholder:'Date réelle'},
  {id:'projet',label:'Nom du projet ou de la copie',type:'input',max:240},
  {id:'contexte',label:'Support utilisé',type:'select',choices:['Copie du projet issue de S21','Cas fictif fourni','Autre copie pédagogique'],max:100},
  {id:'racine',label:'Racine observée',type:'input',max:300,placeholder:'Chemin local anonymisé'},
  {id:'etatInitial',label:'État initial et référence conservée',max:4000,placeholder:'README déjà suivi ? Copie de référence ? Autres modifications présentes ?'},
  {id:'objectif',label:'Objectif et résultat attendu',max:4000},
  {id:'perimetre',label:'Fichiers autorisés et protégés',max:3000,placeholder:'README.md autorisé. Autres fichiers protégés.'},
  {id:'prompt',label:'Prompt envoyé à l’assistant',max:16000},
  {id:'reponseV1',label:'Réponse initiale conservée',max:24000},
  {id:'plan',label:'Plan retenu',max:8000},
  {id:'accordPlan',label:'Décision humaine sur le plan',max:2000,placeholder:'Qui a relu ? Quelle décision ? À quelle date ?'},
  {id:'correction',label:'Correction demandée ou réalisée',max:8000},
  {id:'reponseV2',label:'Réponse corrigée ou travail manuel',max:24000},
  {id:'diff',label:'Diff relu et fichiers réellement modifiés',max:12000},
  {id:'testAvant',label:'Avant : contrôle réellement réalisé',max:4000,placeholder:'Attendu, observation, commande ou manipulation.'},
  {id:'statutAvant',label:'Statut du contrôle avant',type:'select',choices:['NON TESTÉ','RÉUSSI','ÉCHEC'],default:'NON TESTÉ',max:30},
  {id:'testApres',label:'Après : contrôle réellement réalisé',max:4000},
  {id:'statutApres',label:'Statut du contrôle après',type:'select',choices:['NON TESTÉ','RÉUSSI','ÉCHEC'],default:'NON TESTÉ',max:30},
  {id:'testLiens',label:'Liens et commandes du README vérifiés',max:4000},
  {id:'statutLiens',label:'Statut du contrôle documentaire',type:'select',choices:['NON TESTÉ','RÉUSSI','ÉCHEC'],default:'NON TESTÉ',max:30},
  {id:'index',label:'Index complet relu avant commit',max:6000,placeholder:'Résultat observé de git diff --staged et git status --short.'},
  {id:'accordCommit',label:'Décision humaine sur le commit',max:2000},
  {id:'commit',label:'Identifiant réel du commit',type:'input',max:128,placeholder:'Laisser vide si non réalisé'},
  {id:'messageCommit',label:'Message exact du commit',type:'input',max:500,placeholder:'Message réellement enregistré'},
  {id:'statutCommit',label:'État du commit',type:'select',choices:['NON RÉALISÉ','RÉALISÉ','BLOQUÉ'],default:'NON RÉALISÉ',max:30},
  {id:'etatFinal',label:'État Git final et fichiers restant hors commit',max:6000},
  {id:'journal',label:'Décisions et motifs',max:6000},
  {id:'limites',label:'Limites et actions non exécutées',max:5000},
  {id:'relecture',label:'Retour du binôme ou du formateur',max:5000},
  {id:'decision',label:'Décision du relecteur',type:'select',choices:['À RELIRE','À COMPLÉTER','À REVOIR','VALIDÉ PAR LE RELECTEUR'],default:'À RELIRE',max:50},
  {id:'relecteur',label:'Relecteur et date de sa décision',type:'input',max:240,placeholder:'À renseigner après la relecture réelle'},
  {id:'suite',label:'Prochaine action pour S23',max:3000},
];

export const groupes = [
 ['1. Point de départ',['alias','date','projet','contexte','racine','etatInitial']],
 ['2. Demande et réponse initiale',['objectif','perimetre','prompt','reponseV1']],
 ['3. Plan, correction et résultat',['plan','accordPlan','correction','reponseV2','diff']],
 ['4. Contrôles observés',['testAvant','statutAvant','testApres','statutApres','testLiens','statutLiens']],
 ['5. Trace Git',['index','accordCommit','commit','messageCommit','statutCommit','etatFinal']],
 ['6. Relecture et suite',['journal','limites','relecture','decision','relecteur','suite']],
];

export const controles = [
 ['racine','La bonne copie et la racine Git sont identifiées.'],
 ['reference','L’état initial du README est conservé et son suivi Git est connu.'],
 ['mission','Le plan porte sur README.md et a été relu.'],
 ['diff','Les différences et les fichiers modifiés ont été examinés.'],
 ['tests','Les contrôles avant, après et les liens ont des observations explicites.'],
 ['index','Tout le contenu de l’index a été relu avant le commit.'],
 ['git','Le commit réel ou sa non-réalisation sont documentés.'],
 ['preuve','Les limites et la décision humaine figurent dans la preuve.'],
];

export const ressources = [
 ['Comprendre','README-V2.md','Guide du mini-site V2 et comparaison des versions'],
 ['Comprendre','NOTE-V2.md','Repères de navigation V1 / V2'],
 ['Pratiquer','GUIDE-DEMO.md','Guide reproductible de démonstration'],
 ['Relire','Checklist-grille-S22.md','Checklist et grille qualitative'],
 ['Projeter','Atelier-S22-LN-IA.pptx','PowerPoint modifiable'],
 ['Projeter','Atelier-S22-LN-IA.pdf','Présentation PDF'],
 ['Animer','Conducteur-S22.docx','Conducteur formateur Word'],
 ['Animer','Conducteur-S22.pdf','Conducteur formateur PDF'],
 ['Pratiquer','Fiche-candidat-S22.docx','Fiche candidat Word'],
 ['Pratiquer','Fiche-candidat-S22.pdf','Fiche candidat PDF'],
 ['Pratiquer','Kit-candidat-S22.zip','Dossier candidat vierge'],
 ['Pratiquer','Demonstration-S22.zip','Projet fictif de remplacement'],
 ['Piloter','Prompts-S22.md','Prompts 22-A à 22-F'],
 ['Piloter','PROMPT-MAITRE-S22.md','Prompt maître de l’atelier'],
 ['Comprendre','SOURCES-ET-DECISIONS.md','Sources et choix pédagogiques'],
];
