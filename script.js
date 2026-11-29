/* ==========================================================================
   DONNÉES — extraites du PDF « Portfolio d'apprentissage · Environnement Numérique »
   ========================================================================== */
const DATA = {
  owner: "Rayen Belkhouja",
  school: "ISET'Com",
  subject: "Environnement Numérique",
  year: "2026 / 2027",
  teacher: "Dorra Laabidi",

  filters: [
    { key: "all", label: "Toutes" },
    { key: "messagerie", label: "Messagerie" },
    { key: "collab", label: "Équipe" },
    { key: "materiel", label: "Matériel" },
    { key: "ia", label: "IA & prompts" },
    { key: "reseaux", label: "Réseaux" },
    { key: "cyber", label: "Cybersécurité" },
    { key: "rapport", label: "Rapport & Word" }
  ],

  sessions: [
    {
      id: 1, short: "7 sept.", label: "Filtrage anti-spam",
      dateLabel: "Lundi 7 septembre 2026",
      title: "Accueil à l'ISET'Com et filtrage des e-mails (spam)",
      summary: "Premier contact avec l'environnement numérique de l'institut et compréhension du filtre anti-spam de Gmail.",
      cats: ["messagerie"],
      tags: ["Gmail", "Spam", "SPF / DKIM"],
      theory: [
        { h: "Présentation et intégration", p: "Découverte de l'environnement numérique de l'ISET'Com et prise en main de la messagerie de l'institut." },
        { h: "Le filtre anti-spam de Gmail", p: "Gmail s'appuie sur des algorithmes d'analyse automatique pour décider si un message atterrit dans le dossier Spam (courrier indésirable)." },
        { h: "Pourquoi un e-mail légitime finit en spam (faux positif)", items: [
          "Mots déclencheurs : emploi répété de termes comme « Gratuit », « Urgent » ou « Gagnez », abus de MAJUSCULES et de points d'exclamation (!!!).",
          "Expéditeur inconnu ou nouveau : adresse absente des contacts, ou premier message accompagné de pièces jointes.",
          "Liens externes ou pièces jointes suspectes : fichiers .zip, .exe ou liens raccourcis.",
          "Réputation du domaine ou de l'IP : serveur d'envoi mal configuré, sans clés de sécurité SPF/DKIM."
        ] }
      ],
      practice: [
        "Exploration de la boîte de réception Gmail et de la messagerie de l'ISET'Com.",
        "Contrôle du dossier Spam pour repérer des messages légitimes rangés à tort.",
        "Correction effectuée : un message légitime marqué comme « Non spam » et l'adresse de son expéditeur ajoutée aux contacts."
      ],
      acquis: "Un e-mail classé en spam n'est pas forcément dangereux : il peut simplement tomber sous le coup des critères stricts du filtre automatique.",
      utilite: "Cette compétence est essentielle à l'ISET'Com pour ne manquer aucun message important des professeurs ou de l'administration."
    },
    {
      id: 2, short: "14 sept.", label: "E-mail professionnel",
      dateLabel: "Lundi 14 septembre 2026",
      title: "La communication professionnelle par e-mail et le paramétrage de la messagerie",
      summary: "Structure d'un message professionnel, gestion des champs À, Cc et Cci, signature automatique et bon usage des pièces jointes.",
      cats: ["messagerie"],
      tags: ["Objet", "À / Cc / Cci", "Signature"],
      theory: [
        { h: "Structure d'un e-mail professionnel", items: [
          "Objet : précis, court et explicite (ex. : [ISET'Com] Demande de renseignement - Nom Prénom).",
          "Formule d'appel : adaptée au destinataire (Bonjour Madame/Monsieur, Cher Professeur).",
          "Corps du message : rédaction claire, organisée en paragraphes, sans fautes ni langage SMS.",
          "Politesse et signature : conclusion respectueuse (Cordialement, Bien à vous)."
        ] },
        { h: "Gestion des destinataires (À, Cc, Cci)", items: [
          "À (To) : le destinataire principal, celui dont on attend une action ou une réponse.",
          "Cc (copie carbone) : personnes mises en copie pour information. Tous les destinataires voient les adresses.",
          "Cci (copie carbone invisible) : envoi à plusieurs personnes sans dévoiler leurs adresses, indispensable pour respecter la vie privée."
        ] },
        { h: "Paramètres avancés", items: [
          "Signature électronique automatique : bloc de texte préconfiguré (Nom, Prénom, Filière).",
          "Pièces jointes : règle de bon usage, format PDF privilégié et nom de fichier explicite."
        ] }
      ],
      practice: [
        "Configuration de la signature électronique automatique dans la messagerie.",
        "Rédaction d'un e-mail professionnel type (exercice de mise en situation).",
        "Test pratique des champs Cc et Cci."
      ],
      acquis: "J'ai appris à maîtriser les codes de la correspondance professionnelle et l'usage sécurisé des champs de destinataires.",
      utilite: "Cela me permet d'envoyer des messages crédibles et respectueux à mes enseignants et à mes futurs recruteurs."
    },
    {
      id: 3, short: "21 sept.", label: "Projet d'équipe",
      dateLabel: "Lundi 21 septembre 2026",
      title: "Travail en équipe : projet sur les bonnes pratiques de l'e-mail professionnel",
      summary: "Un guide rédigé à trois sur un document partagé, puis présenté devant la classe.",
      cats: ["collab", "messagerie"],
      tags: ["Document partagé", "Guide", "Présentation"],
      meta: { k: "Groupe", v: "Rayen Belkhouja, Yosri Ben Hriz et un troisième coéquipier" },
      theory: [
        { h: "Travail collaboratif et organisation", items: [
          "Répartition des tâches au sein d'une équipe numérique : définition des rôles et partage de documents en ligne.",
          "Structuration d'un guide synthétique sur la communication institutionnelle."
        ] },
        { h: "Normes et bonnes pratiques de l'e-mail professionnel (sujet du groupe)", items: [
          "Importance d'un objet explicite et de la bonne structure du message.",
          "Respect de l'étiquette numérique et protection des données grâce au champ Cci."
        ] }
      ],
      practice: [
        "Formation de l'équipe : un groupe de trois étudiants, dont Yosri Ben Hriz et moi-même.",
        "Réalisation du projet : travail commun sur un document partagé pour élaborer notre guide de rédaction d'e-mails professionnels.",
        "Présentation : restitution des travaux du groupe devant la classe."
      ],
      acquis: "J'ai appris à collaborer efficacement en équipe sur un projet numérique.",
      utilite: "Cette expérience reflète le fonctionnement des projets réels en entreprise et renforce ma maîtrise des outils collaboratifs."
    },
    {
      id: 4, short: "28 sept.", label: "Hardware & prompts",
      dateLabel: "Lundi 28 septembre 2026",
      title: "Architecture matérielle (hardware) et initiation au prompt engineering",
      summary: "CPU, RAM, stockage et GPU, puis les bases d'un prompt efficace : rôle, tâche, format et exemples.",
      cats: ["materiel", "ia"],
      tags: ["CPU", "RAM", "SSD / HDD", "GPU", "Prompt"],
      theory: [
        { h: "Composants matériels fondamentaux", items: [
          "Processeur (CPU) : exécute les instructions des programmes et gère les calculs généraux.",
          "Mémoire vive (RAM) : mémoire rapide et volatile qui conserve les données en cours d'utilisation.",
          "Stockage (SSD / HDD) : mémoire non volatile qui garde les fichiers et le système d'exploitation.",
          "Processeur graphique (GPU) : matériel spécialisé dans le traitement parallèle, indispensable à l'entraînement et à l'exécution des modèles d'IA."
        ] },
        { h: "Initiation au prompt engineering", items: [
          "Un prompt est une consigne transmise à une IA.",
          "Un prompt efficace définit le rôle et le contexte, précise la tâche, fixe les contraintes de format et donne des exemples."
        ] }
      ],
      practice: [
        "Identification des composants de mon propre ordinateur : modèle de CPU, RAM et carte graphique.",
        "Exercice de rédaction et d'optimisation de prompts structurés pour guider une IA générative."
      ],
      acquis: "J'ai compris le rôle clé du GPU dans l'essor de l'IA et appris à formuler des consignes précises pour guider un modèle.",
      utilite: "Maîtriser le prompt engineering me permet d'optimiser mes recherches académiques à l'ISET'Com."
    },
    {
      id: 5, short: "5 oct.", label: "CPU vs GPU",
      dateLabel: "Lundi 5 octobre 2026",
      title: "Approfondissement du hardware et pratique avancée de l'IA",
      summary: "Comparaison CPU et GPU, hiérarchie des mémoires, et techniques de prompting élaborées dont la Chain of Thought.",
      cats: ["materiel", "ia"],
      tags: ["CPU vs GPU", "NVMe", "Chain of Thought"],
      theory: [
        { h: "Analyse comparative CPU et GPU", p: "Le CPU traite l'information de façon séquentielle ; le GPU, en parallèle et à très grande échelle." },
        { h: "Hiérarchie des mémoires", p: "Registres, mémoire cache, RAM, puis unités de stockage (SSD NVMe face au HDD)." },
        { h: "Techniques de prompting élaborées", p: "Attribution d'un rôle (Persona), contraintes de sortie strictes (tableaux, listes) et raisonnement par étapes (Chain of Thought) pour écarter les hallucinations." }
      ],
      practice: [
        "Analyse comparative de fiches techniques d'ordinateurs selon l'usage : bureautique, calcul scientifique, IA.",
        "Atelier pratique de prompt engineering itératif sur un outil d'IA générative, avec affinement progressif des consignes."
      ],
      acquis: "J'ai fait le lien direct entre la puissance matérielle (GPU/RAM) et la capacité d'exécution des modèles d'IA, tout en perfectionnant la rédaction de mes prompts.",
      utilite: "Savoir formuler des requêtes précises tout en comprenant les contraintes physiques du matériel est un atout clé pour mes études."
    },
    {
      id: 6, short: "12 oct.", label: "Évaluation & projet IA",
      dateLabel: "Lundi 12 octobre 2026",
      title: "Évaluation globale, optimisation système, projet IA et rédaction de prompts",
      summary: "Test sur l'optimisation d'un PC, projet de groupe sur le fonctionnement de l'IA et méthode Rôle + Contexte + Tâche + Format + Contraintes.",
      cats: ["materiel", "ia", "collab"],
      tags: ["Pâte thermique", "TRIM", "Deep Learning", "Prompt"],
      meta: { k: "Groupe (projet IA)", v: "Rayen Belkhouja, Yosri Ben Hriz et un troisième coéquipier" },
      theory: [
        { h: "Évaluation et optimisation matérielle et logicielle (sujet du test)", items: [
          "Maintenance physique : dépoussiérage, remplacement de la pâte thermique et gestion du flux d'air (airflow).",
          "Nettoyage logiciel : gestion du démarrage, suppression du cache, TRIM sur SSD, mise à jour des pilotes et allègement visuel."
        ] },
        { h: "Projet en groupe : le fonctionnement de l'IA", items: [
          "Machine Learning et Deep Learning : différence entre algorithmes fondés sur des règles et apprentissage automatique.",
          "Réseaux de neurones artificiels : algorithmes inspirés du cerveau humain, qui traitent l'information par couches.",
          "Processus d'entraînement : il faut de grandes quantités de données et des GPU pour ajuster les paramètres du modèle."
        ] },
        { h: "Les règles d'or d'un prompt efficace", items: [
          "Attribuer un rôle (Persona) : préciser le rôle exact de l'IA (ex. : « Agis en expert informatique »).",
          "Donner un contexte précis et une tâche claire, avec des verbes d'action directs (Rédige, Synthétise, Compare).",
          "Imposer un format de sortie et des contraintes : une structure (tableaux, listes) et des limites strictes."
        ] }
      ],
      practice: [
        "Passage du test d'évaluation : résolution, sous contrainte de temps, d'un sujet sur l'optimisation système et la formulation de prompts correctifs.",
        "Réalisation du projet de groupe avec Yosri Ben Hriz : structuration du fonctionnement théorique et pratique des modèles d'IA.",
        "Atelier de prompting : transformation de requêtes vagues en consignes structurées selon la méthode Rôle + Contexte + Tâche + Format + Contraintes."
      ],
      acquis: "Cette séance intensive m'a permis de valider mes compétences d'optimisation PC, de formaliser le fonctionnement de l'IA avec mon équipe et de maîtriser la rédaction de prompts précis sous pression.",
      utilite: "Maîtriser à la fois la gestion du matériel, la compréhension des algorithmes d'IA et l'ingénierie des consignes me garantit une excellente efficacité pour l'ensemble de mes travaux universitaires."
    },
    {
      id: 7, short: "2 nov.", label: "Réseaux & HTTPS",
      dateLabel: "Lundi 2 novembre 2026",
      title: "Typologie des réseaux informatiques (PAN, LAN, WAN) et protocoles web (HTTP/HTTPS)",
      summary: "Des réseaux personnels à Internet, et ce qui sépare un échange HTTP en clair d'un échange HTTPS chiffré.",
      cats: ["reseaux"],
      tags: ["PAN", "LAN", "WAN", "HTTPS", "SSL/TLS"],
      theory: [
        { h: "Classification et typologie des réseaux", items: [
          "PAN (Personal Area Network) : réseau personnel à très courte portée (Bluetooth).",
          "LAN (Local Area Network) : réseau local limité à un bâtiment ou un campus (Wi-Fi, Ethernet).",
          "WAN (Wide Area Network) : réseau mondial qui relie plusieurs LAN (Internet)."
        ] },
        { h: "Modèle client/serveur et sécurité web (HTTP contre HTTPS)", items: [
          "HTTP : transfert de données en texte clair, non sécurisé.",
          "HTTPS : transfert chiffré via SSL/TLS, qui garantit confidentialité, intégrité et authentification grâce à un certificat numérique."
        ] }
      ],
      practice: [
        "Identification des réseaux que j'utilise : le LAN de l'ISET'Com et le PAN Bluetooth.",
        "Inspection des certificats de sécurité et des URL HTTPS dans le navigateur web."
      ],
      acquis: "J'ai compris les échelles des réseaux informatiques et l'importance du chiffrement HTTPS pour protéger les données en ligne.",
      utilite: "Les réseaux et la sécurité web sont les bases essentielles de mon parcours à l'ISET'Com."
    },
    {
      id: 8, short: "4 nov.", label: "Conférence cybersécurité",
      dateLabel: "Mercredi 4 novembre 2026",
      title: "Séance spéciale : conférence à l'amphithéâtre sur la sécurité des données, les attaques et la cybersécurité",
      summary: "Phishing, ransomware, DDoS, logiciels crackés : les attaques majeures, et les réflexes pour s'en protéger.",
      cats: ["cyber"],
      tags: ["Phishing", "Ransomware", "DDoS", "2FA", "Règle 3-2-1"],
      meta: { k: "Lieu et intervenant", v: "Amphithéâtre de l'ISET'Com, conférence animée par un ancien diplômé de l'ISET'Com (son nom ne m'est pas resté en mémoire)" },
      theory: [
        { h: "Les principales attaques informatiques", items: [
          "Phishing (hameçonnage) : technique d'ingénierie sociale qui trompe l'utilisateur avec de faux e-mails ou sites frauduleux pour lui voler identifiants ou données sensibles.",
          "Ransomware (rançongiciel) : logiciel malveillant qui chiffre les données de la victime et exige une rançon contre la clé de déchiffrement.",
          "Attaque DDoS (Distributed Denial of Service) : un serveur ou un réseau est submergé par un flot massif de requêtes venues de machines piratées (botnets).",
          "Logiciels crackés (cracks/keygens) et hacking : risque d'infection par des trojans ou des stealers cachés dans des programmes non officiels."
        ] },
        { h: "Stratégies de sécurité et protection des données personnelles", items: [
          "Authentification renforcée (2FA / MFA) : double facteur obligatoire pour protéger les comptes contre le vol de mots de passe.",
          "Sauvegardes régulières (règle 3-2-1) : copie externe hors ligne des données, contre le chiffrement par un ransomware.",
          "Hygiène réseau et système : mises à jour de sécurité, pare-feu et vigilance accrue face aux liens suspects."
        ] }
      ],
      practice: [
        "Participation à la conférence interactive et échanges directs avec l'intervenant, diplômé de l'ISET'Com.",
        "Analyse de cas réels d'e-mails de phishing et démonstrations du mécanisme d'un ransomware et d'un déni de service (DDoS).",
        "Audit personnel : activation de l'authentification à deux facteurs (2FA) sur mes comptes institutionnels et vérification de mes règles de sauvegarde."
      ],
      acquis: "Je comprends mieux les cyberattaques courantes (phishing, ransomware, DDoS) et les mécanismes de protection qui sécurisent un environnement numérique.",
      utilite: "Adopter ces réflexes de sécurité est indispensable pour protéger mes travaux universitaires à l'ISET'Com et me préparer aux exigences professionnelles."
    },
    {
      id: 9, short: "9 nov.", label: "Rapport de stage",
      dateLabel: "Lundi 9 novembre 2026",
      title: "Méthodologie du rapport de stage, principes généraux et cadre légal",
      summary: "La structure d'un rapport de stage, ses règles de rédaction et la convention de stage tripartite.",
      cats: ["rapport"],
      tags: ["Plan", "Convention de stage", "Secret professionnel"],
      theory: [
        { h: "Structure et méthodologie du rapport de stage", items: [
          "Éléments constitutifs : page de garde, remerciements, sommaire, introduction, présentation de l'entreprise, développement des projets, conclusion et annexes.",
          "Règles de présentation : respect des normes typographiques (police, taille, numérotation, légendes).",
          "Qualité rédactionnelle : style concis, ton professionnel et rigueur technique."
        ] },
        { h: "Cadre légal et principes juridiques du stage", items: [
          "Convention de stage : document obligatoire à trois parties (étudiant, ISET'Com, entreprise) qui fixe les conditions et la durée.",
          "Droits et devoirs du stagiaire : respect du règlement intérieur, des horaires et du secret professionnel.",
          "Obligations de l'entreprise : encadrement par un tuteur, mise à disposition d'un matériel adapté et respect de la sécurité."
        ] }
      ],
      practice: [
        "Analyse des erreurs de rédaction courantes et étude d'une structure type de rapport académique.",
        "Exercice d'élaboration d'un plan détaillé pour un rapport de stage.",
        "Examen des clauses clés d'une convention de stage."
      ],
      acquis: "Je maîtrise la structure d'un rapport de stage et je comprends les responsabilités légales et professionnelles pendant un stage.",
      utilite: "Une préparation concrète à la recherche et à la réalisation de mes futurs stages à l'ISET'Com."
    },
    {
      id: 10, short: "16 nov.", label: "Normes Word",
      dateLabel: "Lundi 16 novembre 2026",
      title: "Normes typographiques et mise en forme professionnelle d'un rapport de stage sur Word",
      summary: "Polices, titres, justification, marges et légendes : la charte graphique d'un rapport, appliquée en TP sur Word.",
      cats: ["rapport"],
      tags: ["Word", "Styles de titres", "Justification", "Marges 2,5 cm"],
      theory: [
        { h: "Règles de mise en page et charte graphique sur Microsoft Word", items: [
          "Police et taille : une police sobre et lisible (ex. : Times New Roman en taille 12, ou Arial / Calibri en taille 11) pour le corps du texte.",
          "Hiérarchie des titres : styles Titre 1, Titre 2 et Titre 3 de tailles décroissantes et cohérentes, ce qui permet de générer le sommaire automatiquement.",
          "Alignement et espacement : justification obligatoire des paragraphes pour un rendu net, interligne aéré (1,15 ou 1,5) et marges normalisées (2,5 cm).",
          "Sobriété des couleurs : usage modéré et professionnel (noir pour le texte principal, une à deux couleurs sobres au maximum pour les titres, encadrés ou tableaux).",
          "Éléments visuels : numérotation automatique des pages, légendes standardisées sous les figures et au-dessus des tableaux."
        ] }
      ],
      practice: [
        "Travaux pratiques sur Microsoft Word : démarrage en classe d'un exercice de mise en forme d'un document brut selon les normes d'un rapport de stage professionnel (styles, justification, polices, couleurs et interlignes).",
        "Poursuite du travail : exercice amorcé en salle informatique, à finaliser à domicile pour la prochaine séance."
      ],
      acquis: "J'ai appris qu'au-delà du contenu technique, la qualité visuelle et le respect strict des règles typographiques sur Word sont déterminants pour la crédibilité d'un rapport de stage.",
      utilite: "Ces compétences bureautiques avancées me serviront directement pour la rédaction de mon rapport de stage d'initiation et de mon Projet de Fin d'Études (PFE) à l'ISET'Com."
    }
  ],

  skills: [
    { name: "Messagerie professionnelle", cat: "messagerie", ids: [1, 2, 3] },
    { name: "Filtrage anti-spam", cat: "messagerie", ids: [1] },
    { name: "Travail collaboratif", cat: "collab", ids: [3, 6] },
    { name: "Architecture matérielle", cat: "materiel", ids: [4, 5, 6] },
    { name: "Optimisation d'un PC", cat: "materiel", ids: [6] },
    { name: "Prompt engineering", cat: "ia", ids: [4, 5, 6] },
    { name: "Fonctionnement de l'IA", cat: "ia", ids: [6] },
    { name: "Réseaux et HTTPS", cat: "reseaux", ids: [7] },
    { name: "Cybersécurité", cat: "cyber", ids: [8] },
    { name: "Rapport de stage", cat: "rapport", ids: [9, 10] },
    { name: "Mise en forme sur Word", cat: "rapport", ids: [10] }
  ]
};

/* ==========================================================================
   APP — modules : thème, préloader, curseur, fond réseau, révélations,
   parallaxe, cartes (filtre + tilt 3D), modale, chronologie, compétences
   ========================================================================== */
(() => {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const pad = n => String(n).padStart(2, '0');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* stockage indisponible */ } }
  };

  root.classList.add('pre');

  /* ---------- Thème ---------- */
  const Theme = {
    init() {
      const saved = store.get('rb-theme');
      if (saved === 'dark' || saved === 'light') root.dataset.theme = saved;
      $('#themeBtn').addEventListener('click', () => {
        const next = this.current() === 'dark' ? 'light' : 'dark';
        root.dataset.theme = next;
        store.set('rb-theme', next);
        document.dispatchEvent(new Event('themechange'));
      });
      matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => document.dispatchEvent(new Event('themechange')));
    },
    current() {
      return root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    }
  };

  /* ---------- Préloader ---------- */
  const Preloader = {
    run(done) {
      const name = $('#plName');
      const words = DATA.owner.split(' ');
      let i = 0;
      name.setAttribute('aria-label', DATA.owner);
      name.innerHTML = words.map(w => '<span class="pw">' + [...w].map(ch => `<span class="pl" style="--i:${i++}">${esc(ch)}</span>`).join('') + '</span>').join('');
      const num = $('#plNum'), bar = $('#plBar'), pl = $('#preloader');
      const dur = reduce ? 1 : 1700;
      const t0 = performance.now();
      let finished = false;
      const finish = () => {
        if (finished) return;
        finished = true;
        pl.classList.add('done');
        root.classList.remove('pre');
        setTimeout(() => { pl.style.display = 'none'; }, 1100);
        done();
      };
      const tick = now => {
        const t = clamp((now - t0) / dur, 0, 1);
        const e = 1 - Math.pow(1 - t, 3);
        num.textContent = Math.round(e * 100);
        bar.style.transform = `scaleX(${e})`;
        if (t < 1) requestAnimationFrame(tick); else setTimeout(finish, 250);
      };
      requestAnimationFrame(tick);
      setTimeout(finish, 4000); // filet de sécurité
    }
  };

  /* ---------- Nom du hero : graisse variable réactive ---------- */
  const HeroName = {
    init() {
      const h = $('#heroName');
      h.setAttribute('aria-label', DATA.owner);
      h.innerHTML = DATA.owner.split(' ').map(w =>
        '<span class="ln" aria-hidden="true"><span class="ln-i">' + [...w].map(ch => `<span class="ltr">${esc(ch)}</span>`).join('') + '</span></span>'
      ).join('');
      if (!fine || reduce) return;
      const letters = $$('.ltr', h);
      let mx = -1e4, my = -1e4, queued = false;
      const update = () => {
        queued = false;
        const r = h.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        letters.forEach(l => {
          const b = l.getBoundingClientRect();
          const d = Math.hypot(mx - (b.left + b.width / 2), my - (b.top + b.height / 2));
          const t = clamp(1 - d / 280, 0, 1);
          l.style.fontVariationSettings = `"wght" ${Math.round(lerp(560, 840, t))}`;
        });
      };
      addEventListener('pointermove', e => {
        mx = e.clientX; my = e.clientY;
        if (!queued) { queued = true; requestAnimationFrame(update); }
      }, { passive: true });
    }
  };

  /* ---------- Curseur ---------- */
  const Cursor = {
    init() {
      if (!fine || reduce) return;
      root.classList.add('has-cursor');
      const ring = $('#curRing'), dot = $('#curDot'), label = $('.cur-label', ring);
      let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y;
      addEventListener('pointermove', e => {
        x = e.clientX; y = e.clientY;
        dot.style.transform = `translate3d(${x}px,${y}px,0)`;
        ring.classList.add('on'); dot.classList.add('on');
      }, { passive: true });
      root.addEventListener('mouseleave', () => { ring.classList.remove('on'); dot.classList.remove('on'); });
      const loop = () => {
        rx = lerp(rx, x, .17); ry = lerp(ry, y, .17);
        ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
        requestAnimationFrame(loop);
      };
      loop();
      document.addEventListener('pointerover', e => {
        const t = e.target.closest && e.target.closest('[data-cursor], a, button');
        if (!t) { ring.dataset.state = ''; label.textContent = ''; return; }
        ring.dataset.state = t.dataset.cursor || 'link';
        label.textContent = t.dataset.cursorLabel || '';
      });
    }
  };

  /* ---------- Éléments magnétiques ---------- */
  const Magnetic = {
    init() {
      if (!fine || reduce) return;
      $$('[data-magnetic]').forEach(el => {
        el.addEventListener('pointermove', e => {
          const r = el.getBoundingClientRect();
          const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
          el.style.transform = `translate(${dx * .28}px, ${dy * .38}px)`;
        });
        el.addEventListener('pointerleave', () => { el.style.transform = ''; });
      });
    }
  };

  /* ---------- Fond : réseau de particules ---------- */
  const Background = {
    init() {
      const c = $('#bg'), g = c.getContext('2d');
      let w = 0, h = 0, dpr = 1, pts = [], mx = -9999, my = -9999, rgb = [42, 60, 255], running = !reduce;
      const hex = v => {
        const m = /^#?([0-9a-f]{6})$/i.exec(v.trim());
        if (!m) return [42, 60, 255];
        const n = parseInt(m[1], 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      };
      const readColor = () => { rgb = hex(getComputedStyle(root).getPropertyValue('--accent')); if (!running) draw(); };
      const spawn = () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4, r: 1 + Math.random() * 1.6 });
      const resize = () => {
        dpr = Math.min(devicePixelRatio || 1, 2);
        w = innerWidth; h = innerHeight;
        c.width = w * dpr; c.height = h * dpr;
        g.setTransform(dpr, 0, 0, dpr, 0, 0);
        const n = clamp(Math.round(w * h / 15000), 28, 90);
        while (pts.length < n) pts.push(spawn());
        pts.length = n;
        if (!running) draw();
      };
      const col = a => `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${a})`;
      const draw = () => {
        g.clearRect(0, 0, w, h);
        for (let i = 0; i < pts.length; i++) {
          const p = pts[i];
          g.fillStyle = col(.55);
          g.beginPath(); g.arc(p.x, p.y, p.r, 0, 6.2832); g.fill();
          for (let j = i + 1; j < pts.length; j++) {
            const q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d2 = dx * dx + dy * dy;
            if (d2 < 16900) {
              g.strokeStyle = col((1 - Math.sqrt(d2) / 130) * .32);
              g.lineWidth = 1;
              g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(q.x, q.y); g.stroke();
            }
          }
          const mdx = p.x - mx, mdy = p.y - my, md = Math.hypot(mdx, mdy);
          if (md < 180) {
            g.strokeStyle = col((1 - md / 180) * .7);
            g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(mx, my); g.stroke();
          }
        }
      };
      const step = () => {
        for (const p of pts) {
          p.x += p.vx; p.y += p.vy;
          if (p.x < -10) p.x = w + 10; else if (p.x > w + 10) p.x = -10;
          if (p.y < -10) p.y = h + 10; else if (p.y > h + 10) p.y = -10;
          const dx = p.x - mx, dy = p.y - my, d = Math.hypot(dx, dy);
          if (d < 120 && d > 0) { p.x += dx / d * (120 - d) * .02; p.y += dy / d * (120 - d) * .02; }
        }
      };
      const loop = () => { if (running) { step(); draw(); requestAnimationFrame(loop); } };
      addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });
      addEventListener('pointerleave', () => { mx = my = -9999; });
      addEventListener('resize', resize);
      document.addEventListener('themechange', readColor);
      document.addEventListener('visibilitychange', () => {
        if (reduce) return;
        const was = running; running = !document.hidden;
        if (running && !was) loop();
      });
      resize(); readColor();
      if (running) loop(); else draw();
    }
  };

  /* ---------- Révélations au défilement ---------- */
  const Reveal = {
    split() {
      $$('[data-split]').forEach(el => {
        const text = el.textContent.trim();
        el.setAttribute('aria-label', text);
        el.innerHTML = text.split(/\s+/).map((w, i) => `<span class="w" aria-hidden="true"><span class="wi" style="--i:${i}">${esc(w)}</span></span>`).join(' ');
      });
    },
    init() {
      const targets = $$('[data-reveal], [data-split]');
      if (!('IntersectionObserver' in window)) return;
      root.classList.add('rv-on');
      const io = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (!e.isIntersecting) return;
          e.target.classList.add('in');
          io.unobserve(e.target);
          if (e.target.querySelector('[data-count]') || e.target.hasAttribute('data-count')) this.counters(e.target);
        });
      }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
      targets.forEach(t => io.observe(t));
      this.io = io;
    },
    observe(el) { if (this.io) this.io.observe(el); else el.classList.add('in'); },
    counters(scope) {
      $$('[data-count]', scope).forEach(el => {
        const to = +el.dataset.count;
        if (reduce) { el.textContent = to; return; }
        const t0 = performance.now();
        const tick = now => {
          const t = clamp((now - t0) / 1200, 0, 1);
          el.textContent = Math.round((1 - Math.pow(1 - t, 3)) * to);
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    }
  };

  /* ---------- Défilement : progression, parallaxe, en-tête, marquee ---------- */
  const Scroll = {
    init() {
      const bar = $('#progress'), hdr = $('#hdr'), tl = $('#tl'), mq = $('[data-marquee]');
      const par = $$('[data-parallax]');
      let ticking = false, last = scrollY, vel = 0, mqX = 0;
      const frame = () => {
        ticking = false;
        const y = scrollY, max = root.scrollHeight - innerHeight;
        bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
        hdr.classList.toggle('stuck', y > 20);
        if (!reduce) par.forEach(el => { el.style.transform = `translate3d(0, ${y * parseFloat(el.dataset.parallax)}px, 0)`; });
        const r = tl.getBoundingClientRect();
        tl.style.setProperty('--p', clamp((innerHeight * .65 - r.top) / r.height, 0, 1).toFixed(3));
        vel = lerp(vel, y - last, .2); last = y;
      };
      const request = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
      addEventListener('scroll', request, { passive: true });
      addEventListener('resize', request);
      frame();
      if (mq && !reduce) {
        const half = () => mq.scrollWidth / 2;
        mq.innerHTML += mq.innerHTML;
        const run = () => {
          mqX -= .5 + Math.abs(vel) * .15;
          const hw = half();
          if (hw && mqX <= -hw) mqX += hw;
          mq.style.transform = `translate3d(${mqX}px,0,0)`;
          vel *= .94;
          requestAnimationFrame(run);
        };
        run();
      }
    }
  };

  /* ---------- Navigation ---------- */
  const Nav = {
    init() {
      const btn = $('#menuBtn');
      const set = open => {
        root.classList.toggle('menu-open', open);
        btn.setAttribute('aria-expanded', open);
        btn.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
      };
      btn.addEventListener('click', () => set(!root.classList.contains('menu-open')));
      $$('#nav a').forEach(a => a.addEventListener('click', () => set(false)));
      addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
      const links = $$('#nav a');
      const map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
      const io = new IntersectionObserver(es => es.forEach(e => {
        const a = map.get(e.target.id);
        if (a && e.isIntersecting) { links.forEach(l => l.classList.remove('on')); a.classList.add('on'); }
      }), { rootMargin: '-45% 0px -50% 0px' });
      ['seances', 'chrono', 'competences'].forEach(id => { const s = document.getElementById(id); if (s) io.observe(s); });
    }
  };

  /* ---------- Cartes : rendu, filtre, tilt 3D ---------- */
  const Cards = {
    active: 'all',
    init() {
      this.grid = $('#grid'); this.count = $('#count');
      $('#filters').innerHTML = DATA.filters.map(f => `<button type="button" class="chip" data-f="${f.key}" aria-pressed="${f.key === 'all'}" data-cursor="link">${esc(f.label)}</button>`).join('');
      this.grid.innerHTML = DATA.sessions.map((s, i) => `
        <li class="card-li" data-cats="${s.cats.join(' ')}" data-reveal style="--d:${(i % 3) * .08}s">
          <button type="button" class="card" data-id="${s.id}" data-cursor="card" data-cursor-label="Ouvrir" aria-label="Ouvrir la séance ${s.id} : ${esc(s.title)}">
            <span class="card-glare" aria-hidden="true"></span>
            <span class="card-top"><span class="card-n" aria-hidden="true">S${pad(s.id)}</span><span class="card-date mono">${esc(s.dateLabel.replace(/^\S+\s/, ''))}</span></span>
            <h3>${esc(s.title)}</h3>
            <p>${esc(s.summary)}</p>
            <span class="card-tags">${s.tags.map(t => `<span>${esc(t)}</span>`).join('')}</span>
            <span class="card-go">Lire la séance <b aria-hidden="true">→</b></span>
          </button>
        </li>`).join('');
      $('#filters').addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) this.filter(b.dataset.f); });
      this.grid.addEventListener('click', e => { const c = e.target.closest('.card'); if (c) Modal.open(+c.dataset.id, c); });
      if (fine && !reduce) this.tilt();
      this.update(false);
    },
    filter(key, scroll) {
      if (key === this.active && !scroll) return;
      this.active = key;
      $$('.chip').forEach(c => c.setAttribute('aria-pressed', c.dataset.f === key));
      this.grid.classList.add('swap');
      setTimeout(() => { this.update(true); this.grid.classList.remove('swap'); }, reduce ? 0 : 200);
      if (scroll) document.getElementById('seances').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    },
    update() {
      let n = 0;
      $$('.card-li', this.grid).forEach(li => {
        const ok = this.active === 'all' || li.dataset.cats.split(' ').includes(this.active);
        li.hidden = !ok;
        if (ok) { n++; li.classList.add('in'); }
      });
      this.count.textContent = `${n} séance${n > 1 ? 's' : ''} affichée${n > 1 ? 's' : ''} sur ${DATA.sessions.length}`;
    },
    tilt() {
      $$('.card', this.grid).forEach(card => {
        card.addEventListener('pointermove', e => {
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
          card.classList.add('tilting');
          card.style.setProperty('--ry', ((px - .5) * 12).toFixed(2) + 'deg');
          card.style.setProperty('--rx', ((.5 - py) * 10).toFixed(2) + 'deg');
          card.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
          card.style.setProperty('--my', (py * 100).toFixed(1) + '%');
        });
        card.addEventListener('pointerleave', () => {
          card.classList.remove('tilting');
          card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg');
        });
      });
    }
  };

  /* ---------- Modale détaillée ---------- */
  const Modal = {
    el: null, panel: null, id: null, from: null,
    init() {
      this.el = $('#modal'); this.panel = $('#modalPanel');
      this.el.addEventListener('click', e => { if (e.target.closest('[data-close]')) this.close(); });
      this.panel.addEventListener('click', e => {
        const n = e.target.closest('[data-go]');
        if (n && !n.disabled) { this.render(+n.dataset.go); this.panel.scrollTo({ top: 0, behavior: 'auto' }); this.panel.focus(); }
      });
      addEventListener('keydown', e => {
        if (this.el.hidden) return;
        if (e.key === 'Escape') this.close();
        else if (e.key === 'ArrowRight' && this.id < DATA.sessions.length) this.render(this.id + 1);
        else if (e.key === 'ArrowLeft' && this.id > 1) this.render(this.id - 1);
        else if (e.key === 'Tab') this.trap(e);
      });
    },
    trap(e) {
      const f = $$('button:not(:disabled), [href], [tabindex="0"]', this.panel);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === this.panel)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    },
    render(id) {
      const s = DATA.sessions.find(x => x.id === id); this.id = id;
      this.panel.innerHTML = `
        <div class="m-bar">
          <div class="m-nav">
            <button type="button" class="m-btn" data-go="${id - 1}" ${id === 1 ? 'disabled' : ''} aria-label="Séance précédente">← Précédente</button>
            <button type="button" class="m-btn" data-go="${id + 1}" ${id === DATA.sessions.length ? 'disabled' : ''} aria-label="Séance suivante">Suivante →</button>
          </div>
          <button type="button" class="m-btn m-close" data-close data-cursor="close" data-cursor-label="Fermer">Fermer ✕</button>
        </div>
        <div class="m-num" aria-hidden="true">S${pad(s.id)}</div>
        <p class="m-date mono">Séance ${s.id} · ${esc(s.dateLabel)}</p>
        <h3 class="m-title" id="mTitle">${esc(s.title)}</h3>
        ${s.meta ? `<p class="m-meta"><b>${esc(s.meta.k)} :</b> ${esc(s.meta.v)}</p>` : ''}
        <div class="m-tags">${s.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>
        <section class="m-sec"><h4>1 · Ce que j'ai compris</h4>
          ${s.theory.map(b => `<div class="m-blk"><h5>${esc(b.h)}</h5>${b.p ? `<p>${esc(b.p)}</p>` : ''}${b.items ? `<ul>${b.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>` : ''}</div>`).join('')}
        </section>
        <section class="m-sec"><h4>2 · Ce que j'ai fait</h4>
          <ul class="m-prac">${s.practice.map(i => `<li>${esc(i)}</li>`).join('')}</ul>
        </section>
        <section class="m-sec"><h4>3 · Bilan personnel</h4>
          <div class="m-bilan"><div><b>Acquis</b><p>${esc(s.acquis)}</p></div><div><b>Utilité</b><p>${esc(s.utilite)}</p></div></div>
        </section>`;
    },
    open(id, from) {
      this.from = from || document.activeElement;
      this.render(id);
      this.el.hidden = false;
      root.classList.add('modal-open');
      requestAnimationFrame(() => requestAnimationFrame(() => { this.el.classList.add('open'); this.panel.focus(); }));
    },
    close() {
      if (this.el.hidden) return;
      this.el.classList.remove('open');
      root.classList.remove('modal-open');
      setTimeout(() => { this.el.hidden = true; }, reduce ? 0 : 600);
      if (this.from && this.from.focus) this.from.focus({ preventScroll: true });
    }
  };

  /* ---------- Chronologie ---------- */
  const Timeline = {
    init() {
      const tl = $('#tl');
      tl.insertAdjacentHTML('beforeend', DATA.sessions.map((s, i) => `
        <li data-reveal style="--d:${i * .05}s">
          <button type="button" class="tl-node" data-id="${s.id}" data-cursor="link" aria-label="Ouvrir la séance ${s.id} : ${esc(s.label)}">
            <span class="tl-dot" aria-hidden="true"></span>
            <span class="tl-d mono">${esc(s.short)}</span>
            <span class="tl-t">${esc(s.label)}</span>
            <span class="tl-n">S${pad(s.id)}</span>
          </button>
        </li>`).join(''));
      tl.addEventListener('click', e => { const n = e.target.closest('.tl-node'); if (n) Modal.open(+n.dataset.id, n); });
    }
  };

  /* ---------- Compétences ---------- */
  const Skills = {
    init() {
      const ul = $('#skills');
      ul.innerHTML = DATA.skills.map((k, i) => `
        <li data-reveal style="--d:${i * .04}s">
          <button type="button" class="skill" data-cat="${k.cat}" data-ids="${k.ids.join(',')}" data-cursor="link">${esc(k.name)}<small>${k.ids.length} séance${k.ids.length > 1 ? 's' : ''}</small></button>
        </li>`).join('');
      const mark = (ids, on) => $$('.tl-node').forEach(n => n.classList.toggle('hl', on && ids.includes(+n.dataset.id)));
      ul.addEventListener('pointerover', e => { const b = e.target.closest('.skill'); if (b) mark(b.dataset.ids.split(',').map(Number), true); });
      ul.addEventListener('pointerout', () => mark([], false));
      ul.addEventListener('focusin', e => { const b = e.target.closest('.skill'); if (b) mark(b.dataset.ids.split(',').map(Number), true); });
      ul.addEventListener('focusout', () => mark([], false));
      ul.addEventListener('click', e => { const b = e.target.closest('.skill'); if (b) Cards.filter(b.dataset.cat, true); });
    }
  };

  /* ---------- Démarrage ---------- */
  Theme.init();
  HeroName.init();
  Reveal.split();
  Cards.init();
  Timeline.init();
  Skills.init();
  Modal.init();
  Cursor.init();
  Magnetic.init();
  Background.init();
  Scroll.init();
  Nav.init();
  Preloader.run(() => Reveal.init());
})();
