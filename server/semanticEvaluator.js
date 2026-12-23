import { problemGuides } from './problemGuides.js';

/**
 * Semantic Concept & Pattern Evaluator for DSA Pattern Hunt
 * Evaluates the meaning, intent, data structures, techniques, and validity of user answers.
 */

const DATA_STRUCTURE_PATTERNS = [
  { name: 'Array', regex: /\b(array|vector|list|slice|sequence)\b/i },
  { name: 'HashMap', regex: /\b(hashmap|hash\s*map|dictionary|dict|unordered_map|map|frequency\s*map)\b/i },
  { name: 'HashSet', regex: /\b(hashset|hash\s*set|set|unordered_set)\b/i },
  { name: 'Stack', regex: /\b(stack)\b/i },
  { name: 'Queue', regex: /\b(queue|deque|double\s*ended\s*queue)\b/i },
  { name: 'Heap / Priority Queue', regex: /\b(heap|priority\s*queue|pq|min\s*heap|max\s*heap)\b/i },
  { name: 'Linked List', regex: /\b(linked\s*list|singly\s*linked|doubly\s*linked|head|tail|node)\b/i },
  { name: 'Binary Tree', regex: /\b(binary\s*tree|tree|bst|root|leaf|nodes?)\b/i },
  { name: 'Graph', regex: /\b(graph|adjacency\s*list|matrix|vertices|edges)\b/i },
  { name: 'Trie', regex: /\b(trie|prefix\s*tree)\b/i },
  { name: 'Segment Tree', regex: /\b(segment\s*tree|fenwick|bit\s*tree)\b/i },
  { name: 'Disjoint Set (DSU)', regex: /\b(disjoint\s*set|dsu|union\s*find)\b/i }
];

const TECHNIQUE_PATTERNS = [
  { name: 'Sorting', regex: /\b(sort|sorting|sorted)\b/i },
  { name: 'Hashing', regex: /\b(hash|hashing|hashmap|hashset|dict|dictionary)\b/i },
  { name: 'Two Pointers', regex: /\b(two\s*pointers?|2\s*pointers?|left\s*(?:and|&)\s*right|start\s*(?:and|&)\s*end|two\s*indices)\b/i },
  { name: 'Binary Search', regex: /\b(binary\s*search|logarithmic|halv(?:e|ing))\b/i },
  { name: 'Recursion', regex: /\b(recursion|recursive|recursively)\b/i },
  { name: 'Memoization', regex: /\b(memoiz(?:e|ation)|dp\s*cache|store\s*subproblems?)\b/i },
  { name: 'Bit Manipulation', regex: /\b(bitwise|bit\s*manipulation|xor|bitmask)\b/i }
];

const PATTERN_KNOWLEDGE_BASE = {
  "Prefix Sum": {
    canonicalName: "Prefix Sum",
    aliases: ["prefix sum", "prefix sums", "cumulative sum", "running sum", "prefix array"],
    phraseMatchers: [
      /store\s+(?:the\s+)?previous\s+prefix\s+sum/i,
      /cumulative\s+sum\s+array/i,
      /sum\s+from\s+0\s+to\s+i/i,
      /prefix\s*\+?\s*hash\s*map/i,
      /prefix\s*sum\s*(?:with|\+)\s*(?:hash|map|dictionary)/i
    ]
  },

  "Two Pointer": {
    canonicalName: "Two Pointers",
    aliases: ["two pointer", "two pointers", "2 pointer", "2 pointers", "left right pointer", "left and right pointer", "left/right pointer", "two indices", "start and end pointer", "opposite direction pointers", "two pointer approach"],
    phraseMatchers: [
      /(?:left|start|first)\s+(?:and|&|\+)\s+(?:right|end|second)\s+pointers?\b/i,
      /one\s+pointer\s+at\s+(?:left|start|beginning)\s+and\s+another\s+at\s+(?:right|end)/i,
      /pointer(?:s)?\s+(?:from|at)\s+both\s+ends/i,
      /move\s+(?:left|right|pointers?)\s+toward(?:s)?\s+each\s+other/i,
      /keep\s+one\s+(?:index|pointer)\s+at\s+start\s+and\s+one\s+at\s+end/i,
      /sort\s+(?:and|\+|\s+and\s+use\s+)?two\s+pointer/i,
      /maintain\s+(?:left|start)\s+and\s+(?:right|end)/i,
      /use\s+two\s+indices/i,
      /\bsort\s+and\s+find\s+(?:a\s+)?pair\b/i,
      /\b(?:sum|add|compare)\s+(?:only\s+)?(?:the\s+)?(?:two\s+)?(?:endpoints|end points|ends)\b/i
    ]
  },

  "Sorting": {
    canonicalName: "Sorting",
    aliases: ["sort", "sorting", "quicksort", "merge sort", "heap sort"],
    phraseMatchers: [/\bsort\s+(?:the\s+)?(?:array|list|elements|numbers)\b/i]
  },

  "Sliding Window": {
    canonicalName: "Sliding Window",
    aliases: ["sliding window", "sliding windows", "moving window", "variable window", "fixed window", "dynamic window", "window approach"],
    phraseMatchers: [
      /expand\s+(?:and|&)\s+shrink\s+window/i,
      /maintain\s+a\s+(?:sliding\s+)?window/i,
      /window\s+of\s+size\s+k/i,
      /left\s+and\s+right\s+bound(?:ary)?\s+of\s+window/i,
      /remove\s+element(?:s)?\s+from\s+left\s+when/i,
      /shrink\s+window\s+from\s+left/i,
      /expand\s+window/i
    ]
  },

  "Binary Search": {
    canonicalName: "Binary Search",
    aliases: ["binary search", "binarysearch", "bs", "binary searching", "logarithmic search", "half search space", "binary search on answer"],
    phraseMatchers: [
      /divid(?:e|ing)\s+(?:the\s+)?search\s+(?:space|range)\s+in\s+half/i,
      /repeatedly\s+halv(?:e|ing)\s+the\s+range/i,
      /(?:left|low)\s*\+\s*\(\s*(?:right|high)\s*-\s*(?:left|low)\s*\)\s*\/\s*2/i,
      /mid\s*=\s*\(?left\s*\+\s*right\)?\s*\/\s*2/i,
      /search\s+using\s+mid/i,
      /check\s+middle\s+element/i
    ]
  },

  "Hashing": {
    canonicalName: "Hashing / HashMap",
    aliases: ["hashing", "hashmap", "hash map", "hash set", "hashset", "dictionary", "dict", "map", "frequency map", "hash table", "hashtable"],
    phraseMatchers: [
      /\btarget\s+minus\s+current\b/i,
      /store\s+frequenc(?:y|ies)\s+in\s+(?:a\s+)?map/i,
      /lookup\s+in\s+o\(1\)/i,
      /hash\s+map\s+to\s+store/i,
      /check\s+if\s+seen\s+in\s+(?:set|map)/i
    ]
  },

  "Monotonic Stack": {
    canonicalName: "Monotonic Stack",
    aliases: ["monotonic stack", "mono stack", "monotonically increasing stack", "monotonically decreasing stack", "stack for next greater"],
    phraseMatchers: [
      /stack\s+and\s+remove\s+element(?:s)?\s+while\s+(?:current|val)/i,
      /pop\s+smaller\s+element(?:s)?\s+from\s+stack/i,
      /pop\s+greater\s+element(?:s)?\s+from\s+stack/i,
      /next\s+greater\s+element\s+using\s+stack/i,
      /next\s+smaller\s+element/i
    ]
  },

  "Fast & Slow Pointer": {
    canonicalName: "Fast & Slow Pointers (Floyd's Cycle)",
    aliases: ["fast and slow", "fast slow", "floyd cycle", "floyd's cycle", "tortoise and hare", "cycle detection"],
    phraseMatchers: [
      /fast\s+pointer\s+moves?\s+2\s+steps\s+slow\s+pointer\s+moves?\s+1\s+step/i,
      /two\s+pointer(?:s)?\s+cycle\s+detection/i,
      /tortoise\s+and\s+hare/i
    ]
  },

  "Top K Elements": {
    canonicalName: "Top K Elements / Priority Queue",
    aliases: ["top k", "kth largest", "kth smallest", "min heap for top k", "max heap", "priority queue"],
    phraseMatchers: [
      /use\s+a\s+(?:min|max)?\s*heap\s+of\s+size\s+k/i,
      /priority\s+queue\s+to\s+keep\s+top\s+k/i
    ]
  },

  "BFS": {
    canonicalName: "Breadth-First Search (BFS)",
    aliases: ["bfs", "breadth first search", "level order", "level order traversal", "queue traversal"],
    phraseMatchers: [
      /explore\s+level\s+by\s+level/i,
      /use\s+a\s+queue\s+to\s+traverse/i,
      /shortest\s+path\s+unweighted/i
    ]
  },

  "DFS": {
    canonicalName: "Depth-First Search (DFS)",
    aliases: ["dfs", "depth first search", "preorder", "inorder", "postorder", "recursive graph traversal"],
    phraseMatchers: [
      /explore\s+deeply\s+first/i,
      /recursive\s+traversal\s+using\s+stack/i,
      /backtrack\s+when\s+reaching\s+leaf/i
    ]
  },

  "Dynamic Programming": {
    canonicalName: "Dynamic Programming (DP)",
    aliases: ["dp", "dynamic programming", "memoization", "tabulation", "state transition", "overlapping subproblems"],
    phraseMatchers: [
      /store\s+results\s+of\s+subproblems/i,
      /memoiz(?:e|ation)/i,
      /bottom\s+up\s+dp/i,
      /top\s+down\s+dp/i,
      /state\s+transition\s+equation/i
    ]
  },

  "Backtracking": {
    canonicalName: "Backtracking",
    aliases: ["backtracking", "backtrack", "try all combinations", "decision tree exploration"],
    phraseMatchers: [
      /choose\s+explore\s+unchoose/i,
      /recursively\s+try\s+all\s+(?:possibilities|combinations|permutations)/i,
      /undo\s+(?:the\s+)?choice/i
    ]
  },

  "Greedy": {
    canonicalName: "Greedy Algorithm",
    aliases: ["greedy", "greedy approach", "make locally optimal choice", "interval scheduling"],
    phraseMatchers: [
      /make\s+locally\s+optimal\s+choice/i,
      /pick\s+best\s+at\s+each\s+step/i,
      /sort\s+by\s+end\s+time/i
    ]
  }
};

// Only explicitly grouped names share an answer family. Standalone techniques
// keep their own names so a shared word cannot make two approaches equivalent.
const FAMILY_MEMBERS = {
  "Sorting": ["Sorting-Based Problems"],
  "Two Pointer": [
    "Two Sum", "Three Sum", "Four Sum", "Opposite Direction", "Sorted Array Two Pointer",
    "Container With Most Water", "Trapping Rain Water", "Remove Nth Node", "Merge Two Lists"
  ],
  "Hashing": ["Character Frequency", "Anagram"],
  "Sliding Window": [
    "Fixed Size Window", "Variable Size Window", "Minimum Window Substring",
    "Window with Frequency Map", "At Most K Distinct"
  ],
  "Binary Search": [
    "Basic Binary Search", "Binary Search on Answer", "Aggressive Cows", "Book Allocation",
    "Capacity to Ship Packages", "Find Minimum in Rotated Array", "First Occurrence",
    "Koko Eating Bananas", "Median of Two Sorted Arrays", "Peak Element", "Search Insert Position",
    "Search in Rotated (Duplicates)", "Search in Rotated Sorted Array", "Split Array"
  ],
  "Monotonic Stack": ["Next Greater Element", "Next Smaller Element", "Stock Span", "Largest Rectangle in Histogram"],
  "Monotonic Queue": ["Sliding Window Maximum"],
  "Fast & Slow Pointer": ["Cycle Detection", "Cycle Entry Point", "Middle of Linked List"],
  "Top K Elements": ["Kth Largest/Smallest", "K Closest Elements"],
  "Heap": ["Min Heap", "Merge K Lists", "Merge K Sorted Lists", "Median from Data Stream"],
  "Stack": ["Stack Basics", "Expression Evaluation", "Parentheses Matching"],
  "Queue": ["Queue Basics", "Circular Queue", "Deque"],
  "BFS": ["BFS / Level Order", "Multi-source BFS", "Word Ladder", "Zigzag Traversal"],
  "DFS": ["DFS Traversals", "Root to Leaf Paths", "Connected Components", "Grid Graphs"],
  "Dynamic Programming": [
    "0/1 Knapsack", "2D DP", "Bitmask DP", "Climbing Stairs", "Coin Change", "DP on Trees",
    "DP with Bitmask + Graph", "Edit Distance", "Fibonacci / 1D DP", "Grid DP", "House Robber",
    "Interval DP", "Longest Common Subsequence", "Longest Increasing Subsequence",
    "Matrix Chain Multiplication", "Palindrome DP", "State Machine DP", "Stock DP", "String DP",
    "Subset Sum", "Target Sum", "Traveling Salesman (Bitmask)", "Unbounded Knapsack"
  ],
  "Backtracking": [
    "Combination Sum", "Combinations", "Generate Parentheses", "Grid Backtracking", "N-Queens",
    "Palindrome Partitioning", "Permutations", "Rat in a Maze", "Subset Backtracking",
    "Subsets", "Sudoku Solver", "Word Search"
  ],
  "Greedy": [
    "Activity Selection", "Fractional Knapsack", "Gas Station", "Greedy + Heap", "Greedy + Sorting",
    "Interval Scheduling", "Job Sequencing", "Jump Game", "Task Scheduling"
  ],
  "Union Find": ["DSU Basics", "Union by Rank/Size", "Cycle Detection with DSU", "Number of Components"],
  "Kruskal's MST": ["Kruskal's with DSU"],
  "Topological Sort": ["Topological Sort (DFS)", "Topological Sort (Kahn's)"],
  "Trie": ["Trie Construction", "Auto-complete", "Prefix Matching", "Word Search with Trie", "XOR Trie"],
  "Segment Tree": ["Point Update", "Range Min/Max Query", "Range Update (Lazy Propagation)"],
  "Bit Manipulation": ["Basic Bit Operations", "Counting Bits", "Power of Two"],
  "XOR": ["XOR Tricks", "Single Number"],
  "Binary Search Tree": ["Search", "Insert", "Delete", "Validate BST", "Recover BST", "Balanced BST Construction", "Kth Smallest/Largest"],
  "Lowest Common Ancestor": ["LCA in BST"],
  "Reversal": ["Reverse in Groups"],
  "String Matching": ["Pattern Matching"],
};

const EXTRA_ALIASES = {
  "Brute Force": ["brute-force", "bruteforce", "nested loops", "double loop", "exhaustive search", "check every pair", "try all pairs", "check all pairs", "enumerate all pairs", "two nested loops"],
  "Hashing": ["hashing", "hash", "frequency table", "unordered_map", "unordered_set", "complement lookup"],
  "Binary Search": ["bisection", "lower_bound", "upper_bound", "binary-search"],
  "Sliding Window": ["sliding-window", "slidingwindow", "fixed size sliding window", "variable length window"],
  "Two Pointer": ["opposite pointers", "left and right pointers", "2 sum", "3 sum", "4 sum", "pair sum", "triplet sum", "quadruplet sum", "two-pointer", "two-pointers", "twopointers", "twopointer", "opposite ends", "left and right indices", "slow and fast pointers", "read and write pointers"],
  "Fast & Slow Pointer": ["slow and fast", "floyd's cycle detection", "floyd cycle detection", "hare and tortoise"],
  "BFS": ["breadth-first search", "multi source bfs", "bidirectional search", "multi-source bfs"],
  "DFS": ["depth-first search", "flood fill"],
  "Dijkstra": ["dijkstra's algorithm", "dijkstras"],
  "Bellman-Ford": ["bellman ford"],
  "Floyd-Warshall": ["floyd warshall"],
  "Fenwick Tree": ["bit", "binary indexed tree", "fenwick"],
  "Line Sweep": ["sweep line", "sweep-line", "event sweep"],
  "Counting": ["counting sort", "frequency counting", "frequency array", "bucket sort", "bucket counting"],
  "Ordered Map": ["balanced tree", "treemap", "tree map", "ordered set", "multiset", "sorted set", "sorted map"],
  "Center Expansion": ["expand around center", "expand around the center", "expand from center", "expand around centre"],
  "Manacher": ["manacher's algorithm"],
  "Rolling Hash": ["rabin karp", "rabin-karp"],
  "Z Algorithm": ["z function", "z-algorithm"],
  "Recursion": ["recursive", "recursively"],
  "Divide and Conquer": ["divide & conquer", "divide-and-conquer"],
  "Prefix Sum": ["prefixsum", "prefix sums", "cumulative sums"],
  "Prefix Product": ["prefix and suffix products", "prefix products", "prefix suffix product"],
  "Arithmetic": ["math", "mathematics", "digit extraction"],
  "Bit Manipulation": ["bitmask", "bitwise", "bit counting", "bit masking", "bitset"],
  "Deque": ["double ended queue"],
  "Queue": ["fifo"],

  "Trie": ["prefix tree", "prefix trie"],
  "Linked List": ["linkedlist"],
  "Doubly Linked List": ["dll", "doubly-linked list"],
  "Fisher-Yates": ["fisher yates", "knuth shuffle"],
  "A Star": ["a-star"],
  "Merge Sort": ["mergesort", "merge-sort"],
  "Meet in the Middle": ["meet-in-the-middle", "mitm"],
  "Tarjan": ["low link", "low-link"],
  "Inclusion Exclusion": ["inclusion-exclusion"],
  "Square Root Decomposition": ["sqrt decomposition"],
  "Skip List": ["skiplist"],
  "Randomized Levels": ["random levels", "random promotion", "layered linked lists"],
  "Parametric Search": ["search on answer", "search the answer space"],
  "Priority Search": ["best first search", "best-first search", "uniform cost search"],
  "Direct Addressing": ["direct address table", "direct indexing"],
  "Stack": ["lifo", "two stacks"],
  "Random Sampling": ["uniform sampling"],
  "Monotonic Stack": ["monotone stack", "increasing stack", "decreasing stack"],

  "Union Find": ["dsu", "disjoint set", "union-find"],
  "Binary Search Tree": ["bst"],
  "Lowest Common Ancestor": ["lca"],
  "Dynamic Programming": ["memoisation", "memoize", "memoise", "tabulate", "bitmask dp", "bottom up", "top down", "bottom-up", "top-down"],
  "Topological Sort": ["toposort", "kahn's algorithm"],
  "Heap": ["priority queue", "max heap", "min heap", "two heaps", "min-heap", "max-heap", "priority_queue", "minheap", "maxheap", "heaps"],
  "Monotonic Queue": ["monotonic deque"],
  "Kadane's Algorithm": ["kadane", "kadanes"],
  "Dutch National Flag": ["three way partition", "dnf"],
  "Sieve of Eratosthenes": ["sieve"],
  "Kruskal's MST": ["kruskal"],
  "Prim's MST": ["prim's algorithm"],
  "GCD / LCM": ["gcd", "lcm", "euclidean algorithm"],
  "Combinatorics (nCr)": ["combinatorics", "ncr"],
  "Modular Exponentiation": ["binary exponentiation", "fast exponentiation"],
  "Reversal": ["reverse linked list"],
  "Traversal": ["array traversal", "linear scan"],
  "Quickselect": ["quick select"],
};

const ALTERNATIVES = {
  "Four Sum": ["Hashing"],
  "Three Sum": ["Hashing"],
  "Two Sum": ["Hashing"],
  "Kth Largest Element": ["Heap", "Top K Elements", "Quickselect", "Binary Search"],
  "Kth Largest/Smallest": ["Heap", "Quickselect"],
  "Top K Elements": ["Heap", "Quickselect"],
  "Subarray Sum Equals K": ["Prefix Sum", "Hashing"],
  "Linked List Cycle": ["Fast & Slow Pointer", "Hashing"],
  "Cycle Detection": ["Hashing"],
  "Sliding Window Maximum": ["Sliding Window", "Heap"],
  "Topological Sort (DFS)": ["DFS"],
  "Topological Sort (Kahn's)": ["BFS"],
};

const NEGATIVE_MATCHERS = [/\buse\s+a\s+pointer\s+to\s+iterate\b/i, /\bsingle\s+pointer\b/i];

const STANDALONE = [
  "Balanced Tree Check", "Bellman-Ford", "Bipartite Graph", "Boundary Traversal", "Bridges",
  "Construct Tree from Traversals", "Cycle Detection (Directed)", "Cycle Detection (Undirected)",
  "Diameter", "Dijkstra", "Doubly Linked List", "Flattening", "Floyd-Warshall", "Graph Representation",
  "Height & Depth", "Intersection", "KMP", "Maximum Path Sum", "Merge Intervals", "Min Stack",
  "Palindrome", "Prime Factorization", "Queue Using Stack", "Random Pointer", "Reordering",
  "Serialize / Deserialize", "Stack Using Queue", "Stock Buy/Sell", "Tree Views", "Vertical Traversal",
];

const families = new Set([
  ...Object.keys(PATTERN_KNOWLEDGE_BASE),
  ...Object.keys(FAMILY_MEMBERS),
  ...Object.keys(EXTRA_ALIASES),
  ...STANDALONE,
  ...Array.from(problemGuides.values()).flatMap(guide => [...guide.accepted, ...guide.related]),
]);

export const PATTERN_FAMILIES = Object.fromEntries(
  [...families].flatMap(family => [family, ...(FAMILY_MEMBERS[family] || [])].map(name => [name, family]))
);

function aliasRegex(alias) {
  const escaped = alias.replace(/-/g, ' ').replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
  // Names ending in punctuation, such as "(DFS)", need a non-word lookahead.
  return new RegExp('\\b' + escaped + '(?!\\w)', 'i');
}

const matchers = [...families].flatMap(family => {
  const info = PATTERN_KNOWLEDGE_BASE[family];
  const aliases = new Set([
    family, ...(FAMILY_MEMBERS[family] || []), ...(info?.aliases || []), ...(EXTRA_ALIASES[family] || []),
  ]);
  const aliasMatchers = [...aliases].map(alias => {
    // Generic BST operation names are meaningful only as complete answers.
    const regex = ['Search', 'Insert', 'Delete'].includes(alias)
      ? new RegExp('^' + alias + '$', 'i')
      : aliasRegex(alias);
    const member = FAMILY_MEMBERS[family]?.includes(alias) ? alias : null;
    return { family, regex, member, confidence: 0.95 };
  });
  return [
    ...aliasMatchers,
    ...(info?.phraseMatchers || []).map(regex => ({ family, regex, confidence: 0.98 })),
  ];
});

function bestMatch(input, expected, alternatives, related, patternName) {
  if (!input || NEGATIVE_MATCHERS.some(regex => regex.test(input))) return null;
  const lower = input.toLowerCase();
  let best = null;
  for (const { family, regex, member, confidence } of matchers) {
    // A sibling problem name (e.g. House Robber for Coin Change) is not a technique.
    if (member && member !== patternName && family !== 'Heap') continue;
    if (member && lower !== member.toLowerCase().replace(/-/g, ' ')) continue;
    const match = regex.exec(input);
    if (!match || /\b(?:not|avoid|without|don't use)\s+$/i.test(input.slice(0, match.index))) continue;
    const direct = family === expected;
    const valid = direct || alternatives.includes(family);
    const credit = valid ? 1 : related.includes(family) ? 0.5 : 0;
    const length = match[0].length;
    // A complete label like "topological sort" outranks a nested alias like "sort".
    const score = confidence + (length === input.length ? 4 : 0) + credit * 2 + Number(direct);
    if (!best || score > best.score || (score === best.score && length > best.length)) {
      best = { family, score, length, confidence, direct, valid, credit };
    }
  }
  return best;
}

const alternativeHints = {
  Hashing: 'Choose a lookup key for each candidate. Keep its index, count or state so you can check for a match without rescanning earlier items.',
  'Brute Force': 'Check every candidate against the problem constraints. This works as a baseline, though large inputs may exceed the time limit.',
  DFS: 'Explore one branch at a time. Keep the state needed for that path and mark visits carefully to avoid repeating work.',
  BFS: 'Start with the initial states in a queue. Visit each reachable neighbor in turn and track the states already processed.',
  'Union Find': 'Give each item a representative. Merge connected items and compare representatives to identify components.',
  Quickselect: 'Partition around a pivot and continue only on the side containing the requested rank. The other side can be discarded.',
  'Dynamic Programming': 'Define the state that captures the remaining choices. Cache each result and combine smaller states instead of solving them repeatedly.',
  Backtracking: 'Build one candidate at a time. Undo each choice before trying the next and prune branches that cannot produce a valid answer.',
};

function familyLabel(family) {
  return PATTERN_KNOWLEDGE_BASE[family]?.canonicalName || family;
}

export function evaluateSemanticAnswer(userAnswer, expectedPatternName, problemTitle) {
  const input = typeof userAnswer === 'string' ? userAnswer.trim() : '';
  const recognizedDataStructures = DATA_STRUCTURE_PATTERNS.filter(ds => ds.regex.test(input)).map(ds => ds.name);
  const recognizedTechniques = TECHNIQUE_PATTERNS.filter(t => t.regex.test(input)).map(t => t.name);
  const guide = problemGuides.get(problemTitle);
  const normalized = input.replace(/\s+/g, ' ').replace(/[-‐‑–]/g, ' ');
  const expected = guide?.accepted[0] ?? PATTERN_FAMILIES[expectedPatternName];
  const expectedPattern = familyLabel(expected) || expectedPatternName;
  const alternatives = guide ? guide.accepted.slice(1) : ALTERNATIVES[expectedPatternName] ?? [];
  const related = guide?.related ?? (expected === "Two Pointer" ? ["Sliding Window"] : []);
  const match = bestMatch(normalized, expected, alternatives, related, expectedPatternName);
  const credit = match?.credit ?? 0;
  const recognizedPatternName = match ? familyLabel(match.family) : null;
  const validApproach = match?.valid ?? false;
  const isAlternativeApproach = validApproach && !match.direct;
  const highestConfidence = match?.confidence ?? 0;

  let feedbackExplanation = "";

  if (!input) {
    feedbackExplanation = 'No answer provided. Please describe the data structure, pattern, or technique.';
  } else if (validApproach) {
    feedbackExplanation = isAlternativeApproach
      ? `Valid Alternative Approach! You identified ${recognizedPatternName}. The suggested technique is ${expectedPattern}.`
      : `Correct! You identified ${expectedPattern}.`;
  } else if (credit === 0.5) {
    feedbackExplanation = `${recognizedPatternName} is related. Try ${expectedPattern} for the next step.`;
  } else if (guide) {
    feedbackExplanation = recognizedPatternName
      ? `I couldn't verify ${recognizedPatternName} for this problem. Try ${expectedPattern}.`
      : 'Describe the technique and how it works, then try again.';
  } else if (recognizedDataStructures.length > 0 && !recognizedPatternName) {
    feedbackExplanation = `Partial Understanding. You identified ${recognizedDataStructures[0]}. The suggested technique is ${expectedPattern}.`;
  } else if (recognizedPatternName) {
    feedbackExplanation = `${recognizedPatternName} is not appropriate for this problem. Try ${expectedPattern}.`;
  } else {
    feedbackExplanation = `Try describing how you would apply ${expectedPattern}.`;
  }

  if (guide && input) {
    const explanation = isAlternativeApproach && (guide.hints?.[match.family] ?? alternativeHints[match.family]);
    feedbackExplanation += explanation
      ? ' ' + explanation
      : (isAlternativeApproach ? ' For comparison, here’s the suggested approach. ' : ' ') + guide.explanation;
  }

  return {
    credit,
    alternatives: alternatives.map(familyLabel),
    expectedPattern,
    recognizedDataStructure: recognizedDataStructures[0] || null,
    dataStructures: recognizedDataStructures,
    recognizedPattern: recognizedPatternName,
    techniques: recognizedTechniques,
    validApproach,
    isAlternativeApproach,
    confidence: highestConfidence,
    feedbackExplanation
  };
}
