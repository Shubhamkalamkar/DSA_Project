import { CourseModule, Lesson, Topic, Visualization } from '../../../core/models';

export const DSA_ALGORITHMS_MODULES: Omit<CourseModule, 'createdAt' | 'updatedAt'>[] = [
  {
    id: 'mod-dsa-searching',
    courseId: 'course-dsa-roadmap',
    title: 'Searching Algorithms',
    description:
      'Linear scan, classic Binary Search, lower/upper bound invariants, and binary search on answer space.',
    displayOrder: 8,
    status: 'published',
  },
  {
    id: 'mod-dsa-sorting',
    courseId: 'course-dsa-roadmap',
    title: 'Sorting Algorithms',
    description:
      'Bubble, Selection, Insertion, Merge Sort, Quick Sort, Counting/Radix Sort, and stability tradeoffs.',
    displayOrder: 9,
    status: 'published',
  },
  {
    id: 'mod-dsa-hashing',
    courseId: 'course-dsa-roadmap',
    title: 'Hashing',
    description:
      'Hash functions, collision resolution (chaining vs open addressing), frequency maps, and O(1) lookup patterns.',
    displayOrder: 10,
    status: 'published',
  },
  {
    id: 'mod-dsa-recursion',
    courseId: 'course-dsa-roadmap',
    title: 'Recursion',
    description:
      'Base cases, recurrence relations, call-stack unwinding, tail recursion, and divide-and-conquer thinking.',
    displayOrder: 11,
    status: 'published',
  },
  {
    id: 'mod-dsa-backtracking',
    courseId: 'course-dsa-roadmap',
    title: 'Backtracking',
    description:
      'Decision trees, choose-explore-unchoose templates, subsets, permutations, combinations, and pruning.',
    displayOrder: 12,
    status: 'published',
  },
];

export const DSA_ALGORITHMS_TOPICS: Topic[] = [
  {
    id: 'topic-dsa-binary-search',
    courseId: 'course-dsa-roadmap',
    moduleId: 'mod-dsa-searching',
    title: 'Binary Search & Monotonic Predicates',
    description: 'Halving the search space with overflow-safe midpoints and invariant boundaries.',
    displayOrder: 1,
    status: 'published',
  },
  {
    id: 'topic-dsa-sorting',
    courseId: 'course-dsa-roadmap',
    moduleId: 'mod-dsa-sorting',
    title: 'Comparison & Linear-Time Sorting',
    description: 'Partitioning, merging, in-place swaps, and stability guarantees across algorithms.',
    displayOrder: 1,
    status: 'published',
  },
  {
    id: 'topic-dsa-hashing',
    courseId: 'course-dsa-roadmap',
    moduleId: 'mod-dsa-hashing',
    title: 'Hash Maps, Collisions & Complement Lookup',
    description: 'Load factors, bucket probing, Two Sum, and subarray prefix-sum hashing.',
    displayOrder: 1,
    status: 'published',
  },
  {
    id: 'topic-dsa-recursion',
    courseId: 'course-dsa-roadmap',
    moduleId: 'mod-dsa-recursion',
    title: 'Call Stack Frames & Divide and Conquer',
    description: 'Tracing stack growth and return propagation through recursive subproblems.',
    displayOrder: 1,
    status: 'published',
  },
  {
    id: 'topic-dsa-backtracking',
    courseId: 'course-dsa-roadmap',
    moduleId: 'mod-dsa-backtracking',
    title: 'State-Space Search & Pruning',
    description: 'Systematically exploring decision trees and undoing choices cleanly.',
    displayOrder: 1,
    status: 'published',
  },
];

export const DSA_ALGORITHMS_LESSONS: Omit<Lesson, 'createdAt' | 'updatedAt'>[] = [
  {
    id: 'lesson-binary-search-bounds',
    courseId: 'course-dsa-roadmap',
    moduleId: 'mod-dsa-searching',
    topicId: 'topic-dsa-binary-search',
    title: 'Binary Search, Bounds & Search on Answer',
    slug: 'binary-search-bounds',
    description:
      'Master sorted-array binary search, overflow-free midpoint calculation, first/last occurrence bounds, and monotonic predicate search.',
    estimatedMinutes: 20,
    displayOrder: 1,
    status: 'published',
    version: 1,
    contentBlocks: [
      {
        id: 'blk-bs-1',
        type: 'heading',
        order: 1,
        data: { text: '1. Why Binary Search Cuts Work Logarithmically' },
      },
      {
        id: 'blk-bs-2',
        type: 'richText',
        order: 2,
        data: {
          paragraphs: [
            'Linear search checks elements one by one in O(N) time. Whenever data obeys a sorted order—or more generally, a monotonic True/False condition—checking the middle element eliminates half of the remaining candidates in a single comparison.',
            'Because each step divides N by 2, at most ceil(log2(N)) + 1 comparisons are needed: searching 1,000,000 items takes at most 20 steps instead of 1,000,000.',
          ],
        },
      },
      {
        id: 'blk-bs-3',
        type: 'stepByStep',
        order: 3,
        data: {
          title: 'Bug-Free Closed Interval [l, r] Template',
          steps: [
            'Initialize l = 0 and r = nums.length - 1.',
            'Loop while l <= r (inclusive interval means 1-element [k, k] is still tested).',
            'Compute mid = l + Math.floor((r - l) / 2) to avoid 32-bit signed integer overflow.',
            'If nums[mid] === target, return mid immediately (or store ans and keep shrinking for bounds).',
            'If nums[mid] < target, discard left half including mid: l = mid + 1; else r = mid - 1.',
          ],
        },
      },
      {
        id: 'blk-bs-4',
        type: 'visualization',
        order: 4,
        data: {
          title: 'Interactive Trace: Binary Search for target = 23',
          visualizationId: 'vis-dsa-binary-search',
        },
      },
      {
        id: 'blk-bs-5',
        type: 'comparisonTable',
        order: 5,
        data: {
          headers: ['Variant', 'Loop Guard', 'Right Shrink', 'Use Case'],
          rows: [
            { cells: ['Exact Match', 'l <= r', 'r = mid - 1', 'Unique sorted array lookup'] },
            { cells: ['Lower Bound', 'l < r', 'r = mid', 'First index where a[i] >= target'] },
            { cells: ['Upper Bound', 'l < r', 'r = mid', 'First index where a[i] > target'] },
            { cells: ['Search on Answer', 'l <= r', 'Depends on feasibility', 'Minimize max capacity (Koko/Ship)'] },
          ],
        },
      },
      {
        id: 'blk-bs-6',
        type: 'code',
        order: 6,
        data: {
          language: 'python',
          code: 'def binary_search(nums: list[int], target: int) -> int:\n    l, r = 0, len(nums) - 1\n    while l <= r:\n        mid = l + (r - l) // 2\n        if nums[mid] == target:\n            return mid\n        if nums[mid] < target:\n            l = mid + 1\n        else:\n            r = mid - 1\n    return -1',
        },
      },
      {
        id: 'blk-bs-7',
        type: 'callout',
        order: 7,
        data: {
          variant: 'tip',
          title: 'Search Space Pattern Beyond Arrays',
          text: 'Any question asking "What is the minimum speed / capacity / days such that check(x) becomes feasible?" can be solved by binary searching the answer range [minPossible, maxPossible].',
        },
      },
      {
        id: 'blk-bs-8',
        type: 'interviewQuestions',
        order: 8,
        data: {
          items: [
            {
              question: 'Why compute mid = l + (r - l) / 2 instead of (l + r) / 2?',
              answer:
                'In typed 32-bit languages like C++ and Java, l + r can overflow INT_MAX when l and r exceed 1.1e9, turning mid negative. Subtracting first keeps intermediate values bounded.',
            },
            {
              question: 'How does Binary Search handle a rotated sorted array?',
              answer:
                'At any mid, at least one of [l..mid] or [mid..r] is strictly sorted. Check nums[l] <= nums[mid] to identify the sorted half and test whether target lies within its bounds.',
            },
          ],
        },
      },
      {
        id: 'blk-bs-9',
        type: 'practiceProblem',
        order: 9,
        data: {
          title: 'Practice Problem: Binary Search',
          problemSlug: 'binary-search',
        },
      },
    ],
  },
  {
    id: 'lesson-sorting-algorithms',
    courseId: 'course-dsa-roadmap',
    moduleId: 'mod-dsa-sorting',
    topicId: 'topic-dsa-sorting',
    title: 'Sorting Algorithms: Quadratic, O(N log N) & Stability',
    slug: 'sorting-algorithms',
    description:
      'Compare Bubble, Insertion, Merge, and Quick Sort—understanding inversions, partitioning, and time/space guarantees.',
    estimatedMinutes: 25,
    displayOrder: 1,
    status: 'published',
    version: 1,
    contentBlocks: [
      {
        id: 'blk-sort-1',
        type: 'heading',
        order: 1,
        data: { text: '1. Why Sorting Unlocks Harder Problems' },
      },
      {
        id: 'blk-sort-2',
        type: 'richText',
        order: 2,
        data: {
          paragraphs: [
            'Sorting transforms unordered collections into monotonic sequences, enabling O(log N) binary search, O(N) two-pointer sweeps, duplicate grouping, and greedy interval scheduling.',
            'No comparison-based sort can beat Omega(N log N) in the worst case because N! permutations require at least log2(N!) comparisons in a binary decision tree.',
          ],
        },
      },
      {
        id: 'blk-sort-3',
        type: 'comparisonTable',
        order: 3,
        data: {
          headers: ['Algorithm', 'Best', 'Average', 'Worst', 'Space', 'Stable'],
          rows: [
            { cells: ['Bubble Sort', 'O(N)', 'O(N^2)', 'O(N^2)', 'O(1)', 'Yes'] },
            { cells: ['Insertion Sort', 'O(N)', 'O(N^2)', 'O(N^2)', 'O(1)', 'Yes'] },
            { cells: ['Merge Sort', 'O(N log N)', 'O(N log N)', 'O(N log N)', 'O(N)', 'Yes'] },
            { cells: ['Quick Sort', 'O(N log N)', 'O(N log N)', 'O(N^2)', 'O(log N)', 'No'] },
            { cells: ['Counting Sort', 'O(N + K)', 'O(N + K)', 'O(N + K)', 'O(K)', 'Yes'] },
          ],
        },
      },
      {
        id: 'blk-sort-4',
        type: 'visualization',
        order: 4,
        data: {
          title: 'Interactive Trace: Complete Bubble Sort Pass-by-Pass',
          visualizationId: 'vis-sorting-bubble',
        },
      },
      {
        id: 'blk-sort-5',
        type: 'stepByStep',
        order: 5,
        data: {
          title: 'Choosing the Right Sort in Production & Interviews',
          steps: [
            'Use Insertion Sort for tiny slices (N <= 16) or nearly sorted streams where inversions are low.',
            'Use Merge Sort when worst-case O(N log N) and stability are non-negotiable (e.g., sorting objects or linked lists).',
            'Use Randomized Quick Sort (or Introsort / Timsort) for cache-friendly in-place primitive sorting.',
            'Use Counting / Radix Sort when keys are small integers within a tight range K.',
          ],
        },
      },
      {
        id: 'blk-sort-6',
        type: 'code',
        order: 6,
        data: {
          language: 'java',
          code: 'void mergeSort(int[] a, int l, int r) {\n  if (l >= r) return;\n  int m = l + (r - l) / 2;\n  mergeSort(a, l, m);\n  mergeSort(a, m + 1, r);\n  merge(a, l, m, r);\n}',
        },
      },
      {
        id: 'blk-sort-7',
        type: 'keyTakeaways',
        order: 7,
        data: {
          items: [
            'Stability preserves relative order of equal keys—essential for multi-column sorting.',
            'Timsort (Python/Java objects) blends Merge Sort + Insertion Sort for O(N) on real-world runs.',
            'Quickselect borrows Quick Sort partitioning to find the K-th element in O(N) average time.',
          ],
        },
      },
    ],
  },
  {
    id: 'lesson-hashing-tables',
    courseId: 'course-dsa-roadmap',
    moduleId: 'mod-dsa-hashing',
    topicId: 'topic-dsa-hashing',
    title: 'Hash Maps, Collision Handling & O(1) Complement Lookup',
    slug: 'hashing-and-hash-tables',
    description:
      'Learn how hash functions map arbitrary keys to array buckets, resolve collisions cleanly, and turn O(N^2) lookups into O(N).',
    estimatedMinutes: 20,
    displayOrder: 1,
    status: 'published',
    version: 1,
    contentBlocks: [
      {
        id: 'blk-hash-1',
        type: 'heading',
        order: 1,
        data: { text: '1. From Arbitrary Keys to Array Indices in O(1)' },
      },
      {
        id: 'blk-hash-2',
        type: 'richText',
        order: 2,
        data: {
          paragraphs: [
            'A Hash Table pairs a deterministic hash function h(key) % capacity with an underlying bucket array. Because different keys can map to the same slot (a collision), implementations use either Separate Chaining (linked lists or balanced trees per bucket) or Open Addressing (linear/quadratic probing inside the array).',
            'When the load factor (size / capacity) crosses ~0.75, the table doubles capacity and rehashes entries, maintaining O(1) amortized insertions and lookups.',
          ],
        },
      },
      {
        id: 'blk-hash-3',
        type: 'visualization',
        order: 3,
        data: {
          title: 'Interactive Trace: Hash Map Bucket Mapping & Two-Sum Lookup',
          visualizationId: 'vis-dsa-hashing',
        },
      },
      {
        id: 'blk-hash-4',
        type: 'code',
        order: 4,
        data: {
          language: 'javascript',
          code: 'function twoSum(nums, target) {\n  const seen = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const need = target - nums[i];\n    if (seen.has(need)) return [seen.get(need), i];\n    seen.set(nums[i], i);\n  }\n  return [];\n}',
        },
      },
      {
        id: 'blk-hash-5',
        type: 'interviewQuestions',
        order: 5,
        data: {
          items: [
            {
              question: 'Why does a Hash Table degrade to O(N) in the worst case?',
              answer:
                'If a poor hash function or adversarial keys collide into the same bucket, lookup scans the entire chain. Java HashMap mitigates this by converting long chains (>8 nodes) into balanced Red-Black Trees for O(log N) worst-case.',
            },
            {
              question: 'What are the most common HashMap problem patterns in interviews?',
              answer:
                'Complement lookup (Two Sum), frequency counting (Anagrams/Top-K), prefix-sum + map (Subarray Sum Equals K), and grouping by canonical signature.',
            },
          ],
        },
      },
      {
        id: 'blk-hash-6',
        type: 'practiceProblem',
        order: 6,
        data: {
          title: 'Practice Problem: Two Sum',
          problemSlug: 'two-sum',
        },
      },
    ],
  },
  {
    id: 'lesson-recursion-stack',
    courseId: 'course-dsa-roadmap',
    moduleId: 'mod-dsa-recursion',
    topicId: 'topic-dsa-recursion',
    title: 'Recursion, Recurrence Trees & Call Stack Unwinding',
    slug: 'recursion-and-call-stack',
    description:
      'Trace recursive stack frames step by step, eliminate infinite recursion with base cases, and optimize overlapping calls.',
    estimatedMinutes: 22,
    displayOrder: 1,
    status: 'published',
    version: 1,
    contentBlocks: [
      {
        id: 'blk-rec-1',
        type: 'heading',
        order: 1,
        data: { text: '1. The Two Pillars of Every Recursive Function' },
      },
      {
        id: 'blk-rec-2',
        type: 'richText',
        order: 2,
        data: {
          paragraphs: [
            'Recursion solves a problem by reducing it to strictly smaller instances of itself until reaching a trivial Base Case. Every active invocation receives its own isolated Stack Frame storing parameters, local variables, and the return address.',
            'Thinking recursively means applying the "Leap of Faith": assume f(n - 1) returns the exact right result for the smaller input, then write only the combination step for n.',
          ],
        },
      },
      {
        id: 'blk-rec-3',
        type: 'visualization',
        order: 3,
        data: {
          title: 'Interactive Trace: Call Stack Push & Unwind for factorial(4)',
          visualizationId: 'vis-dsa-recursion',
        },
      },
      {
        id: 'blk-rec-4',
        type: 'callout',
        order: 4,
        data: {
          variant: 'warning',
          title: 'Stack Overflow Risk',
          text: 'Each recursive frame consumes stack memory (typically a few MB total per thread). Linear recursion deeper than ~10,000 frames can overflow; convert deep linear chains to an explicit loop or stack.',
        },
      },
      {
        id: 'blk-rec-5',
        type: 'code',
        order: 5,
        data: {
          language: 'cpp',
          code: 'long long factorial(int n) {\n  if (n <= 1) return 1; // Base case\n  return n * factorial(n - 1); // Recursive transition\n}',
        },
      },
      {
        id: 'blk-rec-6',
        type: 'keyTakeaways',
        order: 6,
        data: {
          items: [
            'Work done BEFORE the recursive call runs top-down (pre-order); work AFTER runs bottom-up (post-order).',
            'Space complexity equals maximum call-stack depth, not total number of calls.',
            'Repeating subtrees in naive recursion (like Fibonacci) signal an immediate opportunity for DP memoization.',
          ],
        },
      },
    ],
  },
  {
    id: 'lesson-backtracking-trees',
    courseId: 'course-dsa-roadmap',
    moduleId: 'mod-dsa-backtracking',
    topicId: 'topic-dsa-backtracking',
    title: 'Backtracking: Choose, Explore, Unchoose & Pruning',
    slug: 'backtracking-decision-trees',
    description:
      'Generate subsets, permutations, and constraint solutions by navigating an implicit state-space tree.',
    estimatedMinutes: 24,
    displayOrder: 1,
    status: 'published',
    version: 1,
    contentBlocks: [
      {
        id: 'blk-bt-1',
        type: 'heading',
        order: 1,
        data: { text: '1. Backtracking = DFS on an Implicit Decision Tree' },
      },
      {
        id: 'blk-bt-2',
        type: 'richText',
        order: 2,
        data: {
          paragraphs: [
            'Backtracking incrementally builds candidate solutions one decision at a time and abandons ("backtracks" from) any partial candidate the instant it cannot yield a valid completion.',
            'Unlike brute-force enumeration, a single mutating path buffer is shared across branches: Choose an option -> Explore deeper -> Unchoose (undo) before trying the next sibling.',
          ],
        },
      },
      {
        id: 'blk-bt-3',
        type: 'visualization',
        order: 3,
        data: {
          title: 'Interactive Trace: Subsets of [1, 2] Decision Tree DFS',
          visualizationId: 'vis-dsa-backtracking',
        },
      },
      {
        id: 'blk-bt-4',
        type: 'code',
        order: 4,
        data: {
          language: 'python',
          code: 'def subsets(nums: list[int]) -> list[list[int]]:\n    res, path = [], []\n    def dfs(i: int) -> None:\n        if i == len(nums):\n            res.append(path.copy())\n            return\n        path.append(nums[i])   # Choose\n        dfs(i + 1)             # Explore\n        path.pop()             # Unchoose\n        dfs(i + 1)             # Skip branch\n    dfs(0)\n    return res',
        },
      },
      {
        id: 'blk-bt-5',
        type: 'comparisonTable',
        order: 5,
        data: {
          headers: ['Problem', 'Choice at Each Depth', 'Branching / Time', 'Pruning / Dedup Rule'],
          rows: [
            { cells: ['Subsets', 'Include or skip nums[i]', 'O(N * 2^N)', 'Sort & skip nums[i] == nums[i-1] on skip'] },
            { cells: ['Permutations', 'Any unused element', 'O(N * N!)', 'Boolean used[] array'] },
            { cells: ['Combination Sum', 'Pick from start index onward', 'Exponential', 'Stop early when remaining < 0'] },
            { cells: ['N-Queens', 'Valid column in current row', 'O(N!)', 'Track cols, diag1, diag2 sets'] },
          ],
        },
      },
    ],
  },
];

export const DSA_ALGORITHMS_VISUALIZATIONS: Omit<Visualization, 'createdAt' | 'updatedAt'>[] = [
  {
    id: 'vis-dsa-binary-search',
    courseId: 'course-dsa-roadmap',
    topicId: 'topic-dsa-binary-search',
    lessonId: 'lesson-binary-search-bounds',
    title: 'Binary Search Trace (target = 23)',
    rendererType: 'array',
    schemaVersion: 1,
    codeLanguage: 'javascript',
    codeSnippet:
      'let l = 0, r = nums.length - 1;\nwhile (l <= r) {\n  const mid = l + Math.floor((r - l) / 2);\n  if (nums[mid] === target) return mid;\n  if (nums[mid] < target) l = mid + 1;\n  else r = mid - 1;\n}\nreturn -1;',
    initialState: { items: [2, 5, 8, 12, 16, 23, 38, 56] },
    events: [
      {
        id: 'bs-1',
        type: 'pointer',
        indices: [0, 7],
        codeLine: 1,
        payload: { pointers: { l: 0, r: 7 }, metrics: { target: 23, window: 8 } },
        explanation: 'Initialize bounds l = 0, r = 7 spanning all 8 sorted elements.',
      },
      {
        id: 'bs-2',
        type: 'compare',
        indices: [3],
        codeLine: 3,
        payload: { pointers: { l: 0, mid: 3, r: 7 }, metrics: { target: 23, 'nums[mid]': 12 } },
        explanation: 'mid = 0 + floor(7/2) = 3. Compare nums[3] = 12 with target 23.',
      },
      {
        id: 'bs-3',
        type: 'highlight',
        indices: [4, 5, 6, 7],
        codeLine: 5,
        payload: { pointers: { l: 4, mid: null, r: 7 }, metrics: { target: 23, window: 4 } },
        explanation: '12 < 23 -> discard left half [0..3]; set l = mid + 1 = 4.',
      },
      {
        id: 'bs-4',
        type: 'compare',
        indices: [5],
        codeLine: 3,
        payload: { pointers: { l: 4, mid: 5, r: 7 }, metrics: { target: 23, 'nums[mid]': 23 } },
        explanation: 'mid = 4 + floor((7 - 4)/2) = 5. Compare nums[5] = 23 with target 23 -> Match!',
      },
      {
        id: 'bs-5',
        type: 'markSorted',
        indices: [5],
        codeLine: 4,
        payload: { pointers: { found: 5, l: null, mid: null, r: null }, metrics: { comparisons: 2, result: 'index 5' } },
        explanation: 'Return index 5 in just 2 comparisons instead of 6 linear checks!',
      },
    ],
    status: 'published',
    version: 1,
  },
  {
    id: 'vis-sorting-bubble',
    courseId: 'course-dsa-roadmap',
    topicId: 'topic-dsa-sorting',
    lessonId: 'lesson-sorting-algorithms',
    title: 'Complete Bubble Sort Step-by-Step Pass',
    rendererType: 'sorting',
    schemaVersion: 1,
    codeLanguage: 'javascript',
    codeSnippet:
      'for (let end = n - 1; end > 0; end--) {\n  for (let i = 0; i < end; i++) {\n    if (arr[i] > arr[i + 1]) swap(arr, i, i + 1);\n  }\n}',
    initialState: { items: [29, 10, 14, 37, 13] },
    events: [
      {
        id: 'bub-1',
        type: 'compare',
        indices: [0, 1],
        codeLine: 3,
        payload: { pointers: { i: 0 }, metrics: { pass: 1, swaps: 0 } },
        explanation: 'Pass 1: Compare arr[0]=29 and arr[1]=10. 29 > 10 so swap.',
      },
      {
        id: 'bub-2',
        type: 'swap',
        indices: [0, 1],
        codeLine: 3,
        payload: { metrics: { pass: 1, swaps: 1 } },
        explanation: 'Swapped -> [10, 29, 14, 37, 13].',
      },
      {
        id: 'bub-3',
        type: 'compare',
        indices: [1, 2],
        codeLine: 3,
        payload: { pointers: { i: 1 }, metrics: { pass: 1, swaps: 1 } },
        explanation: 'Compare arr[1]=29 and arr[2]=14. 29 > 14 so swap.',
      },
      {
        id: 'bub-4',
        type: 'swap',
        indices: [1, 2],
        codeLine: 3,
        payload: { metrics: { pass: 1, swaps: 2 } },
        explanation: 'Swapped -> [10, 14, 29, 37, 13].',
      },
      {
        id: 'bub-5',
        type: 'compare',
        indices: [2, 3],
        codeLine: 3,
        payload: { pointers: { i: 2 }, metrics: { pass: 1, swaps: 2 } },
        explanation: 'Compare arr[2]=29 and arr[3]=37. Already in order -> keep.',
      },
      {
        id: 'bub-6',
        type: 'compare',
        indices: [3, 4],
        codeLine: 3,
        payload: { pointers: { i: 3 }, metrics: { pass: 1, swaps: 2 } },
        explanation: 'Compare arr[3]=37 and arr[4]=13. 37 > 13 so swap.',
      },
      {
        id: 'bub-7',
        type: 'swap',
        indices: [3, 4],
        codeLine: 3,
        payload: { metrics: { pass: 1, swaps: 3 } },
        explanation: 'Swapped -> [10, 14, 29, 13, 37]. Largest item 37 reached end!',
      },
      {
        id: 'bub-8',
        type: 'markSorted',
        indices: [4],
        codeLine: 1,
        payload: { pointers: { i: 2 }, metrics: { pass: 2, sorted: 1 } },
        explanation: 'Index 4 (37) is locked sorted. Pass 2 compares arr[2]=29 > arr[3]=13.',
      },
      {
        id: 'bub-9',
        type: 'swap',
        indices: [2, 3],
        codeLine: 3,
        payload: { metrics: { pass: 2, swaps: 4 } },
        explanation: 'Swap 29 and 13 -> [10, 14, 13, 29, 37].',
      },
      {
        id: 'bub-10',
        type: 'markSorted',
        indices: [3],
        codeLine: 1,
        payload: { pointers: { i: 1 }, metrics: { pass: 3, sorted: 2 } },
        explanation: 'Index 3 (29) is locked sorted. Pass 3 checks arr[1]=14 > arr[2]=13.',
      },
      {
        id: 'bub-11',
        type: 'swap',
        indices: [1, 2],
        codeLine: 3,
        payload: { metrics: { pass: 3, swaps: 5 } },
        explanation: 'Swap 14 and 13 -> [10, 13, 14, 29, 37].',
      },
      {
        id: 'bub-12',
        type: 'markSorted',
        indices: [0, 1, 2, 3, 4],
        codeLine: 5,
        payload: { pointers: { i: null }, metrics: { status: 'SORTED', swaps: 5 } },
        explanation: 'Array [10, 13, 14, 29, 37] is completely sorted!',
      },
    ],
    status: 'published',
    version: 1,
  },
  {
    id: 'vis-dsa-hashing',
    courseId: 'course-dsa-roadmap',
    topicId: 'topic-dsa-hashing',
    lessonId: 'lesson-hashing-tables',
    title: 'Hash Bucket Indexing & O(1) Lookup',
    rendererType: 'array',
    schemaVersion: 1,
    codeLanguage: 'javascript',
    codeSnippet:
      'const bucket = key % 5;\nwhile (table[bucket] !== null) bucket = (bucket + 1) % 5;\ntable[bucket] = key;',
    initialState: { items: ['EMPTY', 'EMPTY', 'EMPTY', 'EMPTY', 'EMPTY'] },
    events: [
      {
        id: 'h-1',
        type: 'set',
        codeLine: 3,
        payload: { index: 1, value: '11', metrics: { insert: 11, hash: '11%5=1' } },
        explanation: 'h(11) = 11 % 5 = 1. Bucket 1 is empty -> store 11 at index 1.',
      },
      {
        id: 'h-2',
        type: 'set',
        codeLine: 3,
        payload: { index: 3, value: '18', metrics: { insert: 18, hash: '18%5=3' } },
        explanation: 'h(18) = 18 % 5 = 3. Bucket 3 is empty -> store 18 at index 3.',
      },
      {
        id: 'h-3',
        type: 'compare',
        indices: [1],
        codeLine: 2,
        payload: { pointers: { probe: 1 }, metrics: { insert: 21, collision: 'bucket 1' } },
        explanation: 'h(21) = 21 % 5 = 1 -> COLLISION with 11! Probe linearly to (1+1)%5 = 2.',
      },
      {
        id: 'h-4',
        type: 'set',
        codeLine: 3,
        payload: { index: 2, value: '21', pointers: { probe: 2 }, metrics: { insert: 21, storedAt: 2 } },
        explanation: 'Bucket 2 is empty -> place colliding key 21 at slot 2.',
      },
      {
        id: 'h-5',
        type: 'highlight',
        indices: [3],
        codeLine: 1,
        payload: { pointers: { lookup: 3 }, metrics: { query: 18, foundAt: 3 } },
        explanation: 'Lookup 18: compute 18 % 5 = 3 and find 18 immediately in O(1)!',
      },
    ],
    status: 'published',
    version: 1,
  },
  {
    id: 'vis-dsa-recursion',
    courseId: 'course-dsa-roadmap',
    topicId: 'topic-dsa-recursion',
    lessonId: 'lesson-recursion-stack',
    title: 'Recursion Call Stack Trace: factorial(4)',
    rendererType: 'recursion',
    schemaVersion: 1,
    codeLanguage: 'cpp',
    codeSnippet:
      'int factorial(int n) {\n  if (n <= 1) return 1;\n  return n * factorial(n - 1);\n}',
    initialState: { frames: ['main()'] },
    events: [
      { id: 'rec-1', type: 'pushFrame', codeLine: 3, payload: { frame: 'factorial(4) -> waits for 4 * f(3)' }, explanation: 'main calls factorial(4). Push frame onto call stack.' },
      { id: 'rec-2', type: 'pushFrame', codeLine: 3, payload: { frame: 'factorial(3) -> waits for 3 * f(2)' }, explanation: '4 > 1, so push factorial(3).' },
      { id: 'rec-3', type: 'pushFrame', codeLine: 3, payload: { frame: 'factorial(2) -> waits for 2 * f(1)' }, explanation: '3 > 1, so push factorial(2).' },
      { id: 'rec-4', type: 'pushFrame', codeLine: 2, payload: { frame: 'factorial(1) -> BASE CASE returns 1' }, explanation: 'n <= 1 hits base case! Max stack depth = 5 frames.' },
      { id: 'rec-5', type: 'popFrame', codeLine: 2, explanation: 'Unwind factorial(1), returning 1 to factorial(2).' },
      { id: 'rec-6', type: 'popFrame', codeLine: 3, explanation: 'Unwind factorial(2): computes 2 * 1 = 2, returns 2.' },
      { id: 'rec-7', type: 'popFrame', codeLine: 3, explanation: 'Unwind factorial(3): computes 3 * 2 = 6, returns 6.' },
      { id: 'rec-8', type: 'popFrame', codeLine: 3, explanation: 'Unwind factorial(4): computes 4 * 6 = 24, returns 24 to main()!' },
    ],
    status: 'published',
    version: 1,
  },
  {
    id: 'vis-dsa-backtracking',
    courseId: 'course-dsa-roadmap',
    topicId: 'topic-dsa-backtracking',
    lessonId: 'lesson-backtracking-trees',
    title: 'Backtracking Decision Tree: Subsets of [1, 2]',
    rendererType: 'tree',
    schemaVersion: 1,
    codeLanguage: 'python',
    codeSnippet:
      'def dfs(i, path):\n  if i == 2: return out.append(list(path))\n  path.append(nums[i]); dfs(i + 1)\n  path.pop();           dfs(i + 1)',
    initialState: {
      nodes: [
        { id: 'root', label: '[]', x: 340, y: 45 },
        { id: 'inc1', label: '[1]', x: 180, y: 145 },
        { id: 'skip1', label: '[]', x: 500, y: 145 },
        { id: 'inc12', label: '[1,2]', x: 95, y: 265 },
        { id: 'inc1s2', label: '[1]', x: 265, y: 265 },
        { id: 's1inc2', label: '[2]', x: 415, y: 265 },
        { id: 's1s2', label: '[]', x: 585, y: 265 },
      ],
      edges: [
        { id: 'e1', from: 'root', to: 'inc1', weight: '+1' },
        { id: 'e2', from: 'root', to: 'skip1', weight: 'skip 1' },
        { id: 'e3', from: 'inc1', to: 'inc12', weight: '+2' },
        { id: 'e4', from: 'inc1', to: 'inc1s2', weight: 'skip 2' },
        { id: 'e5', from: 'skip1', to: 's1inc2', weight: '+2' },
        { id: 'e6', from: 'skip1', to: 's1s2', weight: 'skip 2' },
      ],
      auxLabel: 'Collected Subsets',
      auxItems: [],
    },
    events: [
      { id: 'bt-1', type: 'visitNode', codeLine: 1, payload: { nodeId: 'root', auxItems: [] }, explanation: 'Start DFS at root with empty path [].' },
      { id: 'bt-2', type: 'highlightEdge', codeLine: 3, payload: { edgeIds: ['e1'], nodeIds: ['inc1'] }, explanation: 'Choose 1: path = [1].' },
      { id: 'bt-3', type: 'highlightEdge', codeLine: 3, payload: { edgeIds: ['e3'], nodeIds: ['inc12'], auxItems: ['[1,2]'] }, explanation: 'Choose 2 -> leaf [1,2]! Record subset [1,2], then pop 2.' },
      { id: 'bt-4', type: 'highlightEdge', codeLine: 4, payload: { edgeIds: ['e4'], nodeIds: ['inc1s2'], auxItems: ['[1,2]', '[1]'] }, explanation: 'Skip 2 -> leaf [1]! Record subset [1], then pop 1 back to root.' },
      { id: 'bt-5', type: 'highlightEdge', codeLine: 4, payload: { edgeIds: ['e2'], nodeIds: ['skip1'] }, explanation: 'At root, explore skip-1 branch.' },
      { id: 'bt-6', type: 'highlightEdge', codeLine: 3, payload: { edgeIds: ['e5'], nodeIds: ['s1inc2'], auxItems: ['[1,2]', '[1]', '[2]'] }, explanation: 'Choose 2 -> leaf [2]! Record subset [2], then pop 2.' },
      { id: 'bt-7', type: 'highlightEdge', codeLine: 4, payload: { edgeIds: ['e6'], nodeIds: ['s1s2'], auxItems: ['[1,2]', '[1]', '[2]', '[]'] }, explanation: 'Skip 2 -> leaf []! All 4 subsets generated in 1 DFS pass.' },
    ],
    status: 'published',
    version: 1,
  },
];
