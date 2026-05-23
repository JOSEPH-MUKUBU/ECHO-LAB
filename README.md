# 🎬 ECHO-LAB — Système de Recommandation Foley Intelligent

> **ECHO-LAB** — Un système d'IA qui analyse des scènes animées textuelles et recommande des objets du quotidien pour recréer leurs bruitages professionnels.

## 📋 Vue d'ensemble

**ECHO-LAB** est une application web innovante qui combine l'**analyse NLP** (Traitement du Langage Naturel) et la **vectorisation TF-IDF** pour transformer des descriptions de scènes animées en recommandations Foley pratiques et réalistes.

### Concept
- **Entrée** : Description textuelle d'une scène muette (ex: "Un personnage marche sur de la glace qui se fissure")
- **Traitement** : Analyse sémantique, tokenisation, expansion synonymique, vectorisation
- **Sortie** : Recommandations d'objets du quotidien + instructions détaillées + recette Foley complète

---

## ✨ Fonctionnalités principales

### 1. **Analyseur de Scène** 
- Interface textarea intuitive pour décrire des scènes animées
- Compteur de caractères en temps réel
- 6 scènes de démonstration pré-remplies
- Bouton d'analyse dynamique

### 2. **Moteur de Recommandation**
- **Détection de concepts sonores** : identification automatique des éléments sonores (glace, feu, métal, etc.)
- **Couches sonores** : organisation des sons par catégories sémantiques
- **Scoring de confiance** : score basé sur TF-IDF et similarité cosinus
- **Alternatives** : suggestions secondaires en cas d'options manquantes

### 3. **Base de Données Foley**
- **48 techniques Foley** précurisées
- Chaque technique comprend :
  - 🎯 Nom du son
  - 🪄 Objet quotidien nécessaire
  - 📝 Instructions détaillées
  - 🏷️ Mots-clés sémantiques
  - ⭐ Score de difficulté (1-3)
  - 🎬 Score de réalisme (1-10)
- Filtrage dynamique par catégorie

### 4. **Recette Foley Complète**
- Liste consolidée d'objets à rassembler
- Étapes de réalisation en ordre logique
- Conseils professionnels pour un rendu authentique

### 5. **Interface Responsive**
- Design moderne avec dégradés et animations
- Navigation par onglets fluide
- Canvas animés (particules, waveform)
- Mode sombre naturel

---

## 📸 Captures d'Écran

### Vue Principale
![Screenshot 1](./1.png)

### Vue Alternative
![Screenshot 2](./2.png)

---

## 🧠 Architecture Technique

### Stack Technologique
```
Frontend:
├── Vanilla JavaScript (ES6+)
├── HTML5 & CSS3
├── Canvas API (particules & waveforms)
├── Vite (bundler & dev server)
└── TypeScript (typage optionnel)

Core Engine:
├── NLP Tokenization (French + English)
├── TF-IDF Vectorization
├── Cosine Similarity Matching
└── Semantic Mapping
```

### Structure du Projet
```
CHALLENGE/
├── src/
│   ├── main.ts                    # Point d'entrée (non utilisé)
│   ├── main.js                    # Point d'entrée réel (compiled)
│   ├── style.css                  # Styles globaux
│   ├── style2.css                 # Styles secondaires
│   ├── style3.css                 # Styles finaux/optimisés
│   ├── engine/
│   │   ├── analyzer.js            # 🔍 NLP & Scene Analysis
│   │   └── recommender.js         # 🎯 TF-IDF & Matching
│   └── data/
│       └── foley-database.js      # 📊 Base de données Foley
├── public/
│   └── vite.svg
├── index.html                      # UI principal
├── package.json                    # Dépendances
└── tsconfig.json                   # Config TypeScript
```

---

## 🔬 Algorithmes Expliqués

### 1. **Tokenization & Normalization** (`analyzer.js`)

#### Processus
```javascript
// Input: "Un personnage marche sur de la glace qui se fissure"

// 1. Lowercase + accent removal
"un personnage marche sur de la glace qui se fissure"
"un personnage marche sur de la glace qui se fissure"  // accents removed

// 2. Split + Stopwords removal
["personnage", "marche", "glace", "fissure"]

// 3. Synonym expansion
["personnage", "marche", "pas", "walk", "step", "glace", "ice", "gel", 
 "frozen", "fissure", "craque", "craquement", "crack"]
```

#### Stopwords gérés
- **Français** : le, la, les, un, une, de, et, à, au, est, sont...
- **Anglais** : the, a, an, is, are, in, on, with, from, to...

### 2. **Synonym Expansion** 
Enrichissement contextuel des concepts détectés :
```javascript
SYNONYMS = {
    glace: ["gel", "ice", "frozen", "verglas", "givre"],
    marche: ["pas", "walk", "step", "pied", "avance"],
    vent: ["souffle", "brise", "wind", "rafale", "air"],
    feu: ["flamme", "fire", "brûle", "incendie", "braise"],
    // ... 30+ concepts mappés
}
```

### 3. **Sound Layer Identification**
Classification sémantique automatique des sons détectés :
```javascript
categoryDetectors = {
    "Glace & Gel": ["glace", "ice", "gel", "fissure", "neige", "snow"],
    "Pas & Mouvement": ["marche", "pas", "walk", "step", "course"],
    "Eau & Pluie": ["eau", "water", "pluie", "rain", "goutte"],
    "Vent & Météo": ["vent", "wind", "souffle", "tempete", "orage"],
    "Feu & Chaleur": ["feu", "fire", "flamme", "brule", "crepite"],
    // ... 15 catégories
}
```

### 4. **TF-IDF Vectorization** (`recommender.js`)

#### Term Frequency (TF)
```
TF(terme) = (occurrences du terme) / (total des termes)
```
Normalise l'importance de chaque mot dans le document.

#### Inverse Document Frequency (IDF)
```
IDF(terme) = log((N + 1) / (DF(terme) + 1)) + 1
```
Où :
- `N` = nombre total de documents
- `DF` = nombre de documents contenant le terme

Les termes rares (présents dans peu de documents) reçoivent un poids plus élevé.

#### TF-IDF Vector
```
TF-IDF(terme, doc) = TF(terme) × IDF(terme)
```

### 5. **Cosine Similarity Matching**

#### Similarité Cosinus
```
similarity = (A · B) / (||A|| × ||B||)
```
Où :
- `A` = vecteur TF-IDF de la scène entrée
- `B` = vecteur TF-IDF d'une technique Foley
- `·` = produit scalaire
- `||·||` = norme Euclidienne

Résultat : **0** (aucune similarité) à **1** (identique)

#### Ranking
Les techniques Foley sont classées par score de similarité descendant.

---

## 📊 Base de Données Foley

La base contient **48 techniques Foley** réparties en **15 catégories** :

| Catégorie | Techniques | Exemple |
|-----------|-----------|---------|
| 🧊 Glace & Gel | 4 | Verre en cristal → son de fissure |
| 🚪 Portes & Bois | 3 | Bouchon de liège → porte qui grince |
| 💧 Eau | 5 | Pipette → gouttes d'eau |
| 🔥 Feu | 3 | Cellophane + chips → crépitement |
| 💨 Vent & Météo | 4 | Plaque de tôle → tonnerre |
| 👣 Pas | 3 | Sel/Gravier → marche sur sentier |
| ⚔️ Métal & Impact | 4 | Couteaux → épée/combat |
| 🍳 Cuisine | 4 | Papier alu + eau → friture |
| 🐦 Nature & Animaux | 4 | Peigne → insectes |
| ⚙️ Mécanique | 3 | Sèche-cheveux → moteur |
| 🥂 Verre | 2 | Verres cristal → tintement |
| 👕 Textile | 3 | Vieux drap → tissu déchiré |
| 🏰 Ambiance | 3 | Carrelage → écho dans couloir |
| ✨ Magie & Fantaisie | 2 | Baguette → whoosh magique |

### Structure d'une Technique
```javascript
{
    id: 1,
    soundName: "Glace qui craque",
    emoji: "🧊",
    category: "glace",
    objectName: "Verre en cristal",
    action: "Tapoter très légèrement le bord...",
    sceneKeywords: ["glace", "ice", "fissure", "craque", ...],
    difficulty: 2,       // 1 = facile, 3 = difficile
    realism: 8          // 1-10 (10 = très réaliste)
}
```

---

## 🚀 Flux d'Utilisation

```
┌─────────────────────────────────────────┐
│ Utilisateur entre une description       │
│ "Un personnage marche sur de la        │
│  glace qui se fissure..."              │
└─────────────────┬───────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────┐
│ 1. TOKENIZATION & NORMALIZATION         │
│    - Lowercase + accent removal         │
│    - Split + stopwords removal          │
│    - Tokens: ["marche", "glace", ...]  │
└─────────────────┬───────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────┐
│ 2. SYNONYM EXPANSION                    │
│    - Ajout de synonymes                 │
│    - Expansion contextuelle             │
│    - Tokens: [marche, pas, walk, step,  │
│      glace, ice, gel, fissure, crack] │
└─────────────────┬───────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────┐
│ 3. SOUND LAYER IDENTIFICATION           │
│    - Classement par catégories          │
│    - Layers: "Glace & Gel", "Pas..."   │
└─────────────────┬───────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────┐
│ 4. TF-IDF VECTORIZATION                 │
│    - Calcul TF pour chaque terme        │
│    - Calcul IDF globale                 │
│    - Vecteur: [0.12, 0.08, 0.15, ...]  │
└─────────────────┬───────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────┐
│ 5. COSINE SIMILARITY MATCHING           │
│    - Comparaison avec 48 techniques     │
│    - Scores: [0.89, 0.76, 0.64, ...]   │
│    - Top recommendations: 1️⃣2️⃣3️⃣      │
└─────────────────┬───────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────┐
│ 6. RÉSULTATS AFFICHÉS                   │
│    - Cards de recommandation            │
│    - Scores de confiance                │
│    - Alternatives                       │
│    - Recette Foley complète             │
└─────────────────────────────────────────┘
```

---

## 💻 Comment Utiliser

### Installation & Développement
```bash
# Cloner le projet
git clone <repo-url>
cd CHALLENGE

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Accéder à l'application
# http://localhost:5173
```

### Build Production
```bash
npm run build
npm run preview
```

### Utilisation de l'Application

1. **Onglet "Analyseur"** (par défaut)
   - Écrivez la description d'une scène animée
   - Cliquez sur "Analyser la scène"
   - Explorez les recommandations

2. **Onglet "Base Foley"**
   - Recherchez un son ou un objet
   - Filtrez par catégorie
   - Consultez les techniques détaillées

3. **Onglet "À propos"**
   - Découvrez le fonctionnement de l'IA
   - Explorez la stack technique

---

## 🎯 Cas d'Usage Démo

### Exemple 1 : Scène Glacée
**Entrée** : "Un personnage marche sur de la glace qui se fissure sous ses pas. Des cristaux de glace craquent et se brisent."

**Résultats** :
1. 🧊 Glace qui craque (Verre en cristal) — 0.89
2. ❄️ Marche sur neige (Fécule de maïs) — 0.87
3. 💎 Glace qui se brise (Cellophane) — 0.84

### Exemple 2 : Scène de Combat
**Entrée** : "Un chevalier en armure marche dans un couloir de pierre. Son épée frotte contre le mur et ses pas résonnent."

**Résultats** :
1. ⚔️ Épée / Combat (Couteaux de cuisine) — 0.91
2. 🛡️ Armure qui bouge (Casseroles + couverts) — 0.85
3. 🏰 Pas dans un couloir (Chaussures + carrelage) — 0.82

### Exemple 3 : Ambiance Cheminée
**Entrée** : "Un feu de cheminée crépite doucement. À l'extérieur, la neige tombe et le vent souffle légèrement contre les vitres."

**Résultats** :
1. 🔥 Feu qui crépite (Cellophane + chips) — 0.90
2. 🍃 Vent léger (Tube en carton) — 0.78
3. ❄️ Marche sur neige (Fécule de maïs) — 0.72

---

## 🛠️ Technologie & Innovations

### NLP (Natural Language Processing)
- **Tokenization** : découpage du texte en mots significatifs
- **Stopword Removal** : élimination des mots vides
- **Accent Normalization** : "café" → "cafe" pour matching
- **Synonym Mapping** : enrichissement contextuel automatique
- **Bilingual Support** : Français & Anglais

### Machine Learning (Unsupervised)
- **TF-IDF** : vectorisation texte classique mais puissante
- **Cosine Similarity** : mesure d'angle entre vecteurs
- **Vector Space Model** : représentation sémantique
- **Ranking** : tri par pertinence

### Frontend
- **Canvas API** : animations de particules et waveforms
- **DOM Manipulation** : mise à jour dynamique de l'UI
- **Event Handling** : gestion des interactions utilisateur
- **Responsive Design** : adapté mobile/desktop

### Build & Tooling
- **Vite** : bundler ultra-rapide (instant HMR)
- **TypeScript** : typage optionnel
- **ES6 Modules** : code moderne et modulaire
- **CSS3** : gradients, animations, flexbox/grid

---

## 📈 Performance & Optimisations

### Complexité Algorithmique
- **Tokenization** : O(n) où n = longueur du texte
- **TF-IDF** : O(k × m) où k = concepts uniques, m = techniques Foley
- **Cosine Similarity** : O(d) où d = dimension du vecteur
- **Total** : O(n + k × m) ≈ O(m) pour 48 techniques

### Optimisations Implémentées
1. **Normalization au démarrage** : accents supprimés une seule fois
2. **Set pour stopwords** : recherche O(1) au lieu de O(n)
3. **IDF précalculée** : réutilisée pour toutes les similarités
4. **Tokenization cachée** : résultats stockés en mémoire
5. **Lazy loading** : UI mise à jour uniquement si nécessaire

---

## 🔮 Généralisation & Extensibilité

### Comment ça Généralise
1. **Nouveaux concepts** : ajoutez des entrées SYNONYMS et categoryDetectors
2. **Nouvelles techniques** : insérez des objets dans foleyDatabase
3. **Nouvelles langues** : étendez STOPWORDS et SYNONYMS
4. **Meilleur scoring** : tuez les poids TF-IDF ou ajoutez feedback utilisateur

### Améliorations Futures
- [ ] Word embeddings (Word2Vec / GloVe)
- [ ] Modèle BERT pour contexte bidirectionnel
- [ ] Feedback utilisateur pour affiner les poids
- [ ] Audio playback de démos pour techniques Foley
- [ ] Export PDF des recettes
- [ ] Partage de recettes personnalisées
- [ ] Multi-langue complète (ES, DE, IT)

---

## 👨‍💻 Développement

### Architecture du Moteur

#### `analyzer.js` — Analyse Sémantique
```javascript
export function analyzeScene(text) {
    // 1. Tokenization avec accents
    // 2. Tokenization normalisée
    // 3. Expansion synonymique
    // 4. Identification des couches sonores
    return {
        rawText, tokens, expandedTokens, layers, conceptCount
    }
}
```

#### `recommender.js` — Moteur de Recommendation
```javascript
export function getRecommendations(analysisResult) {
    // 1. Compute TF pour les tokens
    // 2. Compute IDF pour les documents Foley
    // 3. Compute TF-IDF vectors
    // 4. Cosine similarity vs. toutes les techniques
    // 5. Sort & filter
    return {
        recommendations: [...],  // Top matches
        alternatives: [...]      // Fallbacks
    }
}
```

#### `main.js` — Orchestration UI
```javascript
// 1. Attach event listeners
// 2. On analyze click:
//    - analyzeScene(input)
//    - getRecommendations(analysis)
//    - Render results
// 3. Filter & search database
// 4. Generate complete recipe
```

---

## 📝 Fichiers Importants

| Fichier | Rôle | Lignes |
|---------|------|--------|
| `index.html` | Structure HTML & UI | ~225 |
| `src/main.js` | Point d'entrée & logique | ~22k (compiled) |
| `src/style3.css` | Styles finaux optimisés | ~10k |
| `src/engine/analyzer.js` | NLP & tokenization | ~175 |
| `src/engine/recommender.js` | TF-IDF & matching | ~150+ |
| `src/data/foley-database.js` | 48 techniques Foley | ~85+ |

---

## 🎨 Design & UX

### Palette de Couleurs
- **Primaire** : Cyan → Violet (dégradé)
- **Fond** : Dark mode naturel (#0a0e27)
- **Accent** : Cyan lumineux (#00f0ff)
- **Text** : Blanc/Gris clair (#f0f0f0)

### Typographie
- **Headers** : Outfit (700-900 weight)
- **Body** : Outfit (300-400 weight)
- **Code** : JetBrains Mono (400-600 weight)

### Animations
- ✨ Particules background (canvas)
- 🌊 Waveform header (canvas)
- 🎯 Hover effects sur cards
- ⚡ Transition fluides (250ms)

---

## 🤝 Contribution

Pour ajouter une nouvelle technique Foley :
1. Ajoutez l'entrée dans `foleyDatabase`
2. Mettez à jour `categoryDetectors` si nouvelle catégorie
3. Testez avec scènes démo
4. Vérifiez score de réalisme & difficulté

---

## 📜 Licence & Crédits

**ECHO-LAB** — Défi IA-Night 2026
Système de Recommandation Foley Intelligent par IA

Technologie :
- TF-IDF vectorization
- Cosine similarity matching
- NLP tokenization (bilingual)
- Semantic concept mapping

---

## 🐛 Troubleshooting

### L'analyseur ne fonctionne pas
- Vérifiez que le texte contient au moins 3 caractères
- Assurez-vous d'avoir au moins 1 concept reconnaissable
- Consultez la console (F12) pour les erreurs

### Les scores sont bas
- Cela peut être normal si peu de concepts détectés
- Essayez une description plus détaillée
- Les mots-clés Foley sont sensibles aux mots

### Comment voir les logs
- Ouvrez Developer Tools (F12)
- Console tab → recherchez "ECHO-LAB" messages

---

## 📞 Support

Pour plus d'informations ou contributions :
- Consultez la section "À propos" dans l'app
- Explorez la base Foley pour des inspirations
- Testez avec les 6 scènes de démonstration

**Bon bruitage ! 🎬🔊**

---

*Dernière mise à jour : février 2026*
*ECHO-LAB v1.0.0*
