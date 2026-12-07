const b=JSON.parse('[{"title":"Manipuler dans l’atelier\\nVS Code et Codex","subtitle":"Une amélioration limitée jusqu’au commit local contrôlé","kicker":"CHALLENGE 100 JOURS","points":["Module 06, semaine 11, séance 22","Lundi 7 décembre 2026","Prof. Abderrahman EL HISSE","V1.0 à relire"],"notes":["Ouvrir en rappelant le projet du Module 05 et les pièces produites en S21.","Annonce : chacun clarifiera le README de sa copie puis montrera les contrôles réellement réalisés.","90 minutes pour le socle. Prévoir jusqu’à 30 minutes supplémentaires pour la reprise et la relecture. Aucun horaire n’est fixé dans la source automne."],"source":["https://github.com/elhisse-CLPrepas/challenge-01-juin-2026/blob/main/05-PROGRAMME-PEDAGOGIQUE/MODULE-06/01-SEANCES/pack-documentaire-seance-22-v1-a-valider/01-support-formateur-seance-22-v1-a-valider.md"],"kind":"cover"},{"title":"Votre livrable à la fin de S22","subtitle":"Un tiers peut comprendre le changement et vérifier sa trace","kicker":"RÉSULTAT ATTENDU","points":["Un README fidèle au projet et plus facile à utiliser.","Un changement relu et des tests renseignés.","Un commit local limité ou un blocage expliqué.","Une preuve 22 et une décision humaine."],"notes":["Question de départ : si un collègue ouvre votre dossier demain, saura-t-il lancer et contrôler le projet ?","Faire distinguer un fichier visible, un test exécuté et un résultat interprété.","Un candidat sans Git peut produire les autres pièces. Son commit reste NON RÉALISÉ avec la cause."],"source":["https://github.com/elhisse-CLPrepas/challenge-01-juin-2026/blob/main/05-PROGRAMME-PEDAGOGIQUE/MODULE-06/01-SEANCES/pack-documentaire-seance-22-v1-a-valider/01-support-formateur-seance-22-v1-a-valider.md"],"kind":"points"},{"title":"La place de S22 dans le module","subtitle":"La copie et les pièces de S21 deviennent notre point de départ","kicker":"CONTINUITÉ","points":["S21, 4 décembre : observer et organiser.","S22, 7 décembre : piloter une amélioration limitée.","S23, 11 décembre : approfondir Git et GitHub.","S24, 14 décembre : formaliser et présenter les preuves."],"notes":["Source calendrier : S21-Relais-S22.md, pack automne.","La source du dépôt est antérieure. On reprend sa progression sans reprendre ses dates d’août.","Le socle S22 se termine en local. Les actions distantes appartiennent à un périmètre pédagogique séparé."],"source":["https://github.com/elhisse-CLPrepas/challenge-01-juin-2026/blob/main/05-PROGRAMME-PEDAGOGIQUE/MODULE-06/01-SEANCES/pack-documentaire-seance-22-v1-a-valider/01-support-formateur-seance-22-v1-a-valider.md","Pack Atelier S21 LN-IA, 2 décembre 2026, ressources/S21-Relais-S22.md"],"kind":"progression"},{"title":"Un parcours de 90 minutes","subtitle":"30 minutes supplémentaires pour reprendre un blocage ou relire en binôme","kicker":"DÉROULÉ","points":["0–10 min : reprise S21, racine et référence.","10–25 min : démonstration guidée.","25–40 min : mission, prompt et plan.","40–60 min : modification et tests.","60–75 min : diff, index et commit local.","75–90 min : preuve, relecture et relais."],"notes":["Socle de 90 minutes, avec 30 minutes facultatives de 90 à 120 minutes pour reprendre un blocage ou approfondir la relecture.","La démonstration précède le cadrage individuel. Le candidat travaille ensuite dans sa copie.","Cette répartition adapte la durée source de 90 à 120 minutes au pack automne.","Préparer les outils et la version de départ Git avant la séance. Le parcours de secours permet de conserver la trace du travail lorsqu’un outil manque."],"source":["https://github.com/elhisse-CLPrepas/challenge-01-juin-2026/blob/main/05-PROGRAMME-PEDAGOGIQUE/MODULE-06/01-SEANCES/pack-documentaire-seance-22-v1-a-valider/01-support-formateur-seance-22-v1-a-valider.md"],"kind":"agenda"},{"title":"Vous gardez la décision","subtitle":"Chaque outil a une fonction dans l’atelier","kicker":"RÔLES","points":["Vous : objectif, périmètre et décision.","VS Code : fichiers, recherche et aperçu.","Codex : lecture, proposition et modifications autorisées.","Git : différences et historique local."],"notes":["Demander au groupe : qui peut dire qu’un contenu est correct pour son public ?","Codex peut exécuter des commandes selon ses permissions. Le candidat doit lire les résultats et vérifier les fichiers.","Git mémorise des versions suivies. Cela ne remplace pas la sauvegarde complète du dossier."],"source":["https://github.com/elhisse-CLPrepas/challenge-01-juin-2026/blob/main/05-PROGRAMME-PEDAGOGIQUE/MODULE-06/01-SEANCES/pack-documentaire-seance-22-v1-a-valider/01-support-formateur-seance-22-v1-a-valider.md"],"kind":"roles"},{"title":"Ouvrez la bonne copie","subtitle":"Reprenez le dossier de travail issu de S21","kicker":"PRÉPARER","points":["Vérifiez le chemin de la racine dans VS Code.","Retrouvez README.md, 06-workflows et 07-portfolio.","Notez les changements déjà présents.","Ouvrez le projet local avant de le modifier."],"notes":["Conserver la source d’origine. Utiliser une copie dédiée au travail S22. Pour le cas de remplacement, les preuves et workflows se trouvent hors de projet-exercice.","Exécuter git rev-parse --show-toplevel et git status si un dépôt existe. Comparer le chemin affiché à la racine attendue.","Si un dépôt parent existe ou si l’index contient d’autres changements, demander au formateur comment préserver cet état. Ne pas le vider."],"source":["https://github.com/elhisse-CLPrepas/challenge-01-juin-2026/blob/main/05-PROGRAMME-PEDAGOGIQUE/MODULE-06/01-SEANCES/pack-documentaire-seance-22-v1-a-valider/01-support-formateur-seance-22-v1-a-valider.md"],"kind":"points","code":"git rev-parse --show-toplevel\\ngit status --short"},{"title":"Repérez quatre zones de VS Code","subtitle":"Un geste concret dans chaque zone","kicker":"PRENDRE EN MAIN","points":["Explorateur : retrouvez README.md.","Recherche : trouvez le nom du projet.","Aperçu Markdown : lisez le README comme un visiteur.","Terminal : vérifiez le dossier avant une commande."],"notes":["Montrer la racine dans l’explorateur. Faire ouvrir le README puis son aperçu Markdown.","Demander une recherche dans le dossier, pas sur toute la machine.","Séparer clairement la conversation Codex du terminal. Un prompt n’est pas une commande shell."],"source":["https://github.com/elhisse-CLPrepas/challenge-01-juin-2026/blob/main/05-PROGRAMME-PEDAGOGIQUE/MODULE-06/01-SEANCES/pack-documentaire-seance-22-v1-a-valider/01-support-formateur-seance-22-v1-a-valider.md"],"kind":"vscode"},{"title":"La mission porte sur README.md","subtitle":"Expliquez ce qui existe dans votre copie","kicker":"CADRER","points":["Objectif du projet et public concerné.","Structure utile du dossier.","Lancement local réellement disponible.","Tests disponibles et limites connues."],"notes":["Périmètre : seul README.md change dans le projet support.","Préserver le code, les données, les images, le manifeste et le service worker. Les preuves de l’atelier restent séparées du commit README.","Si une commande ou une fonction manque dans le projet, le README doit le dire. Ne pas lui attribuer une fonction inventée."],"source":["https://github.com/elhisse-CLPrepas/challenge-01-juin-2026/blob/main/05-PROGRAMME-PEDAGOGIQUE/MODULE-06/01-SEANCES/pack-documentaire-seance-22-v1-a-valider/01-support-formateur-seance-22-v1-a-valider.md"],"kind":"points"},{"title":"Écrivez une demande vérifiable","subtitle":"Quatre rubriques pour guider l’assistant","kicker":"PROMPT","points":["Objectif : clarifier le README.","Contexte : copie S21 et fichiers pertinents.","Contraintes : modifier uniquement README.md.","Fini lorsque : un tiers peut lancer et contrôler le projet."],"notes":["Faire reformuler le résultat attendu par un candidat.","La précision du critère de fin permet de relire le résultat. Éviter « améliore tout ».","Demander un diagnostic et un plan avant la modification. La décision humaine intervient sur le plan concret."],"source":["https://github.com/elhisse-CLPrepas/challenge-01-juin-2026/blob/main/05-PROGRAMME-PEDAGOGIQUE/MODULE-06/01-SEANCES/pack-documentaire-seance-22-v1-a-valider/01-support-formateur-seance-22-v1-a-valider.md"],"kind":"prompt"},{"title":"Commencez par une lecture seule","subtitle":"L’assistant décrit les faits avant de proposer une action","kicker":"DIAGNOSTIQUER","points":["Identifier les fichiers effectivement présents.","Lire le README et le mode de lancement.","Repérer les tests et les limites.","Séparer un fait observé d’une information manquante."],"notes":["Prompt : Lis cette copie sans la modifier. Résume son objectif, son lancement, ses tests et les informations à confirmer.","Contrôler le résumé avec l’explorateur et le contenu réel.","Le diagnostic ne doit ni installer des outils ni réorganiser les dossiers."],"source":["https://github.com/elhisse-CLPrepas/challenge-01-juin-2026/blob/main/05-PROGRAMME-PEDAGOGIQUE/MODULE-06/01-SEANCES/pack-documentaire-seance-22-v1-a-valider/01-support-formateur-seance-22-v1-a-valider.md"],"kind":"points"},{"title":"Approuvez un plan limité","subtitle":"La proposition doit annoncer son seul fichier cible","kicker":"DÉCIDER","points":["Le plan nomme README.md.","Chaque ajout correspond à un élément vérifiable.","Le plan précise les contrôles à effectuer.","L’accord du formateur autorise la modification."],"notes":["Demander : que va changer l’assistant et comment le vérifierons-nous ?","Si le plan touche un autre fichier, demander un plan corrigé avant exécution.","Le formateur approuve le plan avant la modification. Il relit ensuite le diff avant l’indexation, puis autorise le commit après les contrôles."],"source":["https://github.com/elhisse-CLPrepas/challenge-01-juin-2026/blob/main/05-PROGRAMME-PEDAGOGIQUE/MODULE-06/01-SEANCES/pack-documentaire-seance-22-v1-a-valider/01-support-formateur-seance-22-v1-a-valider.md"],"kind":"points"},{"title":"Un README plus facile à reprendre","subtitle":"Exemple pédagogique à adapter aux fichiers réellement présents","kicker":"COMPARER","points":["Avant : le lancement et les contrôles sont imprécis.","Après : le dossier, l’action et le résultat attendu sont nommés.","Chaque commande doit correspondre à ce projet."],"notes":["Extraits du cas fictif de remplacement « Mon atelier numérique ». Le corrigé complet accompagne le pack.","Le cas propose trois habitudes : nommer, relire et prouver. Le bouton affiche ou masque un conseil.","Ce cas est distinct de la PWA Module 05. Le candidat disposant de sa copie S21 travaille dans celle-ci.","La commande py suppose le lanceur Python Windows. La variante python figure dans le corrigé.","Les résultats indiqués dans le corrigé sont attendus. Les observations réelles restent à renseigner."],"source":["https://github.com/elhisse-CLPrepas/challenge-01-juin-2026/blob/main/05-PROGRAMME-PEDAGOGIQUE/MODULE-06/01-SEANCES/pack-documentaire-seance-22-v1-a-valider/01-support-formateur-seance-22-v1-a-valider.md"],"kind":"comparison","before":"Mon atelier numérique\\n\\nMini-site de démonstration LN-IA.\\n\\nTrois habitudes de travail.\\nUn conseil à la demande.","after":"Mon atelier numérique\\n\\nOuvrir la racine projet-exercice.\\npy -m http.server 8000 --bind 127.0.0.1\\n\\nOuvrir http://127.0.0.1:8000/\\nTester « Afficher un conseil ».\\nRenseigner le résultat observé."},{"title":"Lisez ce qui a changé","subtitle":"Le diff permet de relier votre intention à chaque ligne","kicker":"CONTRÔLER","points":["Repérez les lignes supprimées et ajoutées.","Reliez chaque ajout au plan approuvé.","Vérifiez que README.md est le seul fichier ciblé.","Un fichier non suivi peut manquer dans le diff."],"notes":["Git diff montre les différences non indexées de fichiers suivis. Un README nouveau et non suivi n’y apparaît pas comme une modification habituelle.","Toujours compléter le diff par git status. Pour l’exercice sur copie neuve, une version de départ du README doit exister dans Git.","Ne pas conclure « aucun changement » seulement parce que git diff est vide. Le formateur valide le diff avant la préparation du commit."],"source":["https://github.com/elhisse-CLPrepas/challenge-01-juin-2026/blob/main/05-PROGRAMME-PEDAGOGIQUE/MODULE-06/01-SEANCES/pack-documentaire-seance-22-v1-a-valider/01-support-formateur-seance-22-v1-a-valider.md"],"kind":"code","code":"git status --short\\ngit diff -- README.md"},{"title":"Testez avant puis après","subtitle":"Renseignez ce que vous observez réellement","kicker":"VÉRIFIER","points":["La page locale s’ouvre depuis le chemin annoncé.","Les liens du README mènent aux bonnes cibles.","Les commandes correspondent aux outils disponibles.","Chaque contrôle reçoit un résultat et une observation."],"notes":["Trois résultats possibles : RÉUSSI, ÉCHEC, NON TESTÉ.","Le test avant établit l’état de départ. Le test après vérifie que la documentation décrit encore le projet et que la PWA fonctionne.","Écrire une observation précise : adresse ouverte, lien testé, message affiché. Ne pas déclarer une installation ou un mode hors ligne testé si cela n’a pas été fait."],"source":["https://github.com/elhisse-CLPrepas/challenge-01-juin-2026/blob/main/05-PROGRAMME-PEDAGOGIQUE/MODULE-06/01-SEANCES/pack-documentaire-seance-22-v1-a-valider/01-support-formateur-seance-22-v1-a-valider.md"],"kind":"tests"},{"title":"Git distingue trois états","subtitle":"Enregistrer le fichier et créer un commit sont deux actions différentes","kicker":"GIT LOCAL","points":["Dossier de travail : la version que vous éditez.","Index : la version sélectionnée pour le commit.","Commit : une version conservée dans l’historique local."],"notes":["Montrer le passage dossier de travail vers index par git add -- README.md.","Montrer le passage index vers historique par git commit.","Si le README est modifié après git add, il existe une différence entre le dossier de travail et l’index. Relire puis sélectionner à nouveau la version voulue."],"source":["https://github.com/elhisse-CLPrepas/challenge-01-juin-2026/blob/main/05-PROGRAMME-PEDAGOGIQUE/MODULE-06/01-SEANCES/pack-documentaire-seance-22-v1-a-valider/01-support-formateur-seance-22-v1-a-valider.md"],"kind":"gitflow"},{"title":"Préparez une version de départ","subtitle":"Ce contrôle précède la modification du README sur une copie neuve","kicker":"GIT LOCAL","points":["Dépôt existant : préserver son historique et son index.","Copie sans dépôt : vérifier la racine et le dépôt parent.","Créer une base locale limitée avec le formateur.","Puis seulement réaliser la modification S22."],"notes":["Le formateur prépare le point de départ avant la démonstration afin que git diff montre l’avant/après du README.","Dans une copie neuve sans dépôt parent : contrôler les fichiers et .gitignore, puis git init, git add -- README.md, git diff --staged et un commit initial limité au README.","Ce premier commit est la base pédagogique. Le commit S22 suivant conserve l’amélioration. Si la base manque après modification, ne pas inventer un historique. Signaler la limite.","Lire git status --short et git diff --staged avant toute nouvelle indexation. Si d’autres fichiers sont déjà indexés, conserver cet état et solliciter le formateur."],"source":["https://github.com/elhisse-CLPrepas/challenge-01-juin-2026/blob/main/05-PROGRAMME-PEDAGOGIQUE/MODULE-06/01-SEANCES/pack-documentaire-seance-22-v1-a-valider/01-support-formateur-seance-22-v1-a-valider.md"],"kind":"baseline"},{"title":"Sélectionnez puis relisez l’index","subtitle":"Le prochain commit porte sur tout le contenu indexé","kicker":"GIT LOCAL","points":["Sélectionnez explicitement README.md.","Relisez la liste complète des fichiers indexés.","Relisez toutes les différences indexées.","Si un autre fichier apparaît, arrêtez le commit."],"notes":["Un git add -- README.md ne retire pas les fichiers précédemment indexés.","Git diff --staged doit être global afin de voir tout ce que contiendrait le commit.","Faire expliquer le choix des lignes. Ne pas utiliser git add . pour cette mission.","Si l’index contient des travaux antérieurs, le formateur choisit comment les préserver. Le candidat ne les désindexe pas mécaniquement."],"source":["https://github.com/elhisse-CLPrepas/challenge-01-juin-2026/blob/main/05-PROGRAMME-PEDAGOGIQUE/MODULE-06/01-SEANCES/pack-documentaire-seance-22-v1-a-valider/01-support-formateur-seance-22-v1-a-valider.md"],"kind":"code","code":"git add -- README.md\\ngit status --short\\ngit diff --staged --name-only\\ngit diff --staged"},{"title":"Créez un commit que vous pouvez expliquer","subtitle":"Après les tests, la relecture et l’accord du formateur","kicker":"GIT LOCAL","points":["Donnez un message qui décrit le changement.","Contrôlez le commit réellement créé.","Notez son identifiant dans la preuve.","Vérifiez l’état final du dossier."],"notes":["La commande peut échouer si l’identité Git n’est pas configurée. Faire compléter la configuration locale par le candidat sans utiliser une identité fictive à sa place.","Git show --stat HEAD permet d’examiner les fichiers du dernier commit. Git show HEAD -- README.md permet une lecture plus détaillée si nécessaire.","Le commit reste local. Aucun dépôt distant n’est nécessaire au socle de S22."],"source":["https://github.com/elhisse-CLPrepas/challenge-01-juin-2026/blob/main/05-PROGRAMME-PEDAGOGIQUE/MODULE-06/01-SEANCES/pack-documentaire-seance-22-v1-a-valider/01-support-formateur-seance-22-v1-a-valider.md"],"kind":"code","code":"git commit -m \\"docs: clarifier le README\\"\\ngit log -1 --oneline\\ngit show --stat HEAD\\ngit status --short"},{"title":"À vous : clarifiez votre README","subtitle":"20 minutes de production puis contrôles guidés","kicker":"ATELIER","points":["Reprenez la copie et la version de départ.","Faites lire le projet puis approuvez un plan.","Modifiez uniquement README.md.","Comparez, testez puis préparez la trace."],"notes":["Livrables : README modifié, prompt utilisé, plan approuvé, observations de tests et diff lisible.","Laisser 12 minutes pour produire puis 8 minutes pour une première relecture. La phase Git suit avec le groupe.","Critère : un autre candidat comprend le lancement et les contrôles sans explication orale supplémentaire.","Le modèle de README fourni est une aide. Le candidat conserve les informations vraies de son propre projet."],"source":["https://github.com/elhisse-CLPrepas/challenge-01-juin-2026/blob/main/05-PROGRAMME-PEDAGOGIQUE/MODULE-06/01-SEANCES/pack-documentaire-seance-22-v1-a-valider/01-support-formateur-seance-22-v1-a-valider.md"],"kind":"exercise"},{"title":"Conservez une preuve 22 lisible","subtitle":"Le lecteur doit pouvoir distinguer action, résultat et décision","kicker":"DOCUMENTER","points":["Copie utilisée, objectif et fichier autorisé.","Prompt, plan et accord reçu.","Avant/après, diff et résultats des tests.","Commit réel ou cause de non-réalisation.","Rapport après action et décision du formateur."],"notes":["Classer la preuve dans 07-portfolio et les documents de workflow dans 06-workflows selon la convention du module.","Écrire le SHA réel, pas une valeur d’exemple. Une capture complète le texte sans le remplacer.","Les documents de preuve ne font pas partie du commit limité au README. Leur suivi éventuel constitue une action séparée.","Conserver les statuts RÉUSSI, ÉCHEC, NON TESTÉ et À RELIRE selon les observations."],"source":["https://github.com/elhisse-CLPrepas/challenge-01-juin-2026/blob/main/05-PROGRAMME-PEDAGOGIQUE/MODULE-06/01-SEANCES/pack-documentaire-seance-22-v1-a-valider/01-support-formateur-seance-22-v1-a-valider.md"],"kind":"proof"},{"title":"Relisez en binôme","subtitle":"Une autre personne vérifie que votre trace suffit","kicker":"RELIRE","points":["Peut-elle lancer le projet avec votre README ?","Retrouve-t-elle le changement annoncé dans le diff ?","Comprend-elle les résultats des tests ?","Retrouve-t-elle le commit ou le blocage ?"],"notes":["Chaque binôme échange les rôles auteur et relecteur.","Retour attendu : un point vérifié, une information manquante et une correction proposée si nécessaire.","Le formateur décide : validé, à compléter ou à revoir. La grille est qualitative, sans note sur 100.","Un brouillon prêt pour relecture n’est pas automatiquement validé."],"source":["https://github.com/elhisse-CLPrepas/challenge-01-juin-2026/blob/main/05-PROGRAMME-PEDAGOGIQUE/MODULE-06/01-SEANCES/pack-documentaire-seance-22-v1-a-valider/01-support-formateur-seance-22-v1-a-valider.md"],"kind":"review"},{"title":"Poursuivez avec un parcours de secours","subtitle":"Le contrôle reste possible quand un outil manque","kicker":"DÉBLOQUER","points":["Codex indisponible : lisez et modifiez manuellement.","Git indisponible : conservez les versions avant/après.","Test impossible : indiquez NON TESTÉ et sa cause.","Index inattendu : préservez-le et appelez le formateur."],"notes":["Noter NON EXÉCUTÉ AVEC CODEX si l’assistant n’a pas fonctionné.","Sans Git, aucun commit n’est revendiqué. Comparer les deux fichiers et prévoir la reprise.","Aucune réinstallation précipitée ni commande destructive pendant la démonstration.","La reprise doit porter sur le blocage réel. Les 30 minutes supplémentaires peuvent être utilisées ici."],"source":["https://github.com/elhisse-CLPrepas/challenge-01-juin-2026/blob/main/05-PROGRAMME-PEDAGOGIQUE/MODULE-06/01-SEANCES/pack-documentaire-seance-22-v1-a-valider/01-support-formateur-seance-22-v1-a-valider.md"],"kind":"fallback"},{"title":"Préparez la suite vers S23","subtitle":"À partir du dépôt local contrôlé","kicker":"TRANSMETTRE","points":["Rassemblez README, preuve 22 et rapport.","Contrôlez les données qui pourraient être partagées.","Notez le besoin éventuel de dépôt distant.","S23 approfondira Git et GitHub dans le périmètre autorisé."],"notes":["Date source automne : vendredi 11 décembre 2026. Horaire à préciser.","La source du 17 août autorisait une extension distante. Cette séance conserve le socle local confirmé par le relais S21 de décembre.","Un push et une publication GitHub Pages correspondent à des actions différentes. Elles nécessitent un périmètre de partage défini."],"source":["https://github.com/elhisse-CLPrepas/challenge-01-juin-2026/blob/main/05-PROGRAMME-PEDAGOGIQUE/MODULE-06/01-SEANCES/pack-documentaire-seance-22-v1-a-valider/01-support-formateur-seance-22-v1-a-valider.md","Pack Atelier S21 LN-IA, 2 décembre 2026, ressources/S21-Relais-S22.md"],"kind":"next"},{"title":"Expliquez votre production en une minute","subtitle":"Le formateur juge le résultat à partir des pièces présentées","kicker":"SYNTHÈSE","points":["Quel besoin avez-vous traité ?","Quel fichier avez-vous modifié ?","Quel contrôle avez-vous réellement exécuté ?","Quelle trace permet de retrouver le changement ?"],"notes":["Faire répondre chaque candidat avec son dossier ouvert.","Question de contrôle : git diff vide signifie-t-il toujours aucun changement ? Réponse : non, examiner le statut, les fichiers non suivis et l’index.","Question de contrôle : git add -- README.md garantit-il un commit contenant seulement README.md ? Réponse : non, l’index peut déjà contenir d’autres fichiers.","Principe LN-IA : L’IA propose. L’humain contrôle. LN-IA valide."],"source":["https://github.com/elhisse-CLPrepas/challenge-01-juin-2026/blob/main/05-PROGRAMME-PEDAGOGIQUE/MODULE-06/01-SEANCES/pack-documentaire-seance-22-v1-a-valider/01-support-formateur-seance-22-v1-a-valider.md"],"kind":"close"}]'),re={statut:"V2 — Atelier complet · Support validé à H3 le 7 décembre 2026"},se=[["00–10","Reprendre S21","Ouvrir la copie. Identifier la racine, le README et l’état initial."],["10–25","Observer la démonstration","Lire le diagnostic, le plan et un exemple de différence."],["25–40","Cadrer votre mission","Écrire objectif, contexte, contraintes et critères. Faire relire le plan."],["40–60","Modifier et tester","Clarifier uniquement README.md. Comparer le fonctionnement avant et après."],["60–75","Enregistrer avec Git","Relire le diff, sélectionner README.md, examiner tout l’index, puis créer le commit local autorisé."],["75–90","Conserver la preuve","Renseigner la trace, exporter le dossier et préparer S23."],["90–120","Approfondir","Relecture en binôme, quiz et proposition de règles AGENTS.md. Le distant reste un prolongement contrôlé."]],y=[{id:"22-A",titre:"Lire le projet",texte:`Tu es assistant de production LN-IA.
Lis uniquement la copie pédagogique [CHEMIN]. Confirme sa racine et lis les instructions applicables.
Repère le README, les points d’entrée, les documents S21 et les commandes déjà présentes.
Distingue faits observés, hypothèses et informations manquantes.
Signale les catégories de données sensibles sans recopier leurs valeurs.
Ne modifie aucun fichier. N’installe rien. Termine par un diagnostic court.`},{id:"22-B",titre:"Proposer un plan",texte:`OBJECTIF : permettre à un autre candidat de comprendre et lancer le projet.
CONTEXTE : la copie issue de S21, son README et les fichiers observés.
FICHIER AUTORISÉ : README.md uniquement.
FICHIERS PROTÉGÉS : tous les autres fichiers du projet.
CONTRAINTES : conserver les fonctionnalités, les données et les images. Aucune publication.
FINI LORSQUE : le README décrit l’objectif, la structure, le lancement local, les tests réellement disponibles et les limites.
Propose diagnostic, étapes, tests et retour possible. Ne crée ni fichier ni commit.
Attends la décision humaine sur ce plan.`},{id:"22-C",titre:"Appliquer et vérifier",texte:`Voici le plan que j’ai relu et autorisé : [PLAN].
Applique uniquement les modifications prévues à README.md dans [COPIE].
Vérifie les liens et les commandes présents. Exécute seulement les tests autorisés : [LISTE].
Donne pour chaque test l’attendu, l’observé et RÉUSSI, ÉCHEC ou NON TESTÉ.
Présente les différences et les limites. Ne crée aucun commit. Ne publie rien.
Si un autre fichier devient nécessaire, explique pourquoi et attends une décision.`},{id:"22-F",titre:"Préparer le commit local",texte:`La modification de README.md a été relue. Prépare le contrôle Git en lecture seule.
Montre la racine Git, git status --short, git diff -- README.md et git diff --staged.
Vérifie si README.md était suivi avant cette modification. Signale les fichiers non suivis.
Si l’index contient un travail étranger à la mission, conserve-le et demande une décision.
Propose git add -- README.md puis une relecture globale de git diff --staged avant le commit.
Propose un message exact. N’exécute add ou commit qu’après mon accord explicite.
Aucun remote, push, reset ou nettoyage n’est demandé.`},{id:"22-E",titre:"Rédiger la preuve",texte:`À partir de [OBSERVATIONS RÉELLES], prépare le dossier d’atelier, le journal, le rapport et preuve-22-atelier-numerique.md.
Conserve demande, réponse initiale, plan, correction, fichiers modifiés, tests, diff relu et identifiant réel du commit s’il existe.
Sépare l’état attendu du résultat observé. Écris NON TESTÉ ou NON RÉALISÉ quand il manque une observation.
Identifie clairement un exercice fictif ou une opération faite manuellement sans Codex.
Ne crée pas de résultat, de commit ni de validation humaine. Laisse la décision du relecteur à compléter.
Présente le texte pour relecture avant de l’enregistrer dans 06-workflows/ et 07-portfolio/.`},{id:"22-D",titre:"Proposer des règles de projet",texte:`Approfondissement : propose dans la conversation un AGENTS.md court adapté à [PROJET].
Décris objectif, fichiers utiles, périmètre protégé, commandes vérifiées et critères de fin.
N’invente aucune commande. Signale ce qui reste à confirmer.
N’écris pas le fichier dans cette mission limitée à README.md.
La proposition pourra devenir une tâche distincte après décision humaine.`}],k=[["Que faites-vous avant de demander une modification ?",["Confirmer la racine et l’état initial","Publier la copie","Choisir une couleur"],0,"La racine fixe le périmètre. L’état initial permet la comparaison."],["Quelle demande correspond à la mission S22 ?",["Améliore tout le projet","Clarifie README.md selon les critères relus","Réorganise tous les dossiers"],1,"Un fichier autorisé et un résultat observable rendent l’action contrôlable."],["Que montre git diff sans option ?",["Tous les fichiers y compris les non suivis","Les modifications suivies non indexées","Le site public"],1,"Consultez aussi git status pour voir les fichiers non suivis."],["Pourquoi lire git diff --staged sans limiter le chemin ?",["Pour voir tout ce qui entrera dans le commit normal","Pour publier","Pour supprimer les autres fichiers"],0,"Le commit sans chemin enregistre le contenu de l’index."],["Un fichier étranger est déjà indexé. Que faites-vous ?",["Le supprimer","Commiter rapidement","Conserver son état et demander une décision"],2,"Un autre travail ne doit pas entrer silencieusement dans le commit S22."],["Un test prévu n’a pas été exécuté. Quel statut ?",["RÉUSSI","NON TESTÉ","ÉCHEC"],1,"L’absence d’exécution ne prouve ni succès ni échec."],["Codex ne démarre pas. Comment poursuivre ?",["Faire la lecture et la correction à la main en le précisant","Inventer sa réponse","Effacer les réglages"],0,"L’objectif reste le cycle de production et de contrôle."],["Qu’atteste un export du carnet ?",["Une publication GitHub","La validation du formateur","La conservation des informations saisies"],2,"L’export n’exécute ni Git ni Codex et ne certifie pas la preuve."]],D=[{id:"alias",label:"Votre alias",type:"input",max:100,placeholder:"Candidat-01"},{id:"date",label:"Date de votre travail",type:"input",max:80,placeholder:"Date réelle"},{id:"projet",label:"Nom du projet ou de la copie",type:"input",max:240},{id:"contexte",label:"Support utilisé",type:"select",choices:["Copie du projet issue de S21","Cas fictif fourni","Autre copie pédagogique"],max:100},{id:"racine",label:"Racine observée",type:"input",max:300,placeholder:"Chemin local anonymisé"},{id:"etatInitial",label:"État initial et référence conservée",max:4e3,placeholder:"README déjà suivi ? Copie de référence ? Autres modifications présentes ?"},{id:"objectif",label:"Objectif et résultat attendu",max:4e3},{id:"perimetre",label:"Fichiers autorisés et protégés",max:3e3,placeholder:"README.md autorisé. Autres fichiers protégés."},{id:"prompt",label:"Prompt envoyé à l’assistant",max:16e3},{id:"reponseV1",label:"Réponse initiale conservée",max:24e3},{id:"plan",label:"Plan retenu",max:8e3},{id:"accordPlan",label:"Décision humaine sur le plan",max:2e3,placeholder:"Qui a relu ? Quelle décision ? À quelle date ?"},{id:"correction",label:"Correction demandée ou réalisée",max:8e3},{id:"reponseV2",label:"Réponse corrigée ou travail manuel",max:24e3},{id:"diff",label:"Diff relu et fichiers réellement modifiés",max:12e3},{id:"testAvant",label:"Avant : contrôle réellement réalisé",max:4e3,placeholder:"Attendu, observation, commande ou manipulation."},{id:"statutAvant",label:"Statut du contrôle avant",type:"select",choices:["NON TESTÉ","RÉUSSI","ÉCHEC"],default:"NON TESTÉ",max:30},{id:"testApres",label:"Après : contrôle réellement réalisé",max:4e3},{id:"statutApres",label:"Statut du contrôle après",type:"select",choices:["NON TESTÉ","RÉUSSI","ÉCHEC"],default:"NON TESTÉ",max:30},{id:"testLiens",label:"Liens et commandes du README vérifiés",max:4e3},{id:"statutLiens",label:"Statut du contrôle documentaire",type:"select",choices:["NON TESTÉ","RÉUSSI","ÉCHEC"],default:"NON TESTÉ",max:30},{id:"index",label:"Index complet relu avant commit",max:6e3,placeholder:"Résultat observé de git diff --staged et git status --short."},{id:"accordCommit",label:"Décision humaine sur le commit",max:2e3},{id:"commit",label:"Identifiant réel du commit",type:"input",max:128,placeholder:"Laisser vide si non réalisé"},{id:"messageCommit",label:"Message exact du commit",type:"input",max:500,placeholder:"Message réellement enregistré"},{id:"statutCommit",label:"État du commit",type:"select",choices:["NON RÉALISÉ","RÉALISÉ","BLOQUÉ"],default:"NON RÉALISÉ",max:30},{id:"etatFinal",label:"État Git final et fichiers restant hors commit",max:6e3},{id:"journal",label:"Décisions et motifs",max:6e3},{id:"limites",label:"Limites et actions non exécutées",max:5e3},{id:"relecture",label:"Retour du binôme ou du formateur",max:5e3},{id:"decision",label:"Décision du relecteur",type:"select",choices:["À RELIRE","À COMPLÉTER","À REVOIR","VALIDÉ PAR LE RELECTEUR"],default:"À RELIRE",max:50},{id:"relecteur",label:"Relecteur et date de sa décision",type:"input",max:240,placeholder:"À renseigner après la relecture réelle"},{id:"suite",label:"Prochaine action pour S23",max:3e3}],ae=[["1. Point de départ",["alias","date","projet","contexte","racine","etatInitial"]],["2. Demande et réponse initiale",["objectif","perimetre","prompt","reponseV1"]],["3. Plan, correction et résultat",["plan","accordPlan","correction","reponseV2","diff"]],["4. Contrôles observés",["testAvant","statutAvant","testApres","statutApres","testLiens","statutLiens"]],["5. Trace Git",["index","accordCommit","commit","messageCommit","statutCommit","etatFinal"]],["6. Relecture et suite",["journal","limites","relecture","decision","relecteur","suite"]]],M=[["racine","La bonne copie et la racine Git sont identifiées."],["reference","L’état initial du README est conservé et son suivi Git est connu."],["mission","Le plan porte sur README.md et a été relu."],["diff","Les différences et les fichiers modifiés ont été examinés."],["tests","Les contrôles avant, après et les liens ont des observations explicites."],["index","Tout le contenu de l’index a été relu avant le commit."],["git","Le commit réel ou sa non-réalisation sont documentés."],["preuve","Les limites et la décision humaine figurent dans la preuve."]],oe=[["Comprendre","README-V2.md","Guide du mini-site V2 et comparaison des versions"],["Comprendre","NOTE-V2.md","Repères de navigation V1 / V2"],["Pratiquer","GUIDE-DEMO.md","Guide reproductible de démonstration"],["Relire","Checklist-grille-S22.md","Checklist et grille qualitative"],["Projeter","Atelier-S22-LN-IA.pptx","PowerPoint modifiable"],["Projeter","Atelier-S22-LN-IA.pdf","Présentation PDF"],["Animer","Conducteur-S22.docx","Conducteur formateur Word"],["Animer","Conducteur-S22.pdf","Conducteur formateur PDF"],["Pratiquer","Fiche-candidat-S22.docx","Fiche candidat Word"],["Pratiquer","Fiche-candidat-S22.pdf","Fiche candidat PDF"],["Pratiquer","Kit-candidat-S22.zip","Dossier candidat vierge"],["Pratiquer","Demonstration-S22.zip","Projet fictif de remplacement"],["Piloter","Prompts-S22.md","Prompts 22-A à 22-F"],["Piloter","PROMPT-MAITRE-S22.md","Prompt maître de l’atelier"],["Comprendre","SOURCES-ET-DECISIONS.md","Sources et choix pédagogiques"]],_="ln-ia-s22-carnet",X=1,K=15e5,le=()=>({champs:Object.fromEntries(D.map(t=>[t.id,t.default||""])),controles:Object.fromEntries(M.map(([t])=>[t,!1]))}),T=t=>JSON.stringify({schema:_,version:X,carnet:t},null,2),ce=t=>t!==null&&typeof t=="object"&&!Array.isArray(t);function q(t,e){if(!ce(t)||Object.keys(t).length!==e.length||e.some(i=>!Object.hasOwn(t,i)))throw new Error("Structure du carnet incorrecte.")}function Y(t){if(new TextEncoder().encode(t).length>K)throw new Error("Fichier trop volumineux.");let e;try{e=JSON.parse(t.replace(/^\uFEFF/,""))}catch{throw new Error("JSON illisible.")}if(q(e,["schema","version","carnet"]),e.schema!==_||e.version!==X)throw new Error("Ce fichier n’est pas un carnet S22 compatible.");q(e.carnet,["champs","controles"]),q(e.carnet.champs,D.map(i=>i.id)),q(e.carnet.controles,M.map(i=>i[0]));for(const i of D){const n=e.carnet.champs[i.id];if(typeof n!="string"||n.length>i.max)throw new Error(`Champ invalide : ${i.label}.`);if(i.choices&&n!==""&&!i.choices.includes(n))throw new Error(`Choix inconnu : ${i.label}.`)}if(Object.values(e.carnet.controles).some(i=>typeof i!="boolean"))throw new Error("Contrôles incorrects.");return e.carnet}function ue(t){return D.some(e=>t.champs[e.id]!==(e.default||""))||Object.values(t.controles).some(Boolean)}const E=t=>t.trim()||"À COMPLÉTER",s=(t,e)=>`## ${t}

${E(e)}`;function de(t){const e=t.champs,i=[];for(const[n,a]of[["statutAvant","testAvant"],["statutApres","testApres"],["statutLiens","testLiens"]])e[n]==="RÉUSSI"&&!e[a].trim()&&i.push("Un contrôle est déclaré réussi sans observation.");return e.statutCommit==="RÉALISÉ"&&!/^[a-f0-9]{7,64}$/i.test(e.commit.trim())&&i.push("Le commit déclaré réalisé doit avoir un identifiant Git réel."),e.statutCommit==="RÉALISÉ"&&!e.messageCommit.trim()&&i.push("Renseignez le message exact du commit réalisé."),e.decision==="VALIDÉ PAR LE RELECTEUR"&&!e.relecteur.trim()&&i.push("La décision de validation doit identifier le relecteur et sa date."),[...new Set(i)]}function pe(t){const e=t.champs,i=`Challenge 100 Jours — LN-IA — Module 06 — S22

Projet : ${E(e.projet)}

Alias : ${E(e.alias)}

Date du travail : ${E(e.date)}

Support : ${E(e.contexte)}

Ce document restitue les déclarations saisies dans le carnet. Les actions et décisions sont à contrôler avec leurs traces.`,n=(a,h,A)=>({name:a,data:`# ${h}

${i}

${A.join(`

`)}
`});return[n("06-workflows/dossier-atelier-vscode-codex.md","Dossier atelier VS Code / Codex",[s("Racine observée",e.racine),s("État initial et référence",e.etatInitial),s("Objectif",e.objectif),s("Périmètre",e.perimetre),s("Plan",e.plan),s("Décision sur le plan",e.accordPlan),s("Modification et diff",e.diff),s("Prochaine action",e.suite)]),n("06-workflows/prompt-et-reponse-S22.md","Demande, réponse et correction",[s("Prompt initial",e.prompt),s("Réponse V1",e.reponseV1),s("Plan retenu",e.plan),s("Correction demandée ou faite",e.correction),s("Réponse V2 ou travail manuel",e.reponseV2)]),n("06-workflows/journal-decisions.md","Journal des décisions S22",[s("Décision sur le plan",e.accordPlan),s("Décision sur le commit",e.accordCommit),s("Décisions et motifs",e.journal),s("Retour du relecteur",e.relecture),s("Décision saisie",e.decision),s("Relecteur et date",e.relecteur)]),n("06-workflows/rapport-apres-action-S22.md","Rapport après action S22",[s("Fichiers modifiés et différences",e.diff),s(`Contrôle avant — ${e.statutAvant}`,e.testAvant),s(`Contrôle après — ${e.statutApres}`,e.testApres),s(`Contrôle documentaire — ${e.statutLiens}`,e.testLiens),s("Index complet relu",e.index),s(`Commit — ${e.statutCommit}`,e.commit),s("Message du commit",e.messageCommit),s("État Git final",e.etatFinal),s("Limites",e.limites)]),n("07-portfolio/preuve-22-atelier-numerique.md","Preuve 22 — Atelier numérique",[s("Objectif et état initial",`${E(e.objectif)}

${E(e.etatInitial)}`),s("Action et contrôle du diff",e.diff),s(`Avant — ${e.statutAvant}`,e.testAvant),s(`Après — ${e.statutApres}`,e.testApres),s(`Liens et commandes — ${e.statutLiens}`,e.testLiens),s("Trace indexée",e.index),s(`Commit — ${e.statutCommit}`,e.commit),s("Message du commit",e.messageCommit),s("État final",e.etatFinal),s("Limites",e.limites),s("Relecture",e.relecture),s("Décision humaine saisie",`${e.decision}

${E(e.relecteur)}`),s("Relais S23",e.suite),`## Contrôles déclarés

`+M.map(([a,h])=>`- [${t.controles[a]?"x":" "}] ${h}`).join(`
`),`## Pièces associées

[Dossier atelier](../06-workflows/dossier-atelier-vscode-codex.md)

[Demande et réponses](../06-workflows/prompt-et-reponse-S22.md)

[Journal](../06-workflows/journal-decisions.md)

[Rapport](../06-workflows/rapport-apres-action-S22.md)`]),{name:"carnet-S22.json",data:T(t)},{name:"LIRE-MON-DOSSIER.md",data:`# Dossier S22 exporté

Relisez vos cinq pièces Markdown. Le fichier carnet-S22.json permet de reprendre la saisie dans le mini-site S22 avec « Importer un JSON ». Cet export ne contient ni votre projet ni vos captures. Ajoutez vos traces réellement produites et conservez votre projet séparément.
`}]}const B=new TextEncoder,W=2048,Z=33,me=Uint32Array.from({length:256},(t,e)=>{for(let i=0;i<8;i++)e=e&1?3988292384^e>>>1:e>>>1;return e});function ve(t){let e=4294967295;for(const i of t)e=me[(e^i)&255]^e>>>8;return(e^4294967295)>>>0}function fe(t){const e=[],i=[],n=new Set;let a=0,h=0;for(const{name:d,data:L}of t){if(!d||d.includes("\\")||d.split("/").some(z=>!z||z==="."||z==="..")||n.has(d))throw new Error("Nom de fichier invalide dans le ZIP.");n.add(d);const C=B.encode(d),S=typeof L=="string"?B.encode(L):new Uint8Array(L),H=ve(S),P=new Uint8Array(30+C.length),g=new DataView(P.buffer);g.setUint32(0,67324752,!0),g.setUint16(4,20,!0),g.setUint16(6,W,!0),g.setUint16(12,Z,!0),g.setUint32(14,H,!0),g.setUint32(18,S.length,!0),g.setUint32(22,S.length,!0),g.setUint16(26,C.length,!0),P.set(C,30),e.push(P,S);const j=new Uint8Array(46+C.length),p=new DataView(j.buffer);p.setUint32(0,33639248,!0),p.setUint16(4,20,!0),p.setUint16(6,20,!0),p.setUint16(8,W,!0),p.setUint16(14,Z,!0),p.setUint32(16,H,!0),p.setUint32(20,S.length,!0),p.setUint32(24,S.length,!0),p.setUint16(28,C.length,!0),p.setUint32(42,a,!0),j.set(C,46),i.push(j),h+=j.length,a+=P.length+S.length}const A=new Uint8Array(22),f=new DataView(A.buffer);return f.setUint32(0,101010256,!0),f.setUint16(8,t.length,!0),f.setUint16(10,t.length,!0),f.setUint32(12,h,!0),f.setUint32(16,a,!0),new Blob([...e,...i,A],{type:"application/zip"})}const he=[["Quel fichier le participant peut-il améliorer en S22 ?","README.md de sa copie pédagogique.","La production de ce support V2 relève d’une autre mission. Les autres fichiers du projet candidat restent protégés."],["Que conserver avant de modifier un README ?","Une référence initiale vérifiable.","Un fichier non suivi n’apparaît pas dans git diff ordinaire. Vérifiez son suivi et préparez la comparaison avec le formateur."],["Quand appliquer le plan proposé par l’assistant ?","Après la relecture et la décision humaines.","Le diagnostic 22-A précède le plan 22-B ; la proposition de l’assistant ne vaut pas autorisation."],["Pourquoi conserver la réponse initiale après une correction ?","Pour expliquer le chemin entre la demande et le résultat.","Le carnet conserve séparément demande, réponse initiale, correction et réponse finale."],["Que montre git diff --staged sans chemin ?","Tout le contenu préparé pour le prochain commit normal.","Un autre travail peut déjà être indexé. Préservez son état et faites clarifier le périmètre avant le commit."],["Quel statut donner à un contrôle non exécuté ?","NON TESTÉ.","Sans observation réelle, on ne peut conclure ni à une réussite ni à un échec."],["Git est indisponible : le socle est-il terminé ?","La partie Git du socle reste à compléter.","Conservez l’avant et l’après, renseignez NON RÉALISÉ ou BLOQUÉ pour le commit et décrivez la reprise nécessaire."],["Le ZIP du carnet contient-il le projet et les captures ?","Non : cinq pièces Markdown, un JSON et un guide.","Les chemins 06-workflows et 07-portfolio sont conservés. Joignez vos traces réelles séparément."],["Le quiz ou un export valide-t-il le travail ?","La décision appartient au relecteur humain.","Les repères du quiz et les déclarations du carnet facilitent la relecture ; ils ne certifient pas la compétence."],["Le prompt 22-D autorise-t-il à créer AGENTS.md ?","Il propose des règles dans la conversation.","Cet approfondissement facultatif ne change pas le périmètre README seul. L’écriture demande une tâche distincte."]],ge=[["06-workflows/dossier-atelier-vscode-codex.md","Mission et plan","Racine, référence, objectif, périmètre, plan relu et diff."],["06-workflows/prompt-et-reponse-S22.md","Demande et correction","Demande initiale, réponse V1, correction, réponse V2 ou travail manuel."],["06-workflows/journal-decisions.md","Décisions et motifs","Accords sur le plan et le commit, retour du relecteur et décision réelle."],["06-workflows/rapport-apres-action-S22.md","Résultats observés","Tests avant/après, liens, index complet, commit réel ou limite et état final."],["07-portfolio/preuve-22-atelier-numerique.md","Preuve 22","Relier objectif, action, contrôles, trace Git, limites et relecture."]],Ee=`# Démonstration S22 — Une amélioration du README

Version 1.0.0 · Préparation du 7 décembre 2026

## Rôle du cas

Ce mini-site fictif remplace le projet personnel du candidat lorsqu'il n'est pas disponible. Il ne reproduit pas la PWA originale du Module 05.

Le candidat améliore \`README.md\`. Les autres fichiers du projet restent protégés. Les documents de preuve se remplissent hors de ce projet, dans le dossier candidat.

Le corrigé constitue un exemple. Plusieurs formulations peuvent répondre aux critères.

## 1. Préparer une copie d'exercice

Extraire tout le ZIP. Copier le dossier \`05-demonstration\` dans un dossier d'exercice distinct. Conserver le dossier original pour retrouver l'état initial.

Dans VS Code, ouvrir le sous-dossier \`projet-exercice\` de cette copie. Vérifier la présence de \`index.html\`, \`README.md\`, \`AGENTS.md\`, \`css\`, \`js\` et \`docs\`.

Le pack livré ne contient aucun dossier \`.git\`.

## 2. Observer la page avant le changement

Ouvrir le terminal de VS Code. Le terminal doit pointer sur \`projet-exercice\`.

Sous Windows, avec le lanceur Python :

\`\`\`powershell
py --version
py -m http.server 8000 --bind 127.0.0.1
\`\`\`

Si \`py\` n'est pas disponible et que \`python\` est installé :

\`\`\`powershell
python --version
python -m http.server 8000 --bind 127.0.0.1
\`\`\`

Ouvrir \`http://127.0.0.1:8000/\`. Garder ce terminal ouvert. Pour les commandes Git, ouvrir un second terminal à la même racine.

Vérifier le titre, les trois cartes et le bouton. Afficher puis masquer le conseil. Atteindre le bouton avec Tab et l'activer avec Entrée. Noter le résultat observé.

Si le port 8000 est occupé, choisir le port 8001 et ouvrir \`http://127.0.0.1:8001/\`. Cette adaptation doit apparaître dans la preuve.

## 3. Confirmer la racine Git

Dans le second terminal PowerShell :

\`\`\`powershell
Get-Location
git --version
git rev-parse --show-toplevel
\`\`\`

Interpréter le résultat avant d'agir :

| Résultat | Suite |
|---|---|
| Git indique que le dossier n'appartient à aucun dépôt | Une initialisation locale peut être faite après confirmation de cette copie |
| La racine affichée correspond exactement à \`projet-exercice\` | Conserver ce dépôt et examiner son état |
| La racine affichée est un dossier parent | Faire vérifier la copie par le formateur avant toute initialisation ou indexation |
| Git n'est pas disponible | Suivre la variante sans Git décrite en fin de guide |

Ne pas initialiser un dépôt imbriqué pour contourner une racine parent détectée. Le formateur choisit un emplacement d'exercice distinct.

## 4. Préparer un état initial suivi

Cette étape précède la modification du README. Elle permet d'observer ensuite un vrai diff.

Uniquement si aucun dépôt n'existe à cette racine et après confirmation du formateur :

\`\`\`powershell
git init
\`\`\`

Examiner ensuite le dépôt :

\`\`\`powershell
git status --short
git diff --staged
git ls-files -- README.md
\`\`\`

Si l'index contient déjà des changements, ne pas les effacer et ne pas les remplacer. Le formateur examine cet état avant la suite.

Si \`README.md\` est déjà suivi avec un état initial enregistré, cette préparation peut être inutile. Le vérifier avec le formateur.

Dans le nouveau dépôt de la copie, sélectionner seulement le README initial :

\`\`\`powershell
git add -- README.md
git diff --staged
\`\`\`

Le diff indexé doit montrer uniquement le README initial. Lire le contenu complet.

Après cette relecture :

\`\`\`powershell
git commit -m "docs: enregistrer le README initial"
git log --oneline -n 1
git status --short
\`\`\`

Si Git demande une identité, configurer uniquement une identité approuvée avec le formateur. Ne pas copier une adresse fictive du support dans votre configuration personnelle.

Les autres fichiers apparaissent comme non suivis dans ce dépôt pédagogique minimal. C'est attendu : cette démonstration suit uniquement les deux états du README. Un projet réel versionnera ses fichiers autorisés selon son propre plan.

## 5. Cadrer la demande à l'assistant

\`\`\`text
Lis AGENTS.md et les fichiers de ce projet.

Objectif : rendre README.md utile à une personne qui découvre le mini-site.
Contexte : cas fictif S22 « Mon atelier numérique ».
Fichier autorisé : README.md uniquement.
Fichiers protégés : tous les autres fichiers.
Fini lorsque : le README explique l'objectif, le public, les fichiers,
le lancement HTTP local, les contrôles attendus et les limites.

Commence par un diagnostic et un plan. Ne modifie rien à cette étape.
N'invente aucune commande ni aucun résultat de test.
\`\`\`

Relire le plan. Après accord, demander l'application du seul changement autorisé.

Le fichier \`corrige/README-apres-corrige.md\` donne un résultat possible. Il se lit en dehors du projet. Ne pas le présenter comme un résultat produit par le candidat.

## 6. Contrôler la modification

Dans le terminal à la racine du projet :

\`\`\`powershell
git status --short
git diff -- README.md
\`\`\`

Un fichier non suivi n'apparaît pas dans un diff classique. Si le README ne donne aucun diff, examiner \`git status\` et \`git ls-files -- README.md\`. Ne pas conclure automatiquement qu'il n'y a eu aucun changement.

Recharger la page. Refaire les contrôles du bouton et du clavier. Vérifier les chemins du nouveau README. Les résultats observés doivent être inscrits par le candidat.

Le contrôleur local se lance depuis \`projet-exercice\` :

\`\`\`powershell
py ..\\controle\\verifier_demo.py --projet . --phase apres
\`\`\`

Remplacer \`py\` par \`python\` si nécessaire. Le script exige Python 3.9 ou version ultérieure. Il lit les fichiers et n'écrit rien. Il vérifie les empreintes, les liens locaux et la présence d'un changement du README. Si Node est disponible, il vérifie aussi la syntaxe JavaScript sans exécuter le script.

Avant le changement, utiliser \`--phase avant\`.

Ce contrôle technique ne remplace pas la lecture du README ni l'observation dans le navigateur.

## 7. Enregistrer le changement local

Le formateur confirme le périmètre après les contrôles.

\`\`\`powershell
git add -- README.md
git status --short
git diff --staged
\`\`\`

Relire le diff indexé global, sans filtre de fichier. Un commit enregistre tout ce qui est présent dans l'index. Si un autre fichier y apparaît, arrêter cette étape et faire examiner l'état sans effacer l'index existant.

Lorsque seul le changement prévu est sélectionné et relu :

\`\`\`powershell
git commit -m "docs: expliquer le lancement et les controles du mini-site"
git log --oneline -n 2
git status --short
\`\`\`

Noter les identifiants réels des commits. Un commit local ne réalise ni push ni publication web.

## 8. Conserver la preuve

Dans le dossier candidat, compléter la preuve 22 avec :

- la racine de la copie
- le prompt et le plan
- les changements du README
- les contrôles attendus et observés
- la lecture du diff indexé
- l'identifiant réel du commit ou la cause du statut NON TESTÉ
- la décision humaine et la prochaine action

Pour arrêter le serveur HTTP, revenir dans son terminal et utiliser Ctrl+C.

## Variante sans Git ou sans assistant

Sans Git, comparer le README avec \`corrige/README-avant.md\` dans VS Code et renseigner la partie Git comme NON TESTÉ. Ne pas inventer de commit.

Sans assistant disponible, utiliser le prompt comme grille de rédaction manuelle. Renseigner « Rédaction manuelle, assistant non utilisé ».

Les fichiers \`corrige\` et \`controle\` restent hors du projet pour préserver la règle « README uniquement ».
`,be=`# Mon atelier numérique

Ce dossier contient un mini-site de démonstration LN-IA pour la séance 22.

Il présente trois habitudes de travail et affiche un conseil à la demande.

Le projet est un cas fictif de remplacement pour l'exercice. Son contenu est décrit dans \`docs/fiche-projet.md\`.
`,Ae=`# Mon atelier numérique

## Objectif

Ce mini-site LN-IA présente trois habitudes de travail : nommer les fichiers, relire un changement et conserver une preuve.

Il sert de cas fictif de remplacement pour la séance 22 du Challenge 100 Jours. La mission consiste à améliorer ce README en préservant les autres fichiers du projet.

## Public

Candidats découvrant VS Code, un assistant de code et Git local.

## Fichiers

| Chemin | Rôle |
|---|---|
| [index.html](index.html) | Page d'accueil et contenu |
| [css/styles.css](css/styles.css) | Présentation mobile et bureau |
| [js/app.js](js/app.js) | Affichage et masquage du conseil |
| [docs/fiche-projet.md](docs/fiche-projet.md) | Description factuelle du cas |
| [AGENTS.md](AGENTS.md) | Règles de la mission de l'assistant |

## Lancement local

Ouvrir la racine \`projet-exercice\` dans VS Code. Ouvrir un terminal à cette racine.

Sous Windows, si le lanceur Python \`py\` est disponible :

\`\`\`powershell
py -m http.server 8000 --bind 127.0.0.1
\`\`\`

Sinon, si la commande \`python\` est disponible :

\`\`\`powershell
python -m http.server 8000 --bind 127.0.0.1
\`\`\`

Ouvrir <http://127.0.0.1:8000/> dans le navigateur. Garder le terminal ouvert pendant la consultation. Arrêter le serveur avec Ctrl+C.

## Contrôles

| Manipulation | Résultat attendu |
|---|---|
| Ouvrir la page | Le titre et les trois cartes sont visibles |
| Cliquer sur « Afficher un conseil » | Le conseil apparaît et le bouton devient « Masquer le conseil » |
| Cliquer sur « Masquer le conseil » | Le conseil disparaît |
| Atteindre le bouton avec Tab puis appuyer sur Entrée | Le bouton fonctionne au clavier |
| Réduire la largeur de la fenêtre | Les cartes se placent les unes sous les autres |
| Relire les chemins ci-dessus | Ils correspondent aux fichiers présents |

Ces résultats sont attendus. La personne qui réalise les contrôles renseigne les résultats observés dans sa preuve 22.

## Limites

Ce cas n'est pas une copie de la PWA originale du Module 05. Il ne collecte aucune donnée et ne contient ni compte utilisateur ni base de données. L'état du conseil n'est pas conservé au rechargement.

## Prochaine action

Relire le diff du README, vérifier les fichiers protégés et préparer un commit local limité. Conserver le prompt, les résultats de contrôle et la décision humaine dans le dossier de preuve du candidat.
`,Le=`# Checklist et grille qualitative S22

Module 06, semaine 11. Version 1.0 du 7 décembre 2026.
Code du binôme : à renseigner. Contrôle humain : non renseigné.

## Préparation
- [ ] La racine de la copie est identifiée.
- [ ] Le dossier de preuves est distinct du projet.
- [ ] L’état initial et l’index Git sont connus.
- [ ] Une référence du README avant modification existe.
- [ ] Si README est non suivi, une comparaison adaptée est prévue.

## Mission
- [ ] Objectif, contexte, contraintes et définition de fini sont renseignés.
- [ ] README.md est le seul fichier du projet autorisé.
- [ ] Le plan a été relu avant l’action.
- [ ] Les faits et les hypothèses sont distingués.

## Contrôles
- [ ] Les liens, le lancement et un geste témoin ont un résultat observé.
- [ ] Chaque test a le statut RÉUSSI, ÉCHEC ou NON TESTÉ.
- [ ] Le diff du README a été expliqué.
- [ ] Les éventuels changements étrangers ont été préservés.
- [ ] Le diff indexé global a été relu avant le commit.
- [ ] Le commit porte uniquement sur le README ou la limite est déclarée.
- [ ] Son statut est RÉALISÉ, NON RÉALISÉ ou BLOQUÉ, avec cause si nécessaire.
- [ ] Le rapport, le journal et la preuve sont remplis.
- [ ] Aucune validation humaine n’a été inventée.

## Grille qualitative
| Critère | À reprendre | À améliorer | Prêt pour contrôle humain |
| --- | --- | --- | --- |
| Environnement | Racine ou copie incertaine | Racine trouvée avec aide | Racine et référence expliquées |
| Cadrage | Demande vague ou hors périmètre | Mission limitée, critère imprécis | Périmètre et fini vérifiables |
| Action | Fichiers non autorisés modifiés | README amélioré, écart à corriger | README fidèle aux sources |
| Contrôle | Succès annoncé sans preuve | Contrôles incomplets et explicités | Résultats réels et limites tracés |
| Git local | Index ou historique non compris | Comparaison disponible, commit à reprendre | Diff global et commit expliqués |
| Transmission | Trace absente | Trace partielle | Reprise possible à partir des preuves |

Si Git ou Codex est absent, consigner le parcours de secours et la compétence qui reste à observer. Il n’y a pas de note sur 100 ni de validation automatique.

## Décision à remplir
- Niveau retenu :
- Éléments vérifiés :
- Éléments manquants :
- Code du contrôleur et date :
- Décision du pilote, si prononcée :
- Prochaine action :
`,G=[["accueil","Accueil"],["presentation","Présentation"],["methode","Méthode"],["demonstration","Démonstration"],["carnet","Carnet d’essai"],["prompts","Prompts"],["flashcards","Flashcards"],["quiz","Quiz"],["validation","Validation"],["portfolio","Portfolio"],["ressources","Ressources"]],o=t=>String(t).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),m=(t,e,i)=>`<header class="page-header"><p class="eyebrow">${t}</p><h1 tabindex="-1">${e}</h1><p>${i}</p></header>`,U=t=>{const e=D.find(a=>a.id===t),i=`<label for="champ-${t}">${o(e.label)}</label>`,n=`id="champ-${t}" name="${t}" data-field maxlength="${e.max}"`;return e.type==="select"?`<div class="field">${i}<select ${n}><option value="">Choisir</option>${e.choices.map(a=>`<option>${o(a)}</option>`).join("")}</select></div>`:e.type==="input"?`<div class="field">${i}<input type="text" ${n} autocomplete="off" placeholder="${o(e.placeholder||"")}"></div>`:`<div class="field wide">${i}<textarea ${n} rows="${["prompt","reponseV1","reponseV2"].includes(t)?7:4}" placeholder="${o(e.placeholder||"")}"></textarea></div>`};function Se(){const t=Le.split(`
`).filter(e=>e.startsWith("|")).map(e=>e.split("|").slice(1,-1).map(i=>i.trim()));return`<div class="table-scroll" tabindex="0" role="region" aria-label="Grille qualitative S22"><table><caption>À reprendre · À améliorer · Prêt pour contrôle humain</caption><thead><tr>${t[0].map(e=>`<th scope="col">${o(e)}</th>`).join("")}</tr></thead><tbody>${t.slice(2).map(e=>`<tr>${e.map((i,n)=>n===0?`<th scope="row">${o(i)}</th>`:`<td>${o(i)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`}function Re(){return`
<a class="skip-link" href="#contenu">Aller au contenu</a>
<header class="masthead"><a class="identity" href="#accueil"><img src="assets/logo-LN-IA.png" alt="LN-IA" width="90" height="45"><span>Atelier numérique · S22<small>Challenge 100 Jours · Automne 2026</small></span></a><div class="mast-actions"><span class="mast-meta">V2 — Atelier complet</span><button id="menu-toggle" class="button menu-button outline-inverse" aria-controls="navigation" aria-expanded="false">Menu</button><a class="button kit-link" href="comparaison.html">V1 / V2 ↗</a></div></header>
<div class="shell"><aside class="sidebar"><nav id="navigation" aria-label="Rubriques"><p class="nav-label">LE PARCOURS S22 · V2</p>${G.map(([t,e],i)=>`<a href="#${t}" data-nav="${t}"><span class="nav-num">${String(i+1).padStart(2,"0")}</span> ${e}</a>`).join("")}</nav></aside><div class="body-column"><main id="contenu" tabindex="-1">
<section data-section="accueil" class="page">
<div class="hero"><div class="hero-main"><p class="eyebrow">SÉANCE 22 · MODULE 06</p><h1 tabindex="-1">Manipuler dans l’atelier <em>VS Code / Codex</em></h1><p>Améliorez le README de votre copie de projet. Cadrez la demande, relisez les différences et conservez la preuve d’un commit local contrôlé.</p><div class="actions"><a class="button gold" href="#presentation">Commencer l’atelier →</a><a class="button outline-inverse" href="#carnet">Ouvrir le carnet</a></div><p class="hero-caption">L’IA propose. L’humain contrôle et décide.</p></div><aside class="hero-aside" aria-label="Pièces à produire"><p class="eyebrow">LES PIÈCES À PRODUIRE</p><div class="tree-root">Votre copie · README.md amélioré</div><div class="tree-folder"><strong>06-workflows/</strong><span>dossier-atelier-vscode-codex.md</span><span>prompt-et-reponse-S22.md</span><span>journal-decisions.md</span><span>rapport-apres-action-S22.md</span></div><div class="tree-folder"><strong>07-portfolio/</strong><span>preuve-22-atelier-numerique.md</span></div><div class="tree-note">+ sauvegarde JSON et traces réelles à joindre</div></aside></div>
<dl class="facts"><div><dt>Date</dt><dd>Lundi 7 décembre 2026</dd><small>Horaire à préciser</small></div><div><dt>Durée</dt><dd>90 min + 30 min</dd><small>Approfondissement facultatif</small></div><div><dt>Prérequis</dt><dd>Votre copie préparée en S21</dd><small>Ou le cas fictif fourni</small></div></dl>
<div class="two-col"><section class="panel"><p class="eyebrow">UNE ACTION LIMITÉE</p><h2>Votre mission de participant</h2><p>Clarifier <code>README.md</code> uniquement : objectif, structure, lancement, contrôles et limites attestés par votre projet.</p><p>Conserver une référence avant modification, faire relire le plan puis examiner tout l’index avant le commit local autorisé.</p><a class="text-link" href="#methode">Suivre la méthode →</a></section><section class="panel"><p class="eyebrow">UN RÉSULTAT VÉRIFIABLE</p><h2>Votre preuve, vos observations</h2><p>Garder la demande, la réponse initiale et la correction. Documenter les tests réellement exécutés et ce qui reste à faire.</p><p>Le quiz et l’export ne remplacent pas la décision du relecteur humain.</p><a class="text-link" href="#portfolio">Préparer la preuve 22 →</a></section></div>
<section class="panel"><h2>De S21 à S24</h2><ol class="timeline"><li><time>S21 · 4 déc.</time><div><strong>Observer et organiser</strong><p>Reprendre l’arborescence et les conventions de votre copie.</p></div></li><li><time>S22 · 7 déc.</time><div><strong>Piloter, tester et conserver</strong><p>Une amélioration documentaire jusqu’au commit local contrôlé.</p></div></li><li><time>S23 · 11 déc.</time><div><strong>Approfondir Git et GitHub</strong><p>Le distant reste un prolongement du socle S22.</p></div></li><li><time>S24 · 14 déc.</time><div><strong>Formaliser le workflow et les preuves</strong><p>Expliquer les décisions et préparer la suite.</p></div></li></ol></section><section class="panel"><h2>Déroulé de la séance</h2><ol class="timeline">${se.map(([t,e,i])=>`<li><time>${t} min</time><div><strong>${e}</strong><p>${i}</p></div></li>`).join("")}</ol></section></section>
 <section data-section="presentation" class="page" hidden>
  ${m("Support de projection","La séance en 24 vues","Les flèches du clavier changent de vue. Les notes proposent des questions et des gestes pour animer la séance.")}
  <div class="presentation-bar"><div class="actions"><button id="prev-slide" class="button secondary">Précédente</button><button id="next-slide" class="button primary">Suivante</button></div><label class="slide-chooser">Vue <select id="slide-select" aria-label="Choisir une diapositive">${b.map((t,e)=>`<option value="${e}">${e+1}. ${o(t.title)}</option>`).join("")}</select></label><button id="projection" class="button secondary" aria-pressed="false">Mode projection</button></div>
  <div id="slide" class="vue" aria-live="polite"></div><p class="small">L’interface est en V2 ; les textes des vues appartiennent au support pédagogique initial, conservé. <a href="ressources/NOTE-V2.md" download>Voir les repères V1 / V2</a>.</p>
  <div class="slide-track"><progress id="slide-progress" value="1" max="${b.length}"></progress><span id="slide-count"></span></div>
  <details id="speaker-notes" class="panel"><summary>Notes du formateur et sources</summary><div id="notes"></div></details>
 </section>
 <section data-section="methode" class="page" hidden>
  ${m("Pratique guidée","Méthode : clarifier le README","Le README doit permettre à un autre candidat de comprendre le projet, de le lancer et de savoir ce qui a été vérifié.")}
  <div class="mission"><span>MISSION S22</span><p>Modifier README.md uniquement. Conserver l’application et ses ressources dans leur état de départ.</p></div>
  <div class="two-col">
  <article class="panel step"><span class="step-no">01</span><h2>Établir la référence</h2><p>Confirmez la racine ouverte et consultez l’état Git. Retrouvez la copie ou le commit qui contient le README de départ.</p><pre>git rev-parse --show-toplevel
git status --short
git ls-files -- README.md</pre><p>Un README non suivi n’apparaît pas dans le diff ordinaire. Préparez sa référence avec le formateur avant de le modifier. La procédure est dans le guide de démonstration.</p></article>
  <article class="panel step"><span class="step-no">02</span><h2>Écrire une demande précise</h2><p>Décrivez l’objectif, le contexte, les fichiers autorisés et les critères de fin. Demandez d’abord un diagnostic et un plan.</p><p>Le plan doit expliquer les rubriques ajoutées, les vérifications et le retour possible.</p><a href="#prompts">Utiliser 22-A puis 22-B</a></article>
  <article class="panel step"><span class="step-no">03</span><h2>Appliquer le plan relu</h2><p>Après la décision humaine, complétez les informations attestées par le projet. Conservez la réponse initiale et toute correction demandée.</p><p>Rubriques attendues : objectif, structure, lancement local, contrôles disponibles, limites.</p><a href="#carnet">Garder la demande et les réponses</a></article>
  <article class="panel step"><span class="step-no">04</span><h2>Comparer les résultats</h2><pre>git diff -- README.md</pre><p>Vérifiez les liens du README. Rejouez les mêmes gestes dans l’application avant et après. Notez l’attendu, l’observé et le statut de chaque contrôle.</p><p>Le changement documentaire doit rester cohérent avec les fonctions présentes.</p></article>
  <article class="panel step"><span class="step-no">05</span><h2>Relire tout l’index</h2><pre>git add -- README.md
git status --short
git diff --staged</pre><p>Le diff indexé montre le contenu préparé pour le prochain commit. Si un autre travail est déjà dans l’index, conservez son état et faites clarifier le périmètre.</p><p>Après accord sur ce contenu, créez le commit local :</p><pre>git commit -m "docs: clarifier le README"
git log -1 --oneline
git status --short</pre></article>
  <article class="panel step"><span class="step-no">06</span><h2>Construire la preuve 22</h2><p>Reliez mission, action, différences, tests et commit réel. Renseignez aussi ce qui reste à faire.</p><p>La trace comprend le dossier d’atelier, la demande et les réponses, le journal, le rapport après action et la preuve du portfolio.</p><a class="button primary" href="#carnet">Ouvrir le carnet d’essai</a></article>
  </div>
  <div class="panel"><h2>Continuer malgré un blocage</h2><div class="two-col"><div><h3>Codex indisponible</h3><p>Faites le diagnostic et la correction manuellement dans VS Code. Conservez votre prompt et indiquez « NON EXÉCUTÉ AVEC CODEX » dans les limites.</p></div><div><h3>Git indisponible</h3><p>Conservez une copie avant et une copie après. Préparez la preuve avec « NON RÉALISÉ » pour le commit. Le contrôle Git reste une étape à reprendre.</p></div></div></div>
 </section>
<section data-section="demonstration" class="page" hidden>
${m("Observer avant de pratiquer","Démonstration","Le cas fictif « Mon atelier numérique » remplace une copie personnelle indisponible. Il ne représente pas la PWA originale du Module 05.")}
<div class="callout"><strong>Une copie distincte pour l’exercice</strong><p>Copiez le dossier de démonstration, ouvrez projet-exercice dans VS Code et suivez le guide. Seul README.md de cette copie est modifiable. Les traces sont remplies hors du projet.</p></div>
<div class="actions"><a class="button primary" href="ressources/Demonstration-S22.zip" download>Télécharger le cas fictif</a><a class="button secondary" href="ressources/GUIDE-DEMO.md" download>Emporter le guide</a></div>
<div class="two-col"><section class="panel"><p class="eyebrow">ÉTAT INITIAL</p><h2>README avant</h2><pre>${o(be)}</pre></section><section class="panel"><p class="eyebrow">EXEMPLE DE CORRIGÉ</p><h2>README après</h2><p class="muted">Cet exemple est à adapter aux faits du projet. Il ne constitue pas un résultat candidat.</p><details><summary>Lire le README complet</summary><pre>${o(Ae)}</pre></details></section></div>
<section class="panel"><h2>Les gestes à observer</h2><ol><li>Lancer le cas par serveur HTTP local et observer titre, cartes, conseil et clavier.</li><li>Confirmer la racine Git et la référence du README ; le guide traite aussi un README non suivi.</li><li>Lire le diagnostic, faire relire le plan et clarifier le README.</li><li>Comparer les mêmes contrôles avant et après, relire le diff puis tout l’index.</li><li>Créer le commit local autorisé et conserver ses traces réelles.</li></ol></section>
<details class="panel"><summary>Guide reproductible complet · source S22</summary><pre class="guide-source">${o(Ee)}</pre></details>
<div class="actions"><a class="button secondary" href="#methode">Reprendre la méthode</a><a class="button primary" href="#carnet">Conserver mes observations</a></div></section>
 <section data-section="carnet" class="page" hidden>
  ${m("Conserver le travail","Carnet d’essai S22","Ce carnet conserve vos observations. Les actions sur votre projet se font dans VS Code. Renseignez seulement les résultats réellement obtenus.")}
  <div class="carnet-toolbar"><button id="export-json" class="button secondary">Sauvegarder le JSON</button><button id="choose-import" class="button secondary">Importer un JSON</button><button id="export-zip" class="button primary">Exporter mon dossier ZIP</button><input id="import-json" type="file" accept=".json,application/json" hidden></div>
  <p id="save-status" class="message" role="status"></p><button id="recover-json" class="button secondary" hidden>Récupérer la sauvegarde précédente</button><p id="export-status" class="message" role="status"></p>
  <p class="small">La saisie reste dans ce navigateur quand son stockage est disponible. Le JSON permet de la reprendre sur un autre poste. L’export inclut cinq pièces Markdown et le JSON, à relire avant partage.</p>
  <form id="carnet-form" onsubmit="return false">${ae.map(([t,e],i)=>`<details class="panel form-group" ${i===0?"open":""}><summary>${i===5?"6. Journal et limites":t}</summary><div class="form-grid">${e.filter(n=>!["relecture","decision","relecteur","suite"].includes(n)).map(U).join("")}</div></details>`).join("")}
  </form><div class="callout"><strong>Poursuivre la relecture</strong><p>La checklist et la décision du relecteur sont dans <a href="#validation">Validation</a>. La prochaine action et les pièces à joindre sont dans <a href="#portfolio">Portfolio</a>.</p></div>
  <div class="panel"><h2>Après l’export</h2><p>Décompressez le dossier, relisez les cinq fichiers et joignez vos captures réelles. Ajoutez ces pièces dans les dossiers 06-workflows et 07-portfolio après relecture. Le projet et ses fichiers restent conservés séparément.</p></div>
 </section>
 <section data-section="prompts" class="page" hidden>
  ${m("Piloter la production","Six prompts à adapter","Renseignez les éléments entre crochets avec les faits de votre copie. Collez le prompt dans la conversation de l’assistant, puis gardez sa réponse dans votre dossier.")}
  <p id="prompt-message" class="message" role="status"></p>
  ${y.map((t,e)=>`<article class="panel prompt"><div class="prompt-heading"><div><span class="eyebrow">${t.id}</span><h2>${t.titre}</h2></div><button class="button secondary" data-copy="${e}">Copier</button></div><pre id="prompt-${e}" tabindex="0">${o(t.texte)}</pre></article>`).join("")}
 <div class="panel"><h2>Le prompt maître pédagogique</h2><p>Il concerne la mission README seul des participants. Le prompt de production du support V2 est distinct.</p><a class="button secondary" href="ressources/PROMPT-MAITRE-S22.md" download>Télécharger le prompt maître S22</a></div></section>
<section data-section="flashcards" class="page" hidden>
${m("Réviser par questionnement","Flashcards","Retournez une carte pour lire la réponse et son explication. Au clavier, utilisez Tab puis Entrée ou Espace sur la question.")}
<div class="card-grid">${he.map(([t,e,i],n)=>`<details class="panel flashcard"><summary><span class="eyebrow">CARTE ${String(n+1).padStart(2,"0")}</span>${o(t)}</summary><p><strong>${o(e)}</strong></p><p>${o(i)}</p></details>`).join("")}</div><div class="actions"><a class="button primary" href="#quiz">Vérifier mes repères</a></div></section>
 <section data-section="quiz" class="page" hidden>
  ${m("Révision","Vérifier mes repères","Huit situations pour préparer la relecture. Les réponses expliquées servent à apprendre. La validation du livrable appartient au relecteur.")}
  <form id="quiz-form">${k.map(([t,e],i)=>`<fieldset class="panel"><legend><span>${i+1}.</span> ${o(t)}</legend>${e.map((n,a)=>`<label class="quiz-option"><input type="radio" name="q${i}" value="${a}"><span>${o(n)}</span></label>`).join("")}<p id="feedback-${i}" class="feedback" hidden></p></fieldset>`).join("")}<div class="actions"><button class="button primary" type="submit">Vérifier mes réponses</button><button class="button secondary" type="reset">Recommencer</button></div></form><p id="quiz-result" class="message" tabindex="-1" role="status"></p>
 </section>
<section data-section="validation" class="page" hidden>
${m("Relire les traces","Validation","La checklist est déclarative. La grille aide à examiner le travail ; la décision pédagogique reste humaine et distincte du quiz.")}
<section class="panel"><h2>1. Contrôle de complétude</h2><p>Cochez seulement les contrôles réellement réalisés. Une case cochée ne certifie pas le résultat.</p><div class="checks">${M.map(([t,e])=>`<label class="choice"><input type="checkbox" data-control="${t}"><span>${o(e)}</span></label>`).join("")}</div></section>
<section class="panel"><h2>2. Grille qualitative S22</h2><p>Six critères repris de la grille du pack. Aucun calcul de note ni validation automatique.</p>${Se()}<a href="ressources/Checklist-grille-S22.md" download>Emporter la checklist et la grille complète</a></section>
<form id="validation-form" class="panel"><h2>3. Décision du relecteur</h2><p>À renseigner après examen des traces, avec l’identité ou le code du relecteur et la date réelle.</p><div class="form-grid">${["relecture","decision","relecteur"].map(U).join("")}</div></form>
<div class="actions"><button type="button" class="button secondary" data-export="json">Sauvegarder le JSON</button><a class="button primary" href="#portfolio">Préparer la transmission</a></div></section>
<section data-section="portfolio" class="page" hidden>
${m("Transmettre une preuve lisible","Portfolio","Préparez la preuve 22 à partir de vos observations réelles. Le dossier exporté restitue vos déclarations et demande une relecture.")}
<div class="callout"><strong>Cinq pièces, une même histoire vérifiable</strong><p>Reliez le point de départ, la demande, la correction, le diff, les contrôles et le commit réel ou son blocage. Le ZIP ne contient ni le projet ni les captures.</p></div>
<div class="resource-list">${ge.map(([t,e,i])=>`<section class="panel"><h2>${o(e)}</h2><code>${o(t)}</code><p>${o(i)}</p></section>`).join("")}</div>
<section class="panel"><h2>Préparer et relire mon dossier</h2><ol><li>Complétez le <a href="#carnet">carnet</a>, avec demande, réponse initiale et correction conservées.</li><li>Notez attendu, observé et statut pour les tests ; indiquez NON TESTÉ quand il manque une exécution.</li><li>Déclarez le commit RÉALISÉ avec son identifiant réel, ou NON RÉALISÉ / BLOQUÉ avec la cause.</li><li>Renseignez la <a href="#validation">relecture humaine</a>, sans inventer une décision.</li><li>Exportez le ZIP, ouvrez-le et relisez les cinq pièces ; joignez ensuite vos captures réelles et conservez votre projet séparément.</li></ol></section>
<form id="portfolio-form" class="panel"><h2>Relais S23</h2><div class="form-grid">${U("suite")}</div></form>
<div class="export-bar"><div><h2>Exporter les traces</h2><p>Cinq Markdown dans 06-workflows et 07-portfolio, un JSON et un guide.</p><p id="portfolio-status" class="message" role="status"></p></div><div class="actions"><button type="button" class="button secondary" data-export="json">Sauvegarder le JSON</button><button type="button" class="button gold" data-export="zip">Exporter mon dossier ZIP</button><a class="button outline-inverse" href="#carnet">Voir les messages du carnet</a></div></div></section>

 <section data-section="ressources" class="page" hidden>
  ${m("Supports à emporter","Tous les documents de la séance","Conservez le dossier complet après décompression. Les sources du mini-site permettent de poursuivre le travail dans VS Code.")}
  <div class="resource-list">${oe.map(([t,e,i])=>`<a href="ressources/${e}" download class="resource"><span class="resource-kind">${t}</span><span><strong>${i}</strong><small>${e}</small></span><span aria-hidden="true">↓</span></a>`).join("")}</div>
  <div class="panel"><h2>Le relais du module 06</h2><table><thead><tr><th>Séance</th><th>Date</th><th>Capacité</th></tr></thead><tbody><tr><td>S21</td><td>4 décembre</td><td>Observer, nommer et organiser</td></tr><tr class="active-row"><td>S22</td><td>7 décembre</td><td>Piloter une action jusqu’au commit local</td></tr><tr><td>S23</td><td>11 décembre</td><td>Approfondir Git et GitHub</td></tr><tr><td>S24</td><td>14 décembre</td><td>Formaliser le workflow et les preuves</td></tr></tbody></table></div>
  <div class="panel"><h2>Sources du cadrage</h2><p>La progression reprend le pack S21 du 2 décembre et le cadrage S22 du dépôt Challenge-01-juin-2026. Le document Sources et décisions précise les versions et les adaptations.</p><ul><li><a href="https://github.com/elhisse-CLPrepas/challenge-01-juin-2026" target="_blank" rel="noopener noreferrer">Dépôt pédagogique Challenge</a></li><li><a href="https://chatgpt.com/space/page_5f843ca94eec8191b32d80c602d33a0c" target="_blank" rel="noopener noreferrer">Page de pilotage LN-IA</a></li><li><a href="https://git-scm.com/docs/git-diff" target="_blank" rel="noopener noreferrer">Documentation Git : différences et index</a></li></ul></div>
 <section class="panel"><h2>Comparer V1 et V2</h2><p>La V1 conserve ses sept rubriques. La V2 reprend les onze rubriques S21 avec les mêmes contenus S22 et le même format de carnet.</p><div class="actions"><a class="button primary" href="comparaison.html">Voir les différences</a><a class="button secondary" href="v1/ouvrir-sans-installation.html">V1 — Version initiale</a></div><p class="muted">Les deux versions partagent le stockage du carnet sur une même origine. Téléchargez le JSON avant vos essais comparatifs.</p></section></section>
</main><footer class="site-footer"><span>LAB-NUMÉRIQUE-IA · Prof. Abderrahman EL HISSE</span><span>${re.statut}</span><a href="v1/ouvrir-sans-installation.html">V1 — Version initiale</a></footer></div></div>
<dialog id="replace-dialog"><form method="dialog"><h2>Remplacer la saisie affichée ?</h2><p>Un carnet contient déjà des informations. Vous pouvez annuler pour télécharger sa sauvegarde avant de le remplacer.</p><div class="actions"><button class="button secondary" value="cancel">Conserver mon carnet</button><button class="button primary" value="replace">Importer le nouveau carnet</button></div></form></dialog>`}const r=t=>document.getElementById(t),v=r("app");v.innerHTML=Re();const l=(t,e,i="")=>{const n=r(t);if(n.textContent=e,n.dataset.type=i,t==="export-status"){const a=r("portfolio-status");a.textContent=e,a.dataset.type=i}},N="ln-ia-s22-carnet-v1";let u=le(),O=null,R=null,$=null,ee=!1;function V(t,e){ee=!0,$=t,r("recover-json").hidden=!t,l("save-status",e+" Votre saisie actuelle reste à l’écran. Téléchargez son JSON avant de fermer cet onglet.","notice")}try{if(R=localStorage.getItem(N),R)try{u=Y(R),l("save-status","Votre carnet local a été repris.")}catch{V(R,"Une sauvegarde locale illisible a été conservée sans modification.")}else l("save-status","Votre saisie sera enregistrée dans ce navigateur.")}catch{l("save-status","Reprise locale indisponible. Importez une sauvegarde JSON si vous en avez une.","notice")}function Q(){for(const t of D)r(`champ-${t.id}`).value=u.champs[t.id];for(const[t]of M)v.querySelector(`[data-control="${t}"]`).checked=u.controles[t]}function w(){if(ee)return!1;try{const t=localStorage.getItem(N);if(t!==R)return V(t,"Une autre saisie a modifié la sauvegarde locale. L’enregistrement automatique est suspendu dans cet onglet."),!1;const e=T(u);return localStorage.setItem(N,e),R=e,l("save-status","Saisie enregistrée dans ce navigateur."),!0}catch{return l("save-status","Stockage indisponible. La saisie reste à l’écran : téléchargez le JSON pour la conserver.","notice"),!1}}window.addEventListener("storage",t=>{(t.key===N||t.key===null)&&t.newValue!==R&&V(t.newValue,"Une autre saisie a modifié la sauvegarde locale. L’enregistrement automatique est suspendu dans cet onglet.")});function F(t,e){const i=URL.createObjectURL(e),n=document.createElement("a");n.href=i,n.download=t,document.body.append(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(i),3e4)}function Ce(){F("carnet-S22.json",new Blob([T(u)],{type:"application/json;charset=utf-8"})),l("export-status","Sauvegarde JSON préparée. Vous pouvez la réimporter dans ce carnet.")}function te(t){const e=t.target;e.hasAttribute("data-field")?(u.champs[e.name]=e.value,w()):e.dataset.control&&(u.controles[e.dataset.control]=e.checked,w())}v.addEventListener("input",te);v.addEventListener("change",te);r("export-json").addEventListener("click",Ce);r("recover-json").addEventListener("click",()=>{$&&F("carnet-S22-sauvegarde-precedente.json",new Blob([$],{type:"application/json;charset=utf-8"}))});r("choose-import").addEventListener("click",()=>r("import-json").click());r("import-json").addEventListener("change",async t=>{const e=t.target.files[0];if(t.target.value="",!!e)try{if(e.size>K)throw new Error("Fichier trop volumineux.");const i=Y(await e.text());if(ue(u))O=i,r("replace-dialog").returnValue="cancel",r("replace-dialog").showModal();else{u=i,Q();const n=w();l("export-status",n?"Carnet importé.":"Carnet importé. Conservez une sauvegarde JSON.")}}catch(i){l("export-status",`Import refusé : ${i.message} Votre saisie est conservée.`,"error")}});r("replace-dialog").addEventListener("close",()=>{if(O&&r("replace-dialog").returnValue==="replace"){u=O,Q();const t=w();l("export-status",t?"Carnet importé.":"Carnet importé à l’écran. Conservez sa sauvegarde JSON.")}O=null});r("export-zip").addEventListener("click",()=>{const t=de(u);if(t.length){l("export-status",t.join(" ")+" Corrigez ces déclarations avant l’export du dossier. Le JSON reste disponible.","error");return}F("S22-Mon-dossier.zip",fe(pe(u))),l("export-status","Dossier ZIP préparé : cinq pièces Markdown, votre JSON et un guide de reprise.")});let x="accueil",c=0;function ie(t){c=Math.max(0,Math.min(b.length-1,t));const e=b[c];r("slide").classList.toggle("cover-view",c===0),r("slide").innerHTML=`<p class="eyebrow vue-phase">${o(e.kicker||"LN-IA / S22")}</p><h2>${o(e.title).replaceAll(`
`,"<br>")}</h2>${e.subtitle?`<p class="vue-intro">${o(e.subtitle)}</p>`:""}<ul class="vue-points items-${(e.points||[]).length}">${(e.points||[]).map(i=>`<li><strong>${o(i)}</strong></li>`).join("")}</ul>${e.before&&e.after?`<div class="before-after"><div><h3>Avant</h3><pre>${o(e.before)}</pre></div><div><h3>Après</h3><pre>${o(e.after)}</pre></div></div>`:""}${e.code?`<pre class="slide-code">${o(e.code)}</pre>`:""}<div class="vue-footer"><img src="assets/logo-LN-IA.png" alt="LN-IA" width="78" height="39"><span>Challenge 100 Jours · Module 06 · S22</span><span>${c+1} / ${b.length}</span></div>`,r("slide-count").textContent=`${c+1} / ${b.length}`,r("slide-progress").value=c+1,r("slide-select").value=String(c),r("prev-slide").disabled=c===0,r("next-slide").disabled=c===b.length-1,r("notes").innerHTML=`<ul>${(e.notes||[]).map(i=>`<li>${o(i)}</li>`).join("")}</ul><p class="small">Sources</p><ul class="small">${(Array.isArray(e.source)?e.source:[e.source]).filter(Boolean).map(i=>`<li>${o(i)}</li>`).join("")}</ul>`}function J(t){document.body.classList.toggle("projection",t),r("projection").setAttribute("aria-pressed",String(t)),r("projection").textContent=t?"Quitter la projection":"Mode projection"}function I(t){ie(t),history.replaceState(null,"",`#presentation/${c+1}`)}function ne(t=!1){let[e,i]=location.hash.slice(1).split("/");e==="atelier"&&(e="methode");const n=G.find(a=>a[0]===e)||G[0];x=n[0],v.querySelectorAll("[data-section]").forEach(a=>a.hidden=a.dataset.section!==x),v.querySelectorAll("[data-nav]").forEach(a=>{a.dataset.nav===x?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")}),r("navigation").classList.remove("open"),r("menu-toggle").setAttribute("aria-expanded","false"),document.title=`${n[1]} | Atelier S22 LN-IA · V2`,x==="presentation"?ie(/^\d+$/.test(i||"")?Number(i)-1:0):J(!1),t&&(v.querySelector(`[data-section="${x}"] h1`).focus({preventScroll:!0}),window.scrollTo(0,0))}r("menu-toggle").addEventListener("click",()=>{const t=r("menu-toggle").getAttribute("aria-expanded")!=="true";r("menu-toggle").setAttribute("aria-expanded",String(t)),r("navigation").classList.toggle("open",t)});window.addEventListener("hashchange",()=>ne(!0));r("prev-slide").addEventListener("click",()=>I(c-1));r("next-slide").addEventListener("click",()=>I(c+1));r("slide-select").addEventListener("change",t=>I(Number(t.target.value)));r("projection").addEventListener("click",()=>J(!document.body.classList.contains("projection")));window.addEventListener("keydown",t=>{if(t.key==="Escape"&&J(!1),x!=="presentation"||t.altKey||t.ctrlKey||t.metaKey||t.target.closest("input,textarea,select,[contenteditable],#speaker-notes"))return;const e={ArrowLeft:c-1,ArrowRight:c+1,Home:0,End:b.length-1};Object.hasOwn(e,t.key)&&(t.preventDefault(),I(e[t.key]))});v.addEventListener("click",async t=>{const e=t.target.closest("[data-copy]");if(!e)return;const i=Number(e.dataset.copy);try{await navigator.clipboard.writeText(y[i].texte),l("prompt-message",`Prompt ${y[i].id} copié.`)}catch{const n=r(`prompt-${i}`);n.focus(),window.getSelection()?.selectAllChildren(n),l("prompt-message","Texte sélectionné. Copiez-le avec Ctrl+C ou Cmd+C.","notice")}});r("quiz-form").addEventListener("submit",t=>{t.preventDefault();const e=new FormData(t.target);let i=0;k.forEach(([,n,a,h],A)=>{const f=e.get(`q${A}`),d=f!==null&&Number(f)===a;i+=Number(d);const L=r(`feedback-${A}`);L.hidden=!1,L.dataset.type=d?"ok":"notice",L.textContent=`${d?"Repère acquis.":f===null?"Sans réponse.":"À revoir."} ${n[a]}. ${h}`}),l("quiz-result",`${i} repères corrects sur ${k.length}. Relisez les explications puis examinez votre propre livrable.`),r("quiz-result").focus()});r("quiz-form").addEventListener("reset",()=>{k.forEach((t,e)=>r(`feedback-${e}`).hidden=!0),l("quiz-result","")});v.addEventListener("click",t=>{const e=t.target.closest("[data-export]");e&&r(e.dataset.export==="json"?"export-json":"export-zip").click()});for(const t of["carnet-form","validation-form","portfolio-form"])r(t).addEventListener("submit",e=>e.preventDefault());v.querySelector(".skip-link").addEventListener("click",t=>{t.preventDefault(),r("contenu").focus(),r("contenu").scrollIntoView()});Q();ne();
