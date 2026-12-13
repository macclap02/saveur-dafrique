#!/usr/bin/env node
/**
 * Migration & inspection utility to split dense recipe steps into granular, atomic steps:
 *   { stepNumber, title, instruction, durationMinutes, tip }
 * with 0% information loss.
 *
 * Usage:
 *   node scripts/atomize-steps.mjs --input src/data/locales/recipes.en.json --lang en --sample thieboudienne
 *   node scripts/atomize-steps.mjs --input src/data/locales/recipes.en.json --lang en --dry-run
 *   node scripts/atomize-steps.mjs --input src/data/locales/recipes.en.json --lang en --out migrated.en.json
 */

import fs from 'fs';
import path from 'path';

const ABBREVIATIONS = [
    'c.à.s', 'c.a.s', 'c.à.c', 'c.a.c', 'env.', 'min.', 'max.',
    'approx.', 'aprox.', 'col.', 'tsp.', 'tbsp.', 'etc.', 'ex.', 'n°', 'vol.', 'st.',
];

const TRAILING_STOP_WORDS = new Set([
    'de', 'du', 'des', 'd', 'le', 'la', 'les', 'l', 'un', 'une', 'au', 'aux', 'à', 'a',
    'avec', 'dans', 'sur', 'sous', 'par', 'pour', 'vers', 'sans', 'en', 'et', 'ou',
    'qui', 'que', 'qu', 'dont', 'puis', 'pendant', 'jusqu', 'afin', 'tout', 'tous', 'toute', 'toutes',
    'très', 'bien', 'plus', 'moins', 'peu', 'son', 'sa', 'ses', 'leur', 'leurs', 'chaque', 'ce', 'cet', 'cette', 'ces',
    'faire', 'laisser', 'mettre', 'venir',
    'the', 'a', 'an', 'of', 'to', 'in', 'on', 'at', 'by', 'for', 'with', 'from', 'into',
    'onto', 'over', 'under', 'and', 'or', 'but', 'that', 'which', 'while', 'until', 'very', 'well',
    'each', 'all', 'every', 'this', 'these', 'those', 'their', 'its', 'your', 'some', 'set', 'gently', 'carefully',
    'do', 'da', 'dos', 'das', 'no', 'na', 'nos', 'nas', 'em', 'com', 'por', 'para', 'sem',
    'o', 'os', 'as', 'um', 'uma', 'e', 'ou', 'que', 'até', 'bem', 'muito', 'ao', 'aos', 'à', 'às',
    'cada', 'todo', 'toda', 'todos', 'todas', 'este', 'esta', 'esse', 'essa', 'seu', 'sua',
]);

const LEADING_CONTEXT_PATTERNS = [
    /^(?:dans\s+(?:une?|la|le|les|un|votre|ce|cet|cette)\s+[^,]{2,46},\s*)/i,
    /^(?:pendant\s+ce\s+temps,\s*|ensuite,\s*|puis,\s*|enfin,\s*|en\s+fin\s+de\s+cuisson,\s*|hors\s+du\s+feu,\s*|à\s+l['’]aide\s+[^,]{2,36},\s*|au\s+bout\s+de\s+[^,]{2,26},\s*|une\s+fois\s+[^,]{2,36},\s*|après\s+[^,]{2,32},\s*|juste\s+avant\s+[^,]{2,32},\s*|pour\s+[^,]{2,36},\s*|si\s+vous\s+[^,]{2,42},\s*|selon\s+[^,]{2,32},\s*)/i,
    /^(?:in\s+(?:a|the|an|your)\s+[^,]{2,44},\s*)/i,
    /^(?:meanwhile,\s*|next,\s*|then,\s*|finally,\s*|off\s+the\s+heat,\s*|once\s+[^,]{2,36},\s*|after\s+[^,]{2,32},\s*|using\s+[^,]{2,36},\s*|just\s+before\s+[^,]{2,32},\s*|if\s+(?:using|starting)\s+[^,]{2,40},\s*|while\s+[^,]{2,36},\s*)/i,
    /^(?:(?:em\s+uma?|na|no)\s+[^,]{2,44},\s*)/i,
    /^(?:enquanto\s+isso,\s*|em\s+seguida,\s*|depois,\s*|por\s+fim,\s*|fora\s+do\s+fogo,\s*|assim\s+que\s+[^,]{2,36},\s*|após\s+[^,]{2,32},\s*|com\s+ajuda\s+[^,]{2,32},\s*|se\s+(?:usar|partir)\s+[^,]{2,40},\s*)/i,
];

const TIP_SENTENCE_REGEX =
    /^(?:attention\s*[:!]|astuce\s*[:!]|conseil\s*[:!]|note\s*[:!]|important\s*[:!]|secret\s*[:!]|ce\s+geste|cette\s+étape|c['’]est\s+(?:ce\s+qui|la\s+garantie|le\s+secret)|ne\s+(?:jamais|pas|couvrez\s+jamais|percez\s+pas|remuez\s+pas)|évitez\s+de|la\s+(?:pâte|sauce|viande|chair|soupe)(?:\s+\w+)?\s+(?:doit|va)\b|les\s+(?:grains|feuilles|légumes|morceaux|oignons)(?:\s+\w+)?\s+(?:doivent|vont)\b|le\s+(?:manioc|riz|bouillon|maïs|fromage|plat|poisson)(?:\s+\w+)?\s+(?:doit|va)\b|tip\s*[:!]|watch\s+out|this\s+(?:crucial\s+)?step|never\s+|do\s+not\s+|don['’]t\s+|the\s+(?:rice|sauce|broth|dough|mixture|liquid|meat|vegetables|onions|cassava)(?:\s+\w+)?\s+(?:should|will)\b|dica\s*[:!]|atenção\s*[:!]|nunca\s+|não\s+(?:fure|mexa|tampe|deixe\s+queimar)|esse\s+passo|esta\s+etapa|(?:a\s+massa|o\s+caldo|o\s+molho|o\s+arroz|os\s+grãos)(?:\s+\w+)?\s+(?:deve|devem|vai|vão)\b)/i;

const ACTION_STOP_CONNECTOR =
    /\b(?:pendant|jusqu['’]à|afin\s+de|pour\s+que|sans\s+que|en\s+veillant|en\s+remuant|tout\s+en|et\s+(?:laisser|faire|mélanger|servir|réserver|égoutter|cuire|ajouter|retirer)|while|until|so\s+that|for\s+\d+|without\s+|and\s+(?:set|let|cook|simmer|stir|serve|drain|add|gently|generously|bring|arrange)|enquanto|até\s+que|para\s+que|por\s+\d+|sem\s+deixar|e\s+(?:deixar|servir|reservar|escorrer|cozinhar|misturar))\b/i;

const LEAD_IN_PREHEAT_REGEX =
    /^(?:(?:faire\s+chauffer|chauffer|préchauffer)\s+[^.!?]{4,45}\.|heat\s+[^.!?]{4,45}\.|aquecer\s+[^.!?]{4,45}\.|aqueça\s+[^.!?]{4,45}\.)$/i;

function protectAbbreviations(text) {
    let out = text.replace(/(\d)\.(\d)/g, '$1§DEC§$2');
    for (const abbr of ABBREVIATIONS) {
        const escaped = abbr.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        out = out.replace(new RegExp(escaped, 'gi'), (m) => m.replace(/\./g, '§DOT§'));
    }
    return out;
}

function restoreAbbreviations(text) {
    return text.replace(/§DEC§/g, '.').replace(/§DOT§/g, '.');
}

function splitIntoSentences(text) {
    const cleaned = text.replace(/\s+/g, ' ').trim();
    if (!cleaned) return [];
    const protectedText = protectAbbreviations(cleaned);
    const sentences = [];
    let current = '';
    let parenDepth = 0;

    for (let i = 0; i < protectedText.length; i++) {
        const ch = protectedText[i];
        current += ch;
        if (ch === '(') parenDepth++;
        else if (ch === ')' && parenDepth > 0) parenDepth--;

        const next = protectedText[i + 1] ?? '';
        const afterNext = protectedText[i + 2] ?? '';
        if (
            parenDepth === 0 &&
            (ch === '.' || ch === '!' || ch === '?') &&
            (next === '' || (next === ' ' && /[A-ZÀ-ÖØ-Þ0-9«"']/.test(afterNext)))
        ) {
            const trimmed = restoreAbbreviations(current).trim();
            if (trimmed) sentences.push(trimmed);
            current = '';
            if (next === ' ') i++;
        }
    }
    const remainder = restoreAbbreviations(current).trim();
    if (remainder) sentences.push(remainder);
    return sentences;
}

function extractPhaseHeader(text) {
    const match = text.match(/^([^:.!?]{3,75}?)\s*:\s+(.+)$/);
    if (!match) return { phaseTitle: null, body: text.trim() };
    const candidate = match[1].trim();
    const rest = match[2].trim();
    if (
        /\d\s*(?:°c|°f|min|ml|cl|g|kg)\s*$/i.test(candidate) ||
        candidate.split(/\s+/).length > 10 ||
        /^(?:si|if|se|attention|astuce|tip|note|dica)\b/i.test(candidate)
    ) {
        return { phaseTitle: null, body: text.trim() };
    }
    return { phaseTitle: candidate, body: rest };
}

function extractDurationMinutes(text) {
    const hm = text.match(/\b(\d+)\s*h\s*(\d{1,2})?\b/i);
    if (hm) {
        const h = parseInt(hm[1], 10);
        const m = hm[2] ? parseInt(hm[2], 10) : 0;
        if (h > 0 && h <= 6) return h * 60 + m;
    }
    const hw = text.match(/\b(\d+(?:[.,]\d+)?)\s*(?:(?:à|a|to|-|–)\s*\d+(?:[.,]\d+)?\s*)?(?:heures?|hours?|horas?)\b/i);
    if (hw) {
        const h = parseFloat(hw[1].replace(',', '.'));
        if (h > 0 && h <= 6) return Math.round(h * 60);
    }
    const mm = text.match(/\b(\d+)\s*(?:(?:à|a|to|-|–)\s*\d+\s*)?(?:minutes?|mins?|mn|minutos?)\b/i);
    if (mm) {
        const m = parseInt(mm[1], 10);
        if (m > 0 && m <= 360) return m;
    }
    return null;
}

function deriveActionTitle(instruction, fallbackLabel) {
    let working = instruction.trim();
    for (let pass = 0; pass < 2; pass++) {
        let stripped = false;
        for (const regex of LEADING_CONTEXT_PATTERNS) {
            const candidate = working.replace(regex, '').trim();
            if (candidate !== working && candidate.length >= 16) {
                working = candidate;
                stripped = true;
                break;
            }
        }
        if (!stripped) break;
    }
    working = working.replace(/\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();
    working = working.split(/[,;:.!?]/)[0].trim();
    const connectorIdx = working.search(ACTION_STOP_CONNECTOR);
    if (connectorIdx >= 10) working = working.slice(0, connectorIdx).trim();

    let words = working.split(/\s+/).filter(Boolean).slice(0, 6);
    while (words.length > 2 && TRAILING_STOP_WORDS.has(words[words.length - 1].toLowerCase().replace(/['’]$/, ''))) {
        words.pop();
    }
    let title = words.join(' ').replace(/[-–—:,;]+$/, '').trim();
    if (title.length > 48) {
        title = title.slice(0, 48).replace(/\s+\S*$/, '').trim();
        const trimmedWords = title.split(/\s+/);
        while (
            trimmedWords.length > 2 &&
            TRAILING_STOP_WORDS.has(trimmedWords[trimmedWords.length - 1].toLowerCase().replace(/['’]$/, ''))
        ) {
            trimmedWords.pop();
        }
        title = trimmedWords.join(' ');
    }
    if (title.length < 4) return fallbackLabel;
    return title.charAt(0).toUpperCase() + title.slice(1);
}

export function atomizeSteps(steps, lang = 'fr') {
    const result = [];
    for (const rawStep of steps || []) {
        if (rawStep.title && rawStep.instruction) {
            result.push({
                stepNumber: result.length + 1,
                title: rawStep.title.trim(),
                instruction: rawStep.instruction.trim(),
                durationMinutes: rawStep.durationMinutes ?? (rawStep.duration || extractDurationMinutes(rawStep.instruction)),
                tip: rawStep.tip ?? null,
            });
            continue;
        }
        const rawText = (rawStep.instruction || rawStep.description || '').trim();
        if (!rawText) continue;

        const { phaseTitle, body } = extractPhaseHeader(rawText);
        const sentences = splitIntoSentences(body);
        const grouped = [];

        for (let i = 0; i < sentences.length; i++) {
            const sentence = sentences[i];
            const prev = grouped[grouped.length - 1];
            if (prev && TIP_SENTENCE_REGEX.test(sentence)) {
                prev.tip = prev.tip ? `${prev.tip} ${sentence}` : sentence;
                continue;
            }
            if (
                !prev &&
                sentences.length > 1 &&
                LEAD_IN_PREHEAT_REGEX.test(sentence) &&
                !extractDurationMinutes(sentence)
            ) {
                grouped.push({ instruction: `${sentence} ${sentences[i + 1]}`, tip: null });
                i++;
                continue;
            }
            if (prev && sentence.length < 48 && !extractDurationMinutes(sentence)) {
                prev.instruction = `${prev.instruction} ${sentence}`;
                continue;
            }
            grouped.push({ instruction: sentence, tip: null });
        }

        const durations = grouped.map((g) => extractDurationMinutes(g.instruction));
        const hasExplicit = durations.some((d) => d !== null);
        const legacyDuration = rawStep.duration && rawStep.duration > 0 ? rawStep.duration : null;
        let fallbackIdx = -1;
        if (!hasExplicit && legacyDuration !== null) {
            const cookIdx = grouped.findIndex((g) =>
                /\b(?:cuire|mijoter|frire|dorer|rôtir|griller|bouillir|reposer|mariner|simmer|cook|boil|bake|fry|roast|marinate|rest|cozinhar|ferver|fritar|assar|dourar|descansar|marinar)\b/i.test(g.instruction)
            );
            fallbackIdx = cookIdx >= 0 ? cookIdx : grouped.length - 1;
        }

        grouped.forEach((item, subIdx) => {
            const stepNumber = result.length + 1;
            const fallback = lang === 'en' ? `Step ${stepNumber}` : lang === 'pt' ? `Etapa ${stepNumber}` : `Étape ${stepNumber}`;
            const title =
                subIdx === 0 && phaseTitle
                    ? phaseTitle.charAt(0).toUpperCase() + phaseTitle.slice(1)
                    : deriveActionTitle(item.instruction, fallback);
            result.push({
                stepNumber,
                title,
                instruction: item.instruction,
                durationMinutes: durations[subIdx] !== null ? durations[subIdx] : subIdx === fallbackIdx ? legacyDuration : null,
                tip: item.tip,
            });
        });
    }
    return result;
}

function normalizeWords(str) {
    return str
        .toLowerCase()
        .replace(/[^\p{L}\p{N}]+/gu, ' ')
        .trim()
        .split(/\s+/)
        .filter(Boolean);
}

function verifyLossless(originalSteps, atomicSteps) {
    const origWords = normalizeWords(
        originalSteps.map((s) => s.instruction || s.description || '').join(' ')
    );
    const atomWords = new Set(
        normalizeWords(
            atomicSteps.map((s) => `${s.title} ${s.instruction} ${s.tip || ''}`).join(' ')
        )
    );
    const missing = origWords.filter((w) => !atomWords.has(w));
    return { ok: missing.length === 0, missing };
}

const args = process.argv.slice(2);
const getArg = (flag) => {
    const idx = args.indexOf(flag);
    return idx >= 0 ? args[idx + 1] : null;
};

if (args.length > 0) {
    const inputPath = getArg('--input') || 'src/data/locales/recipes.en.json';
    const lang = getArg('--lang') || (inputPath.includes('.pt.') ? 'pt' : inputPath.includes('.en.') ? 'en' : 'fr');
    const sampleId = getArg('--sample');
    const outPath = getArg('--out');
    const dryRun = args.includes('--dry-run');

    const raw = JSON.parse(fs.readFileSync(path.resolve(inputPath), 'utf8'));
    const entries = Array.isArray(raw) ? raw : Object.values(raw);

    if (sampleId) {
        const target = entries.find((r) => r.id === sampleId);
        if (!target) {
            console.error(`Recipe "${sampleId}" not found in ${inputPath}`);
            process.exit(1);
        }
        const migrated = atomizeSteps(target.steps, lang);
        const check = verifyLossless(target.steps, migrated);
        console.log(JSON.stringify({
            id: target.id,
            title: target.title,
            originalStepCount: target.steps.length,
            atomicStepCount: migrated.length,
            losslessVerified: check.ok,
            steps: migrated,
        }, null, 2));
        process.exit(check.ok ? 0 : 1);
    }

    let totalOriginal = 0;
    let totalAtomic = 0;
    let lossCount = 0;
    const migratedMap = Array.isArray(raw) ? [] : {};

    for (const recipe of entries) {
        const atomic = atomizeSteps(recipe.steps, lang);
        const check = verifyLossless(recipe.steps, atomic);
        totalOriginal += recipe.steps.length;
        totalAtomic += atomic.length;
        if (!check.ok) {
            lossCount++;
            console.warn(`Word loss in ${recipe.id}:`, check.missing);
        }
        const updated = { ...recipe, steps: atomic };
        if (Array.isArray(migratedMap)) migratedMap.push(updated);
        else migratedMap[recipe.id] = updated;
    }

    console.log(
        `Processed ${entries.length} recipes (${inputPath}): ${totalOriginal} dense steps -> ${totalAtomic} atomic steps (avg ${(totalAtomic / entries.length).toFixed(1)} steps/recipe). Lossless failures: ${lossCount}.`
    );

    if (outPath && !dryRun) {
        fs.writeFileSync(path.resolve(outPath), JSON.stringify(migratedMap, null, 2), 'utf8');
        console.log(`Wrote migrated JSON to ${outPath}`);
    }
}
