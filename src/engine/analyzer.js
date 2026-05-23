/**
 * ECHO-LAB - Scene Analyzer Engine
 * NLP-based scene text analysis with keyword extraction and concept mapping
 */

// French and English stopwords
const STOPWORDS = new Set([
    // French
    'le', 'la', 'les', 'un', 'une', 'des', 'du', 'de', 'et', 'en', 'à', 'au', 'aux',
    'ce', 'ces', 'cette', 'qui', 'que', 'quel', 'dont', 'où', 'ou', 'est', 'sont',
    'a', 'ont', 'dans', 'sur', 'sous', 'par', 'pour', 'avec', 'sans', 'se', 'son',
    'sa', 'ses', 'il', 'elle', 'ils', 'elles', 'nous', 'vous', 'leur', 'leurs',
    'très', 'plus', 'moins', 'ne', 'pas', 'tout', 'tous', 'toute', 'toutes',
    'aussi', 'comme', 'mais', 'alors', 'donc', 'car', 'si', 'quand', 'pendant',
    'd', 'l', 's', 'n', 'c', 'qu', 'j', 'y', 'être', 'avoir', 'fait', 'fait',
    // English  
    'the', 'a', 'an', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
    'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should',
    'may', 'might', 'can', 'shall', 'to', 'of', 'in', 'for', 'on', 'with',
    'at', 'by', 'from', 'as', 'into', 'through', 'during', 'before', 'after',
    'above', 'below', 'between', 'out', 'off', 'over', 'under', 'again',
    'then', 'once', 'here', 'there', 'when', 'where', 'why', 'how', 'all',
    'each', 'every', 'both', 'few', 'more', 'most', 'other', 'some', 'such',
    'no', 'nor', 'not', 'only', 'own', 'same', 'so', 'than', 'too', 'very',
    'and', 'but', 'or', 'if', 'while', 'it', 'its', 'this', 'that', 'these', 'those'
]);

// Synonym mapping for concept enrichment
const SYNONYMS = {
    glace: ['gel', 'ice', 'frozen', 'verglas', 'givre', 'glacé', 'glacée'],
    fissure: ['craque', 'craquement', 'crack', 'fêlure', 'fracture', 'crevasse'],
    marche: ['pas', 'walk', 'step', 'pied', 'avance', 'déplace', 'arpente'],
    vent: ['souffle', 'brise', 'wind', 'rafale', 'air', 'courant'],
    feu: ['flamme', 'fire', 'brûle', 'incendie', 'braise', 'embrase'],
    eau: ['water', 'liquide', 'mouillé', 'humide', 'aquatique'],
    pluie: ['rain', 'averse', 'bruine', 'précipitation', 'drache'],
    porte: ['door', 'battant', 'huis', 'entrée', 'portail'],
    bois: ['wood', 'planche', 'parquet', 'poutre', 'charpente'],
    métal: ['metal', 'acier', 'fer', 'ferraille', 'tôle', 'fonte'],
    verre: ['glass', 'vitre', 'cristal', 'carreau', 'fenêtre'],
    tonnerre: ['thunder', 'orage', 'storm', 'foudre', 'éclair'],
    épée: ['sword', 'lame', 'blade', 'dague', 'sabre'],
    combat: ['fight', 'battle', 'lutte', 'affrontement', 'duel'],
    magie: ['magic', 'sort', 'spell', 'enchantement', 'sorcellerie'],
    animal: ['bête', 'créature', 'beast', 'creature'],
    explosion: ['boom', 'blast', 'détone', 'éclate', 'explose'],
    cuisine: ['cook', 'cuisson', 'fry', 'prépare', 'aliment'],
    neige: ['snow', 'flocon', 'poudreuse', 'enneigé'],
    grince: ['creak', 'couine', 'grincant', 'rouillé'],
    cloche: ['bell', 'carillon', 'sonnerie', 'tinte', 'glas'],
};

// Sound category icons removed

/**
 * Tokenize and normalize text  
 */
function tokenize(text) {
    return text
        .toLowerCase()
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '') // remove accents for matching
        .replace(/[^a-zàâäéèêëïîôùûüç\s'-]/gi, ' ')
        .split(/\s+/)
        .filter(w => w.length > 2 && !STOPWORDS.has(w));
}

/**
 * Also tokenize preserving accents for display
 */
function tokenizeWithAccents(text) {
    return text
        .toLowerCase()
        .replace(/[^a-zàâäéèêëïîôùûüçœæ\s'-]/gi, ' ')
        .split(/\s+/)
        .filter(w => w.length > 2 && !STOPWORDS.has(w));
}

/**
 * Expand tokens with synonyms
 */
function expandWithSynonyms(tokens) {
    const expanded = new Set(tokens);

    for (const token of tokens) {
        // Check if token matches any synonym group
        for (const [concept, synonyms] of Object.entries(SYNONYMS)) {
            const normalizedToken = token.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
            const normalizedConcept = concept.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

            if (normalizedToken === normalizedConcept ||
                synonyms.some(s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '') === normalizedToken)) {
                expanded.add(concept);
                synonyms.forEach(s => expanded.add(s));
            }
        }
    }

    return [...expanded];
}

/**
 * Extract sound concepts and layers from scene description
 */
export function analyzeScene(text) {
    const rawTokens = tokenizeWithAccents(text);
    const normalizedTokens = tokenize(text);
    const expandedTokens = expandWithSynonyms([...rawTokens, ...normalizedTokens]);

    // Deduplicate
    const uniqueTokens = [...new Set(expandedTokens)];

    // Identify sound layers (groups of related concepts)
    const layers = identifySoundLayers(uniqueTokens, text);

    return {
        rawText: text,
        tokens: rawTokens,
        expandedTokens: uniqueTokens,
        layers: layers,
        conceptCount: uniqueTokens.length
    };
}

/**
 * Identify distinct sound layers in the scene
 */
function identifySoundLayers(tokens, originalText) {
    const layers = [];
    const usedCategories = new Set();

    // Map each semantic concept category
    const categoryDetectors = {
        'Glace & Gel': ['glace', 'ice', 'gel', 'givre', 'verglas', 'frozen', 'fissure', 'craque', 'neige', 'snow'],
        'Pas & Mouvement': ['marche', 'pas', 'walk', 'step', 'course', 'courir', 'galop', 'pied', 'avance'],
        'Eau & Pluie': ['eau', 'water', 'pluie', 'rain', 'goutte', 'riviere', 'ruisseau', 'splash', 'mouille', 'bulle'],
        'Vent & Météo': ['vent', 'wind', 'souffle', 'brise', 'tempete', 'orage', 'tonnerre', 'thunder', 'eclair', 'rafale', 'siffle'],
        'Feu & Chaleur': ['feu', 'fire', 'flamme', 'brule', 'crepite', 'braise', 'incendie', 'cheminee', 'allumette'],
        'Portes & Bois': ['porte', 'door', 'grince', 'bois', 'wood', 'claque', 'charniere', 'plancher', 'parquet'],
        'Métal & Armes': ['metal', 'epee', 'sword', 'armure', 'cloche', 'bell', 'ferraille', 'chevalier', 'lame', 'acier'],
        'Verre': ['verre', 'glass', 'vitre', 'cristal', 'brise', 'tinte', 'fenetre'],
        'Nature': ['oiseau', 'bird', 'insecte', 'feuille', 'foret', 'arbre', 'animal', 'abeille', 'serpent'],
        'Cuisine': ['cuisine', 'cook', 'friture', 'gresille', 'poele', 'coupe', 'legume', 'huile'],
        'Combat & Impact': ['combat', 'fight', 'frappe', 'coup', 'punch', 'explosion', 'impact', 'bagarre'],
        'Magie & Fantaisie': ['magie', 'magic', 'sort', 'spell', 'potion', 'sorcier', 'etincelle', 'monstre'],
        'Ambiance': ['couloir', 'echo', 'resonne', 'chateau', 'prison', 'cave', 'ecriture', 'plume'],
        'Mécanique': ['moteur', 'engine', 'horloge', 'clock', 'serrure', 'roue', 'engrenage', 'cle'],
    };

    const normalizedTokens = tokens.map(t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, ''));
    const normalizedText = originalText.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

    for (const [layerName, keywords] of Object.entries(categoryDetectors)) {
        const matchCount = keywords.filter(kw => {
            const normKw = kw.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
            return normalizedTokens.includes(normKw) || normalizedText.includes(normKw);
        }).length;

        if (matchCount > 0) {
            layers.push({
                name: layerName,
                matchCount: matchCount,
                keywords: keywords.filter(kw => {
                    const normKw = kw.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
                    return normalizedTokens.includes(normKw) || normalizedText.includes(normKw);
                })
            });
        }
    }

    // Sort by match count
    layers.sort((a, b) => b.matchCount - a.matchCount);

    return layers;
}
