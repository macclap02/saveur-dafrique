import type { AtomicStep, Recipe, Step } from '../types';

export type SupportedLang = 'fr' | 'en' | 'pt';

const ABBREVIATIONS = [
    'c.à.s',
    'c.a.s',
    'c.à.c',
    'c.a.c',
    'env.',
    'min.',
    'max.',
    'approx.',
    'aprox.',
    'col.',
    'tsp.',
    'tbsp.',
    'etc.',
    'ex.',
    'n°',
    'vol.',
    'st.',
];

const TRAILING_STOP_WORDS = new Set([
    // FR
    'de', 'du', 'des', 'd', 'le', 'la', 'les', 'l', 'un', 'une', 'au', 'aux', 'à', 'a',
    'avec', 'dans', 'sur', 'sous', 'par', 'pour', 'vers', 'sans', 'en', 'et', 'ou',
    'qui', 'que', 'qu', 'dont', 'puis', 'pendant', 'jusqu', 'afin', 'tout', 'tous', 'toute', 'toutes',
    'très', 'bien', 'plus', 'moins', 'peu', 'son', 'sa', 'ses', 'leur', 'leurs', 'chaque', 'ce', 'cet', 'cette', 'ces',
    'faire', 'laisser', 'mettre', 'venir',
    // EN
    'the', 'a', 'an', 'of', 'to', 'in', 'on', 'at', 'by', 'for', 'with', 'from', 'into',
    'onto', 'over', 'under', 'and', 'or', 'but', 'that', 'which', 'while', 'until', 'very', 'well',
    'each', 'all', 'every', 'this', 'these', 'those', 'their', 'its', 'your', 'some', 'set', 'gently', 'carefully',
    // PT
    'do', 'da', 'dos', 'das', 'no', 'na', 'nos', 'nas', 'em', 'com', 'por', 'para', 'sem',
    'o', 'os', 'as', 'um', 'uma', 'e', 'ou', 'que', 'até', 'bem', 'muito', 'ao', 'aos', 'à', 'às',
    'cada', 'todo', 'toda', 'todos', 'todas', 'este', 'esta', 'esse', 'essa', 'seu', 'sua',
]);

const LEADING_CONTEXT_PATTERNS: RegExp[] = [
    // FR
    /^(?:dans\s+(?:une?|la|le|les|un|votre|ce|cet|cette)\s+[^,]{2,46},\s*)/i,
    /^(?:pendant\s+ce\s+temps,\s*|ensuite,\s*|puis,\s*|enfin,\s*|en\s+fin\s+de\s+cuisson,\s*|hors\s+du\s+feu,\s*|à\s+l['’]aide\s+[^,]{2,36},\s*|au\s+bout\s+de\s+[^,]{2,26},\s*|une\s+fois\s+[^,]{2,36},\s*|après\s+[^,]{2,32},\s*|juste\s+avant\s+[^,]{2,32},\s*|pour\s+[^,]{2,36},\s*|si\s+vous\s+[^,]{2,42},\s*|selon\s+[^,]{2,32},\s*)/i,
    // EN
    /^(?:in\s+(?:a|the|an|your)\s+[^,]{2,44},\s*)/i,
    /^(?:meanwhile,\s*|next,\s*|then,\s*|finally,\s*|off\s+the\s+heat,\s*|once\s+[^,]{2,36},\s*|after\s+[^,]{2,32},\s*|using\s+[^,]{2,36},\s*|just\s+before\s+[^,]{2,32},\s*|if\s+(?:using|starting)\s+[^,]{2,40},\s*|while\s+[^,]{2,36},\s*)/i,
    // PT
    /^(?:(?:em\s+uma?|na|no)\s+[^,]{2,44},\s*)/i,
    /^(?:enquanto\s+isso,\s*|em\s+seguida,\s*|depois,\s*|por\s+fim,\s*|fora\s+do\s+fogo,\s*|assim\s+que\s+[^,]{2,36},\s*|após\s+[^,]{2,32},\s*|com\s+ajuda\s+[^,]{2,32},\s*|se\s+(?:usar|partir)\s+[^,]{2,40},\s*)/i,
];

const TIP_SENTENCE_REGEX =
    /^(?:attention\s*[:!]|astuce\s*[:!]|conseil\s*[:!]|note\s*[:!]|important\s*[:!]|secret\s*[:!]|ce\s+geste|cette\s+étape|c['’]est\s+(?:ce\s+qui|la\s+garantie|le\s+secret)|ne\s+(?:jamais|pas|couvrez\s+jamais|percez\s+pas|remuez\s+pas)|évitez\s+de|la\s+(?:pâte|sauce|viande|chair|soupe)(?:\s+\w+)?\s+(?:doit|va)\b|les\s+(?:grains|feuilles|légumes|morceaux|oignons)(?:\s+\w+)?\s+(?:doivent|vont)\b|le\s+(?:manioc|riz|bouillon|maïs|fromage|plat|poisson)(?:\s+\w+)?\s+(?:doit|va)\b|tip\s*[:!]|watch\s+out|this\s+(?:crucial\s+)?step|never\s+|do\s+not\s+|don['’]t\s+|the\s+(?:rice|sauce|broth|dough|mixture|liquid|meat|vegetables|onions|cassava)(?:\s+\w+)?\s+(?:should|will)\b|dica\s*[:!]|atenção\s*[:!]|nunca\s+|não\s+(?:fure|mexa|tampe|deixe\s+queimar)|esse\s+passo|esta\s+etapa|(?:a\s+massa|o\s+caldo|o\s+molho|o\s+arroz|os\s+grãos)(?:\s+\w+)?\s+(?:deve|devem|vai|vão)\b)/i;

const ACTION_STOP_CONNECTOR =
    /\b(?:pendant|jusqu['’]à|afin\s+de|pour\s+que|sans\s+que|en\s+veillant|en\s+remuant|tout\s+en|et\s+(?:laisser|faire|mélanger|servir|réserver|égoutter|cuire|ajouter|retirer)|while|until|so\s+that|for\s+\d+|without\s+|and\s+(?:set|let|cook|simmer|stir|serve|drain|add|gently|generously|bring|arrange)|enquanto|até\s+que|para\s+que|por\s+\d+|sem\s+deixar|e\s+(?:deixar|servir|reservar|escorrer|cozinhar|misturar))\b/i;

const LEAD_IN_PREHEAT_REGEX =
    /^(?:(?:faire\s+chauffer|chauffer|préchauffer)\s+[^.!?]{4,45}\.|heat\s+[^.!?]{4,45}\.|aquecer\s+[^.!?]{4,45}\.|aqueça\s+[^.!?]{4,45}\.)$/i;

function protectAbbreviations(text: string): string {
    let out = text;
    out = out.replace(/(\d)\.(\d)/g, '$1§DEC§$2');
    for (let i = 0; i < ABBREVIATIONS.length; i++) {
        const abbr = ABBREVIATIONS[i];
        const escaped = abbr.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        out = out.replace(new RegExp(escaped, 'gi'), (match) => match.replace(/\./g, '§DOT§'));
    }
    return out;
}

function restoreAbbreviations(text: string): string {
    return text.replace(/§DEC§/g, '.').replace(/§DOT§/g, '.');
}

/**
 * Splits a dense paragraph into clean sentences without breaking abbreviations,
 * decimals, or parenthetical clauses.
 */
function splitIntoSentences(text: string): string[] {
    const cleaned = text.replace(/\s+/g, ' ').trim();
    if (!cleaned) return [];

    const protectedText = protectAbbreviations(cleaned);
    const sentences: string[] = [];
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

/**
 * Extracts an explicit leading phase title ("Phase Title : rest...") if present.
 */
function extractPhaseHeader(text: string): { phaseTitle: string | null; body: string } {
    const match = text.match(/^([^:.!?]{3,75}?)\s*:\s+(.+)$/);
    if (!match) {
        return { phaseTitle: null, body: text.trim() };
    }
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

/**
 * Parses an explicit duration in minutes from an atomic instruction (returns null if none found).
 * For ranges like "20 à 25 minutes", returns the lower bound (20) so the chef checks in time.
 */
export function extractDurationMinutes(text: string): number | null {
    const hmMatch = text.match(/\b(\d+)\s*h\s*(\d{1,2})?\b/i);
    if (hmMatch) {
        const hours = parseInt(hmMatch[1], 10);
        const mins = hmMatch[2] ? parseInt(hmMatch[2], 10) : 0;
        if (hours > 0 && hours <= 6) {
            return hours * 60 + mins;
        }
    }

    const hourWordMatch = text.match(
        /\b(\d+(?:[.,]\d+)?)\s*(?:(?:à|a|to|-|–)\s*\d+(?:[.,]\d+)?\s*)?(?:heures?|hours?|horas?)\b/i
    );
    if (hourWordMatch) {
        const hours = parseFloat(hourWordMatch[1].replace(',', '.'));
        if (hours > 0 && hours <= 6) {
            return Math.round(hours * 60);
        }
    }

    const minMatch = text.match(/\b(\d+)\s*(?:(?:à|a|to|-|–)\s*\d+\s*)?(?:minutes?|mins?|mn|minutos?)\b/i);
    if (minMatch) {
        const mins = parseInt(minMatch[1], 10);
        if (mins > 0 && mins <= 360) {
            return mins;
        }
    }

    return null;
}

/**
 * Builds a concise, human-readable action title for an atomic step.
 */
function deriveActionTitle(instruction: string, fallbackLabel: string): string {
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

    // Drop parentheticals for title generation
    working = working.replace(/\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();

    // Take first clause before major punctuation
    working = working.split(/[,;:.!?]/)[0].trim();

    // Trim before duration / conjunction connectors when a solid verb+object already precedes it
    const connectorIdx = working.search(ACTION_STOP_CONNECTOR);
    if (connectorIdx >= 10) {
        working = working.slice(0, connectorIdx).trim();
    }

    let words = working.split(/\s+/).filter(Boolean);
    if (words.length > 6) {
        words = words.slice(0, 6);
    }

    while (
        words.length > 2 &&
        TRAILING_STOP_WORDS.has(words[words.length - 1].toLowerCase().replace(/['’]$/, ''))
    ) {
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

    if (title.length < 4) {
        return fallbackLabel;
    }

    return title.charAt(0).toUpperCase() + title.slice(1);
}

function getFallbackTitle(stepNumber: number, lang: SupportedLang): string {
    if (lang === 'en') return `Step ${stepNumber}`;
    if (lang === 'pt') return `Etapa ${stepNumber}`;
    return `Étape ${stepNumber}`;
}

/**
 * Converts a recipe's steps (legacy dense format or already-atomic format) into
 * granular, atomic 1-action steps with zero information loss.
 */
export function atomizeSteps(steps: Step[], lang: SupportedLang = 'fr'): AtomicStep[] {
    if (!steps || steps.length === 0) return [];

    const result: AtomicStep[] = [];

    for (const rawStep of steps) {
        // Already natively structured as an atomic step
        if (rawStep.title && rawStep.instruction) {
            result.push({
                stepNumber: result.length + 1,
                title: rawStep.title.trim(),
                instruction: rawStep.instruction.trim(),
                durationMinutes:
                    rawStep.durationMinutes !== undefined
                        ? rawStep.durationMinutes
                        : rawStep.duration && rawStep.duration > 0
                        ? rawStep.duration
                        : extractDurationMinutes(rawStep.instruction),
                tip: rawStep.tip ?? null,
            });
            continue;
        }

        const rawText = (rawStep.instruction || rawStep.description || '').trim();
        if (!rawText) continue;

        const { phaseTitle, body } = extractPhaseHeader(rawText);
        const sentences = splitIntoSentences(body);

        if (sentences.length === 0) continue;

        const grouped: { instruction: string; tip: string | null }[] = [];

        for (let i = 0; i < sentences.length; i++) {
            const sentence = sentences[i];
            const prev = grouped[grouped.length - 1];

            // Attach pure cautionary/outcome tip sentences to the preceding action step
            if (prev && TIP_SENTENCE_REGEX.test(sentence)) {
                prev.tip = prev.tip ? `${prev.tip} ${sentence}` : sentence;
                continue;
            }

            // Merge tiny lead-in preheat sentences ("Heat the peanut oil in the pot.") with the immediate next action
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

            // Merge short trailing transitions ("Réserver.", "Carefully remove the fish and set aside.") into the action that produced them
            if (prev && sentence.length < 48 && !extractDurationMinutes(sentence)) {
                prev.instruction = `${prev.instruction} ${sentence}`;
                continue;
            }

            grouped.push({ instruction: sentence, tip: null });
        }

        const extractedDurations = grouped.map((g) => extractDurationMinutes(g.instruction));
        const hasAnyExplicitDuration = extractedDurations.some((d) => d !== null);
        const legacyDuration = rawStep.duration && rawStep.duration > 0 ? rawStep.duration : null;

        let fallbackDurationIdx = -1;
        if (!hasAnyExplicitDuration && legacyDuration !== null) {
            const cookIdx = grouped.findIndex((g) =>
                /\b(?:cuire|mijoter|frire|dorer|rôtir|griller|bouillir|reposer|mariner|simmer|cook|boil|bake|fry|roast|marinate|rest|cozinhar|ferver|fritar|assar|dourar|descansar|marinar)\b/i.test(
                    g.instruction
                )
            );
            fallbackDurationIdx = cookIdx >= 0 ? cookIdx : grouped.length - 1;
        }

        grouped.forEach((item, subIdx) => {
            const stepNumber = result.length + 1;
            const title =
                subIdx === 0 && phaseTitle
                    ? phaseTitle.charAt(0).toUpperCase() + phaseTitle.slice(1)
                    : deriveActionTitle(item.instruction, getFallbackTitle(stepNumber, lang));

            const durationMinutes =
                extractedDurations[subIdx] !== null
                    ? extractedDurations[subIdx]
                    : subIdx === fallbackDurationIdx
                    ? legacyDuration
                    : null;

            result.push({
                stepNumber,
                title,
                instruction: item.instruction,
                durationMinutes,
                tip: item.tip,
            });
        });
    }

    return result;
}

export function atomizeRecipeSteps(recipe: Recipe, lang: SupportedLang = 'fr'): AtomicStep[] {
    return atomizeSteps(recipe.steps, lang);
}

/**
 * Splits a long historical text (> threshold chars) cleanly on a sentence boundary
 * for a fluid accordion preview without ever using CSS line-clamp or cutting mid-word.
 */
export function splitHistoricalPreview(
    text: string,
    threshold = 450
): { needsAccordion: boolean; preview: string; fullText: string } {
    const fullText = text.trim();
    if (fullText.length <= threshold) {
        return { needsAccordion: false, preview: fullText, fullText };
    }

    const sentences = splitIntoSentences(fullText);
    if (sentences.length <= 1) {
        return { needsAccordion: false, preview: fullText, fullText };
    }

    let preview = '';
    for (const sentence of sentences) {
        const candidate = preview ? `${preview} ${sentence}` : sentence;
        if (preview && candidate.length > 340) {
            break;
        }
        preview = candidate;
    }

    if (!preview || preview.length >= fullText.length - 40) {
        return { needsAccordion: false, preview: fullText, fullText };
    }

    return { needsAccordion: true, preview, fullText };
}
