/**
 * ECHO-LAB - Recommendation Engine
 * TF-IDF based vectorization + Cosine Similarity for matching scenes to foley techniques
 */

import { foleyDatabase } from '../data/foley-database.js';

/**
 * Compute TF (Term Frequency) for a list of tokens
 */
function computeTF(tokens) {
    const tf = {};
    const total = tokens.length;
    for (const token of tokens) {
        const norm = token.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        tf[norm] = (tf[norm] || 0) + 1;
    }
    // Normalize by total
    for (const key in tf) {
        tf[key] = tf[key] / total;
    }
    return tf;
}

/**
 * Compute IDF (Inverse Document Frequency) across all documents
 */
function computeIDF(allDocs) {
    const idf = {};
    const N = allDocs.length;

    // Build document frequency
    const df = {};
    for (const doc of allDocs) {
        const uniqueTerms = new Set(doc.map(t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '')));
        for (const term of uniqueTerms) {
            df[term] = (df[term] || 0) + 1;
        }
    }

    // Compute IDF with smoothing
    for (const term in df) {
        idf[term] = Math.log((N + 1) / (df[term] + 1)) + 1;
    }

    return idf;
}

/**
 * Compute TF-IDF vector
 */
function computeTFIDF(tf, idf) {
    const tfidf = {};
    for (const term in tf) {
        tfidf[term] = tf[term] * (idf[term] || Math.log(foleyDatabase.length + 1));
    }
    return tfidf;
}

/**
 * Compute cosine similarity between two vectors
 */
function cosineSimilarity(vecA, vecB) {
    const allTerms = new Set([...Object.keys(vecA), ...Object.keys(vecB)]);

    let dotProduct = 0;
    let magnitudeA = 0;
    let magnitudeB = 0;

    for (const term of allTerms) {
        const a = vecA[term] || 0;
        const b = vecB[term] || 0;
        dotProduct += a * b;
        magnitudeA += a * a;
        magnitudeB += b * b;
    }

    magnitudeA = Math.sqrt(magnitudeA);
    magnitudeB = Math.sqrt(magnitudeB);

    if (magnitudeA === 0 || magnitudeB === 0) return 0;
    return dotProduct / (magnitudeA * magnitudeB);
}

/**
 * Additional keyword overlap score (direct matching bonus)
 */
function keywordOverlapScore(queryTokens, entryKeywords) {
    const normalizedQuery = new Set(queryTokens.map(t =>
        t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    ));
    const normalizedKeywords = entryKeywords.map(k =>
        k.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    );

    let matches = 0;
    for (const kw of normalizedKeywords) {
        if (normalizedQuery.has(kw)) matches++;
        // Also check partial matches
        for (const qt of normalizedQuery) {
            if (qt.length > 3 && kw.length > 3 && (qt.includes(kw) || kw.includes(qt))) {
                matches += 0.5;
            }
        }
    }

    return matches / Math.max(normalizedKeywords.length, 1);
}

/**
 * Main recommendation function
 * @param {Object} analysis - Output from analyzeScene()
 * @param {number} maxResults - Maximum number of recommendations
 * @returns {Array} Ranked recommendations with scores
 */
export function getRecommendations(analysis, maxResults = 8) {
    const queryTokens = analysis.expandedTokens;

    // Build document corpus: each foley entry's keywords is a document
    const allDocs = foleyDatabase.map(entry => entry.sceneKeywords);
    allDocs.push(queryTokens); // Add query as a document too

    // Compute IDF across all documents
    const idf = computeIDF(allDocs);

    // Compute query TF-IDF
    const queryTF = computeTF(queryTokens);
    const queryTFIDF = computeTFIDF(queryTF, idf);

    // Score each entry
    const scored = foleyDatabase.map(entry => {
        const entryTF = computeTF(entry.sceneKeywords);
        const entryTFIDF = computeTFIDF(entryTF, idf);

        // TF-IDF cosine similarity (primary score)
        const tfidfScore = cosineSimilarity(queryTFIDF, entryTFIDF);

        // Direct keyword overlap (bonus)
        const overlapScore = keywordOverlapScore(queryTokens, entry.sceneKeywords);

        // Combined score (weighted average)
        const combinedScore = (tfidfScore * 0.6) + (overlapScore * 0.4);

        return {
            ...entry,
            scores: {
                tfidf: tfidfScore,
                overlap: overlapScore,
                combined: combinedScore
            },
            confidence: Math.min(Math.round(combinedScore * 100), 99)
        };
    });

    // Filter out zero-score entries and sort by combined score
    const filtered = scored
        .filter(r => r.scores.combined > 0.01)
        .sort((a, b) => b.scores.combined - a.scores.combined)
        .slice(0, maxResults);

    // Assign ranks
    filtered.forEach((rec, i) => {
        rec.rank = i + 1;
    });

    return filtered;
}

/**
 * Generate a foley recipe from recommendations
 */
export function generateRecipe(recommendations, analysis) {
    if (recommendations.length === 0) return null;

    const steps = [];
    const objectsList = [];

    // Add preparation step
    steps.push({
        title: "Préparation de l'espace",
        description: "Installez-vous dans un endroit calme. Préparez votre micro et placez-le à environ 15-30 cm de la zone de travail. Réduisez tout bruit ambiant."
    });

    // Group recommendations by sound layer
    const layerMap = {};
    for (const rec of recommendations.slice(0, 5)) {
        const layer = rec.category;
        if (!layerMap[layer]) layerMap[layer] = [];
        layerMap[layer].push(rec);
        objectsList.push(`${rec.objectName}`);
    }

    // Generate steps per layer
    let stepNum = 1;
    for (const [layer, recs] of Object.entries(layerMap)) {
        for (const rec of recs) {
            stepNum++;
            steps.push({
                title: `Son : ${rec.soundName}`,
                description: `Objet : ${rec.objectName}. ${rec.action}. Difficulté : ${rec.difficulty}/3`
            });
        }
    }

    // Add mixing step
    steps.push({
        title: "Mixage final",
        description: "Superposez les pistes sonores enregistrées dans l'ordre chronologique de la scène. Ajustez les volumes pour un rendu naturel et ajoutez de la réverbération si nécessaire."
    });

    return {
        steps,
        objectsList: [...new Set(objectsList)],
        totalDifficulty: Math.round(recommendations.slice(0, 5).reduce((sum, r) => sum + r.difficulty, 0) / Math.min(recommendations.length, 5)),
        estimatedTime: `${Math.max(5, recommendations.slice(0, 5).length * 3)} - ${recommendations.slice(0, 5).length * 8} minutes`
    };
}
