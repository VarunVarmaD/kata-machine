export type Problem = {
  id: string;
  category: string;
  name: string;
  url: string;
  description?: string;
  starterCode?: Record<string, string>;
};

export const neetcode150: Problem[] = [
  {
    "id": "contains-duplicate",
    "category": "Arrays & Hashing",
    "name": "Contains Duplicate",
    "url": "https://leetcode.com/problems/contains-duplicate/",
    "description": "Given an integer array `nums`, return `true` if any value appears **at least twice** in the array, and return `false` if every element is distinct.\n\n**Example 1:**\n```\nInput: nums = [1,2,3,1]\nOutput: true\n```\n\n**Example 2:**\n```\nInput: nums = [1,2,3,4]\nOutput: false\n```",
    "starterCode": {
      "python": "class Solution:\n    def containsDuplicate(self, nums: List[int]) -> bool:\n        ",
      "cpp": "class Solution {\npublic:\n    bool containsDuplicate(vector<int>& nums) {\n        \n    }\n};"
    }
  },
  {
    "id": "valid-anagram",
    "category": "Arrays & Hashing",
    "name": "Valid Anagram",
    "url": "https://leetcode.com/problems/valid-anagram/",
    "description": "Given two strings `s` and `t`, return `true` if `t` is an anagram of `s`, and `false` otherwise.\n\nAn **Anagram** is a word or phrase formed by rearranging the letters of a different word or phrase, typically using all the original letters exactly once.\n\n**Example 1:**\n```\nInput: s = \"anagram\", t = \"nagaram\"\nOutput: true\n```",
    "starterCode": {
      "python": "class Solution:\n    def isAnagram(self, s: str, t: str) -> bool:\n        ",
      "cpp": "class Solution {\npublic:\n    bool isAnagram(string s, string t) {\n        \n    }\n};"
    }
  },
  {
    "id": "two-sum",
    "category": "Arrays & Hashing",
    "name": "Two Sum",
    "url": "https://leetcode.com/problems/two-sum/"
  },
  {
    "id": "group-anagrams",
    "category": "Arrays & Hashing",
    "name": "Group Anagrams",
    "url": "https://leetcode.com/problems/group-anagrams/"
  },
  {
    "id": "top-k-frequent-elements",
    "category": "Arrays & Hashing",
    "name": "Top K Frequent Elements",
    "url": "https://leetcode.com/problems/top-k-frequent-elements/"
  },
  {
    "id": "encode-and-decode-strings",
    "category": "Arrays & Hashing",
    "name": "Encode and Decode Strings",
    "url": "https://leetcode.com/problems/encode-and-decode-strings/"
  },
  {
    "id": "product-of-array-except-self",
    "category": "Arrays & Hashing",
    "name": "Product of Array Except Self",
    "url": "https://leetcode.com/problems/product-of-array-except-self/"
  },
  {
    "id": "valid-sudoku",
    "category": "Arrays & Hashing",
    "name": "Valid Sudoku",
    "url": "https://leetcode.com/problems/valid-sudoku/"
  },
  {
    "id": "longest-consecutive-sequence",
    "category": "Arrays & Hashing",
    "name": "Longest Consecutive Sequence",
    "url": "https://leetcode.com/problems/longest-consecutive-sequence/"
  },
  {
    "id": "valid-palindrome",
    "category": "Two Pointers",
    "name": "Valid Palindrome",
    "url": "https://leetcode.com/problems/valid-palindrome/"
  },
  {
    "id": "two-sum-ii-input-array-is-sorted",
    "category": "Two Pointers",
    "name": "Two Sum II Input Array Is Sorted",
    "url": "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/"
  },
  {
    "id": "3sum",
    "category": "Two Pointers",
    "name": "3Sum",
    "url": "https://leetcode.com/problems/3sum/"
  },
  {
    "id": "container-with-most-water",
    "category": "Two Pointers",
    "name": "Container With Most Water",
    "url": "https://leetcode.com/problems/container-with-most-water/"
  },
  {
    "id": "trapping-rain-water",
    "category": "Two Pointers",
    "name": "Trapping Rain Water",
    "url": "https://leetcode.com/problems/trapping-rain-water/"
  },
  {
    "id": "best-time-to-buy-and-sell-stock",
    "category": "Sliding Window",
    "name": "Best Time to Buy And Sell Stock",
    "url": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/"
  },
  {
    "id": "longest-substring-without-repeating-characters",
    "category": "Sliding Window",
    "name": "Longest Substring Without Repeating Characters",
    "url": "https://leetcode.com/problems/longest-substring-without-repeating-characters/"
  },
  {
    "id": "longest-repeating-character-replacement",
    "category": "Sliding Window",
    "name": "Longest Repeating Character Replacement",
    "url": "https://leetcode.com/problems/longest-repeating-character-replacement/"
  },
  {
    "id": "permutation-in-string",
    "category": "Sliding Window",
    "name": "Permutation In String",
    "url": "https://leetcode.com/problems/permutation-in-string/"
  },
  {
    "id": "minimum-window-substring",
    "category": "Sliding Window",
    "name": "Minimum Window Substring",
    "url": "https://leetcode.com/problems/minimum-window-substring/"
  },
  {
    "id": "sliding-window-maximum",
    "category": "Sliding Window",
    "name": "Sliding Window Maximum",
    "url": "https://leetcode.com/problems/sliding-window-maximum/"
  },
  {
    "id": "valid-parentheses",
    "category": "Stack",
    "name": "Valid Parentheses",
    "url": "https://leetcode.com/problems/valid-parentheses/"
  },
  {
    "id": "min-stack",
    "category": "Stack",
    "name": "Min Stack",
    "url": "https://leetcode.com/problems/min-stack/"
  },
  {
    "id": "evaluate-reverse-polish-notation",
    "category": "Stack",
    "name": "Evaluate Reverse Polish Notation",
    "url": "https://leetcode.com/problems/evaluate-reverse-polish-notation/"
  },
  {
    "id": "daily-temperatures",
    "category": "Stack",
    "name": "Daily Temperatures",
    "url": "https://leetcode.com/problems/daily-temperatures/"
  },
  {
    "id": "car-fleet",
    "category": "Stack",
    "name": "Car Fleet",
    "url": "https://leetcode.com/problems/car-fleet/"
  },
  {
    "id": "largest-rectangle-in-histogram",
    "category": "Stack",
    "name": "Largest Rectangle In Histogram",
    "url": "https://leetcode.com/problems/largest-rectangle-in-histogram/"
  },
  {
    "id": "binary-search",
    "category": "Binary Search",
    "name": "Binary Search",
    "url": "https://leetcode.com/problems/binary-search/"
  },
  {
    "id": "search-a-2d-matrix",
    "category": "Binary Search",
    "name": "Search a 2D Matrix",
    "url": "https://leetcode.com/problems/search-a-2d-matrix/"
  },
  {
    "id": "koko-eating-bananas",
    "category": "Binary Search",
    "name": "Koko Eating Bananas",
    "url": "https://leetcode.com/problems/koko-eating-bananas/"
  },
  {
    "id": "find-minimum-in-rotated-sorted-array",
    "category": "Binary Search",
    "name": "Find Minimum In Rotated Sorted Array",
    "url": "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/"
  },
  {
    "id": "search-in-rotated-sorted-array",
    "category": "Binary Search",
    "name": "Search In Rotated Sorted Array",
    "url": "https://leetcode.com/problems/search-in-rotated-sorted-array/"
  },
  {
    "id": "time-based-key-value-store",
    "category": "Binary Search",
    "name": "Time Based Key Value Store",
    "url": "https://leetcode.com/problems/time-based-key-value-store/"
  },
  {
    "id": "median-of-two-sorted-arrays",
    "category": "Binary Search",
    "name": "Median of Two Sorted Arrays",
    "url": "https://leetcode.com/problems/median-of-two-sorted-arrays/"
  },
  {
    "id": "reverse-linked-list",
    "category": "Linked List",
    "name": "Reverse Linked List",
    "url": "https://leetcode.com/problems/reverse-linked-list/"
  },
  {
    "id": "merge-two-sorted-lists",
    "category": "Linked List",
    "name": "Merge Two Sorted Lists",
    "url": "https://leetcode.com/problems/merge-two-sorted-lists/"
  },
  {
    "id": "linked-list-cycle",
    "category": "Linked List",
    "name": "Linked List Cycle",
    "url": "https://leetcode.com/problems/linked-list-cycle/"
  },
  {
    "id": "reorder-list",
    "category": "Linked List",
    "name": "Reorder List",
    "url": "https://leetcode.com/problems/reorder-list/"
  },
  {
    "id": "remove-nth-node-from-end-of-list",
    "category": "Linked List",
    "name": "Remove Nth Node From End of List",
    "url": "https://leetcode.com/problems/remove-nth-node-from-end-of-list/"
  },
  {
    "id": "copy-list-with-random-pointer",
    "category": "Linked List",
    "name": "Copy List With Random Pointer",
    "url": "https://leetcode.com/problems/copy-list-with-random-pointer/"
  },
  {
    "id": "add-two-numbers",
    "category": "Linked List",
    "name": "Add Two Numbers",
    "url": "https://leetcode.com/problems/add-two-numbers/"
  },
  {
    "id": "find-the-duplicate-number",
    "category": "Linked List",
    "name": "Find The Duplicate Number",
    "url": "https://leetcode.com/problems/find-the-duplicate-number/"
  },
  {
    "id": "lru-cache",
    "category": "Linked List",
    "name": "LRU Cache",
    "url": "https://leetcode.com/problems/lru-cache/"
  },
  {
    "id": "merge-k-sorted-lists",
    "category": "Linked List",
    "name": "Merge K Sorted Lists",
    "url": "https://leetcode.com/problems/merge-k-sorted-lists/"
  },
  {
    "id": "reverse-nodes-in-k-group",
    "category": "Linked List",
    "name": "Reverse Nodes In K Group",
    "url": "https://leetcode.com/problems/reverse-nodes-in-k-group/"
  },
  {
    "id": "invert-binary-tree",
    "category": "Trees",
    "name": "Invert Binary Tree",
    "url": "https://leetcode.com/problems/invert-binary-tree/"
  },
  {
    "id": "maximum-depth-of-binary-tree",
    "category": "Trees",
    "name": "Maximum Depth of Binary Tree",
    "url": "https://leetcode.com/problems/maximum-depth-of-binary-tree/"
  },
  {
    "id": "diameter-of-binary-tree",
    "category": "Trees",
    "name": "Diameter of Binary Tree",
    "url": "https://leetcode.com/problems/diameter-of-binary-tree/"
  },
  {
    "id": "balanced-binary-tree",
    "category": "Trees",
    "name": "Balanced Binary Tree",
    "url": "https://leetcode.com/problems/balanced-binary-tree/"
  },
  {
    "id": "same-tree",
    "category": "Trees",
    "name": "Same Tree",
    "url": "https://leetcode.com/problems/same-tree/"
  },
  {
    "id": "subtree-of-another-tree",
    "category": "Trees",
    "name": "Subtree of Another Tree",
    "url": "https://leetcode.com/problems/subtree-of-another-tree/"
  },
  {
    "id": "lowest-common-ancestor-of-a-binary-search-tree",
    "category": "Trees",
    "name": "Lowest Common Ancestor of a Binary Search Tree",
    "url": "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/"
  },
  {
    "id": "binary-tree-level-order-traversal",
    "category": "Trees",
    "name": "Binary Tree Level Order Traversal",
    "url": "https://leetcode.com/problems/binary-tree-level-order-traversal/"
  },
  {
    "id": "binary-tree-right-side-view",
    "category": "Trees",
    "name": "Binary Tree Right Side View",
    "url": "https://leetcode.com/problems/binary-tree-right-side-view/"
  },
  {
    "id": "count-good-nodes-in-binary-tree",
    "category": "Trees",
    "name": "Count Good Nodes In Binary Tree",
    "url": "https://leetcode.com/problems/count-good-nodes-in-binary-tree/"
  },
  {
    "id": "validate-binary-search-tree",
    "category": "Trees",
    "name": "Validate Binary Search Tree",
    "url": "https://leetcode.com/problems/validate-binary-search-tree/"
  },
  {
    "id": "kth-smallest-element-in-a-bst",
    "category": "Trees",
    "name": "Kth Smallest Element In a Bst",
    "url": "https://leetcode.com/problems/kth-smallest-element-in-a-bst/"
  },
  {
    "id": "construct-binary-tree-from-preorder-and-inorder-traversal",
    "category": "Trees",
    "name": "Construct Binary Tree From Preorder And Inorder Traversal",
    "url": "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/"
  },
  {
    "id": "binary-tree-maximum-path-sum",
    "category": "Trees",
    "name": "Binary Tree Maximum Path Sum",
    "url": "https://leetcode.com/problems/binary-tree-maximum-path-sum/"
  },
  {
    "id": "serialize-and-deserialize-binary-tree",
    "category": "Trees",
    "name": "Serialize And Deserialize Binary Tree",
    "url": "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/"
  },
  {
    "id": "kth-largest-element-in-a-stream",
    "category": "Heap / Priority Queue",
    "name": "Kth Largest Element In a Stream",
    "url": "https://leetcode.com/problems/kth-largest-element-in-a-stream/"
  },
  {
    "id": "last-stone-weight",
    "category": "Heap / Priority Queue",
    "name": "Last Stone Weight",
    "url": "https://leetcode.com/problems/last-stone-weight/"
  },
  {
    "id": "k-closest-points-to-origin",
    "category": "Heap / Priority Queue",
    "name": "K Closest Points to Origin",
    "url": "https://leetcode.com/problems/k-closest-points-to-origin/"
  },
  {
    "id": "kth-largest-element-in-an-array",
    "category": "Heap / Priority Queue",
    "name": "Kth Largest Element In An Array",
    "url": "https://leetcode.com/problems/kth-largest-element-in-an-array/"
  },
  {
    "id": "task-scheduler",
    "category": "Heap / Priority Queue",
    "name": "Task Scheduler",
    "url": "https://leetcode.com/problems/task-scheduler/"
  },
  {
    "id": "design-twitter",
    "category": "Heap / Priority Queue",
    "name": "Design Twitter",
    "url": "https://leetcode.com/problems/design-twitter/"
  },
  {
    "id": "find-median-from-data-stream",
    "category": "Heap / Priority Queue",
    "name": "Find Median From Data Stream",
    "url": "https://leetcode.com/problems/find-median-from-data-stream/"
  },
  {
    "id": "subsets",
    "category": "Backtracking",
    "name": "Subsets",
    "url": "https://leetcode.com/problems/subsets/"
  },
  {
    "id": "combination-sum",
    "category": "Backtracking",
    "name": "Combination Sum",
    "url": "https://leetcode.com/problems/combination-sum/"
  },
  {
    "id": "combination-sum-ii",
    "category": "Backtracking",
    "name": "Combination Sum II",
    "url": "https://leetcode.com/problems/combination-sum-ii/"
  },
  {
    "id": "permutations",
    "category": "Backtracking",
    "name": "Permutations",
    "url": "https://leetcode.com/problems/permutations/"
  },
  {
    "id": "subsets-ii",
    "category": "Backtracking",
    "name": "Subsets II",
    "url": "https://leetcode.com/problems/subsets-ii/"
  },
  {
    "id": "generate-parentheses",
    "category": "Backtracking",
    "name": "Generate Parentheses",
    "url": "https://leetcode.com/problems/generate-parentheses/"
  },
  {
    "id": "word-search",
    "category": "Backtracking",
    "name": "Word Search",
    "url": "https://leetcode.com/problems/word-search/"
  },
  {
    "id": "palindrome-partitioning",
    "category": "Backtracking",
    "name": "Palindrome Partitioning",
    "url": "https://leetcode.com/problems/palindrome-partitioning/"
  },
  {
    "id": "letter-combinations-of-a-phone-number",
    "category": "Backtracking",
    "name": "Letter Combinations of a Phone Number",
    "url": "https://leetcode.com/problems/letter-combinations-of-a-phone-number/"
  },
  {
    "id": "n-queens",
    "category": "Backtracking",
    "name": "N Queens",
    "url": "https://leetcode.com/problems/n-queens/"
  },
  {
    "id": "implement-trie-prefix-tree",
    "category": "Tries",
    "name": "Implement Trie Prefix Tree",
    "url": "https://leetcode.com/problems/implement-trie-prefix-tree/"
  },
  {
    "id": "design-add-and-search-words-data-structure",
    "category": "Tries",
    "name": "Design Add And Search Words Data Structure",
    "url": "https://leetcode.com/problems/design-add-and-search-words-data-structure/"
  },
  {
    "id": "word-search-ii",
    "category": "Tries",
    "name": "Word Search II",
    "url": "https://leetcode.com/problems/word-search-ii/"
  },
  {
    "id": "number-of-islands",
    "category": "Graphs",
    "name": "Number of Islands",
    "url": "https://leetcode.com/problems/number-of-islands/"
  },
  {
    "id": "max-area-of-island",
    "category": "Graphs",
    "name": "Max Area of Island",
    "url": "https://leetcode.com/problems/max-area-of-island/"
  },
  {
    "id": "clone-graph",
    "category": "Graphs",
    "name": "Clone Graph",
    "url": "https://leetcode.com/problems/clone-graph/"
  },
  {
    "id": "walls-and-gates",
    "category": "Graphs",
    "name": "Walls And Gates",
    "url": "https://leetcode.com/problems/walls-and-gates/"
  },
  {
    "id": "rotting-oranges",
    "category": "Graphs",
    "name": "Rotting Oranges",
    "url": "https://leetcode.com/problems/rotting-oranges/"
  },
  {
    "id": "pacific-atlantic-water-flow",
    "category": "Graphs",
    "name": "Pacific Atlantic Water Flow",
    "url": "https://leetcode.com/problems/pacific-atlantic-water-flow/"
  },
  {
    "id": "surrounded-regions",
    "category": "Graphs",
    "name": "Surrounded Regions",
    "url": "https://leetcode.com/problems/surrounded-regions/"
  },
  {
    "id": "course-schedule",
    "category": "Graphs",
    "name": "Course Schedule",
    "url": "https://leetcode.com/problems/course-schedule/"
  },
  {
    "id": "course-schedule-ii",
    "category": "Graphs",
    "name": "Course Schedule II",
    "url": "https://leetcode.com/problems/course-schedule-ii/"
  },
  {
    "id": "graph-valid-tree",
    "category": "Graphs",
    "name": "Graph Valid Tree",
    "url": "https://leetcode.com/problems/graph-valid-tree/"
  },
  {
    "id": "number-of-connected-components-in-an-undirected-graph",
    "category": "Graphs",
    "name": "Number of Connected Components In An Undirected Graph",
    "url": "https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/"
  },
  {
    "id": "redundant-connection",
    "category": "Graphs",
    "name": "Redundant Connection",
    "url": "https://leetcode.com/problems/redundant-connection/"
  },
  {
    "id": "word-ladder",
    "category": "Graphs",
    "name": "Word Ladder",
    "url": "https://leetcode.com/problems/word-ladder/"
  },
  {
    "id": "network-delay-time",
    "category": "Advanced Graphs",
    "name": "Network Delay Time",
    "url": "https://leetcode.com/problems/network-delay-time/"
  },
  {
    "id": "reconstruct-itinerary",
    "category": "Advanced Graphs",
    "name": "Reconstruct Itinerary",
    "url": "https://leetcode.com/problems/reconstruct-itinerary/"
  },
  {
    "id": "min-cost-to-connect-all-points",
    "category": "Advanced Graphs",
    "name": "Min Cost to Connect All Points",
    "url": "https://leetcode.com/problems/min-cost-to-connect-all-points/"
  },
  {
    "id": "swim-in-rising-water",
    "category": "Advanced Graphs",
    "name": "Swim In Rising Water",
    "url": "https://leetcode.com/problems/swim-in-rising-water/"
  },
  {
    "id": "alien-dictionary",
    "category": "Advanced Graphs",
    "name": "Alien Dictionary",
    "url": "https://leetcode.com/problems/alien-dictionary/"
  },
  {
    "id": "cheapest-flights-within-k-stops",
    "category": "Advanced Graphs",
    "name": "Cheapest Flights Within K Stops",
    "url": "https://leetcode.com/problems/cheapest-flights-within-k-stops/"
  },
  {
    "id": "climbing-stairs",
    "category": "1-D Dynamic Programming",
    "name": "Climbing Stairs",
    "url": "https://leetcode.com/problems/climbing-stairs/"
  },
  {
    "id": "min-cost-climbing-stairs",
    "category": "1-D Dynamic Programming",
    "name": "Min Cost Climbing Stairs",
    "url": "https://leetcode.com/problems/min-cost-climbing-stairs/"
  },
  {
    "id": "house-robber",
    "category": "1-D Dynamic Programming",
    "name": "House Robber",
    "url": "https://leetcode.com/problems/house-robber/"
  },
  {
    "id": "house-robber-ii",
    "category": "1-D Dynamic Programming",
    "name": "House Robber II",
    "url": "https://leetcode.com/problems/house-robber-ii/"
  },
  {
    "id": "longest-palindromic-substring",
    "category": "1-D Dynamic Programming",
    "name": "Longest Palindromic Substring",
    "url": "https://leetcode.com/problems/longest-palindromic-substring/"
  },
  {
    "id": "palindromic-substrings",
    "category": "1-D Dynamic Programming",
    "name": "Palindromic Substrings",
    "url": "https://leetcode.com/problems/palindromic-substrings/"
  },
  {
    "id": "decode-ways",
    "category": "1-D Dynamic Programming",
    "name": "Decode Ways",
    "url": "https://leetcode.com/problems/decode-ways/"
  },
  {
    "id": "coin-change",
    "category": "1-D Dynamic Programming",
    "name": "Coin Change",
    "url": "https://leetcode.com/problems/coin-change/"
  },
  {
    "id": "maximum-product-subarray",
    "category": "1-D Dynamic Programming",
    "name": "Maximum Product Subarray",
    "url": "https://leetcode.com/problems/maximum-product-subarray/"
  },
  {
    "id": "word-break",
    "category": "1-D Dynamic Programming",
    "name": "Word Break",
    "url": "https://leetcode.com/problems/word-break/"
  },
  {
    "id": "longest-increasing-subsequence",
    "category": "1-D Dynamic Programming",
    "name": "Longest Increasing Subsequence",
    "url": "https://leetcode.com/problems/longest-increasing-subsequence/"
  },
  {
    "id": "partition-equal-subset-sum",
    "category": "1-D Dynamic Programming",
    "name": "Partition Equal Subset Sum",
    "url": "https://leetcode.com/problems/partition-equal-subset-sum/"
  },
  {
    "id": "unique-paths",
    "category": "2-D Dynamic Programming",
    "name": "Unique Paths",
    "url": "https://leetcode.com/problems/unique-paths/"
  },
  {
    "id": "longest-common-subsequence",
    "category": "2-D Dynamic Programming",
    "name": "Longest Common Subsequence",
    "url": "https://leetcode.com/problems/longest-common-subsequence/"
  },
  {
    "id": "best-time-to-buy-and-sell-stock-with-cooldown",
    "category": "2-D Dynamic Programming",
    "name": "Best Time to Buy And Sell Stock With Cooldown",
    "url": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/"
  },
  {
    "id": "coin-change-ii",
    "category": "2-D Dynamic Programming",
    "name": "Coin Change II",
    "url": "https://leetcode.com/problems/coin-change-ii/"
  },
  {
    "id": "target-sum",
    "category": "2-D Dynamic Programming",
    "name": "Target Sum",
    "url": "https://leetcode.com/problems/target-sum/"
  },
  {
    "id": "interleaving-string",
    "category": "2-D Dynamic Programming",
    "name": "Interleaving String",
    "url": "https://leetcode.com/problems/interleaving-string/"
  },
  {
    "id": "longest-increasing-path-in-a-matrix",
    "category": "2-D Dynamic Programming",
    "name": "Longest Increasing Path In a Matrix",
    "url": "https://leetcode.com/problems/longest-increasing-path-in-a-matrix/"
  },
  {
    "id": "distinct-subsequences",
    "category": "2-D Dynamic Programming",
    "name": "Distinct Subsequences",
    "url": "https://leetcode.com/problems/distinct-subsequences/"
  },
  {
    "id": "edit-distance",
    "category": "2-D Dynamic Programming",
    "name": "Edit Distance",
    "url": "https://leetcode.com/problems/edit-distance/"
  },
  {
    "id": "burst-balloons",
    "category": "2-D Dynamic Programming",
    "name": "Burst Balloons",
    "url": "https://leetcode.com/problems/burst-balloons/"
  },
  {
    "id": "regular-expression-matching",
    "category": "2-D Dynamic Programming",
    "name": "Regular Expression Matching",
    "url": "https://leetcode.com/problems/regular-expression-matching/"
  },
  {
    "id": "maximum-subarray",
    "category": "Greedy",
    "name": "Maximum Subarray",
    "url": "https://leetcode.com/problems/maximum-subarray/"
  },
  {
    "id": "jump-game",
    "category": "Greedy",
    "name": "Jump Game",
    "url": "https://leetcode.com/problems/jump-game/"
  },
  {
    "id": "jump-game-ii",
    "category": "Greedy",
    "name": "Jump Game II",
    "url": "https://leetcode.com/problems/jump-game-ii/"
  },
  {
    "id": "gas-station",
    "category": "Greedy",
    "name": "Gas Station",
    "url": "https://leetcode.com/problems/gas-station/"
  },
  {
    "id": "hand-of-straights",
    "category": "Greedy",
    "name": "Hand of Straights",
    "url": "https://leetcode.com/problems/hand-of-straights/"
  },
  {
    "id": "merge-triplets-to-form-target-triplet",
    "category": "Greedy",
    "name": "Merge Triplets to Form Target Triplet",
    "url": "https://leetcode.com/problems/merge-triplets-to-form-target-triplet/"
  },
  {
    "id": "partition-labels",
    "category": "Greedy",
    "name": "Partition Labels",
    "url": "https://leetcode.com/problems/partition-labels/"
  },
  {
    "id": "valid-parenthesis-string",
    "category": "Greedy",
    "name": "Valid Parenthesis String",
    "url": "https://leetcode.com/problems/valid-parenthesis-string/"
  },
  {
    "id": "insert-interval",
    "category": "Intervals",
    "name": "Insert Interval",
    "url": "https://leetcode.com/problems/insert-interval/"
  },
  {
    "id": "merge-intervals",
    "category": "Intervals",
    "name": "Merge Intervals",
    "url": "https://leetcode.com/problems/merge-intervals/"
  },
  {
    "id": "non-overlapping-intervals",
    "category": "Intervals",
    "name": "Non Overlapping Intervals",
    "url": "https://leetcode.com/problems/non-overlapping-intervals/"
  },
  {
    "id": "meeting-rooms",
    "category": "Intervals",
    "name": "Meeting Rooms",
    "url": "https://leetcode.com/problems/meeting-rooms/"
  },
  {
    "id": "meeting-rooms-ii",
    "category": "Intervals",
    "name": "Meeting Rooms II",
    "url": "https://leetcode.com/problems/meeting-rooms-ii/"
  },
  {
    "id": "minimum-interval-to-include-each-query",
    "category": "Intervals",
    "name": "Minimum Interval to Include Each Query",
    "url": "https://leetcode.com/problems/minimum-interval-to-include-each-query/"
  },
  {
    "id": "rotate-image",
    "category": "Math & Geometry",
    "name": "Rotate Image",
    "url": "https://leetcode.com/problems/rotate-image/"
  },
  {
    "id": "spiral-matrix",
    "category": "Math & Geometry",
    "name": "Spiral Matrix",
    "url": "https://leetcode.com/problems/spiral-matrix/"
  },
  {
    "id": "set-matrix-zeroes",
    "category": "Math & Geometry",
    "name": "Set Matrix Zeroes",
    "url": "https://leetcode.com/problems/set-matrix-zeroes/"
  },
  {
    "id": "happy-number",
    "category": "Math & Geometry",
    "name": "Happy Number",
    "url": "https://leetcode.com/problems/happy-number/"
  },
  {
    "id": "plus-one",
    "category": "Math & Geometry",
    "name": "Plus One",
    "url": "https://leetcode.com/problems/plus-one/"
  },
  {
    "id": "pow-x-n",
    "category": "Math & Geometry",
    "name": "Pow(x, n)",
    "url": "https://leetcode.com/problems/powx-n/"
  },
  {
    "id": "multiply-strings",
    "category": "Math & Geometry",
    "name": "Multiply Strings",
    "url": "https://leetcode.com/problems/multiply-strings/"
  },
  {
    "id": "detect-squares",
    "category": "Math & Geometry",
    "name": "Detect Squares",
    "url": "https://leetcode.com/problems/detect-squares/"
  },
  {
    "id": "single-number",
    "category": "Bit Manipulation",
    "name": "Single Number",
    "url": "https://leetcode.com/problems/single-number/"
  },
  {
    "id": "number-of-1-bits",
    "category": "Bit Manipulation",
    "name": "Number of 1 Bits",
    "url": "https://leetcode.com/problems/number-of-1-bits/"
  },
  {
    "id": "counting-bits",
    "category": "Bit Manipulation",
    "name": "Counting Bits",
    "url": "https://leetcode.com/problems/counting-bits/"
  },
  {
    "id": "reverse-bits",
    "category": "Bit Manipulation",
    "name": "Reverse Bits",
    "url": "https://leetcode.com/problems/reverse-bits/"
  },
  {
    "id": "missing-number",
    "category": "Bit Manipulation",
    "name": "Missing Number",
    "url": "https://leetcode.com/problems/missing-number/"
  },
  {
    "id": "sum-of-two-integers",
    "category": "Bit Manipulation",
    "name": "Sum of Two Integers",
    "url": "https://leetcode.com/problems/sum-of-two-integers/"
  },
  {
    "id": "reverse-integer",
    "category": "Bit Manipulation",
    "name": "Reverse Integer",
    "url": "https://leetcode.com/problems/reverse-integer/"
  }
];
