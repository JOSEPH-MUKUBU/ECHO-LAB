/**
 * ECHO-LAB - Foley Sound Database
 * Comprehensive mapping of scene concepts to everyday objects and actions
 */
export const foleyDatabase = [
  // ===== ICE & FROZEN =====
  { id: 1, soundName: "Glace qui craque", emoji: "🧊", category: "glace", objectName: "Verre en cristal", action: "Tapoter très légèrement le bord d'un verre en cristal avec un ongle pour reproduire le son de fissure de glace", sceneKeywords: ["glace", "ice", "fissure", "craque", "craquement", "gel", "givre", "frozen", "cristal", "froid", "verglas", "crack"], difficulty: 2, realism: 8 },
  { id: 2, soundName: "Marche sur neige", emoji: "❄️", category: "glace", objectName: "Fécule de maïs (Maïzena)", action: "Presser un sachet de fécule de maïs entre les mains de manière rythmique pour imiter des pas dans la neige fraîche", sceneKeywords: ["neige", "snow", "marche", "pas", "winter", "hiver", "poudreuse", "marcher", "pied"], difficulty: 1, realism: 9 },
  { id: 3, soundName: "Glace qui se brise", emoji: "💎", category: "glace", objectName: "Cellophane / Film plastique", action: "Froisser du cellophane rigide ou du film alimentaire près du micro pour le son de glace qui éclate et se fragmente", sceneKeywords: ["glace", "brise", "casse", "éclate", "fragment", "briser", "shatter", "ice", "break"], difficulty: 2, realism: 7 },
  { id: 4, soundName: "Lac gelé qui craque", emoji: "🏔️", category: "glace", objectName: "Plaque de métal fine", action: "Faire vibrer une fine plaque de métal ou de tôle pour créer des résonances profondes de glace sous pression", sceneKeywords: ["lac", "gelé", "glace", "épaisse", "profond", "pression", "craque", "frozen", "lake"], difficulty: 3, realism: 8 },

  // ===== DOORS & WOOD =====
  { id: 5, soundName: "Porte qui grince", emoji: "🚪", category: "portes", objectName: "Bouchon de liège", action: "Frotter un bouchon de liège humide contre une bouteille en verre pour reproduire le grincement d'une vieille porte", sceneKeywords: ["porte", "grince", "grincement", "door", "creak", "vieille", "rouillé", "charnière", "ouvrir"], difficulty: 1, realism: 9 },
  { id: 6, soundName: "Porte qui claque", emoji: "💥", category: "portes", objectName: "Livre épais", action: "Claquer un gros livre sur une surface dure pour simuler un claquement de porte sourd et résonnant", sceneKeywords: ["porte", "claque", "slam", "ferme", "violent", "claquement", "bang"], difficulty: 1, realism: 8 },
  { id: 7, soundName: "Bois qui craque", emoji: "🪵", category: "portes", objectName: "Branche sèche", action: "Casser lentement une branche sèche près du micro pour le craquement du bois", sceneKeywords: ["bois", "craque", "wood", "branche", "arbre", "plancher", "parquet", "cabane"], difficulty: 1, realism: 9 },

  // ===== WATER =====
  { id: 8, soundName: "Gouttes d'eau", emoji: "💧", category: "eau", objectName: "Pipette et bol d'eau", action: "Laisser tomber des gouttes d'eau depuis une pipette dans un bol métallique rempli à mi-hauteur", sceneKeywords: ["goutte", "eau", "water", "drop", "robinet", "fuite", "pluie fine", "drip", "ploc"], difficulty: 1, realism: 10 },
  { id: 9, soundName: "Éclaboussure", emoji: "🌊", category: "eau", objectName: "Seau d'eau + main", action: "Frapper la surface de l'eau dans un seau avec la paume de la main à différentes vitesses", sceneKeywords: ["éclabousse", "splash", "eau", "flaque", "plonge", "saute", "mare", "éclaboussure"], difficulty: 1, realism: 9 },
  { id: 10, soundName: "Rivière / Ruisseau", emoji: "🏞️", category: "eau", objectName: "Bouteille d'eau + gravier", action: "Verser lentement de l'eau sur des graviers dans un bac pour recréer le son d'un ruisseau qui coule", sceneKeywords: ["rivière", "ruisseau", "courant", "stream", "couler", "cascade", "torrent", "creek"], difficulty: 2, realism: 8 },
  { id: 11, soundName: "Pluie forte", emoji: "🌧️", category: "eau", objectName: "Riz + plaque de tôle", action: "Verser du riz sur une plaque de tôle ou un parapluie ouvert pour simuler une pluie battante", sceneKeywords: ["pluie", "rain", "averse", "orage", "tempête", "tombe", "battante", "storm"], difficulty: 2, realism: 8 },
  { id: 12, soundName: "Bulles sous l'eau", emoji: "🫧", category: "eau", objectName: "Paille + verre d'eau", action: "Souffler dans une paille plongée dans un verre d'eau pour créer des bulles sous-marines", sceneKeywords: ["bulle", "sous-marin", "plongée", "underwater", "bubble", "aquatique", "eau"], difficulty: 1, realism: 9 },

  // ===== FIRE =====
  { id: 13, soundName: "Feu qui crépite", emoji: "🔥", category: "feu", objectName: "Cellophane + chips", action: "Froisser doucement du cellophane tout en cassant des chips pour le crépitement réaliste d'un feu de cheminée", sceneKeywords: ["feu", "fire", "crépite", "braise", "flamme", "cheminée", "foyer", "camp", "bûche", "crackle"], difficulty: 2, realism: 8 },
  { id: 14, soundName: "Grande flamme", emoji: "🔥", category: "feu", objectName: "Tissu agité", action: "Agiter rapidement un morceau de tissu léger devant le micro pour le whoosh d'une grande flamme", sceneKeywords: ["flamme", "fire", "brûle", "incendie", "explosion", "torch", "torche", "whoosh"], difficulty: 2, realism: 7 },
  { id: 15, soundName: "Allumette / briquet", emoji: "🔥", category: "feu", objectName: "Allumette réelle", action: "Craquer une véritable allumette près du micro, le son est unique et difficile à reproduire autrement", sceneKeywords: ["allumette", "briquet", "allumer", "match", "lighter", "étincelle", "spark"], difficulty: 1, realism: 10 },

  // ===== WIND & WEATHER =====
  { id: 16, soundName: "Vent léger", emoji: "🍃", category: "vent", objectName: "Tube en carton", action: "Souffler doucement dans un tube en carton de différents diamètres pour varier la tonalité du vent", sceneKeywords: ["vent", "brise", "wind", "souffle", "léger", "breeze", "air", "zéphyr"], difficulty: 1, realism: 7 },
  { id: 17, soundName: "Vent violent / Tempête", emoji: "🌪️", category: "vent", objectName: "Tissu + ventilateur", action: "Agiter vigoureusement un grand tissu ou le tenir devant un ventilateur en variant la distance", sceneKeywords: ["vent", "tempête", "storm", "violent", "ouragan", "hurricane", "rafale", "siffle", "tornado"], difficulty: 2, realism: 7 },
  { id: 18, soundName: "Tonnerre", emoji: "⛈️", category: "vent", objectName: "Plaque de tôle", action: "Secouer une grande plaque de tôle fine pour reproduire le grondement du tonnerre", sceneKeywords: ["tonnerre", "thunder", "orage", "éclair", "foudre", "lightning", "gronde", "storm"], difficulty: 2, realism: 9 },
  { id: 19, soundName: "Sifflement du vent", emoji: "💨", category: "vent", objectName: "Bouteille vide", action: "Souffler sur le goulot d'une bouteille vide pour créer le sifflement caractéristique du vent", sceneKeywords: ["vent", "siffle", "sifflement", "whistling", "wind", "couloir", "fenêtre", "froid"], difficulty: 1, realism: 8 },

  // ===== FOOTSTEPS =====
  { id: 20, soundName: "Pas sur gravier", emoji: "👣", category: "pas", objectName: "Sel / Gravier dans bac", action: "Marcher avec les doigts dans un bac rempli de gros sel ou de petit gravier en rythme", sceneKeywords: ["pas", "gravier", "marche", "chemin", "walk", "pied", "step", "caillou", "sentier"], difficulty: 1, realism: 9 },
  { id: 21, soundName: "Pas sur herbe", emoji: "🌿", category: "pas", objectName: "Bande magnétique / Cassette", action: "Froisser de la bande de cassette audio ou des feuilles de thé séchées en rythme", sceneKeywords: ["herbe", "grass", "pelouse", "prairie", "champ", "forêt", "marche", "pas"], difficulty: 2, realism: 7 },
  { id: 22, soundName: "Course rapide", emoji: "🏃", category: "pas", objectName: "Deux noix de coco", action: "Frapper alternativement deux demi-noix de coco sur une surface pour des bruits de galop/course", sceneKeywords: ["course", "courir", "galop", "cheval", "run", "rapide", "sprint", "trot", "cavalier"], difficulty: 2, realism: 8 },

  // ===== METAL & IMPACT =====
  { id: 23, soundName: "Épée / Combat", emoji: "⚔️", category: "métal", objectName: "Couteaux de cuisine", action: "Frotter et entrechoquer deux couteaux en acier inoxydable pour simuler des lames qui s'affrontent", sceneKeywords: ["épée", "sword", "combat", "lame", "métal", "chevalier", "duel", "fight", "battle", "arme"], difficulty: 2, realism: 7 },
  { id: 24, soundName: "Cloche lointaine", emoji: "🔔", category: "métal", objectName: "Clé à molette + tuyau", action: "Frapper un tuyau métallique creux avec une clé à molette pour une résonance de cloche lointaine", sceneKeywords: ["cloche", "bell", "église", "church", "tinte", "résonne", "son", "lointain", "carillon"], difficulty: 2, realism: 8 },
  { id: 25, soundName: "Armure qui bouge", emoji: "🛡️", category: "métal", objectName: "Casseroles + couverts", action: "Secouer légèrement un sac contenant des couverts métalliques et des petites casseroles", sceneKeywords: ["armure", "armor", "métal", "chevalier", "knight", "ferraille", "cliquetis", "chaîne", "mail"], difficulty: 1, realism: 8 },
  { id: 26, soundName: "Impact métallique", emoji: "💫", category: "métal", objectName: "Poêle en fonte", action: "Frapper une poêle en fonte avec une cuillère en métal pour un impact résonnant", sceneKeywords: ["impact", "frappe", "métal", "choc", "hit", "clang", "résonance", "dur"], difficulty: 1, realism: 9 },

  // ===== FOOD & COOKING =====
  { id: 27, soundName: "Friture / Grésille", emoji: "🍳", category: "cuisine", objectName: "Papier aluminium + eau", action: "Verser quelques gouttes d'eau sur du papier aluminium froissé chauffé (ou imiter avec du bacon sur poêle)", sceneKeywords: ["friture", "grésille", "cuisine", "cook", "huile", "poêle", "fry", "sizzle", "cuire"], difficulty: 2, realism: 8 },
  { id: 28, soundName: "Découpe de légumes", emoji: "🥕", category: "cuisine", objectName: "Couteau + concombre", action: "Couper un concombre ou une carotte en tranches sur une planche pour des sons de coupe nets", sceneKeywords: ["coupe", "découpe", "couteau", "légume", "cuisine", "tranche", "slice", "cut", "chop"], difficulty: 1, realism: 10 },
  { id: 29, soundName: "Liquide versé", emoji: "🥤", category: "cuisine", objectName: "Bouteille + verre", action: "Verser de l'eau depuis une bouteille dans un verre en variant la hauteur pour le glouglou", sceneKeywords: ["verser", "pour", "liquide", "boisson", "verre", "remplir", "glou", "drink"], difficulty: 1, realism: 10 },
  { id: 30, soundName: "Œuf qui casse", emoji: "🥚", category: "cuisine", objectName: "Noix + bol", action: "Craquer une noix contre le bord d'un bol en céramique pour le craquement d'une coquille", sceneKeywords: ["œuf", "casse", "coquille", "egg", "crack", "briser", "shell"], difficulty: 1, realism: 7 },

  // ===== NATURE & ANIMALS =====
  { id: 31, soundName: "Oiseau qui chante", emoji: "🐦", category: "nature", objectName: "Sifflet à eau", action: "Utiliser un petit sifflet à eau ou siffler avec les mains jointes pour imiter un chant d'oiseau", sceneKeywords: ["oiseau", "bird", "chante", "gazouille", "tweet", "forêt", "matin", "aube"], difficulty: 3, realism: 6 },
  { id: 32, soundName: "Insectes / Criquets", emoji: "🦗", category: "nature", objectName: "Peigne + carte rigide", action: "Passer une carte rigide (carte bancaire) le long des dents d'un peigne à vitesse régulière", sceneKeywords: ["insecte", "cricket", "grillon", "cigale", "nuit", "été", "bourdonne", "buzz"], difficulty: 1, realism: 7 },
  { id: 33, soundName: "Feuilles mortes", emoji: "🍂", category: "nature", objectName: "Feuilles de papier kraft", action: "Froisser et marcher sur des feuilles de papier kraft ou des sacs en papier", sceneKeywords: ["feuille", "automne", "leaf", "mort", "forêt", "sol", "fall", "craquement", "tapis"], difficulty: 1, realism: 8 },
  { id: 34, soundName: "Abeilles / Bourdonnement", emoji: "🐝", category: "nature", objectName: "Kazoo / Papier ciré", action: "Bourdonner dans un kazoo ou sur du papier ciré sur un peigne pour le vrombissement d'insectes", sceneKeywords: ["abeille", "bee", "bourdonne", "mouche", "fly", "buzz", "essaim", "insecte"], difficulty: 1, realism: 6 },

  // ===== MECHANICS =====
  { id: 35, soundName: "Moteur qui démarre", emoji: "🚗", category: "mécanique", objectName: "Sèche-cheveux modifié", action: "Allumer et éteindre un sèche-cheveux en variant la vitesse et en couvrant partiellement la grille", sceneKeywords: ["moteur", "engine", "démarre", "voiture", "car", "machine", "vrombir", "démarrage"], difficulty: 2, realism: 6 },
  { id: 36, soundName: "Grincement de roue", emoji: "⚙️", category: "mécanique", objectName: "Sélection rotative de tiroir", action: "Tourner lentement le mécanisme d'un tiroir ou d'un robinet rouillé près du micro", sceneKeywords: ["roue", "grincement", "engrenage", "wheel", "gear", "mécanique", "rouille", "tourne"], difficulty: 2, realism: 7 },
  { id: 37, soundName: "Horloge / Tic-tac", emoji: "⏰", category: "mécanique", objectName: "Stylo à clic", action: "Cliquer rythmiquement un stylo à mécanisme pour un tic-tac régulier et net", sceneKeywords: ["horloge", "clock", "tic", "tac", "temps", "montre", "pendule", "tick", "tock"], difficulty: 1, realism: 8 },

  // ===== GLASS & CERAMIC =====
  { id: 38, soundName: "Verre qui se brise", emoji: "🥂", category: "verre", objectName: "Ampoule dans tissu", action: "Écraser une vieille ampoule enveloppée dans un tissu épais (sécurité!) pour un bris de verre réaliste", sceneKeywords: ["verre", "bris", "glass", "casse", "break", "éclat", "vitre", "fenêtre", "shatter"], difficulty: 3, realism: 9 },
  { id: 39, soundName: "Tintement de verre", emoji: "🥂", category: "verre", objectName: "Verres en cristal", action: "Entrechoquer délicatement deux verres en cristal pour un tintement élégant", sceneKeywords: ["verre", "tinte", "cristal", "trinque", "toast", "clink", "glass", "champagne"], difficulty: 1, realism: 10 },

  // ===== TEXTILE & BODY =====
  { id: 40, soundName: "Tissu qui se déchire", emoji: "👕", category: "textile", objectName: "Vieux drap", action: "Déchirer lentement un vieux drap en coton pour le son caractéristique du tissu qui se rompt", sceneKeywords: ["déchire", "tissu", "fabric", "tear", "rip", "vêtement", "coton", "corde"], difficulty: 1, realism: 10 },
  { id: 41, soundName: "Coup de poing", emoji: "👊", category: "corps", objectName: "Steak + melon", action: "Frapper un steak sur un oreiller, ou frapper un melon pour un impact charnel et sourd", sceneKeywords: ["coup", "punch", "frappe", "bagarre", "fight", "boxe", "poing", "impact", "claque"], difficulty: 2, realism: 8 },
  { id: 42, soundName: "Os qui craque", emoji: "🦴", category: "corps", objectName: "Céleri / Carotte", action: "Casser un bâton de céleri ou une carotte près du micro pour le craquement sinistre d'un os", sceneKeywords: ["os", "bone", "craque", "crack", "squelette", "cassé", "fracture", "snap"], difficulty: 1, realism: 9 },
  { id: 43, soundName: "Corde qui se tend", emoji: "🪢", category: "textile", objectName: "Cuir + corde", action: "Tordre lentement un morceau de cuir ou une corde épaisse pour les grincements de tension", sceneKeywords: ["corde", "rope", "tend", "tire", "tendu", "noué", "attache", "tension"], difficulty: 2, realism: 8 },

  // ===== AMBIANCE =====
  { id: 44, soundName: "Pas dans un couloir", emoji: "🏰", category: "ambiance", objectName: "Chaussures + carrelage", action: "Marcher avec des chaussures à semelle dure sur du carrelage dans un espace réverbérant (salle de bain)", sceneKeywords: ["couloir", "écho", "résonne", "corridor", "hall", "château", "cave", "marche", "pas", "pierre"], difficulty: 1, realism: 9 },
  { id: 45, soundName: "Porte de prison", emoji: "🏴", category: "ambiance", objectName: "Grille métallique", action: "Faire coulisser et claquer une grille métallique lourde, comme un portail de jardin", sceneKeywords: ["prison", "grille", "métal", "cage", "cellule", "ferme", "lourde", "clang", "jail", "barreaux"], difficulty: 2, realism: 8 },
  { id: 46, soundName: "Écriture à la plume", emoji: "✍️", category: "ambiance", objectName: "Cure-dent + papier", action: "Gratter un cure-dent ou un crayon à papier sur du papier texturé pour le son d'une plume qui écrit", sceneKeywords: ["écriture", "plume", "write", "lettre", "parchemin", "papier", "gratte", "calligraphie"], difficulty: 1, realism: 7 },

  // ===== MAGIC & FANTASY =====
  { id: 47, soundName: "Sort magique / Whoosh", emoji: "✨", category: "magie", objectName: "Baguette + air", action: "Fouetter l'air avec une fine baguette ou une antenne radio pour un whoosh magique", sceneKeywords: ["magie", "sort", "magic", "spell", "whoosh", "baguette", "wand", "mystère", "pouvoir"], difficulty: 1, realism: 7 },
  { id: 48, soundName: "Potion qui bouillonne", emoji: "🧪", category: "magie", objectName: "Paille + liquide épais", action: "Souffler vigoureusement dans un milkshake ou un liquide visqueux pour le bouillonnement d'une potion", sceneKeywords: ["potion", "bouillonne", "chaudron", "bubble", "sorcier", "cauldron", "brew", "witch"], difficulty: 1, realism: 8 },
  { id: 49, soundName: "Étincelles magiques", emoji: "⭐", category: "magie", objectName: "Papier aluminium", action: "Froisser légèrement et délicatement du papier aluminium pour des petits sons d'étincelles scintillantes", sceneKeywords: ["étincelle", "sparkle", "brille", "scintille", "étoile", "star", "féerique", "fairy"], difficulty: 1, realism: 7 },

  // ===== MISC =====
  { id: 50, soundName: "Explosion lointaine", emoji: "💣", category: "impact", objectName: "Oreiller + livre (bass boost)", action: "Frapper un oreiller avec un livre épais puis ajouter de la réverbération pour une explosion sourde et lointaine", sceneKeywords: ["explosion", "boom", "détone", "bombe", "bomb", "blast", "lointain", "sourd", "grondement"], difficulty: 2, realism: 6 },
  { id: 51, soundName: "Flèche qui vole", emoji: "🏹", category: "impact", objectName: "Règle flexible", action: "Faire vibrer une règle en plastique sur le bord d'une table pour le sifflement d'une flèche", sceneKeywords: ["flèche", "arrow", "vole", "tire", "arc", "bow", "sifflement", "projectile"], difficulty: 1, realism: 7 },
  { id: 52, soundName: "Serrure qui s'ouvre", emoji: "🔐", category: "mécanique", objectName: "Vrai cadenas", action: "Utiliser un vrai cadenas et une clé: le mécanisme de rotation et le clic d'ouverture sont parfaits", sceneKeywords: ["serrure", "clé", "lock", "key", "ouvre", "cadenas", "porte", "coffre", "unlock"], difficulty: 1, realism: 10 },
  { id: 53, soundName: "Cri de monstre", emoji: "👹", category: "magie", objectName: "Ballon de baudruche", action: "Étirer et relâcher lentement l'embouchure d'un ballon gonflé pour des cris stridents et effrayants", sceneKeywords: ["monstre", "cri", "scream", "creature", "bête", "grogne", "rugit", "terreur", "horror"], difficulty: 2, realism: 6 },
  { id: 54, soundName: "Ailes qui battent", emoji: "🦅", category: "nature", objectName: "Gants en cuir", action: "Claquer deux gants en cuir ensemble ou agiter un parapluie ouvert pour le battement d'ailes", sceneKeywords: ["aile", "wing", "oiseau", "bat", "vole", "fly", "battement", "plume", "envol"], difficulty: 2, realism: 7 },
  { id: 55, soundName: "Serpent / Sifflement", emoji: "🐍", category: "nature", objectName: "Spray vide", action: "Presser lentement un spray presque vide pour le sifflement prolongé d'un serpent", sceneKeywords: ["serpent", "snake", "siffle", "hiss", "reptile", "danger", "venin"], difficulty: 1, realism: 7 },
];

export const categoryInfo = {
  glace: { name: "Glace & Gel", color: "#00f0ff" },
  portes: { name: "Portes & Bois", color: "#8b5cf6" },
  eau: { name: "Eau & Liquide", color: "#3b82f6" },
  feu: { name: "Feu & Flamme", color: "#ef4444" },
  vent: { name: "Vent & Météo", color: "#f59e0b" },
  pas: { name: "Pas & Déplacements", color: "#10b981" },
  métal: { name: "Métal & Impact", color: "#6b7280" },
  cuisine: { name: "Cuisine", color: "#f97316" },
  nature: { name: "Nature & Animaux", color: "#22c55e" },
  mécanique: { name: "Mécanique", color: "#64748b" },
  verre: { name: "Verre & Céramique", color: "#a78bfa" },
  textile: { name: "Textile & Tissu", color: "#ec4899" },
  corps: { name: "Corps & Impact", color: "#ef4444" },
  ambiance: { name: "Ambiance", color: "#8b5cf6" },
  magie: { name: "Magie & Fantaisie", color: "#a855f7" },
  impact: { name: "Impacts & Explosions", color: "#dc2626" }
};
