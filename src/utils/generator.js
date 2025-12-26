// 検索履歴生成ロジック
import { CATEGORIES } from './words';

// 8種類の物語パターン
const PATTERNS = {
    romance: {
        labelJa: '恋愛執着型',
        labelEn: 'Obsessive Love',
        categories: ['romance', 'romance', 'romance', 'selfhate', 'romance', 'funny']
    },
    work: {
        labelJa: '社畜限界型',
        labelEn: 'Corporate Burnout',
        categories: ['work', 'work', 'selfhate', 'work', 'work', 'funny']
    },
    lonely: {
        labelJa: '孤独スパイラル型',
        labelEn: 'Loneliness Spiral',
        categories: ['lonely', 'lonely', 'lonely', 'selfhate', 'lonely', 'funny']
    },
    selfhate: {
        labelJa: '自己嫌悪ループ型',
        labelEn: 'Self-Loathing Loop',
        categories: ['selfhate', 'sns', 'selfhate', 'selfhate', 'lonely', 'funny']
    },
    sns: {
        labelJa: 'SNS疲弊型',
        labelEn: 'Digital Fatigue',
        categories: ['sns', 'sns', 'lonely', 'sns', 'selfhate', 'funny']
    },
    mixed1: {
        labelJa: '混沌カオス型',
        labelEn: 'Chaotic Mind',
        categories: ['romance', 'work', 'lonely', 'selfhate', 'romance', 'funny']
    },
    mixed2: {
        labelJa: '人生迷走型',
        labelEn: 'Life Wanderer',
        categories: ['work', 'lonely', 'romance', 'selfhate', 'sns', 'funny']
    },
    mixed3: {
        labelJa: '全方位崩壊型',
        labelEn: 'Total Collapse',
        categories: ['sns', 'romance', 'work', 'lonely', 'selfhate', 'funny']
    }
};

const PATTERN_KEYS = Object.keys(PATTERNS);

/**
 * 名前からハッシュ値を生成
 */
function hashName(name) {
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
        const char = name.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash; // 32bit整数に変換
    }
    return Math.abs(hash);
}

/**
 * シード値を使った疑似乱数生成
 */
function seededRandom(seed) {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
}

/**
 * 配列からシード値でランダムに1つ選択
 */
function pickFromArray(array, seed) {
    const index = Math.floor(seededRandom(seed) * array.length);
    return array[index];
}

/**
 * 検索時刻を生成（22:00〜25:00の間）
 */
function generateTimes(seed) {
    // 開始時刻: 22:00〜24:00 (22*60=1320分 〜 24*60=1440分)
    const startMinutes = 1320 + Math.floor(seededRandom(seed) * 120);

    const times = [];
    let currentMinutes = startMinutes;

    for (let i = 0; i < 6; i++) {
        // 時刻をフォーマット
        const hours = Math.floor(currentMinutes / 60);
        const mins = currentMinutes % 60;

        // 24時以降は「24:xx」「25:xx」形式で表示
        const displayHours = hours >= 24 ? hours : hours;
        const formattedHours = displayHours.toString().padStart(2, '0');
        const formattedMins = mins.toString().padStart(2, '0');

        times.push(`${formattedHours}:${formattedMins}`);

        // 次の検索までの間隔: 15〜35分
        const interval = 15 + Math.floor(seededRandom(seed + i * 100) * 20);
        currentMinutes += interval;
    }

    return times;
}

/**
 * 検索履歴を生成
 */
export function generateSearchHistory(name) {
    const baseHash = hashName(name);

    // パターンを選択
    const patternKey = PATTERN_KEYS[baseHash % PATTERN_KEYS.length];
    const pattern = PATTERNS[patternKey];

    // 時刻を生成
    const times = generateTimes(baseHash);

    // 各カテゴリから重複しないようにワードを選択
    const usedWords = new Set();
    const searches = [];

    pattern.categories.forEach((categoryName, index) => {
        const categoryWords = CATEGORIES[categoryName];
        let word;
        let attempts = 0;

        // 重複を避けて選択（最大10回試行）
        do {
            word = pickFromArray(categoryWords, baseHash + index * 1000 + attempts);
            attempts++;
        } while (usedWords.has(word) && attempts < 10);

        usedWords.add(word);

        searches.push({
            time: times[index],
            query: word
        });
    });

    return {
        pattern: patternKey,
        labelJa: pattern.labelJa,
        labelEn: pattern.labelEn,
        searches
    };
}
