// Module Anglais (Junia) : préparation au TOEIC Listening and Reading, à partir du niveau A1.
// Contenu rédigé par Claude. Statut : à vérifier.

const LEG = [{ c: "r", x: "règle / définition" }, { c: "g", x: "introduction" }, { c: "b", x: "explication" }, { c: "o", x: "mot anglais à retenir" }];
const pick = (a) => a[Math.floor(Math.random() * a.length)];

export const TOEIC_INFO = {
  objectif: 785,
  lignes: [
    "Score de 10 à 990 points : Listening (écoute) sur 495 et Reading (lecture) sur 495.",
    "Objectif : **785 points**, le niveau B2 exigé pour le diplôme d'ingénieur (CTI). Il faut aussi viser au moins 400 en Listening et 385 en Reading.",
    "200 questions en 2 heures : 100 en écoute (parties 1 à 4, environ 45 min) et 100 en lecture (parties 5 à 7, 75 min).",
    "Partie 1 : photos. Partie 2 : question → réponse. Parties 3 et 4 : conversations et annonces. Partie 5 : phrases à compléter. Partie 6 : textes à compléter. Partie 7 : compréhension de documents.",
  ],
};

export const toeicChapters = [
  {
    id: "toeic-present-simple", module: "toeic", matiere: "Anglais", titre: "Grammaire : le present simple", niveauCECRL: "A1", statut: "a_verifier", legende: LEG,
    intro: [
      { t: "intro", x: "Le present simple sert à parler des **habitudes**, des **vérités générales** et des **horaires** (« le train part à 8 h »). C'est le temps le plus fréquent dans les e-mails et les annonces du TOEIC." },
      { t: "intro", x: "Au TOEIC, la partie 5 piège souvent sur le **-s** de la 3e personne et sur **do / does**." },
    ],
    notions: [
      { id: "affirmatif", titre: "Forme affirmative : le -s de he / she / it", cartes: [[
        { t: "def", x: "[r]Au present simple, on ajoute -s au verbe avec he, she, it (et un nom singulier).[/r] Avec I, you, we, they : verbe sans -s." },
        { t: "cases", items: ["I [o]work[/o]", "you [o]work[/o]", "he [o]works[/o]", "she [o]works[/o]", "the manager [o]works[/o]", "they [o]work[/o]"] },
        { t: "expl", x: "Cas particuliers : verbe en -s, -sh, -ch, -x, -o → **-es** (she watches, he goes). Consonne + y → **-ies** (she studies). Et **have → has**." },
        { t: "formule", x: "The office [o]opens[/o] at 9 a.m. = Le bureau ouvre à 9 h." },
      ]], minitest: [
        { id: "aff1", type: "qcm", niveau: "revision", variants: [
          { enonce: "Ms. Lopez ___ the reports every Monday.", options: ["checks", "check", "checking", "is check"], correct: 0, explication: "« Ms. Lopez » = she → verbe + s : checks.", pourquoi: { 1: "Il manque le -s de la 3e personne." } },
          { enonce: "Our team ___ lunch at noon.", options: ["has", "have", "haves", "having"], correct: 0, explication: "« Our team » est un nom singulier (= it) : have devient has." },
          { enonce: "The train ___ at 7:45 every morning.", options: ["leaves", "leave", "leaving", "are leaving"], correct: 0, explication: "Horaire régulier + sujet singulier : leaves." },
          { enonce: "She ___ economics at university.", options: ["studies", "studys", "study", "studing"], correct: 0, explication: "Consonne + y → -ies : studies." },
        ] },
        { id: "aff2", type: "vf", niveau: "revision", variants: [
          { enonce: "« They works in Paris. » est correct.", reponse: false, explication: "They → pas de -s : They work in Paris." },
          { enonce: "« He goes to the office by bus. » est correct.", reponse: true, explication: "go → goes avec he." },
        ] },
      ] },
      { id: "negatif", titre: "Négation et question : do / does", cartes: [[
        { t: "def", x: "[r]Négation : don't / doesn't + verbe SANS -s. Question : Do / Does + sujet + verbe SANS -s.[/r]" },
        { t: "cases", items: ["I [o]don't work[/o]", "she [o]doesn't work[/o]", "[o]Do[/o] you work?", "[o]Does[/o] he work?"] },
        { t: "expl", x: "Le -s passe sur « does » : on n'écrit jamais « doesn't works » ni « Does she works? »." },
      ]], minitest: [
        { id: "neg1", type: "qcm", niveau: "revision", variants: [
          { enonce: "Mr. Kim ___ work on Fridays.", options: ["doesn't", "don't", "isn't", "not"], correct: 0, explication: "Mr. Kim = he → doesn't." },
          { enonce: "___ the store open on Sundays?", options: ["Does", "Do", "Is it", "Are"], correct: 0, explication: "« the store » est singulier → Does … open ?" },
          { enonce: "The clients ___ like the new design.", options: ["don't", "doesn't", "aren't", "not"], correct: 0, explication: "« the clients » = they → don't." },
        ] },
        { id: "neg2", type: "completer", niveau: "revision", variants: [
          { enonce: "Does she ___ the meeting room on Mondays?", choix: ["book", "books", "booking"], correct: 0, explication: "Après does, le verbe n'a pas de -s." },
          { enonce: "He doesn't ___ overtime.", choix: ["work", "works", "worked"], correct: 0, explication: "Après doesn't, verbe sans -s." },
        ] },
      ] },
      { id: "frequence", titre: "Adverbes de fréquence", cartes: [[
        { t: "def", x: "[r]Les adverbes de fréquence se placent AVANT le verbe, mais APRÈS be.[/r]" },
        { t: "cases", items: ["always = toujours", "usually = d'habitude", "often = souvent", "sometimes = parfois", "rarely = rarement", "never = jamais"] },
        { t: "formule", x: "She [o]usually[/o] arrives early. — He is [o]always[/o] on time." },
      ]], minitest: [
        { id: "fr1", type: "qcm", niveau: "revision", variants: [
          { enonce: "Choisis la phrase correcte.", options: ["She often travels for work.", "She travels often for work always.", "Often she travel for work.", "She is often travel for work."], correct: 0, explication: "Adverbe avant le verbe, et travel + s avec she." },
          { enonce: "Choisis la phrase correcte.", options: ["He is never late.", "He never is late.", "He is late never.", "He never late."], correct: 0, explication: "Avec be, l'adverbe se place après : is never." },
        ] },
        { id: "fr2", type: "relier", niveau: "revision", variants: [{ enonce: "Relie chaque adverbe à sa traduction.", paires: [["always", "toujours"], ["rarely", "rarement"], ["sometimes", "parfois"], ["never", "jamais"]] }] },
      ] },
    ],
    exercices: [
      { titre: "Exercice — Corrige l'e-mail", enonce: [{ t: "texte", x: "Trouve les 3 erreurs : « Dear Mr. Smith, our company produce office furniture. Our sales team visit clients every week. Do your company needs new chairs? »" }],
        corrige: [{ t: "liste", items: ["our company **produces** (sujet singulier)", "our sales team **visits** (team = singulier)", "**Does** your company **need** (does + verbe sans -s)"] }] },
    ],
    testFinal: [
      { id: "tf1", type: "qcm", niveau: "comprehension", variants: [
        { enonce: "Each employee ___ a badge to enter the building.", options: ["needs", "need", "are needing", "needing"], correct: 0, explication: "« Each employee » est singulier → needs. Piège : on pense au pluriel." },
        { enonce: "Neither the manager nor her assistant ___ French.", options: ["speaks", "speak", "speaking", "are speaking"], correct: 0, explication: "Avec neither … nor, le verbe s'accorde avec le nom le plus proche (her assistant, singulier)." },
        { enonce: "The number of applicants ___ every year.", options: ["increases", "increase", "are increasing", "increasing"], correct: 0, explication: "Le sujet est « the number » (singulier), pas « applicants »." },
      ] },
      { id: "tf2", type: "qcm", niveau: "comprehension", variants: [
        { enonce: "How often ___ the technician inspect the machines?", options: ["does", "do", "is", "has"], correct: 0, explication: "« the technician » singulier → does." },
        { enonce: "The new software ___ require any installation.", options: ["doesn't", "don't", "isn't", "not"], correct: 0, explication: "software (indénombrable, singulier) → doesn't." },
      ] },
      { id: "tf3", type: "vf", niveau: "comprehension", variants: [
        { enonce: "« The staff always arrive on time » : avec staff (le personnel), l'anglais accepte aussi le pluriel.", reponse: true, explication: "Staff peut être suivi d'un verbe au pluriel (surtout en anglais britannique)." },
        { enonce: "« She doesn't goes to the meeting » est correct.", reponse: false, explication: "Après doesn't, le verbe reste sans -s : She doesn't go." },
      ] },
      { id: "tf4", type: "completer", niveau: "comprehension", variants: [
        { enonce: "The conference room ___ available until 3 p.m.", choix: ["is", "are", "be", "does"], correct: 0, explication: "Be au present simple avec un sujet singulier : is." },
        { enonce: "Our flights usually ___ on schedule.", choix: ["depart", "departs", "departing", "does depart"], correct: 0, explication: "« Our flights » = they → depart." },
      ] },
    ],
  },
  {
    id: "toeic-vocab-bureau", module: "toeic", matiere: "Anglais", titre: "Vocabulaire : le bureau et les réunions", niveauCECRL: "A1–A2", statut: "a_verifier", legende: LEG,
    intro: [
      { t: "intro", x: "Le TOEIC parle de la vie au travail de tous les jours : bureau, réunions, e-mails, factures. Il ne demande pas de vocabulaire technique. Connaître ces mots de base, c'est déjà comprendre une bonne partie des documents." },
    ],
    notions: [
      { id: "noms", titre: "Les noms à connaître", cartes: [[
        { t: "cases", items: ["[o]meeting[/o] = réunion", "[o]schedule[/o] = planning, horaire", "[o]deadline[/o] = date limite", "[o]invoice[/o] = facture", "[o]supplier[/o] = fournisseur", "[o]staff[/o] = personnel", "[o]department[/o] = service", "[o]branch[/o] = agence, succursale", "[o]receipt[/o] = reçu, ticket de caisse", "[o]agenda[/o] = ordre du jour"] },
        { t: "expl", x: "Faux ami : **agenda** = ordre du jour d'une réunion, pas un carnet (un carnet = a diary / a planner)." },
      ]], minitest: [
        { id: "n1", type: "relier", niveau: "revision", variants: [
          { enonce: "Relie chaque mot à sa traduction.", paires: [["invoice", "facture"], ["deadline", "date limite"], ["supplier", "fournisseur"], ["schedule", "planning"]] },
          { enonce: "Relie chaque mot à sa traduction.", paires: [["receipt", "reçu"], ["branch", "agence"], ["staff", "personnel"], ["agenda", "ordre du jour"]] },
        ] },
        { id: "n2", type: "qcm", niveau: "revision", variants: [
          { enonce: "« Please send the ___ for the 20 chairs we delivered. » — Quel mot convient ?", options: ["invoice", "agenda", "branch", "staff"], correct: 0, explication: "On envoie une facture (invoice) après une livraison." },
          { enonce: "« The ___ for the report is Friday at 5 p.m. »", options: ["deadline", "receipt", "supplier", "meeting"], correct: 0, explication: "Une date limite = deadline." },
        ] },
      ] },
      { id: "verbes", titre: "Les verbes du travail", cartes: [[
        { t: "cases", items: ["[o]to attend[/o] a meeting = assister à", "[o]to submit[/o] = remettre, soumettre", "[o]to postpone[/o] = reporter", "[o]to cancel[/o] = annuler", "[o]to hire[/o] = embaucher", "[o]to apply for[/o] = postuler à", "[o]to book[/o] = réserver", "[o]to ship[/o] = expédier"] },
        { t: "expl", x: "Faux ami : **to attend** = assister à (pas « attendre », qui se dit to wait for)." },
      ]], minitest: [
        { id: "v1", type: "qcm", niveau: "revision", variants: [
          { enonce: "« The meeting has been ___ until next Tuesday. » (= reportée)", options: ["postponed", "attended", "hired", "shipped"], correct: 0, explication: "Reporter = to postpone." },
          { enonce: "« All managers must ___ the training session. » (= y assister)", options: ["attend", "wait", "apply", "cancel"], correct: 0, explication: "Assister à = to attend.", pourquoi: { 1: "To wait = attendre : faux ami classique." } },
        ] },
        { id: "v2", type: "vf", niveau: "revision", variants: [
          { enonce: "« to hire » veut dire licencier.", reponse: false, explication: "To hire = embaucher. Licencier = to fire / to lay off." },
          { enonce: "« to book a room » veut dire réserver une salle.", reponse: true, explication: "To book = réserver." },
        ] },
      ] },
      { id: "faux-amis", titre: "Les faux amis qui piègent", cartes: [[
        { t: "def", x: "[r]Un faux ami ressemble à un mot français mais n'a pas le même sens.[/r]" },
        { t: "cases", items: ["[o]actually[/o] = en fait", "[o]eventually[/o] = finalement", "[o]library[/o] = bibliothèque", "[o]to attend[/o] = assister à", "[o]sensible[/o] = raisonnable", "[o]currently[/o] = actuellement"] },
        { t: "expl", x: "« Actuellement » se dit **currently**, pas actually." },
      ]], minitest: [
        { id: "fa1", type: "qcm", niveau: "revision", variants: [
          { enonce: "Comment dit-on « actuellement » ?", options: ["currently", "actually", "eventually", "really"], correct: 0, explication: "Actually = en fait ; actuellement = currently." },
          { enonce: "Que veut dire « eventually » ?", options: ["finalement", "éventuellement", "en fait", "souvent"], correct: 0, explication: "Eventually = finalement, à la fin. Éventuellement = possibly." },
        ] },
      ] },
    ],
    exercices: [
      { titre: "Exercice — Lis l'annonce", enonce: [{ t: "texte", x: "« Due to the director's trip, the staff meeting scheduled for Monday has been postponed to Thursday. Please submit your reports before Wednesday. »\n1) Quand a lieu la réunion ? 2) Que faut-il faire avant mercredi ?" }],
        corrige: [{ t: "liste", items: ["1) Jeudi (postponed to Thursday = reportée à jeudi).", "2) Remettre son rapport (submit your reports)."] }] },
    ],
    testFinal: [
      { id: "vt1", type: "qcm", niveau: "comprehension", variants: [
        { enonce: "« Ms. Chen will ___ the conference in Berlin as a speaker. »", options: ["attend", "wait", "assist", "postpone her"], correct: 0, explication: "Assister/participer à = attend.", pourquoi: { 2: "To assist = aider : autre faux ami." } },
        { enonce: "« Could you send me a ___ for my hotel payment? »", options: ["receipt", "recipe", "deadline", "branch"], correct: 0, explication: "Un reçu = receipt. Recipe = recette de cuisine (piège de son proche)." },
      ] },
      { id: "vt2", type: "qcm", niveau: "comprehension", variants: [
        { enonce: "Écoute la question et choisis la meilleure réponse.", audio: "When is the deadline for the budget report?", options: ["By Friday afternoon.", "In the conference room.", "Mr. Davis wrote it.", "Yes, it's a good report."], correct: 0, explication: "When → une réponse de temps : By Friday afternoon." },
        { enonce: "Écoute la question et choisis la meilleure réponse.", audio: "Who is going to attend the training session?", options: ["All the new employees.", "At ten o'clock.", "In Building B.", "It was very useful."], correct: 0, explication: "Who → une personne : All the new employees." },
      ] },
      { id: "vt3", type: "vf", niveau: "comprehension", variants: [
        { enonce: "« The library is closed » veut dire que la librairie est fermée.", reponse: false, explication: "Library = bibliothèque. Librairie = bookstore." },
        { enonce: "« Eventually, the client signed the contract » = Finalement, le client a signé le contrat.", reponse: true, explication: "Eventually = finalement." },
      ] },
    ],
  },
  {
    id: "toeic-ecoute-1-2", module: "toeic", matiere: "Anglais", titre: "Écoute : parties 1 et 2", niveauCECRL: "A1–A2", statut: "a_verifier", legende: LEG,
    intro: [
      { t: "intro", x: "Les parties 1 et 2 sont les plus accessibles du TOEIC : ce sont les points à aller chercher en premier. Ici, chaque question se joue avec le bouton « Écouter » (voix de synthèse de ton appareil)." },
    ],
    notions: [
      { id: "photos", titre: "Partie 1 : décrire une photo", cartes: [[
        { t: "def", x: "[r]On décrit ce qu'on voit au moment de la photo avec le present continuous : is / are + verbe-ing.[/r]" },
        { t: "cases", items: ["He [o]is typing[/o] on a keyboard.", "They [o]are shaking hands[/o].", "She [o]is pouring[/o] coffee.", "Some boxes [o]are stacked[/o] on the floor."] },
        { t: "expl", x: "Piège : une phrase avec un mot qu'on voit sur la photo, mais une action fausse. Vérifie le **verbe**, pas seulement les objets." },
      ]], minitest: [
        { id: "ph1", type: "qcm", niveau: "revision", variants: [
          { enonce: "Photo : une femme assise qui lit un document. Écoute et choisis la phrase vraie.", audio: "A. She is reading a document. B. She is printing a document. C. She is standing by the door.", options: ["A", "B", "C"], correct: 0, explication: "Elle lit (reading). B a le bon objet mais une mauvaise action." },
          { enonce: "Photo : deux hommes qui se serrent la main. Écoute et choisis la phrase vraie.", audio: "A. They are shaking hands. B. They are washing their hands. C. They are sitting at a desk.", options: ["A", "B", "C"], correct: 0, explication: "To shake hands = se serrer la main. B est un piège de mot (hands)." },
        ] },
      ] },
      { id: "questions", titre: "Partie 2 : le mot interrogatif décide", cartes: [[
        { t: "def", x: "[r]Écoute surtout le PREMIER mot de la question : il dit quel type de réponse est attendu.[/r]" },
        { t: "cases", items: ["Where → un lieu", "When → un moment", "Who → une personne", "Why → une raison (because…)", "How long → une durée", "How much → un prix, une quantité"] },
        { t: "expl", x: "Piège : une réponse qui répète un mot de la question, ou qui contient un mot au son proche (copy / coffee)." },
      ]], minitest: [
        { id: "q1", type: "qcm", niveau: "revision", gen: () => ({ enonce: "Écoute la question et choisis la meilleure réponse.", ...pick([
          { audio: "Where is the marketing department?", options: ["On the third floor.", "Next Monday.", "Ms. Taylor."], correct: 0, explication: "Where → un lieu." },
          { audio: "When does the store close?", options: ["At nine p.m.", "Near the station.", "Because it's late."], correct: 0, explication: "When → un moment." },
          { audio: "Why was the flight delayed?", options: ["Because of the storm.", "Gate twelve.", "Two hours ago."], correct: 0, explication: "Why → une raison (because)." },
          { audio: "How much does the printer cost?", options: ["About two hundred dollars.", "It prints very fast.", "In the copy room."], correct: 0, explication: "How much → un prix." },
        ]) }) },
        { id: "q2", type: "relier", niveau: "revision", variants: [{ enonce: "Relie chaque mot interrogatif au type de réponse.", paires: [["Where", "un lieu"], ["When", "un moment"], ["Who", "une personne"], ["Why", "une raison"]] }] },
      ] },
    ],
    exercices: [
      { titre: "Exercice — Repère le piège", enonce: [{ t: "texte", x: "Question : « Did you make copies of the agenda? » Réponses : A. « Yes, they're on your desk. » B. « I'd like a coffee, please. » C. « The agenda is long. »\nLaquelle est correcte ? Quels sont les pièges ?" }],
        corrige: [{ t: "liste", items: ["A est correcte : elle répond à la question (oui + où sont les copies).", "B : piège de son proche (copies / coffee).", "C : piège de répétition (agenda) sans répondre."] }] },
    ],
    testFinal: [
      { id: "et1", type: "qcm", niveau: "comprehension", variants: [
        { enonce: "Écoute et choisis la meilleure réponse.", audio: "Would you like me to book a table for the client dinner?", options: ["Yes, for six people, please.", "The book is on the table.", "She had dinner yesterday."], correct: 0, explication: "Proposition (Would you like me to…) → accepter ou refuser. B est un piège (book, table)." },
        { enonce: "Écoute et choisis la meilleure réponse.", audio: "Isn't the new printer working yet?", options: ["No, the technician is coming tomorrow.", "He works in sales.", "Print two copies."], correct: 0, explication: "Question négative : on répond sur le fond (il ne marche pas encore)." },
        { enonce: "Écoute et choisis la meilleure réponse.", audio: "Should we take a taxi or walk to the hotel?", options: ["It's only five minutes on foot.", "Yes, we should.", "The hotel has a pool."], correct: 0, explication: "Question à choix (or) : « Yes » ne répond pas. On choisit une option, ici marcher." },
      ] },
      { id: "et2", type: "qcm", niveau: "comprehension", variants: [
        { enonce: "Photo : un homme qui range des boîtes sur une étagère. Écoute.", audio: "A. He is putting boxes on a shelf. B. He is opening a box. C. The shelves are empty.", options: ["A", "B", "C"], correct: 0, explication: "To put on a shelf = poser sur une étagère." },
        { enonce: "Photo : des gens assis autour d'une table en réunion. Écoute.", audio: "A. People are seated around a table. B. People are leaving the room. C. A man is cleaning the table.", options: ["A", "B", "C"], correct: 0, explication: "Seated = assis." },
      ] },
    ],
  },
];

// Test de niveau de départ : 15 questions de difficulté croissante. Estimation indicative, pas un vrai score TOEIC.
export const niveauTest = [
  { id: "n-1", type: "qcm", variants: [{ enonce: "She ___ in an office.", options: ["works", "work", "working"], correct: 0 }] },
  { id: "n-2", type: "qcm", variants: [{ enonce: "« Meeting » veut dire :", options: ["réunion", "repas", "rencontre amoureuse"], correct: 0 }] },
  { id: "n-3", type: "qcm", variants: [{ enonce: "___ you speak English?", options: ["Do", "Does", "Are"], correct: 0 }] },
  { id: "n-4", type: "qcm", variants: [{ enonce: "Écoute.", audio: "Where is the meeting room?", options: ["On the second floor.", "At three o'clock.", "Mr. Brown."], correct: 0 }] },
  { id: "n-5", type: "qcm", variants: [{ enonce: "I ___ to London last year.", options: ["went", "go", "have gone"], correct: 0 }] },
  { id: "n-6", type: "qcm", variants: [{ enonce: "« To attend a meeting » veut dire :", options: ["assister à une réunion", "attendre une réunion", "annuler une réunion"], correct: 0 }] },
  { id: "n-7", type: "qcm", variants: [{ enonce: "The report must be finished ___ Friday.", options: ["by", "until", "since"], correct: 0 }] },
  { id: "n-8", type: "qcm", variants: [{ enonce: "Écoute.", audio: "Why did the manager call you?", options: ["To change the schedule.", "Yes, she did.", "At the front desk."], correct: 0 }] },
  { id: "n-9", type: "qcm", variants: [{ enonce: "We look forward to ___ from you.", options: ["hearing", "hear", "heard"], correct: 0 }] },
  { id: "n-10", type: "qcm", variants: [{ enonce: "She has worked here ___ 2019.", options: ["since", "for", "during"], correct: 0 }] },
  { id: "n-11", type: "qcm", variants: [{ enonce: "The new policy will be ___ next month.", options: ["implemented", "implementing", "implement"], correct: 0 }] },
  { id: "n-12", type: "qcm", variants: [{ enonce: "Écoute.", audio: "Haven't you sent the invoice to the supplier yet?", options: ["I'll do it this afternoon.", "Yes, it's a big supplier.", "The voice was clear."], correct: 0 }] },
  { id: "n-13", type: "qcm", variants: [{ enonce: "The candidates were asked to submit their applications ___ the end of the month.", options: ["no later than", "no sooner than", "as late as"], correct: 0 }] },
  { id: "n-14", type: "qcm", variants: [{ enonce: "Had the shipment arrived on time, we ___ the order.", options: ["would not have cancelled", "will not cancel", "did not cancel"], correct: 0 }] },
  { id: "n-15", type: "qcm", variants: [{ enonce: "The board's decision was ___ by the unexpected drop in sales.", options: ["prompted", "promoted", "proceeded"], correct: 0 }] },
];

export function niveauEstime(score) {
  if (score <= 4) return { cecrl: "A1", toeic: "moins de 225 points environ" };
  if (score <= 7) return { cecrl: "A2", toeic: "environ 225 à 545 points" };
  if (score <= 11) return { cecrl: "B1", toeic: "environ 550 à 780 points" };
  if (score <= 13) return { cecrl: "B2", toeic: "environ 785 à 940 points" };
  return { cecrl: "B2+ / C1", toeic: "945 points ou plus" };
}
