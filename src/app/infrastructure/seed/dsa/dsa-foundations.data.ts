import { CourseModule, Lesson, Topic, Visualization } from '../../../core/models';

export const DSA_FOUNDATIONS_MODULES: Omit<CourseModule, 'createdAt' | 'updatedAt'>[] = [
  {
    id: 'mod-dsa-fundamentals',
    courseId: 'course-dsa-roadmap',
    title: 'Programming Fundamentals',
    description:
      'Control flow, loops, functions, memory model (stack vs heap), and systematic problem decomposition.',
    displayOrder: 1,
    status: 'published',
  },
  {
    id: 'mod-dsa-complexity',
    courseId: 'course-dsa-roadmap',
    title: 'Time and Space Complexity',
    description:
      'Big-O, Theta, Omega, growth rates, amortized analysis, and writing constraints-aware solutions.',
    displayOrder: 2,
    status: 'published',
  },
  {
    id: 'mod-dsa-arrays',
    courseId: 'course-dsa-roadmap',
    title: 'Arrays',
    description:
      'Contiguous memory, two pointers, sliding window, prefix sums, Kadane’s algorithm, and in-place mutations.',
    displayOrder: 3,
    status: 'published',
  },
  {
    id: 'mod-dsa-strings',
    courseId: 'course-dsa-roadmap',
    title: 'Strings',
    description:
      'Character encoding, string immutability, palindromes, anagrams, sliding window substrings, and pattern matching.',
    displayOrder: 4,
    status: 'published',
  },
  {
    id: 'mod-dsa-linked-lists',
    courseId: 'course-dsa-roadmap',
    title: 'Linked Lists',
    description:
      'Singly & doubly linked nodes, dummy head pattern, in-place reversal, and fast/slow pointer cycle detection.',
    displayOrder: 5,
    status: 'published',
  },
  {
    id: 'mod-dsa-stacks',
    courseId: 'course-dsa-roadmap',
    title: 'Stacks',
    description:
      'LIFO discipline, balanced brackets, expression evaluation, and monotonic stack patterns (Next Greater Element).',
    displayOrder: 6,
    status: 'published',
  },
  {
    id: 'mod-dsa-queues',
    courseId: 'course-dsa-roadmap',
    title: 'Queues',
    description:
      'FIFO queues, circular buffers, double-ended queues (deque), and sliding window maximums.',
    displayOrder: 7,
    status: 'published',
  },
];

export const DSA_FOUNDATIONS_TOPICS: Topic[] = [
  {
    id: 'topic-dsa-fundamentals',
    courseId: 'course-dsa-roadmap',
    moduleId: 'mod-dsa-fundamentals',
    title: 'Memory, Loops & Pattern Thinking',
    description: 'How variables, loops, and invariants turn problem statements into reliable code.',
    displayOrder: 1,
    status: 'published',
  },
  {
    id: 'topic-dsa-complexity',
    courseId: 'course-dsa-roadmap',
    moduleId: 'mod-dsa-complexity',
    title: 'Asymptotic Notation & Constraint Mapping',
    description: 'Choosing O(log n), O(n), or O(n log n) directly from input limits.',
    displayOrder: 1,
    status: 'published',
  },
  {
    id: 'topic-dsa-array-basics',
    courseId: 'course-dsa-roadmap',
    moduleId: 'mod-dsa-arrays',
    title: 'Two Pointers & Sliding Window',
    description: 'Reducing O(n^2) nested loops into clean O(n) linear scans.',
    displayOrder: 1,
    status: 'published',
  },
  {
    id: 'topic-dsa-strings',
    courseId: 'course-dsa-roadmap',
    moduleId: 'mod-dsa-strings',
    title: 'Palindromes, Frequency Maps & Substrings',
    description: 'Handling immutable strings, ASCII frequency arrays, and two-pointer checks.',
    displayOrder: 1,
    status: 'published',
  },
  {
    id: 'topic-dsa-linked-lists',
    courseId: 'course-dsa-roadmap',
    moduleId: 'mod-dsa-linked-lists',
    title: 'Pointer Rewiring & Fast-Slow Pointers',
    description: 'Reversing lists in O(1) space and finding middle/cycle nodes safely.',
    displayOrder: 1,
    status: 'published',
  },
  {
    id: 'topic-dsa-stack-lifo',
    courseId: 'course-dsa-roadmap',
    moduleId: 'mod-dsa-stacks',
    title: 'LIFO Matching & Monotonic Stacks',
    description: 'Tracking nested state and next greater/smaller boundaries in O(n) time.',
    displayOrder: 1,
    status: 'published',
  },
  {
    id: 'topic-dsa-queues',
    courseId: 'course-dsa-roadmap',
    moduleId: 'mod-dsa-queues',
    title: 'FIFO Queues, Deques & Circular Buffers',
    description: 'Managing ordered streams, level-order worklists, and bounded windows.',
    displayOrder: 1,
    status: 'published',
  },
];

export const DSA_FOUNDATIONS_LESSONS: Omit<Lesson, 'createdAt' | 'updatedAt'>[] = [
  {
    id: 'lesson-dsa-fundamentals',
    courseId: 'course-dsa-roadmap',
    moduleId: 'mod-dsa-fundamentals',
    topicId: 'topic-dsa-fundamentals',
    title: 'Problem Decomposition, Loop Invariants & Max Scan',
    slug: 'problem-decomposition-loop-invariants',
    description:
      'Start DSA from zero: learn how programs break problems into variables, loops, invariants, and step-by-step dry runs before writing a single line of code.',
    estimatedMinutes: 16,
    displayOrder: 1,
    status: 'published',
    version: 1,
    contentBlocks: [
      { id: 'blk-f-1', type: 'heading', order: 1, data: { text: '1. Starting From Zero: What Does Problem Solving Actually Mean?', level: 2 } },
      {
        id: 'blk-f-2',
        type: 'richText',
        order: 2,
        data: {
          paragraphs: [
            'If you are completely new to Data Structures and Algorithms (DSA), think of an algorithm simply as a crystal-clear recipe: given an input (like a list of exam scores), follow exact rules step by step until you guarantee the right answer.',
            'Imagine flipping through 50 scorecards one by one to find the highest score. You do not remember all 50 cards at once — you just keep ONE sticky note in your hand called "bestSoFar". Whenever a new card beats your sticky note, you cross out the old score and write the new one. That single sticky note is a variable, and checking cards one by one is a loop!',
            'In engineering terms, this rule is called a Loop Invariant: a promise that stays true at every single iteration ("best always equals the largest number seen among indices 0..i-1"). Once your invariant is rock-solid, edge cases stop surprising you.',
          ],
        },
      },
      {
        id: 'blk-f-3',
        type: 'stepByStep',
        order: 3,
        data: {
          title: 'Concrete Dry Run: Find Max in [12, 45, 7, 62, 31]',
          steps: [
            'Guard empty input first: if array length is 0, stop early so we never read arr[0] out of bounds.',
            'Initialize best = arr[0] = 12 (never initialize best = 0, because negative arrays like [-10, -3] would wrongly output 0!).',
            'i = 1 (value 45): Is 45 > 12? Yes -> update best = 45.',
            'i = 2 (value 7): Is 7 > 45? No -> keep best = 45.',
            'i = 3 (value 62): Is 62 > 45? Yes -> update best = 62.',
            'i = 4 (value 31): Is 31 > 62? No -> loop finishes and returns 62.',
          ],
        },
      },
      { id: 'blk-f-4', type: 'visualization', order: 4, data: { title: 'Interactive Trace: Watch "best" Update Step by Step', visualizationId: 'vis-dsa-fundamentals' } },
      {
        id: 'blk-f-5',
        type: 'comparisonTable',
        order: 5,
        data: {
          headers: ['Concept', 'Plain English Meaning', 'Why Beginners Need It'],
          rows: [
            { cells: ['Dry Run', 'Tracing variables on paper with 4–5 numbers', 'Catches off-by-one bugs (< vs <=) before running code'] },
            { cells: ['Loop Invariant', 'Statement true after every loop step', 'Proves your loop actually solves the problem'] },
            { cells: ['Edge Case', 'Tiny/weird valid input ([], [5], negatives)', '90% of failed submissions happen on boundary inputs'] },
            { cells: ['Stack vs Heap', 'Fast local call memory vs long-lived objects', 'Explains why variables vanish or persist across calls'] },
          ],
        },
      },
      {
        id: 'blk-f-6',
        type: 'code',
        order: 6,
        data: {
          language: 'javascript',
          code: 'function findMax(nums) {\n  // 1. Always guard against empty inputs first\n  if (!Array.isArray(nums) || nums.length === 0) {\n    throw new Error("Array must contain at least 1 number");\n  }\n\n  // 2. Seed best with the very first element (handles negative values safely)\n  let best = nums[0];\n\n  // 3. Scan indices 1 .. n-1 and preserve the invariant\n  for (let i = 1; i < nums.length; i++) {\n    if (nums[i] > best) {\n      best = nums[i];\n    }\n  }\n  return best;\n}',
        },
      },
      {
        id: 'blk-f-7',
        type: 'callout',
        order: 7,
        data: {
          variant: 'warning',
          title: 'Beginner Mistake #1: Hardcoding 0 or Writing Code Before Tracing',
          text: 'Never start typing code the instant you read a problem. Spend 2 minutes solving ONE small example manually on paper (like [12, 45, 7]) and test at least two tricky cases: 1 single element [9] and all negatives [-8, -2, -15].',
        },
      },
      {
        id: 'blk-f-8',
        type: 'interviewQuestions',
        order: 8,
        data: {
          items: [
            {
              question: 'What is the difference between off-by-one errors i < n and i <= n?',
              answer:
                'Arrays are 0-indexed: valid slots in an array of length n are 0 through n - 1. Writing i <= n accesses arr[n], which is undefined in JS or an out-of-bounds crash/bug in Python/Java/C++.',
            },
            {
              question: 'Why solve brute-force first even if we want an optimal solution?',
              answer:
                'Brute-force makes the exact definition of the answer undeniable. Once you see the nested loop or repeated work in brute-force, optimizing becomes pattern matching instead of guessing.',
            },
          ],
        },
      },
      {
        id: 'blk-f-9',
        type: 'keyTakeaways',
        order: 9,
        data: {
          items: [
            'Always define what your variable tracks at every step (the invariant).',
            'Test empty [], single-element [x], duplicate [5, 5], and negative [-9, -1] inputs.',
            'Understand the brute-force logic cleanly before optimizing.',
          ],
        },
      },
    ],
  },
  {
    id: 'lesson-dsa-complexity',
    courseId: 'course-dsa-roadmap',
    moduleId: 'mod-dsa-complexity',
    topicId: 'topic-dsa-complexity',
    title: 'Mastering Big-O Time & Space Complexity',
    slug: 'mastering-big-o-time-space-complexity',
    description:
      'Understand Big-O from scratch—why some loops finish in 20 steps while others take hours—and how to read constraints like N <= 10^5.',
    estimatedMinutes: 18,
    displayOrder: 1,
    status: 'published',
    version: 1,
    contentBlocks: [
      { id: 'blk-c-1', type: 'heading', order: 1, data: { text: '1. Real-Life Analogy: Finding a Word in a Dictionary', level: 2 } },
      {
        id: 'blk-c-2',
        type: 'richText',
        order: 2,
        data: {
          paragraphs: [
            'Suppose a dictionary has 1,000,000 words and you want to find "Recursion". If you check page 1, page 2, page 3 one by one, you might inspect 1,000,000 pages — that scales linearly with input size N, written O(N).',
            'Instead, you open straight to the middle! Because words are alphabetical, you instantly eliminate 500,000 pages in ONE glance, then 250,000, then 125,000... You reach "Recursion" in just 20 splits — that scales logarithmically, written O(log N)!',
            'Big-O does NOT measure seconds (which vary by laptop/phone); it counts how fast work grows as input N grows large. Drop constants like O(2N) -> O(N) and keep only the fastest-growing term: O(N^2 + N) -> O(N^2).',
          ],
        },
      },
      {
        id: 'blk-c-3',
        type: 'stepByStep',
        order: 3,
        data: {
          title: 'How to Instantly Read Time Complexity from Loops',
          steps: [
            'Single math expression or array index lookup arr[i] -> O(1) Constant Time.',
            'Loop multiplying/dividing counter by 2 (while n > 1: n /= 2) -> O(log N) Logarithmic Time.',
            'Single loop scanning 0 .. N-1 (even two separate loops back-to-back) -> O(N) Linear Time.',
            'Sorting N elements or running Binary Search inside a loop of N items -> O(N log N).',
            'Nested loop (for i in N: for j in N:) comparing every pair -> O(N^2) Quadratic Time.',
          ],
        },
      },
      { id: 'blk-c-4', type: 'visualization', order: 4, data: { title: 'Interactive Trace: Linear Scan vs Logarithmic Halving', visualizationId: 'vis-dsa-complexity' } },
      {
        id: 'blk-c-5',
        type: 'comparisonTable',
        order: 5,
        data: {
          headers: ['Input Limit (N)', 'Max Safe Complexity', 'Ops at Max N (~10^8/sec)', 'Go-To Patterns'],
          rows: [
            { cells: ['N <= 10^8', 'O(1) or O(log N)', '~27 ops', 'Math formula, Binary Search, Bitwise ops'] },
            { cells: ['N <= 10^6', 'O(N)', '1,000,000 ops', 'Two Pointers, Sliding Window, Hash Map'] },
            { cells: ['N <= 10^5', 'O(N log N)', '~1.7 x 10^6 ops', 'Sorting, Heaps, Merge Sort, Binary Search on Answer'] },
            { cells: ['N <= 10^3', 'O(N^2)', '1,000,000 ops', 'Nested loops, 2D DP tables'] },
            { cells: ['N <= 20', 'O(2^N) or O(N!)', '~10^6 ops', 'Backtracking, Subsets, Permutations'] },
          ],
        },
      },
      {
        id: 'blk-c-6',
        type: 'code',
        order: 6,
        data: {
          language: 'python',
          code: '# O(N^2): nested loops over same N items\ndef has_duplicate_slow(nums):\n    for i in range(len(nums)):\n        for j in range(i + 1, len(nums)):\n            if nums[i] == nums[j]:\n                return True\n    return False\n\n# O(N) Time, O(N) Space: trade a bit of RAM for huge speed\ndef has_duplicate_fast(nums):\n    seen = set()\n    for x in nums:\n        if x in seen:\n            return True\n        seen.add(x)\n    return False',
        },
      },
      {
        id: 'blk-c-7',
        type: 'callout',
        order: 7,
        data: {
          variant: 'tip',
          title: 'Secret Trick: Deduce the Algorithm Before Solving',
          text: 'Always check N in constraints first! If N <= 10^5, an O(N^2) solution does 10^10 operations and WILL Time Limit Exceed (TLE). You immediately know the problem requires O(N) or O(N log N)!',
        },
      },
      {
        id: 'blk-c-8',
        type: 'interviewQuestions',
        order: 8,
        data: {
          items: [
            {
              question: 'Why is dynamic array push (append) O(1) amortized instead of O(N)?',
              answer:
                'Although resizing doubles capacity in O(N), doubling only triggers at powers of 2 (1, 2, 4, 8...). Total copies across N pushes stay below 2N, so average work per push is O(1).',
            },
            {
              question: 'What is Space Complexity — does it include input size?',
              answer:
                'Auxiliary Space measures ONLY the extra memory your algorithm allocates (hash maps, new arrays, recursion call stack), excluding the input array itself.',
            },
          ],
        },
      },
      {
        id: 'blk-c-9',
        type: 'keyTakeaways',
        order: 9,
        data: {
          items: [
            'Drop constants and non-dominant terms when reporting Big-O.',
            'N <= 10^5 forbids O(N^2); look for O(N log N) sorting or O(N) hashing/pointers.',
            'Time-Space Tradeoff: extra O(N) memory (Set/Map) often cuts O(N^2) time down to O(N).',
          ],
        },
      },
    ],
  },
  {
    id: 'lesson-array-swap',
    courseId: 'course-dsa-roadmap',
    moduleId: 'mod-dsa-arrays',
    topicId: 'topic-dsa-array-basics',
    title: 'Arrays, Two-Pointer Technique & Sliding Window',
    slug: 'two-pointer-technique-arrays',
    description:
      'Learn how arrays live contiguously in RAM and master Two Pointers + Sliding Window to eliminate slow nested loops.',
    estimatedMinutes: 22,
    displayOrder: 1,
    status: 'published',
    version: 1,
    contentBlocks: [
      { id: 'blk-a-1', type: 'heading', order: 1, data: { text: '1. What Is an Array & Why Is Access Instant O(1)?', level: 2 } },
      {
        id: 'blk-a-2',
        type: 'richText',
        order: 2,
        data: {
          paragraphs: [
            'Think of an array like numbered lockers lined up right next to each other in a school hallway (slot 0, slot 1, slot 2...). Because every locker sits side-by-side in RAM, the computer jumps directly to locker #47 using simple math: startAddress + (47 * elementBytes) in O(1) instant time!',
            'The catch? Inserting or deleting in the middle shifts every locker to the right or left in O(N) time. And if you need to check pairs or contiguous subarrays, naive nested loops waste O(N^2) work.',
            'Two Pointers & Sliding Window fix that by moving pointers smartly instead of restarting from scratch every step!',
          ],
        },
      },
      {
        id: 'blk-a-3',
        type: 'stepByStep',
        order: 3,
        data: {
          title: 'Concrete Dry Run: Sorted Two Pointers on [2, 7, 11, 15], target = 9',
          steps: [
            'Place L = 0 (value 2) at leftmost smallest number and R = 3 (value 15) at rightmost largest number.',
            'Sum = 2 + 15 = 17 > 9. Because array is sorted, any partner with 15 is too big! Shrink R -> 2.',
            'Now L = 0 (2), R = 2 (11): Sum = 2 + 11 = 13 > 9 -> shrink R -> 1.',
            'Now L = 0 (2), R = 1 (7): Sum = 2 + 7 = 9 == target -> Found pair [0, 1] in 3 steps!',
          ],
        },
      },
      { id: 'blk-a-4', type: 'visualization', order: 4, data: { title: 'Two-Pointer Sorted Pair Sum Trace', visualizationId: 'vis-array-compare-swap' } },
      {
        id: 'blk-a-5',
        type: 'comparisonTable',
        order: 5,
        data: {
          headers: ['Array Pattern', 'How Pointers Move', 'Time / Space', 'Classic Examples'],
          rows: [
            { cells: ['Opposite-End Pointers', 'L = 0, R = n - 1 walk inward', 'O(N) / O(1)', 'Sorted Two Sum, Container With Most Water'] },
            { cells: ['Fast & Slow (Same Dir)', 'Read scans ahead, Write builds result', 'O(N) / O(1)', 'Remove Duplicates, Move Zeroes'] },
            { cells: ['Sliding Window', 'Expand R, shrink L when rule breaks', 'O(N) / O(1)', 'Max Sum Subarray K, Longest Unique Substring'] },
            { cells: ['Prefix Sum', 'pre[i] = sum(0..i) precomputed once', 'O(N) build, O(1) query', 'Range Sum Queries, Subarray Sum = K'] },
          ],
        },
      },
      { id: 'blk-a-6', type: 'visualization', order: 6, data: { title: 'Sliding Window Fixed-Size Sum Trace', visualizationId: 'vis-dsa-sliding-window' } },
      {
        id: 'blk-a-7',
        type: 'code',
        order: 7,
        data: {
          language: 'python',
          code: 'def two_sum_sorted(nums, target):\n    left, right = 0, len(nums) - 1\n    while left < right:\n        total = nums[left] + nums[right]\n        if total == target:\n            return [left, right]\n        if total < target:\n            left += 1   # Need a bigger sum -> move left up\n        else:\n            right -= 1  # Need a smaller sum -> move right down\n    return []',
        },
      },
      {
        id: 'blk-a-8',
        type: 'callout',
        order: 8,
        data: {
          variant: 'warning',
          title: 'Two Pointers Pair-Sum Requires Sorted Order!',
          text: 'Never use L/R inward pointers on an UNSORTED array for Two Sum — moving L or R only guarantees monotonic increase/decrease when sorted. For unsorted Two Sum, either use a Hash Map in O(N) or sort a copy of (value, originalIndex) pairs.',
        },
      },
      {
        id: 'blk-a-9',
        type: 'keyTakeaways',
        order: 9,
        data: {
          items: [
            'O(1) index lookup makes arrays unbeatable when positions are known.',
            'Sorted Two Pointers eliminates O(N^2) pair search down to O(N) time and O(1) space.',
            'Sliding Window reuses previous window sums (add entering right, subtract leaving left).',
          ],
        },
      },
      { id: 'blk-a-10', type: 'practiceProblem', order: 10, data: { title: 'Solve Two Sum', problemSlug: 'two-sum' } },
    ],
  },
  {
    id: 'lesson-dsa-strings',
    courseId: 'course-dsa-roadmap',
    moduleId: 'mod-dsa-strings',
    topicId: 'topic-dsa-strings',
    title: 'String Immutability, Palindromes & Frequency Arrays',
    slug: 'string-immutability-palindromes',
    description:
      'Learn how strings work in memory, why repeated "+=" slows programs down to O(N^2), and how to solve palindromes and anagrams cleanly.',
    estimatedMinutes: 18,
    displayOrder: 1,
    status: 'published',
    version: 1,
    contentBlocks: [
      { id: 'blk-str-1', type: 'heading', order: 1, data: { text: '1. Strings Under the Hood: Characters + Immutability', level: 2 } },
      {
        id: 'blk-str-2',
        type: 'richText',
        order: 2,
        data: {
          paragraphs: [
            'Under the hood, a string is simply an array of character codes (ASCII/Unicode: \'a\' = 97, \'b\' = 98, ..., \'z\' = 122). That means subtracting \'a\' from any lowercase letter (`ch - \'a\'`) maps every letter neatly to an array slot 0..25!',
            'Wait—there is one giant trap for newcomers: in JavaScript, Python, and Java, strings are IMMUTABLE (read-only once created). Writing `res += ch` inside a loop of N steps copies the ENTIRE string on every step (`1 + 2 + ... + N`), secretly turning a linear loop into O(N^2)! Always push characters into an array/StringBuilder and join once at the end.',
          ],
        },
      },
      {
        id: 'blk-str-3',
        type: 'stepByStep',
        order: 3,
        data: {
          title: 'Dry Run: Check If "racecar" Is a Palindrome',
          steps: [
            'A palindrome reads identically forward and backward (e.g., "racecar", "madam").',
            'Start l = 0 (\'r\') and r = 6 (\'r\'). Both match -> move l = 1, r = 5.',
            'Compare s[1] (\'a\') == s[5] (\'a\') -> match -> move l = 2, r = 4.',
            'Compare s[2] (\'c\') == s[4] (\'c\') -> match -> move l = 3, r = 3.',
            'Loop condition l < r becomes false at middle \'e\'. All outer pairs matched -> return true!',
          ],
        },
      },
      { id: 'blk-str-4', type: 'visualization', order: 4, data: { title: 'Interactive Trace: Two-Pointer Palindrome "racecar"', visualizationId: 'vis-dsa-palindrome' } },
      {
        id: 'blk-str-5',
        type: 'comparisonTable',
        order: 5,
        data: {
          headers: ['String Problem Type', 'Best Data Structure', 'Time / Space'],
          rows: [
            { cells: ['Palindrome Check', 'Left/Right Two Pointers', 'O(N) / O(1)'] },
            { cells: ['Valid Anagram', '26-int frequency count array', 'O(N) / O(1)'] },
            { cells: ['Longest Substring Without Repeats', 'Sliding Window + last-seen index map', 'O(N) / O(K)'] },
            { cells: ['Building String in Loop', 'Array + join() / StringBuilder', 'O(N) / O(N)'] },
          ],
        },
      },
      {
        id: 'blk-str-6',
        type: 'code',
        order: 6,
        data: {
          language: 'java',
          code: 'boolean isAnagram(String s, String t) {\n  if (s.length() != t.length()) return false;\n  int[] freq = new int[26]; // Slots 0..25 for a..z\n  for (int i = 0; i < s.length(); i++) {\n    freq[s.charAt(i) - \'a\']++; // Add s character\n    freq[t.charAt(i) - \'a\']--; // Subtract t character\n  }\n  for (int count : freq) {\n    if (count != 0) return false;\n  }\n  return true;\n}',
        },
      },
      {
        id: 'blk-str-7',
        type: 'callout',
        order: 7,
        data: {
          variant: 'tip',
          title: 'Fast ASCII Index Trick: char - \'a\'',
          text: 'Whenever constraints say "lowercase English letters only", replace heavy HashMaps with a simple 26-element array indexed by `charCode - 97` (or `c - \'a\'`). It uses constant O(1) memory and avoids hashing overhead.',
        },
      },
      {
        id: 'blk-str-8',
        type: 'keyTakeaways',
        order: 8,
        data: {
          items: [
            'Never concatenate immutable strings repeatedly inside a loop (`+=` causes O(N^2)).',
            'Mirror/palindrome questions almost always yield to inward two pointers or center expansion.',
            'Anagrams reduce to verifying identical character counts across two strings.',
          ],
        },
      },
    ],
  },
  {
    id: 'lesson-dsa-linked-lists',
    courseId: 'course-dsa-roadmap',
    moduleId: 'mod-dsa-linked-lists',
    topicId: 'topic-dsa-linked-lists',
    title: 'Linked Lists: Pointer Rewiring & Fast/Slow Pointers',
    slug: 'linked-list-reversal-fast-slow',
    description:
      'Understand nodes & pointers visually from scratch—learn why insertion is O(1), how in-place reversal works step-by-step, and Floyd’s cycle detection.',
    estimatedMinutes: 20,
    displayOrder: 1,
    status: 'published',
    version: 1,
    contentBlocks: [
      { id: 'blk-ll-1', type: 'heading', order: 1, data: { text: '1. Real-Life Analogy: Train Cars vs Numbered Lockers', level: 2 } },
      {
        id: 'blk-ll-2',
        type: 'richText',
        order: 2,
        data: {
          paragraphs: [
            'If an array is like numbered lockers side by side, a Linked List is like a treasure hunt or train coaches connected by hooks: each Node stores only two things — `val` (its data) and `next` (the memory address of the next coach).',
            'Because coaches can sit anywhere in RAM, you cannot jump straight to the 5th coach in O(1); you MUST start at `head` and follow `.next` pointers one hop at a time in O(N). On the flip side, hooking in or unhooking a coach once you are standing beside it only takes O(1) pointer updates with zero shifting!',
          ],
        },
      },
      {
        id: 'blk-ll-3',
        type: 'stepByStep',
        order: 3,
        data: {
          title: 'Hand Trace: Reverse 10 -> 20 -> 30 -> NULL Without Losing Nodes',
          steps: [
            'Start with two pointers: prev = NULL (nothing reversed yet) and curr = 10.',
            'Iteration 1: FIRST save nxt = curr.next (20) so we do not lose the rest of the chain! Now rewire 10.next = prev (NULL). Shift prev = 10, curr = 20.',
            'Iteration 2: Save nxt = 30. Rewire 20.next = 10. Shift prev = 20, curr = 30.',
            'Iteration 3: Save nxt = NULL. Rewire 30.next = 20. Shift prev = 30, curr = NULL.',
            'curr reached NULL -> stop! Return prev (30), which now leads 30 -> 20 -> 10 -> NULL.',
          ],
        },
      },
      { id: 'blk-ll-4', type: 'visualization', order: 4, data: { title: 'Interactive Trace: Linked List Pointer Reversal', visualizationId: 'vis-dsa-linked-list' } },
      {
        id: 'blk-ll-5',
        type: 'comparisonTable',
        order: 5,
        data: {
          headers: ['Operation / Pattern', 'Array', 'Singly Linked List', 'Why'],
          rows: [
            { cells: ['Access k-th element', 'O(1)', 'O(N)', 'Arrays compute offset; lists walk k hops'] },
            { cells: ['Insert at front', 'O(N)', 'O(1)', 'Lists just update head pointer'] },
            { cells: ['Find middle node', 'Index n/2', 'Fast (2x) & Slow (1x)', 'When Fast reaches end, Slow sits at middle'] },
            { cells: ['Detect cycle', 'N/A', 'Fast & Slow meet', 'Tortoise & Hare lap each other inside loop'] },
          ],
        },
      },
      {
        id: 'blk-ll-6',
        type: 'code',
        order: 6,
        data: {
          language: 'cpp',
          code: 'ListNode* reverseList(ListNode* head) {\n  ListNode* prev = nullptr;\n  ListNode* curr = head;\n  while (curr != nullptr) {\n    ListNode* nxt = curr->next; // 1. Save remaining list before cutting!\n    curr->next = prev;          // 2. Flip arrow backward\n    prev = curr;                // 3. Advance prev\n    curr = nxt;                 // 4. Advance curr\n  }\n  return prev; // New head\n}',
        },
      },
      {
        id: 'blk-ll-7',
        type: 'callout',
        order: 7,
        data: {
          variant: 'tip',
          title: 'Dummy Sentinel Node Eliminates Head Edge Cases',
          text: 'Whenever deleting nodes or merging two lists might replace `head`, create `dummy = new Node(0, head)` and track `tail = dummy`. At the end simply return `dummy.next` — no messy `if (head == null)` branches needed!',
        },
      },
      {
        id: 'blk-ll-8',
        type: 'interviewQuestions',
        order: 8,
        data: {
          items: [
            {
              question: 'What is the #1 bug beginners make when deleting or reversing nodes?',
              answer:
                'Calling `curr.next = prev` BEFORE saving `curr.next` in a temporary `nxt` variable—this permanently disconnects the rest of the linked list.',
            },
            {
              question: 'How does Floyd’s Fast/Slow pointer find a cycle in O(1) space?',
              answer:
                'Slow moves 1 step and Fast moves 2 steps. If there is no cycle, Fast hits null. If there is a cycle, Fast gains 1 node per step inside the loop and must collide with Slow without needing a HashSet.',
            },
          ],
        },
      },
      {
        id: 'blk-ll-9',
        type: 'keyTakeaways',
        order: 9,
        data: {
          items: [
            'Always save `nxt = curr.next` BEFORE overwriting `curr.next`.',
            'Use a dummy node whenever the head node itself could change.',
            'Fast (2 steps) + Slow (1 step) solves Find Middle and Cycle Detection in O(N) time, O(1) space.',
          ],
        },
      },
    ],
  },
  {
    id: 'lesson-stack-operations',
    courseId: 'course-dsa-roadmap',
    moduleId: 'mod-dsa-stacks',
    topicId: 'topic-dsa-stack-lifo',
    title: 'Stacks: LIFO Matching & Monotonic Stack Patterns',
    slug: 'stack-operations-valid-parentheses',
    description:
      'Learn Stacks from zero—real-world plate stack analogy, LIFO push/pop operations, Valid Parentheses walkthrough, and Monotonic Stacks.',
    estimatedMinutes: 18,
    displayOrder: 1,
    status: 'published',
    version: 1,
    contentBlocks: [
      { id: 'blk-stk-1', type: 'heading', order: 1, data: { text: '1. Real-Life Analogy: Stack of Dinner Plates (LIFO)', level: 2 } },
      {
        id: 'blk-stk-2',
        type: 'richText',
        order: 2,
        data: {
          paragraphs: [
            'Picture a stack of dinner plates in a cafeteria. You always place a clean plate on TOP (`push`), and when someone takes a plate, they grab the TOP plate (`pop`) — never pulling from the bottom! That rule is called LIFO: Last-In, First-Out.',
            'Why is LIFO everywhere in software? Your browser Back button, Ctrl+Z Undo history, and every programming language’s Function Call Stack use a stack! In DSA, whenever you must pair something with the MOST RECENT unresolved opening item (like brackets "{[()]}"), a stack gives instant O(1) matching.',
          ],
        },
      },
      {
        id: 'blk-stk-3',
        type: 'stepByStep',
        order: 3,
        data: {
          title: 'Dry Run: Validate "{[()]}" Step by Step',
          steps: [
            'Read "{": opening bracket -> push "{". Stack is ["{"].',
            'Read "[": opening bracket -> push "[". Stack is ["{", "["].',
            'Read "(": opening bracket -> push "(". Stack is ["{", "[", "("].',
            'Read ")": closing bracket! Pop top -> "(". Does "(" match ")"? Yes!',
            'Read "]": pop top -> "[". Matches "]"! Stack is ["{"].',
            'Read "}": pop top -> "{". Matches "}"! Stack is now EMPTY -> Valid (true)!',
          ],
        },
      },
      { id: 'blk-stk-4', type: 'visualization', order: 4, data: { title: 'Interactive Trace: Balanced Parentheses Stack', visualizationId: 'vis-stack-ops' } },
      {
        id: 'blk-stk-5',
        type: 'comparisonTable',
        order: 5,
        data: {
          headers: ['Operation / Pattern', 'Time', 'What It Does'],
          rows: [
            { cells: ['push(x)', 'O(1)', 'Adds x onto the top of stack'] },
            { cells: ['pop()', 'O(1)', 'Removes & returns the top element'] },
            { cells: ['peek() / top()', 'O(1)', 'Reads top element without removing it'] },
            { cells: ['Monotonic Stack', 'O(N)', 'Each item pushed & popped <= 1x to find Next Greater Element'] },
          ],
        },
      },
      {
        id: 'blk-stk-6',
        type: 'code',
        order: 6,
        data: {
          language: 'javascript',
          code: 'function isValid(s) {\n  // Map every closing bracket to its matching opener\n  const match = { ")": "(", "]": "[", "}": "{" };\n  const stack = [];\n\n  for (const ch of s) {\n    if (ch === "(" || ch === "[" || ch === "{") {\n      stack.push(ch);\n    } else {\n      // Stack empty OR top does not match -> invalid immediately\n      if (stack.length === 0 || stack.pop() !== match[ch]) {\n        return false;\n      }\n    }\n  }\n  // Valid ONLY if every opened bracket was closed\n  return stack.length === 0;\n}',
        },
      },
      {
        id: 'blk-stk-7',
        type: 'callout',
        order: 7,
        data: {
          variant: 'warning',
          title: 'Two Classic Bracket Edge Cases',
          text: '1) Input "((" leaves stack non-empty at the end -> must check `stack.length === 0`, NOT `return true`! 2) Input ")" tries to pop an empty stack -> check `stack.length === 0` before comparing.',
        },
      },
      {
        id: 'blk-stk-8',
        type: 'keyTakeaways',
        order: 8,
        data: {
          items: [
            'Stacks process the newest unresolved item first (LIFO) in O(1) per push/pop.',
            'Always verify stack is empty at the end when checking balanced tokens.',
            'Monotonic Stacks find Next Greater / Smaller elements in O(N) instead of O(N^2).',
          ],
        },
      },
      { id: 'blk-stk-9', type: 'practiceProblem', order: 9, data: { title: 'Valid Parentheses', problemSlug: 'valid-parentheses' } },
    ],
  },
  {
    id: 'lesson-dsa-queues',
    courseId: 'course-dsa-roadmap',
    moduleId: 'mod-dsa-queues',
    topicId: 'topic-dsa-queues',
    title: 'Queues, Circular Buffers & Double-Ended Queues (Deques)',
    slug: 'queues-circular-buffers-deques',
    description:
      'Master FIFO ticket-line queues from zero—learn why naive array.shift() is O(N), how circular buffers achieve O(1), and how BFS relies on queues.',
    estimatedMinutes: 16,
    displayOrder: 1,
    status: 'published',
    version: 1,
    contentBlocks: [
      { id: 'blk-q-1', type: 'heading', order: 1, data: { text: '1. Real-Life Analogy: Ticket Counter Line (FIFO)', level: 2 } },
      {
        id: 'blk-q-2',
        type: 'richText',
        order: 2,
        data: {
          paragraphs: [
            'A Queue works just like a fair ticket line at a movie counter: the first person who joins the line is the first person served — FIFO (First-In, First-Out). New arrivals always enter at the REAR (`enqueue`), and items leave strictly from the FRONT (`dequeue`).',
            'Important performance warning for newcomers: calling `array.shift()` in JavaScript or `list.pop(0)` in Python deletes index 0 and forces EVERY remaining element to shift one spot left in O(N) time! To achieve true O(1) dequeue, languages use either a Linked-List Queue / `collections.deque` (Python) or a Circular Buffer using `(front + 1) % capacity`.',
          ],
        },
      },
      {
        id: 'blk-q-3',
        type: 'stepByStep',
        order: 3,
        data: {
          title: 'Dry Run: Print-Job Queue Starting with [Job-1, Job-2]',
          steps: [
            'Initial queue front->rear: [Job-1, Job-2].',
            'Enqueue Job-3 -> joins the rear: [Job-1, Job-2, Job-3].',
            'Enqueue Job-4 -> joins behind Job-3: [Job-1, Job-2, Job-3, Job-4].',
            'Dequeue -> Job-1 (the oldest job) leaves from the front! Queue: [Job-2, Job-3, Job-4].',
            'Dequeue -> Job-2 leaves next -> Queue: [Job-3, Job-4]. Strict fairness preserved!',
          ],
        },
      },
      { id: 'blk-q-4', type: 'visualization', order: 4, data: { title: 'Interactive Trace: FIFO Queue Enqueue & Dequeue', visualizationId: 'vis-dsa-queue' } },
      {
        id: 'blk-q-5',
        type: 'comparisonTable',
        order: 5,
        data: {
          headers: ['Queue Variant', 'Allowed Operations', 'Time Complexity', 'Where Used'],
          rows: [
            { cells: ['Standard Queue', 'Push rear, Pop front', 'O(1)', 'BFS Graph Traversal, Task Workers'] },
            { cells: ['Circular Buffer', 'Fixed array + % wrap', 'O(1)', 'OS Ring Buffers, Audio/Network Streams'] },
            { cells: ['Deque (Double-Ended)', 'Push/Pop both ends', 'O(1)', 'Sliding Window Maximum, Palindromes'] },
            { cells: ['JS array.shift()', 'Shifts N-1 items', 'O(N) (Avoid!)', 'Fine for N < 1000, use index pointer otherwise'] },
          ],
        },
      },
      {
        id: 'blk-q-6',
        type: 'code',
        order: 6,
        data: {
          language: 'python',
          code: 'from collections import deque\n\nqueue = deque(["Job-1", "Job-2"])\nqueue.append("Job-3")      # O(1) enqueue at rear\nwhile queue:\n    job = queue.popleft()  # O(1) dequeue from front (NOT list.pop(0)!)\n    print("Processing:", job)',
        },
      },
      {
        id: 'blk-q-7',
        type: 'keyTakeaways',
        order: 7,
        data: {
          items: [
            'Queues follow strict FIFO (First-In, First-Out) arrival ordering.',
            'Avoid array.shift() / list.pop(0) inside big loops — use deque or head-index pointer for O(1).',
            'Queues power Breadth-First Search (BFS) by exploring nodes layer by layer.',
          ],
        },
      },
    ],
  },
];

export const DSA_FOUNDATIONS_VISUALIZATIONS: Omit<Visualization, 'createdAt' | 'updatedAt'>[] = [
  {
    id: 'vis-dsa-fundamentals',
    courseId: 'course-dsa-roadmap',
    topicId: 'topic-dsa-fundamentals',
    lessonId: 'lesson-dsa-fundamentals',
    title: 'Linear Scan Maximum Element Trace',
    rendererType: 'array',
    schemaVersion: 1,
    codeLanguage: 'javascript',
    codeSnippet:
      'let best = nums[0];\nfor (let i = 1; i < nums.length; i++) {\n  if (nums[i] > best) {\n    best = nums[i];\n  }\n}\nreturn best;',
    initialState: { items: [14, 27, 9, 42, 18], metrics: { best: 14, i: 0 } },
    events: [
      { id: 'fn-1', type: 'pointer', codeLine: 1, payload: { pointers: { best: 0 }, metrics: { best: 14, i: 0 } }, explanation: 'Initialize best = nums[0] (14) so negative arrays are handled safely.' },
      { id: 'fn-2', type: 'pointer', codeLine: 2, payload: { pointers: { best: 0, i: 1 }, metrics: { best: 14, i: 1 } }, explanation: 'Start loop at i = 1 (value 27).' },
      { id: 'fn-3', type: 'compare', indices: [0, 1], codeLine: 3, explanation: 'Compare nums[1] (27) > best (14) -> True.' },
      { id: 'fn-4', type: 'pointer', codeLine: 4, payload: { pointers: { best: 1, i: 1 }, metrics: { best: 27, i: 1 } }, explanation: 'Update best = 27 at index 1.' },
      { id: 'fn-5', type: 'compare', indices: [1, 2], codeLine: 3, payload: { pointers: { best: 1, i: 2 }, metrics: { best: 27, i: 2 } }, explanation: 'i = 2: compare nums[2] (9) > best (27) -> False, keep 27.' },
      { id: 'fn-6', type: 'compare', indices: [1, 3], codeLine: 3, payload: { pointers: { best: 1, i: 3 }, metrics: { best: 27, i: 3 } }, explanation: 'i = 3: compare nums[3] (42) > best (27) -> True.' },
      { id: 'fn-7', type: 'pointer', codeLine: 4, payload: { pointers: { best: 3, i: 3 }, metrics: { best: 42, i: 3 } }, explanation: 'Update best = 42 at index 3.' },
      { id: 'fn-8', type: 'markSorted', indices: [3], codeLine: 7, payload: { pointers: { best: 3, i: 4 }, metrics: { best: 42, i: 4 } }, explanation: 'i = 4 (18 < 42). Loop ends and returns maximum 42 in O(N) time.' },
    ],
    status: 'published',
    version: 1,
  },
  {
    id: 'vis-dsa-complexity',
    courseId: 'course-dsa-roadmap',
    topicId: 'topic-dsa-complexity',
    lessonId: 'lesson-dsa-complexity',
    title: 'O(log N) Search Space Halving vs O(N)',
    rendererType: 'array',
    schemaVersion: 1,
    codeLanguage: 'python',
    codeSnippet:
      'low, high = 0, len(arr) - 1\nwhile low <= high:\n    mid = (low + high) // 2\n    if arr[mid] == target: return mid\n    if arr[mid] < target: low = mid + 1\n    else: high = mid - 1',
    initialState: { items: [2, 5, 8, 12, 16, 23, 38, 56], metrics: { target: 23, steps: 0 } },
    events: [
      { id: 'cx-1', type: 'pointer', codeLine: 1, payload: { pointers: { low: 0, high: 7 }, metrics: { target: 23, steps: 0, remaining: 8 } }, explanation: 'Initial search space covers all 8 elements [0..7].' },
      { id: 'cx-2', type: 'pointer', codeLine: 3, payload: { pointers: { low: 0, mid: 3, high: 7 }, metrics: { target: 23, steps: 1, remaining: 8 } }, explanation: 'Step 1: check mid = 3 (value 12). Since 12 < 23, discard left half!' },
      { id: 'cx-3', type: 'pointer', codeLine: 5, payload: { pointers: { low: 4, high: 7 }, metrics: { target: 23, steps: 1, remaining: 4 } }, explanation: 'Search space halved from 8 -> 4 elements [4..7].' },
      { id: 'cx-4', type: 'pointer', codeLine: 3, payload: { pointers: { low: 4, mid: 5, high: 7 }, metrics: { target: 23, steps: 2, remaining: 4 } }, explanation: 'Step 2: check mid = 5 (value 23).' },
      { id: 'cx-5', type: 'markSorted', indices: [5], codeLine: 4, payload: { metrics: { target: 23, steps: 2, foundAt: 5 } }, explanation: 'Target 23 found in just 2 comparisons instead of 6 in a linear scan!' },
    ],
    status: 'published',
    version: 1,
  },
  {
    id: 'vis-array-compare-swap',
    courseId: 'course-dsa-roadmap',
    topicId: 'topic-dsa-array-basics',
    lessonId: 'lesson-array-swap',
    title: 'Two-Pointer Pair Sum on Sorted Array',
    rendererType: 'array',
    schemaVersion: 1,
    codeLanguage: 'python',
    codeSnippet:
      'left, right = 0, len(nums) - 1\nwhile left < right:\n    total = nums[left] + nums[right]\n    if total == target: return [left, right]\n    if total < target: left += 1\n    else: right -= 1',
    initialState: { items: [2, 4, 7, 11, 15, 20], metrics: { target: 19, currentSum: 22 } },
    events: [
      { id: 'tp-1', type: 'pointer', codeLine: 1, payload: { pointers: { L: 0, R: 5 }, metrics: { target: 19, currentSum: 22 } }, explanation: 'Place L at index 0 (2) and R at index 5 (20).' },
      { id: 'tp-2', type: 'compare', indices: [0, 5], codeLine: 3, explanation: 'Sum = 2 + 20 = 22, which is greater than target 19.' },
      { id: 'tp-3', type: 'pointer', codeLine: 6, payload: { pointers: { L: 0, R: 4 }, metrics: { target: 19, currentSum: 17 } }, explanation: 'Decrease sum by moving R left to index 4 (15).' },
      { id: 'tp-4', type: 'compare', indices: [0, 4], codeLine: 3, explanation: 'Sum = 2 + 15 = 17, which is less than target 19.' },
      { id: 'tp-5', type: 'pointer', codeLine: 5, payload: { pointers: { L: 1, R: 4 }, metrics: { target: 19, currentSum: 19 } }, explanation: 'Increase sum by moving L right to index 1 (4).' },
      { id: 'tp-6', type: 'compare', indices: [1, 4], codeLine: 3, explanation: 'Sum = 4 + 15 = 19 == target!' },
      { id: 'tp-7', type: 'markSorted', indices: [1, 4], codeLine: 4, payload: { metrics: { target: 19, currentSum: 19, answer: '[1, 4]' } }, explanation: 'Found exact pair [1, 4] in O(N) time and O(1) space.' },
    ],
    status: 'published',
    version: 1,
  },
  {
    id: 'vis-dsa-sliding-window',
    courseId: 'course-dsa-roadmap',
    topicId: 'topic-dsa-array-basics',
    lessonId: 'lesson-array-swap',
    title: 'Sliding Window (k = 3) Maximum Sum',
    rendererType: 'array',
    schemaVersion: 1,
    codeLanguage: 'javascript',
    codeSnippet:
      'let win = sum(nums.slice(0, k)), best = win;\nfor (let r = k; r < nums.length; r++) {\n  win += nums[r] - nums[r - k];\n  best = Math.max(best, win);\n}\nreturn best;',
    initialState: { items: [2, 1, 5, 1, 3, 2], metrics: { k: 3, windowSum: 8, best: 8 } },
    events: [
      { id: 'sw-1', type: 'highlight', indices: [0, 1, 2], codeLine: 1, payload: { pointers: { L: 0, R: 2 }, metrics: { windowSum: 8, best: 8 } }, explanation: 'Initial window [0..2]: 2 + 1 + 5 = 8. best = 8.' },
      { id: 'sw-2', type: 'highlight', indices: [1, 2, 3], codeLine: 3, payload: { pointers: { L: 1, R: 3 }, metrics: { windowSum: 7, best: 8 } }, explanation: 'Slide right: add nums[3] (1), subtract nums[0] (2) -> windowSum = 7.' },
      { id: 'sw-3', type: 'highlight', indices: [2, 3, 4], codeLine: 3, payload: { pointers: { L: 2, R: 4 }, metrics: { windowSum: 9, best: 9 } }, explanation: 'Slide right: add nums[4] (3), subtract nums[1] (1) -> windowSum = 9! New best = 9.' },
      { id: 'sw-4', type: 'highlight', indices: [3, 4, 5], codeLine: 3, payload: { pointers: { L: 3, R: 5 }, metrics: { windowSum: 6, best: 9 } }, explanation: 'Slide right: add nums[5] (2), subtract nums[2] (5) -> windowSum = 6.' },
      { id: 'sw-5', type: 'markSorted', indices: [2, 3, 4], codeLine: 6, payload: { metrics: { windowSum: 6, best: 9 } }, explanation: 'Maximum window sum is 9 at indices [2..4] computed in a single O(N) pass.' },
    ],
    status: 'published',
    version: 1,
  },
  {
    id: 'vis-dsa-palindrome',
    courseId: 'course-dsa-roadmap',
    topicId: 'topic-dsa-strings',
    lessonId: 'lesson-dsa-strings',
    title: 'Two-Pointer Palindrome Check ("racecar")',
    rendererType: 'array',
    schemaVersion: 1,
    codeLanguage: 'java',
    codeSnippet:
      'int l = 0, r = s.length() - 1;\nwhile (l < r) {\n  if (s.charAt(l) != s.charAt(r)) return false;\n  l++; r--;\n}\nreturn true;',
    initialState: { items: ['r', 'a', 'c', 'e', 'c', 'a', 'r'], metrics: { status: 'checking' } },
    events: [
      { id: 'pal-1', type: 'pointer', codeLine: 1, payload: { pointers: { l: 0, r: 6 } }, explanation: 'Initialize l = 0 ("r") and r = 6 ("r").' },
      { id: 'pal-2', type: 'compare', indices: [0, 6], codeLine: 3, explanation: 'Compare s[0] ("r") == s[6] ("r") -> Match!' },
      { id: 'pal-3', type: 'markSorted', indices: [0, 6], codeLine: 4, payload: { pointers: { l: 1, r: 5 } }, explanation: 'Advance inward: l = 1, r = 5.' },
      { id: 'pal-4', type: 'compare', indices: [1, 5], codeLine: 3, explanation: 'Compare s[1] ("a") == s[5] ("a") -> Match!' },
      { id: 'pal-5', type: 'markSorted', indices: [1, 5], codeLine: 4, payload: { pointers: { l: 2, r: 4 } }, explanation: 'Advance inward: l = 2, r = 4.' },
      { id: 'pal-6', type: 'compare', indices: [2, 4], codeLine: 3, explanation: 'Compare s[2] ("c") == s[4] ("c") -> Match!' },
      { id: 'pal-7', type: 'markSorted', indices: [2, 3, 4], codeLine: 6, payload: { pointers: { l: 3, r: 3 }, metrics: { status: 'PALINDROME (true)' } }, explanation: 'l == r at middle character "e". Loop ends and returns true!' },
    ],
    status: 'published',
    version: 1,
  },
  {
    id: 'vis-dsa-linked-list',
    courseId: 'course-dsa-roadmap',
    topicId: 'topic-dsa-linked-lists',
    lessonId: 'lesson-dsa-linked-lists',
    title: 'Linked List In-Place Traversal & Reversal',
    rendererType: 'linked-list',
    schemaVersion: 1,
    codeLanguage: 'cpp',
    codeSnippet:
      'ListNode *prev = nullptr, *curr = head;\nwhile (curr != nullptr) {\n  ListNode* nxt = curr->next;\n  curr->next = prev;\n  prev = curr; curr = nxt;\n}\nreturn prev;',
    initialState: { items: ['10', '20', '30', '40'] },
    events: [
      { id: 'll-1', type: 'highlight', indices: [0], codeLine: 1, explanation: 'prev = NULL, curr points to head node 10.' },
      { id: 'll-2', type: 'highlight', indices: [0, 1], codeLine: 3, explanation: 'Save nxt = 20 before breaking 10 -> 20 link.' },
      { id: 'll-3', type: 'highlight', indices: [1], codeLine: 5, explanation: 'Rewire 10 -> NULL; advance prev = 10, curr = 20.' },
      { id: 'll-4', type: 'swap', indices: [0, 1], codeLine: 4, explanation: 'Reverse link between 20 and 10; reversed prefix is 20 -> 10.' },
      { id: 'll-5', type: 'highlight', indices: [2], codeLine: 5, explanation: 'Advance curr to 30, save nxt = 40, point 30 -> 20.' },
      { id: 'll-6', type: 'swap', indices: [0, 2], codeLine: 4, explanation: 'Move 30 to front of reversed segment.' },
      { id: 'll-7', type: 'set', codeLine: 7, payload: { index: 0, value: '40' }, explanation: 'Finally rewire 40 -> 30 -> 20 -> 10 -> NULL; new head is 40!' },
    ],
    status: 'published',
    version: 1,
  },
  {
    id: 'vis-stack-ops',
    courseId: 'course-dsa-roadmap',
    topicId: 'topic-dsa-stack-lifo',
    lessonId: 'lesson-stack-operations',
    title: 'Balanced Parentheses "{[()]}" Stack Trace',
    rendererType: 'stack',
    schemaVersion: 1,
    codeLanguage: 'javascript',
    codeSnippet:
      'for (const ch of s) {\n  if ("([{".includes(ch)) stack.push(ch);\n  else if (stack.pop() !== pairs[ch]) return false;\n}\nreturn stack.length === 0;',
    initialState: { items: [] },
    events: [
      { id: 'st-1', type: 'push', codeLine: 2, payload: { value: '{' }, explanation: 'Read "{": opening brace, push onto stack.' },
      { id: 'st-2', type: 'push', codeLine: 2, payload: { value: '[' }, explanation: 'Read "[": opening bracket, push onto stack.' },
      { id: 'st-3', type: 'push', codeLine: 2, payload: { value: '(' }, explanation: 'Read "(": opening paren, push onto stack.' },
      { id: 'st-4', type: 'pop', codeLine: 3, explanation: 'Read ")": matches top "(", pop "(".' },
      { id: 'st-5', type: 'pop', codeLine: 3, explanation: 'Read "]": matches top "[", pop "[".' },
      { id: 'st-6', type: 'pop', codeLine: 3, explanation: 'Read "}": matches top "{", pop "{".' },
      { id: 'st-7', type: 'highlight', indices: [], codeLine: 5, explanation: 'End of string and stack.length === 0 -> returns true!' },
    ],
    status: 'published',
    version: 1,
  },
  {
    id: 'vis-dsa-queue',
    courseId: 'course-dsa-roadmap',
    topicId: 'topic-dsa-queues',
    lessonId: 'lesson-dsa-queues',
    title: 'FIFO Queue Task Processing Trace',
    rendererType: 'queue',
    schemaVersion: 1,
    codeLanguage: 'python',
    codeSnippet:
      'q = deque()\nq.append(task)\nwhile q:\n    curr = q.popleft()\n    process(curr)',
    initialState: { items: ['Job-1', 'Job-2'] },
    events: [
      { id: 'q-1', type: 'enqueue', codeLine: 2, payload: { value: 'Job-3' }, explanation: 'Enqueue Job-3 at the REAR of the queue.' },
      { id: 'q-2', type: 'enqueue', codeLine: 2, payload: { value: 'Job-4' }, explanation: 'Enqueue Job-4 at the REAR of the queue.' },
      { id: 'q-3', type: 'dequeue', codeLine: 4, explanation: 'Dequeue Job-1 from the FRONT (oldest job runs first).' },
      { id: 'q-4', type: 'dequeue', codeLine: 4, explanation: 'Dequeue Job-2 from the FRONT.' },
      { id: 'q-5', type: 'enqueue', codeLine: 2, payload: { value: 'Job-5' }, explanation: 'New arrival Job-5 joins behind Job-3 and Job-4.' },
      { id: 'q-6', type: 'dequeue', codeLine: 4, explanation: 'Dequeue Job-3 from the FRONT in strict O(1) FIFO order.' },
    ],
    status: 'published',
    version: 1,
  },
];
