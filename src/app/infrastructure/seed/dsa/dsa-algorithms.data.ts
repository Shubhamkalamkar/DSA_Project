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
      'Learn Binary Search from zero—why halving beats linear scan, exact dry runs on sorted arrays, overflow-safe midpoint, and monotonic search on answers.',
    estimatedMinutes: 22,
    displayOrder: 1,
    status: 'published',
    version: 1,
    contentBlocks: [
      {
        id: 'blk-bs-1',
        type: 'heading',
        order: 1,
        data: { text: '1. From Zero: The Phonebook / Guessing-Game Intuition' },
      },
      {
        id: 'blk-bs-2',
        type: 'richText',
        order: 2,
        data: {
          paragraphs: [
            'Imagine someone picks a secret number between 1 and 100 and only tells you "Too high", "Too low", or "Correct!". Guessing 1, 2, 3... one by one (Linear Search) might take 100 guesses. Instead, guessing 50 immediately rules out half the numbers! Then guessing 25 or 75 rules out half again — finding ANY secret number in at most 7 guesses.',
            'Binary Search works on the exact same principle whenever data is sorted (or obeys a monotonic No..No..Yes..Yes rule). Checking the middle index eliminates half of the remaining candidates in O(1), giving O(log N) total runtime: 1,000,000 items take at most 20 comparisons!',
          ],
        },
      },
      {
        id: 'blk-bs-3',
        type: 'stepByStep',
        order: 3,
        data: {
          title: 'Concrete Dry Run: Search target = 23 in [2, 5, 8, 12, 16, 23, 38, 56]',
          steps: [
            'Start l = 0, r = 7 (search window covers indices 0..7).',
            'Step 1: mid = 0 + floor((7 - 0)/2) = 3. arr[3] = 12. Since 12 < 23, everything at index <= 3 is too small -> set l = mid + 1 = 4.',
            'Step 2: Now window is [4..7]. mid = 4 + floor((7 - 4)/2) = 5. arr[5] = 23 == target -> return index 5!',
            'Notice: we found 23 in just 2 comparisons instead of 6!',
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
          headers: ['Variant', 'Loop Guard', 'Shrink Rule', 'Beginner Use Case'],
          rows: [
            { cells: ['Exact Match', 'l <= r', 'l = mid + 1 / r = mid - 1', 'Return index if target exists, else -1'] },
            { cells: ['Lower Bound', 'l < r', 'r = mid / l = mid + 1', 'First index where arr[i] >= target'] },
            { cells: ['Upper Bound', 'l < r', 'r = mid / l = mid + 1', 'First index where arr[i] > target'] },
            { cells: ['Binary Search on Answer', 'l <= r', 'Save ans = mid, try tighter', 'Min ship capacity / eating speed Koko'] },
          ],
        },
      },
      {
        id: 'blk-bs-6',
        type: 'code',
        order: 6,
        data: {
          language: 'python',
          code: 'def binary_search(nums: list[int], target: int) -> int:\n    l, r = 0, len(nums) - 1\n    while l <= r:  # <= ensures a 1-element [k, k] window is still checked\n        mid = l + (r - l) // 2  # Overflow-safe midpoint\n        if nums[mid] == target:\n            return mid\n        if nums[mid] < target:\n            l = mid + 1  # Target must lie strictly to the right\n        else:\n            r = mid - 1  # Target must lie strictly to the left\n    return -1',
        },
      },
      {
        id: 'blk-bs-7',
        type: 'callout',
        order: 7,
        data: {
          variant: 'warning',
          title: 'Why l = mid + 1 Instead of l = mid?',
          text: 'Writing `l = mid` in a `while (l <= r)` loop causes an INFINITE LOOP when `l === r` and `nums[mid] !== target`! Always exclude `mid` (`mid + 1` / `mid - 1`) in exact-match `l <= r` loops.',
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
      'Start sorting from zero—learn Bubble/Insertion intuition, how Merge Sort & Quick Sort reach O(N log N), and when stability matters.',
    estimatedMinutes: 26,
    displayOrder: 1,
    status: 'published',
    version: 1,
    contentBlocks: [
      {
        id: 'blk-sort-1',
        type: 'heading',
        order: 1,
        data: { text: '1. From Zero: Why Sorting Is the Gateway to Clean Algorithms' },
      },
      {
        id: 'blk-sort-2',
        type: 'richText',
        order: 2,
        data: {
          paragraphs: [
            'Sorting arranges messy data into ascending or descending order so finding duplicates, picking Top-K, running Binary Search, or merging overlapping intervals becomes effortless.',
            'Simple sorts (like Bubble Sort comparing neighbors or Insertion Sort inserting playing cards into a sorted hand) take O(N^2) time because elements move one slot at a time. Divide-and-Conquer sorts (Merge Sort & Quick Sort) split the array in half recursively (log N levels) and merge/partition linearly at each level -> O(N log N)!',
          ],
        },
      },
      {
        id: 'blk-sort-3',
        type: 'stepByStep',
        order: 3,
        data: {
          title: 'Visualizing How Each Family Works on [29, 10, 14, 37, 13]',
          steps: [
            'Bubble Sort: Walks left-to-right swapping out-of-order neighbors so the largest value "bubbles" to the rightmost slot each pass.',
            'Insertion Sort: Builds a sorted prefix on the left and slides each new element backward into its exact spot (very fast when nearly sorted!).',
            'Merge Sort: Splits [29, 10] and [14, 37, 13] until size 1, then zips two sorted lists cleanly together in O(N).',
            'Quick Sort: Picks a pivot (e.g., 14), puts smaller values left [10, 13] and larger right [29, 37], then recurses on both sides.',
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
        type: 'comparisonTable',
        order: 5,
        data: {
          headers: ['Algorithm', 'Best', 'Average', 'Worst', 'Extra Space', 'Stable'],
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
        id: 'blk-sort-6',
        type: 'code',
        order: 6,
        data: {
          language: 'java',
          code: 'void mergeSort(int[] a, int l, int r) {\n  if (l >= r) return; // Base case: 0 or 1 element is already sorted\n  int m = l + (r - l) / 2;\n  mergeSort(a, l, m);     // Sort left half\n  mergeSort(a, m + 1, r); // Sort right half\n  merge(a, l, m, r);      // Zip two sorted halves in O(N)\n}',
        },
      },
      {
        id: 'blk-sort-7',
        type: 'callout',
        order: 7,
        data: {
          variant: 'tip',
          title: 'What Does "Stable Sort" Mean?',
          text: 'Suppose two students both scored 90 ("Aman" came before "Neha"). A STABLE sort guarantees Aman stays before Neha after sorting by score — crucial when sorting tables by multiple columns (e.g., sort by name, then by grade).',
        },
      },
      {
        id: 'blk-sort-8',
        type: 'keyTakeaways',
        order: 8,
        data: {
          items: [
            'O(N^2) sorts are fine for N <= 2,000; always use O(N log N) for large N.',
            'Built-in sorts use Timsort (Python/Java objects) or Introsort (C++), giving O(N log N).',
            'Counting / Bucket Sort beats O(N log N) when keys are small bounded integers.',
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
      'Understand Hash Tables from scratch—how keys jump straight to array slots in O(1), what collisions are, and the Two-Sum complement trick.',
    estimatedMinutes: 22,
    displayOrder: 1,
    status: 'published',
    version: 1,
    contentBlocks: [
      {
        id: 'blk-hash-1',
        type: 'heading',
        order: 1,
        data: { text: '1. From Zero: Instant Coat-Check Tickets (O(1) Lookup)' },
      },
      {
        id: 'blk-hash-2',
        type: 'richText',
        order: 2,
        data: {
          paragraphs: [
            'Imagine checking your coat at a concert: instead of scanning 1,000 coats to find yours, a hash function converts your name/key into a numbered cubby slot (`index = hash(key) % capacity`), so storing or retrieving takes O(1) constant time!',
            'What if two different keys land on the exact same slot number (like `11 % 5 = 1` and `21 % 5 = 1`)? That is called a Collision. Hash tables resolve collisions either by hanging a small chain/bucket at slot 1 (Separate Chaining) or stepping to the next open slot (Open Addressing / Linear Probing).',
          ],
        },
      },
      {
        id: 'blk-hash-3',
        type: 'stepByStep',
        order: 3,
        data: {
          title: 'Dry Run: Solve Unsorted Two Sum [2, 11, 7, 15], target = 9 in ONE Pass',
          steps: [
            'Instead of a slow O(N^2) double loop asking "which j adds with i to 9?", flip the question: "If I am at x, I ALREADY know my exact needed partner is need = 9 - x!"',
            'i = 0 (val 2): need = 9 - 2 = 7. Is 7 in seen map? No -> record seen[2] = 0.',
            'i = 1 (val 11): need = 9 - 11 = -2. Not in seen -> record seen[11] = 1.',
            'i = 2 (val 7): need = 9 - 7 = 2. Is 2 in seen? YES at index 0! Return [0, 2] immediately!',
          ],
        },
      },
      {
        id: 'blk-hash-4',
        type: 'visualization',
        order: 4,
        data: {
          title: 'Interactive Trace: Hash Bucket Mapping & Collision Probing',
          visualizationId: 'vis-dsa-hashing',
        },
      },
      {
        id: 'blk-hash-5',
        type: 'code',
        order: 5,
        data: {
          language: 'javascript',
          code: 'function twoSum(nums, target) {\n  // Map stores value -> index for O(1) complement checks\n  const seen = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const need = target - nums[i];\n    if (seen.has(need)) {\n      return [seen.get(need), i]; // Found complement earlier in the array!\n    }\n    seen.set(nums[i], i);\n  }\n  return [];\n}',
        },
      },
      {
        id: 'blk-hash-6',
        type: 'callout',
        order: 6,
        data: {
          variant: 'tip',
          title: 'When Should Your Brain Shout "Use a HashMap!"?',
          text: 'Whenever an O(N^2) loop searches earlier elements for "equals X", "counts frequency", "checks seen before", or "groups by key", a HashMap / HashSet almost always drops time from O(N^2) to O(N)!',
        },
      },
      {
        id: 'blk-hash-7',
        type: 'interviewQuestions',
        order: 7,
        data: {
          items: [
            {
              question: 'Why does a Hash Table degrade to O(N) in the worst case?',
              answer:
                'If a poor hash function or adversarial keys collide into the same bucket, lookup scans the entire chain. Java HashMap mitigates this by converting long chains (>8 nodes) into balanced Red-Black Trees for O(log N) worst-case.',
            },
            {
              question: 'Why check seen.has(need) BEFORE inserting nums[i] into the map?',
              answer:
                'So an element cannot match with ITSELF (e.g., nums = [3, 4], target = 6 must NOT return [0, 0]!). Checking first ensures two distinct indices.',
            },
          ],
        },
      },
      {
        id: 'blk-hash-8',
        type: 'practiceProblem',
        order: 8,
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
      'Demystify recursion for beginners—nested Russian dolls analogy, Base Case + Transition, call stack unwinding, and avoiding Stack Overflow.',
    estimatedMinutes: 24,
    displayOrder: 1,
    status: 'published',
    version: 1,
    contentBlocks: [
      {
        id: 'blk-rec-1',
        type: 'heading',
        order: 1,
        data: { text: '1. From Zero: Russian Nesting Dolls & Paused Sticky Notes' },
      },
      {
        id: 'blk-rec-2',
        type: 'richText',
        order: 2,
        data: {
          paragraphs: [
            'Recursion simply means a function calls ITSELF on a strictly smaller piece of the same problem — just like opening a Russian doll only to find a smaller doll inside until you reach the tiniest solid doll (the Base Case).',
            'When `factorial(4)` calls `factorial(3)`, `factorial(4)` does NOT disappear! The computer pauses `factorial(4)` on the Call Stack like a bookmark ("waiting for 4 * result of f(3)"), runs `factorial(3)`, and only resumes `4 * ...` once the smaller call finishes and unwinds!',
          ],
        },
      },
      {
        id: 'blk-rec-3',
        type: 'stepByStep',
        order: 3,
        data: {
          title: 'Dry Run: How factorial(4) Goes Down and Unwinds Up',
          steps: [
            'Down phase (Stack grows): factorial(4) pauses -> factorial(3) pauses -> factorial(2) pauses -> factorial(1).',
            'Base Case hit! factorial(1) immediately returns 1 without calling deeper.',
            'Unwind 1: factorial(2) receives 1, computes 2 * 1 = 2, returns 2.',
            'Unwind 2: factorial(3) receives 2, computes 3 * 2 = 6, returns 6.',
            'Unwind 3: factorial(4) receives 6, computes 4 * 6 = 24, returns 24 to caller!',
          ],
        },
      },
      {
        id: 'blk-rec-4',
        type: 'visualization',
        order: 4,
        data: {
          title: 'Interactive Trace: Call Stack Push & Unwind for factorial(4)',
          visualizationId: 'vis-dsa-recursion',
        },
      },
      {
        id: 'blk-rec-5',
        type: 'callout',
        order: 5,
        data: {
          variant: 'warning',
          title: 'Two Golden Rules to Prevent Infinite Recursion (Stack Overflow)',
          text: '1) Always write a clear Base Case that stops calling itself (e.g., if n <= 1 return 1). 2) Every recursive call MUST move strictly closer to the Base Case (n -> n - 1). Deep chains >10,000 frames overflow stack RAM — use a loop instead.',
        },
      },
      {
        id: 'blk-rec-6',
        type: 'code',
        order: 6,
        data: {
          language: 'cpp',
          code: 'long long factorial(int n) {\n  // 1. Base case: smallest known answer stops recursion\n  if (n <= 1) return 1;\n\n  // 2. Recursive step: trust factorial(n - 1) and multiply by n\n  return n * factorial(n - 1);\n}',
        },
      },
      {
        id: 'blk-rec-7',
        type: 'keyTakeaways',
        order: 7,
        data: {
          items: [
            'Every recursion needs a Base Case (stop condition) + Smaller Subproblem transition.',
            'Space complexity equals maximum call-stack depth (O(N) for linear chains, O(log N) for balanced halves).',
            'If a recurrence branches into overlapping calls (like fib(n-1) + fib(n-2)), cache results with DP memoization!',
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
      'Master Backtracking easily—think of exploring maze corridors, dropping breadcrumbs, undoing bad turns ("pop"), and generating all subsets/permutations.',
    estimatedMinutes: 25,
    displayOrder: 1,
    status: 'published',
    version: 1,
    contentBlocks: [
      {
        id: 'blk-bt-1',
        type: 'heading',
        order: 1,
        data: { text: '1. From Zero: Walking a Maze & Erasing Dead-End Steps' },
      },
      {
        id: 'blk-bt-2',
        type: 'richText',
        order: 2,
        data: {
          paragraphs: [
            'Imagine exploring a maze to list every exit path. At each fork you turn left, walk down the hall; when you hit a wall (or finish a valid path), you walk BACK to the fork, erase that turn from your notebook (`path.pop()`), and try turning right instead!',
            'That 3-step dance — **Choose -> Explore -> Unchoose** — is Backtracking. Instead of creating thousands of separate arrays, one single `path` array is shared cleanly across every branch.',
          ],
        },
      },
      {
        id: 'blk-bt-3',
        type: 'stepByStep',
        order: 3,
        data: {
          title: 'Dry Run: Generate All 4 Subsets of [1, 2]',
          steps: [
            'Start at index i = 0 with path = []. We have two choices for 1: INCLUDE it or SKIP it.',
            'Include 1 -> path = [1], move to i = 1. Include 2 -> path = [1, 2] (leaf! save copy [1, 2]).',
            'Unchoose 2 (`path.pop()`) -> back to [1]. Now SKIP 2 -> leaf [1] (save [1]).',
            'Unchoose 1 (`path.pop()`) -> back to []. Now SKIP 1, explore i = 1 -> saves [2] and [].',
            'Result: [[1, 2], [1], [2], []] — every combination generated with O(N) stack depth!',
          ],
        },
      },
      {
        id: 'blk-bt-4',
        type: 'visualization',
        order: 4,
        data: {
          title: 'Interactive Trace: Subsets of [1, 2] Decision Tree DFS',
          visualizationId: 'vis-dsa-backtracking',
        },
      },
      {
        id: 'blk-bt-5',
        type: 'code',
        order: 5,
        data: {
          language: 'python',
          code: 'def subsets(nums: list[int]) -> list[list[int]]:\n    res, path = [], []\n    def dfs(i: int) -> None:\n        if i == len(nums):\n            res.append(path.copy())  # IMPORTANT: save a snapshot copy!\n            return\n        path.append(nums[i])   # 1. Choose nums[i]\n        dfs(i + 1)             # 2. Explore deeper\n        path.pop()             # 3. Unchoose (undo for next branch)\n        dfs(i + 1)             # Explore skip branch\n    dfs(0)\n    return res',
        },
      },
      {
        id: 'blk-bt-6',
        type: 'callout',
        order: 6,
        data: {
          variant: 'warning',
          title: 'Classic Bug: res.append(path) Without Copying!',
          text: 'Because `path` is mutated (`pop()`) after each branch finishes, pushing `path` directly stores a reference that ends up empty `[]` at the end! Always clone `path.copy()` / `[...path]`.',
        },
      },
      {
        id: 'blk-bt-7',
        type: 'comparisonTable',
        order: 7,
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
