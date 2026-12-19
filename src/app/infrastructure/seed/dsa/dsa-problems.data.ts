import { CodingProblem } from '../../../core/models';

export const DSA_SEED_PROBLEMS: CodingProblem[] = [
  {
    id: 'prob-two-sum',
    title: 'Two Sum',
    slug: 'two-sum',
    platform: 'leetcode',
    description:
      'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.',
    difficulty: 'beginner',
    tags: ['array', 'hash-map'],
    constraints: [
      '2 <= nums.length <= 10^4',
      '-10^9 <= nums[i] <= 10^9',
      'Only one valid answer exists.',
    ],
    examples: [
      {
        input: 'nums = [2, 7, 11, 15], target = 9',
        output: '[0, 1]',
        explanation: 'nums[0] + nums[1] == 9.',
      },
      {
        input: 'nums = [3, 2, 4], target = 6',
        output: '[1, 2]',
      },
    ],
    supportedLanguages: ['javascript', 'python', 'java', 'cpp'],
    starterCode: {
      javascript: 'function twoSum(nums, target) {\n  // Use a Map for O(1) complement lookup\n}',
      python: 'def two_sum(nums: list[int], target: int) -> list[int]:\n    pass',
      java: 'class Solution {\n  public int[] twoSum(int[] nums, int target) {\n    return new int[]{};\n  }\n}',
      cpp: '#include <vector>\nusing namespace std;\nvector<int> twoSum(vector<int>& nums, int target) {\n  return {};\n}',
    },
    visualizationIds: ['vis-dsa-hashing', 'vis-array-compare-swap'],
    status: 'published',
  },
  {
    id: 'prob-valid-parentheses',
    title: 'Valid Parentheses',
    slug: 'valid-parentheses',
    description:
      'Given a string containing (), {}, and [], determine if every opening bracket is closed in the correct LIFO order.',
    difficulty: 'beginner',
    tags: ['stack', 'string'],
    constraints: ['1 <= s.length <= 10^4', 's consists strictly of ()[]{}'],
    examples: [
      { input: 's = "()[]{}"', output: 'true' },
      { input: 's = "(]"', output: 'false' },
    ],
    supportedLanguages: ['javascript', 'python', 'java', 'cpp'],
    starterCode: {
      javascript: 'function isValid(s) {\n  // Push opening brackets onto a stack\n}',
      python: 'def is_valid(s: str) -> bool:\n    pass',
      java: 'class Solution {\n  public boolean isValid(String s) {\n    return false;\n  }\n}',
      cpp: '#include <string>\nusing namespace std;\nbool isValid(string s) {\n  return false;\n}',
    },
    visualizationIds: ['vis-stack-ops'],
    status: 'published',
  },
  {
    id: 'prob-binary-search',
    title: 'Binary Search',
    slug: 'binary-search',
    description:
      'Given a sorted ascending array nums and an integer target, return the index of target in O(log N) time or -1 if absent.',
    difficulty: 'beginner',
    tags: ['binary-search', 'array'],
    constraints: ['1 <= nums.length <= 10^4', 'All integers in nums are unique and sorted ascending.'],
    examples: [
      { input: 'nums = [2, 5, 8, 12, 16, 23, 38], target = 23', output: '5' },
      { input: 'nums = [2, 5, 8], target = 9', output: '-1' },
    ],
    supportedLanguages: ['javascript', 'python', 'java', 'cpp'],
    starterCode: {
      javascript: 'function search(nums, target) {\n  let l = 0, r = nums.length - 1;\n}',
      python: 'def search(nums: list[int], target: int) -> int:\n    pass',
      java: 'class Solution {\n  public int search(int[] nums, int target) {\n    return -1;\n  }\n}',
      cpp: '#include <vector>\nusing namespace std;\nint search(vector<int>& nums, int target) {\n  return -1;\n}',
    },
    visualizationIds: ['vis-dsa-binary-search'],
    status: 'published',
  },
  {
    id: 'prob-max-subarray',
    title: 'Maximum Subarray (Kadane’s Algorithm)',
    slug: 'max-subarray',
    description:
      'Given an integer array nums, find the contiguous non-empty subarray with the largest sum and return its sum.',
    difficulty: 'intermediate',
    tags: ['array', 'dynamic-programming', 'sliding-window'],
    constraints: ['1 <= nums.length <= 10^5', '-10^4 <= nums[i] <= 10^4'],
    examples: [
      {
        input: 'nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]',
        output: '6',
        explanation: 'The subarray [4, -1, 2, 1] has the largest sum 6.',
      },
    ],
    supportedLanguages: ['javascript', 'python', 'java', 'cpp'],
    starterCode: {
      javascript: 'function maxSubArray(nums) {\n  // Track running best vs starting fresh at nums[i]\n}',
      python: 'def max_sub_array(nums: list[int]) -> int:\n    pass',
      java: 'class Solution {\n  public int maxSubArray(int[] nums) {\n    return 0;\n  }\n}',
      cpp: '#include <vector>\nusing namespace std;\nint maxSubArray(vector<int>& nums) {\n  return 0;\n}',
    },
    visualizationIds: ['vis-dsa-sliding-window'],
    status: 'published',
  },
  {
    id: 'prob-merge-intervals',
    title: 'Merge Intervals',
    slug: 'merge-intervals',
    description:
      'Given an array of intervals where intervals[i] = [start_i, end_i], merge all overlapping intervals and return the non-overlapping result.',
    difficulty: 'intermediate',
    tags: ['greedy', 'sorting', 'intervals'],
    constraints: ['1 <= intervals.length <= 10^4', '0 <= start_i <= end_i <= 10^4'],
    examples: [
      {
        input: 'intervals = [[1,3],[2,6],[8,10],[15,18]]',
        output: '[[1,6],[8,10],[15,18]]',
      },
    ],
    supportedLanguages: ['javascript', 'python', 'java', 'cpp'],
    starterCode: {
      javascript: 'function merge(intervals) {\n  // Sort intervals by start time first\n}',
      python: 'def merge(intervals: list[list[int]]) -> list[list[int]]:\n    pass',
      java: 'class Solution {\n  public int[][] merge(int[][] intervals) {\n    return intervals;\n  }\n}',
      cpp: '#include <vector>\nusing namespace std;\nvector<vector<int>> merge(vector<vector<int>>& intervals) {\n  return {};\n}',
    },
    visualizationIds: ['vis-dsa-greedy'],
    status: 'published',
  },
  {
    id: 'prob-invert-binary-tree',
    title: 'Invert Binary Tree',
    slug: 'invert-binary-tree',
    description:
      'Given the root of a binary tree, mirror the tree by swapping every node’s left and right subtrees recursively or iteratively.',
    difficulty: 'beginner',
    tags: ['tree', 'recursion', 'dfs', 'bfs'],
    constraints: ['0 <= nodes <= 100', '-100 <= Node.val <= 100'],
    examples: [
      { input: 'root = [4,2,7,1,3,6,9]', output: '[4,7,2,9,6,3,1]' },
    ],
    supportedLanguages: ['javascript', 'python', 'java', 'cpp'],
    starterCode: {
      javascript: 'function invertTree(root) {\n  if (!root) return null;\n}',
      python: 'def invert_tree(root):\n    pass',
      java: 'class Solution {\n  public TreeNode invertTree(TreeNode root) {\n    return root;\n  }\n}',
      cpp: 'TreeNode* invertTree(TreeNode* root) {\n  return root;\n}',
    },
    visualizationIds: ['vis-dsa-tree-dfs'],
    status: 'published',
  },
  {
    id: 'prob-bfs-shortest-path',
    title: 'Shortest Path in Unweighted Graph',
    slug: 'bfs-shortest-path',
    description:
      'Compute the minimum number of edges between start node s and every reachable vertex in an unweighted graph using BFS.',
    difficulty: 'intermediate',
    tags: ['graph', 'bfs', 'queue'],
    constraints: ['1 <= V <= 10^4', '0 <= E <= 5 * 10^4'],
    examples: [
      {
        input: 'Edges: A-B, A-C, B-D, D-F; start = A, target = F',
        output: '3',
        explanation: 'Shortest path A -> B -> D -> F uses 3 hops.',
      },
    ],
    supportedLanguages: ['javascript', 'python', 'java', 'cpp'],
    starterCode: {
      javascript: 'function shortestPath(adj, start, target) {\n  // Run queue-based BFS with visited set\n}',
      python: 'def shortest_path(adj: dict[str, list[str]], start: str, target: str) -> int:\n    pass',
      java: 'import java.util.*;\nclass Solution {\n  public int shortestPath(Map<String, List<String>> adj, String start, String target) {\n    return -1;\n  }\n}',
      cpp: '#include <unordered_map>\n#include <vector>\n#include <string>\nusing namespace std;\nint shortestPath(unordered_map<string, vector<string>>& adj, string start, string target) {\n  return -1;\n}',
    },
    visualizationIds: ['vis-graph-bfs'],
    status: 'published',
  },
  {
    id: 'prob-climbing-stairs',
    title: 'Climbing Stairs',
    slug: 'climbing-stairs',
    description:
      'You are climbing a staircase with n steps. Each turn you can climb 1 or 2 steps. How many distinct ways can you reach the top?',
    difficulty: 'beginner',
    tags: ['dynamic-programming', 'recursion'],
    constraints: ['1 <= n <= 45'],
    examples: [
      { input: 'n = 3', output: '3', explanation: '1+1+1, 1+2, or 2+1.' },
      { input: 'n = 5', output: '8' },
    ],
    supportedLanguages: ['javascript', 'python', 'java', 'cpp'],
    starterCode: {
      javascript: 'function climbStairs(n) {\n  // dp[i] = dp[i - 1] + dp[i - 2]\n}',
      python: 'def climb_stairs(n: int) -> int:\n    pass',
      java: 'class Solution {\n  public int climbStairs(int n) {\n    return 0;\n  }\n}',
      cpp: 'int climbStairs(int n) {\n  return 0;\n}',
    },
    visualizationIds: ['vis-dp-table', 'vis-dsa-recursion'],
    platform: 'leetcode',
    status: 'published',
  },
  {
    id: 'prob-compare-triplets',
    title: 'Compare the Triplets',
    slug: 'compare-the-triplets',
    platform: 'hackerrank',
    description:
      'Compare two 3-element rating arrays element by element and compute points awarded to Alice and Bob.',
    difficulty: 'beginner',
    tags: ['array', 'warm-up'],
    constraints: ['1 <= a[i], b[i] <= 100'],
    examples: [
      {
        input: 'a = [5, 6, 7], b = [3, 6, 10]',
        output: '[1, 1]',
        explanation: 'a[0] > b[0] gives Alice 1 point; a[2] < b[2] gives Bob 1 point.',
      },
    ],
    supportedLanguages: ['javascript', 'python', 'java', 'cpp'],
    starterCode: {
      javascript: 'function compareTriplets(a, b) {\n  let alice = 0, bob = 0;\n  return [alice, bob];\n}',
      python: 'def compare_triplets(a: list[int], b: list[int]) -> list[int]:\n    return [0, 0]',
      java: 'class Solution {\n  public int[] compareTriplets(int[] a, int[] b) {\n    return new int[]{0, 0};\n  }\n}',
      cpp: '#include <vector>\nusing namespace std;\nvector<int> compareTriplets(vector<int>& a, vector<int>& b) {\n  return {0, 0};\n}',
    },
    visualizationIds: ['vis-dsa-fundamentals'],
    status: 'published',
  },
  {
    id: 'prob-array-manipulation',
    title: 'Array Manipulation (Range Difference Updates)',
    slug: 'array-manipulation-range-updates',
    platform: 'hackerrank',
    description:
      'Given an array of zeros of size n and m range-add queries [a, b, k], apply all additions efficiently and return the maximum array value.',
    difficulty: 'advanced',
    tags: ['array', 'prefix-sum', 'difference-array'],
    constraints: ['3 <= n <= 10^7', '1 <= m <= 2 * 10^5', '0 <= k <= 10^9'],
    examples: [
      {
        input: 'n = 5, queries = [[1, 2, 100], [2, 5, 100], [3, 4, 100]]',
        output: '200',
        explanation: 'Using difference array boundaries (+k at a, -k at b+1) solves in O(N + M).',
      },
    ],
    supportedLanguages: ['javascript', 'python', 'java', 'cpp'],
    starterCode: {
      javascript: 'function arrayManipulation(n, queries) {\n  // Use difference array diff[a] += k; diff[b + 1] -= k\n}',
      python: 'def array_manipulation(n: int, queries: list[list[int]]) -> int:\n    pass',
      java: 'class Solution {\n  public long arrayManipulation(int n, int[][] queries) {\n    return 0L;\n  }\n}',
      cpp: '#include <vector>\nusing namespace std;\nlong long arrayManipulation(int n, vector<vector<int>>& queries) {\n  return 0;\n}',
    },
    visualizationIds: ['vis-dsa-segment-tree'],
    status: 'published',
  },
];
