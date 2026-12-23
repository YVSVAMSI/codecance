// Titles are unique in Prisma. Keep grading independent of seed order and roadmap labels.
export const problemGuides = new Map();

function guide(titles, accepted, related, explanation, hints) {
  for (const title of titles) {
    if (problemGuides.has(title)) throw new Error('Duplicate grading guide for ' + title);
    problemGuides.set(title, { accepted, related, explanation, hints });
  }
}

guide(
  ["Two Sum (sorted array)"],
  ["Two Pointer", "Hashing", "Binary Search", "Brute Force"],
  ["Sliding Window", "Sorting"],
  "A sliding window tracks a contiguous range. Here only the two endpoints count. Start at opposite ends of the sorted array. Move the left pointer right if the pair sum is too small, or the right pointer left if it is too large.",
  {
    Hashing: "For each value, look up its complement before recording the current index. This finds distinct indices in linear time using extra space.",
    "Binary Search": "Fix one value and binary-search the suffix for target minus that value. Searching only the suffix prevents using one index twice.",
    "Brute Force": "Check every pair of distinct indices. This is correct but quadratic, while opposite pointers take linear time.",
  }
);

guide(
  ["Two Sum (HashMap)"],
  ["Hashing", "Two Pointer", "Binary Search", "Brute Force"],
  ["Sliding Window", "Sorting"],
  "Look up the complement (target minus the current value) before storing the current index. If you sort first, carry the original indices along."
);

guide(
  ["Three Sum", "Four Sum"],
  ["Two Pointer", "Hashing", "Brute Force", "Binary Search"],
  ["Sorting", "Sliding Window"],
  "Fix all but two values, then search for a pair that supplies the remaining sum. Skip duplicate choices when listing unique results."
);

guide(
  ["4Sum II (count tuples)"],
  ["Hashing", "Meet in the Middle", "Sorting", "Brute Force"],
  ["Two Pointer"],
  "Count sums of pairs from the first two lists. For each pair in the other lists, add the count for its negated sum."
);

guide(
  ["Container With Most Water"],
  ["Two Pointer", "Brute Force", "Greedy"],
  ["Sliding Window"],
  "The shorter wall limits the water height. Moving that wall inward is the only way to improve the height enough to offset the lost width."
);

guide(
  ["Trapping Rain Water"],
  ["Two Pointer", "Monotonic Stack", "Dynamic Programming", "Prefix Sum", "Brute Force"],
  ["Sliding Window", "Stack"],
  "Water above each bar depends on the smaller of the tallest walls to its left and right. Track these boundaries as you scan."
);

guide(
  ["Remove Duplicates from Sorted Array", "Move Zeroes to End"],
  ["Two Pointer", "Traversal", "Sorting"],
  ["Sliding Window"],
  "Use a read index and a write index. Write retained values in their original order and handle any remaining positions at the end."
);

guide(
  ["Squares of a Sorted Array"],
  ["Two Pointer", "Sorting"],
  ["Sliding Window"],
  "The largest remaining square comes from one of the two ends. Fill the output from the back."
);

guide(
  ["Next Permutation"],
  ["Two Pointer", "Reversal", "Greedy"],
  ["Sorting"],
  "Find the rightmost increasing pair, swap its first value with the next larger value on the right, then reverse the suffix. Reverse everything if there is no pivot."
);

guide(
  ["Sort Colors (Dutch National Flag)"],
  ["Dutch National Flag", "Two Pointer", "Sorting", "Counting"],
  ["Sliding Window"],
  "Maintain low, middle and high regions. Swap each color toward its region, or count the three colors and rewrite them."
);

guide(
  ["Minimum Size Subarray Sum"],
  ["Sliding Window", "Two Pointer", "Brute Force", "Prefix Sum", "Binary Search"],
  ["Traversal"],
  "Positive values make the aggregate monotone. Expand the right edge and adjust the left edge while checking the threshold."
);

guide(
  ["Number of Subarrays with Product Less Than K"],
  ["Sliding Window", "Two Pointer", "Brute Force"],
  ["Prefix Sum"],
  "Positive values make the aggregate monotone. Expand the right edge and adjust the left edge while checking the threshold."
);

guide(
  [
    "Longest Subarray with Ones after Replacement",
    "Max Consecutive Ones III",
    "Longest Repeating Character Replacement",
    "Longest Substring with At Most K Distinct Characters",
    "Longest Substring with At Most Two Distinct Characters",
    "Fruit Into Baskets (at most 2 distinct)",
  ],
  ["Sliding Window", "Two Pointer", "Brute Force"],
  ["Hashing", "Counting"],
  "Track the constraint inside a contiguous window. Advance the left edge when the budget is exceeded and keep the best valid length."
);

guide(
  ["Minimum Operations to Reduce X to Zero"],
  ["Sliding Window", "Prefix Sum", "Two Pointer", "Brute Force"],
  ["Hashing"],
  "Removing elements at the ends leaves one contiguous middle section. Find the longest section whose sum is total minus x."
);

guide(
  ["Longest Substring Without Repeating Characters"],
  ["Sliding Window", "Two Pointer", "Hashing", "Brute Force"],
  ["Counting"],
  "Track the most recent position of each character and advance the left boundary past repeats. Keep the largest duplicate-free window."
);

guide(
  ["Maximum Sum Subarray of Size K"],
  ["Sliding Window", "Prefix Sum", "Brute Force"],
  ["Two Pointer"],
  "Keep exactly k consecutive entries. Add the incoming value and subtract the outgoing one, or subtract prefix sums k positions apart."
);

guide(
  ["Minimum Number of Flips to Make Binary String Alternating"],
  ["Sliding Window", "Prefix Sum", "Brute Force"],
  ["Two Pointer"],
  "Scan windows of the original length in the doubled string. Count mismatches against both alternating templates."
);

guide(
  ["Minimum Window Substring"],
  ["Sliding Window", "Two Pointer", "Brute Force"],
  ["Hashing", "Counting"],
  "Track required character counts. Expand until every requirement is met, then shrink while retaining coverage."
);

guide(
  [
    "Permutation in String",
    "Find All Anagrams in a String",
    "Substring with Concatenation of All Words",
  ],
  ["Sliding Window", "Two Pointer", "Brute Force"],
  ["Counting", "Hashing"],
  "Keep a window the length of the target and compare token multiplicities. For equal-length words, scan each possible starting offset."
);

guide(
  [
    "Subarray Sum Equals K",
    "Continuous Subarray Sum (multiple of k)",
    "Count Subarrays with Equal 0s and 1s",
    "Subarray Sums Divisible by K",
    "Contiguous Array (equal 0s and 1s)",
    "Maximum Size Subarray Sum Equals k",
  ],
  ["Prefix Sum", "Hashing", "Brute Force"],
  ["Sliding Window", "Two Pointer"],
  "Represent a subarray as a difference of two prefixes. Store earlier prefix values or remainders with their counts or indices. Negative contributions can break a sliding window."
);

guide(
  ["Range Sum Query — Immutable"],
  ["Prefix Sum", "Segment Tree", "Fenwick Tree", "Brute Force"],
  ["Sliding Window"],
  "Store cumulative sums up to each boundary. Subtract the prefix before the left endpoint from the prefix through the right endpoint."
);

guide(
  ["Product of Array Except Self"],
  ["Prefix Product", "Prefix Sum", "Dynamic Programming", "Brute Force"],
  ["Two Pointer"],
  "Multiply the product strictly to the left by the product strictly to the right. This also handles zeros without division."
);

guide(
  ["Find Pivot Index", "Running Sum of 1D Array"],
  ["Prefix Sum", "Traversal", "Brute Force"],
  ["Sliding Window"],
  "Accumulate a running total. When a right-hand sum is needed, subtract the prefix and current value from the overall total."
);

guide(
  ["Random Pick with Weight"],
  ["Binary Search", "Prefix Sum", "Alias Method"],
  ["Hashing"],
  "Partition the total weight into intervals of the given lengths. Draw a uniform position and locate its interval."
);

guide(
  ["Maximum Subarray (Kadane's)"],
  ["Kadane's Algorithm", "Dynamic Programming", "Brute Force"],
  ["Sliding Window", "Greedy"],
  "Track the best subarray ending at each position. For products, also keep the minimum because multiplying by a negative can reverse the order."
);

guide(
  ["Maximum Product Subarray"],
  ["Kadane's Algorithm", "Dynamic Programming", "Brute Force", "Prefix Product"],
  ["Sliding Window", "Greedy"],
  "Track the best subarray ending at each position. For products, also keep the minimum because multiplying by a negative can reverse the order."
);

guide(
  ["Best Time to Buy and Sell Stock"],
  ["Greedy", "Dynamic Programming", "Kadane's Algorithm", "Traversal", "Brute Force"],
  ["Two Pointer"],
  "Keep the lowest price seen so far and compare each possible sale with buying at that earlier price."
);

guide(
  ["Best Time to Buy and Sell Stock II"],
  ["Greedy", "Dynamic Programming", "Brute Force"],
  ["Two Pointer"],
  "Accumulate every positive day-to-day gain, or track the best cash with and without a share."
);

guide(
  ["Jump Game", "Jump Game II (minimum jumps)"],
  ["Greedy", "Dynamic Programming", "BFS", "Backtracking", "DFS"],
  ["Sliding Window"],
  "Maintain the farthest reachable position. For minimum jumps, count a new jump only when the current reachable layer ends."
);

guide(
  ["Gas Station"],
  ["Greedy", "Prefix Sum", "Brute Force", "Traversal"],
  ["Sliding Window"],
  "Track net fuel. When the balance becomes negative, discard every starting point since the last reset. Check the total balance too."
);

guide(
  ["Candy Distribution"],
  ["Greedy", "Dynamic Programming"],
  ["Sorting"],
  "Check increasing runs from both directions. Give each child enough candy to satisfy the stricter neighboring constraint."
);

guide(
  ["Partition Labels"],
  ["Greedy", "Hashing", "Two Pointer", "Traversal"],
  ["Sliding Window"],
  "Record each character’s last position and extend the current partition to cover every character encountered before closing it."
);

guide(
  [
    "Minimum Number of Arrows to Burst Balloons",
    "Non-overlapping Intervals",
    "Activity Selection / Non-overlapping Intervals",
    "N meetings in one room",
  ],
  ["Greedy", "Sorting", "Dynamic Programming"],
  ["Merge Intervals"],
  "Process intervals by earliest finish. Each early finish leaves the most room for later choices. Use the problem’s endpoint overlap rule."
);

guide(
  ["Merge Intervals", "Insert Interval"],
  ["Merge Intervals", "Sorting", "Greedy", "Line Sweep"],
  ["Two Pointer"],
  "Scan in start order, extending the current end on overlap. Emit the interval only when the next start is beyond it."
);

guide(
  ["Meeting Rooms II (min conference rooms)", "Minimum Number of Platforms Required"],
  ["Heap", "Sorting", "Two Pointer", "Line Sweep", "Greedy", "Counting"],
  ["Merge Intervals"],
  "Process starts and finishes in time order. The peak number of simultaneous intervals determines how many resources are needed."
);

guide(
  ["Largest Number (custom sort)"],
  ["Sorting", "Greedy", "Brute Force"],
  ["Traversal"],
  "Compare a followed by b against b followed by a. Order the strings by the larger concatenation."
);

guide(
  ["Kth Largest Element in an Array", "Top K Frequent Elements", "Sort Characters By Frequency"],
  ["Top K Elements", "Heap", "Quickselect", "Sorting", "Counting"],
  ["Hashing"],
  "Rank candidates by the requested key, counting frequencies first where needed. Keep the best k or sort the candidates, respecting tie rules."
);

guide(
  ["Top K Frequent Words", "K Closest Points to Origin"],
  ["Top K Elements", "Heap", "Quickselect", "Sorting"],
  ["Hashing"],
  "Rank candidates by the requested key, counting frequencies first where needed. Keep the best k or sort the candidates, respecting tie rules."
);

guide(
  [
    "Find Minimum in Rotated Sorted Array",
    "Search in Rotated Sorted Array",
    "Binary Search (basic)",
    "First Bad Version",
    "Search Insert Position",
    "Find Peak Element",
    "Find Minimum in Rotated Sorted Array II (duplicates)",
    "Search a 2D Matrix",
  ],
  ["Binary Search", "Divide and Conquer"],
  ["Two Pointer"],
  "Compare the midpoint with a boundary or the target and discard the side that cannot contain the answer. With equal endpoints in a rotated array, shrink the ambiguous range."
);

guide(
  [
    "Count of Smaller Numbers After Self",
    "Count of Range Sum (advanced)",
    "Count of Smaller Numbers After Self (BIT/BST)",
    "Count of Range Sum (Merge Sort / BIT)",
  ],
  ["Fenwick Tree", "Segment Tree", "Merge Sort", "Binary Search Tree", "Brute Force", "Divide and Conquer"],
  ["Sorting", "Binary Search"],
  "Count earlier values or prefix sums within the required rank range. Use an ordered counter or count cross-half pairs during merging."
);

guide(
  ["Find the Duplicate Number"],
  ["Fast & Slow Pointer", "Hashing", "Binary Search", "Bit Manipulation"],
  ["Two Pointer"],
  "Repeatedly follow the next state. Reaching a previously seen state proves a cycle, or detect it by advancing two runners at different speeds."
);

guide(
  ["Happy Number (cycle in sequence)", "Happy Number (Floyd's cycle)"],
  ["Fast & Slow Pointer", "Hashing"],
  ["Two Pointer"],
  "Repeatedly follow the next state. Reaching a previously seen state proves a cycle, or detect it by advancing two runners at different speeds."
);

guide(
  ["Valid Anagram", "Group Anagrams"],
  ["Hashing", "Sorting", "Counting"],
  ["Sliding Window"],
  "Anagrams have identical character multiplicities. Compare or group by a sorted character sequence or a frequency signature."
);

guide(
  ["Longest Common Prefix"],
  ["Traversal", "Trie", "Sorting", "Binary Search", "Divide and Conquer", "Two Pointer"],
  ["String Matching"],
  "Compare characters at each position across strings and stop at the first mismatch or shortest string boundary."
);

guide(
  ["Reverse Words in a String"],
  ["Two Pointer", "Reversal", "Stack", "Traversal", "Simulation"],
  ["Sliding Window"],
  "Read words in reverse order while preserving characters inside each word. Normalize spaces between words."
);

guide(
  ["String to Integer (atoi)", "Count and Say", "ZigZag Conversion"],
  ["Simulation", "Traversal"],
  ["Hashing", "Counting"],
  "Process symbols or digits in order. Track the current conversion state and apply the problem’s grouping, positional or carry rules."
);

guide(
  ["Roman to Integer", "Integer to Roman"],
  ["Simulation", "Traversal", "Hashing", "Greedy"],
  ["Counting"],
  "Process symbols or digits in order. Track the current conversion state and apply the problem’s grouping, positional or carry rules."
);

guide(
  ["Multiply Strings"],
  ["Simulation", "Traversal", "Arithmetic"],
  ["Hashing", "Counting"],
  "Process symbols or digits in order. Track the current conversion state and apply the problem’s grouping, positional or carry rules."
);

guide(
  [
    "Longest Palindrome (by rearrangement)",
    "First Unique Character in a String",
    "Isomorphic Strings",
    "Word Pattern",
    "Bulls and Cows",
  ],
  ["Hashing", "Counting"],
  ["Sorting"],
  "Track counts or symbol correspondences as you scan. Check repeated symbols against prior assignments and account for each occurrence only once."
);

guide(
  ["Longest Palindromic Substring", "Palindromic Substrings (count all)"],
  ["Center Expansion", "Dynamic Programming", "Manacher", "Brute Force", "Two Pointer"],
  ["Sliding Window"],
  "Expand around every odd and even center while the endpoints match. Each successful expansion yields a palindrome."
);

guide(
  [
    "Implement strStr() / Needle in Haystack",
    "Repeated Substring Pattern",
    "Shortest Palindrome (KMP)",
    "Longest Happy Prefix (KMP failure function)",
    "Find the Index of the First Occurrence in a String",
  ],
  ["KMP", "String Matching", "Rolling Hash", "Z Algorithm", "Brute Force"],
  ["Two Pointer"],
  "Compare prefixes against candidate positions. A failure table reuses the longest matching border after a mismatch."
);

guide(
  ["Wildcard Matching", "Wildcard Matching (DP)"],
  ["Dynamic Programming", "Greedy", "Backtracking", "Two Pointer"],
  ["Recursion"],
  "Track the matched text and pattern prefixes. A star can match nothing or absorb another character."
);

guide(
  ["Regular Expression Matching", "Regular Expression Matching (DP)"],
  ["Dynamic Programming", "Backtracking"],
  ["Recursion", "Greedy"],
  "Match text and pattern prefixes. A starred token can be skipped or consume a matching character while remaining available."
);

guide(
  ["Word Break"],
  ["Dynamic Programming", "Backtracking", "Trie", "DFS", "BFS"],
  ["Hashing", "Recursion"],
  "Try dictionary words starting at each index. Cache the valid suffixes or their reachability so repeated splits reuse previous work."
);

guide(
  ["Word Break II"],
  ["Dynamic Programming", "Backtracking", "Trie", "DFS"],
  ["Hashing", "Recursion"],
  "Try dictionary words starting at each index. Cache the valid suffixes or their reachability so repeated splits reuse previous work."
);

guide(
  ["Decode Ways", "Decode Ways II"],
  ["Dynamic Programming", "Backtracking"],
  ["Recursion"],
  "Count valid one- and two-character decodings at each position and combine them with the number of ways to decode the remaining suffix."
);

guide(
  ["Valid Parentheses"],
  ["Stack", "Recursion"],
  ["Counting", "Two Pointer"],
  "Match closing brackets to the most recent unmatched opening bracket. Track unmatched positions or nested scores as required."
);

guide(
  ["Minimum Remove to Make Valid Parentheses", "Score of Parentheses"],
  ["Stack", "Counting", "Two Pointer"],
  ["Traversal"],
  "Match closing brackets to the most recent unmatched opening bracket. Track unmatched positions or nested scores as required."
);

guide(
  ["Decode String (k[encoded_string])", "Basic Calculator II", "Evaluate Reverse Polish Notation"],
  ["Stack", "Recursion"],
  ["Queue"],
  "Keep pending operands or nested expressions until the matching boundary or operator makes it possible to reduce them."
);

guide(
  [
    "Remove All Adjacent Duplicates in String",
    "Asteroid Collision",
    "Maximum Score from Removing Substrings",
    "Design a Stack with Increment Operation",
  ],
  ["Stack", "Simulation"],
  ["Queue"],
  "The newest unresolved item is the first one affected by the next operation. Keep it on top and pop resolved items."
);

guide(
  [
    "Remove K Digits",
    "Remove Duplicate Letters (lexicographically smallest)",
    "Remove K Digits (smallest number)",
    "Largest Number After Removing k Digits",
  ],
  ["Monotonic Stack", "Greedy"],
  ["Stack"],
  "Pop a worse previous choice only when the remaining input and removal budget still allow a complete answer."
);

guide(
  ["Largest Rectangle in Histogram (string of bars)", "Largest Rectangle in Histogram"],
  ["Monotonic Stack", "Divide and Conquer", "Brute Force"],
  ["Stack", "Dynamic Programming"],
  "Find the first shorter bar on either side of each height to measure its possible width. For a matrix, update the histogram row by row."
);

guide(
  ["Maximal Rectangle in Binary Matrix"],
  ["Monotonic Stack", "Divide and Conquer", "Brute Force", "Dynamic Programming"],
  ["Stack"],
  "Find the first shorter bar on either side of each height to measure its possible width. For a matrix, update the histogram row by row."
);

guide(
  ["Linked List Cycle Detection", "Linked List Cycle II (entry point)"],
  ["Fast & Slow Pointer", "Hashing"],
  ["Two Pointer"],
  "Advance one runner twice as fast as the other. If they meet, a cycle exists. To locate its entry, reset one to the head and advance both equally."
);

guide(
  ["Find the Middle of Linked List"],
  ["Fast & Slow Pointer", "Two Pointer", "Traversal"],
  ["Counting"],
  "Move one runner twice as fast. When it reaches the end, the other runner is at the middle."
);

guide(
  ["Palindrome Linked List"],
  ["Two Pointer", "Stack", "Reversal", "Fast & Slow Pointer", "Recursion", "Palindrome"],
  ["Traversal"],
  "Compare mirrored values. Reverse the second half after finding the middle or store the first half on a stack."
);

guide(
  [
    "Reorder List (L0→Ln→L1→Ln-1)",
    "Rotate List by k",
    "Partition List around value x",
    "Odd Even Linked List",
  ],
  ["Two Pointer", "Reordering", "Traversal"],
  ["Reversal"],
  "Keep references to the next node and the boundaries of each section while you reconnect the list in the requested order."
);

guide(
  ["Reverse a Linked List", "Reverse Linked List II (sub-list)", "Swap Nodes in Pairs"],
  ["Reversal", "Recursion", "Stack"],
  ["Two Pointer"],
  "Save the next node before reversing each link. Reconnect the reversed section to the untouched list at both boundaries."
);

guide(
  ["Reverse Nodes in k-Group"],
  ["Reversal", "Recursion", "Stack", "Two Pointer"],
  ["Traversal"],
  "Save the next node before reversing each link. Reconnect the reversed section to the untouched list at both boundaries."
);

guide(
  ["Merge Two Sorted Lists"],
  ["Two Pointer", "Recursion", "Heap"],
  ["Sorting"],
  "Compare the two current heads, append the smaller and advance only that list. Attach the remaining suffix."
);

guide(
  ["Merge K Sorted Lists"],
  ["Heap", "Divide and Conquer", "Merge Sort", "Sorting"],
  ["Two Pointer"],
  "Keep the smallest available head from each list in a heap or merge pairs of lists over successive rounds."
);

guide(
  ["Sort List (merge sort on LL)"],
  ["Merge Sort", "Sorting", "Heap"],
  ["Two Pointer"],
  "Split the list at its midpoint, sort both halves and merge them by rewiring links."
);

guide(
  ["Remove Nth Node from End"],
  ["Two Pointer", "Traversal", "Stack"],
  ["Fast & Slow Pointer"],
  "Move one pointer n nodes ahead. Advance both together to locate the predecessor of the node to remove."
);

guide(
  [
    "Delete Node in a Linked List (no head)",
    "Add Two Numbers (LL representation)",
    "Remove Duplicates from Sorted List II",
    "Convert Binary Number in LL to Integer",
  ],
  ["Traversal", "Recursion"],
  ["Two Pointer"],
  "Process each node before advancing. Preserve the needed successor, carry or accumulated value between steps."
);

guide(
  ["Add Two Numbers II (no reversal)"],
  ["Stack", "Recursion"],
  ["Reversal"],
  "Process the least significant digits first using two stacks, then prepend each result digit and propagate the carry."
);

guide(
  ["Intersection of Two Linked Lists"],
  ["Two Pointer", "Hashing", "Stack", "Traversal"],
  ["Fast & Slow Pointer"],
  "Switch each runner to the opposite head at the end. Equal total distances align them at the shared node or at null."
);

guide(
  ["Flatten a Multilevel Doubly Linked List"],
  ["DFS", "Stack", "Recursion", "Flattening"],
  ["Traversal"],
  "Save the next sibling before exploring a child list. Append the child chain first and reconnect both directions."
);

guide(
  ["Copy List with Random Pointer"],
  ["Hashing", "Interleaving"],
  ["Traversal"],
  "Map each original node to its copy or weave copies between originals. Resolve random links after every copy exists."
);

guide(
  [
    "LRU Cache (design problem)",
    "LFU Cache",
    "Design LRU Cache",
    "Design LFU Cache",
    "All O'one Data Structure (O(1) min/max string freq)",
  ],
  ["Doubly Linked List", "Ordered Map"],
  ["Hashing", "Queue"],
  "Use a lookup table for direct access and linked ordering for constant-time moves. For frequency rules, group entries into linked frequency buckets."
);

guide(
  ["Design Skiplist"],
  ["Skip List", "Randomized Levels"],
  ["Binary Search Tree", "Linked List"],
  "Keep sorted levels of increasingly sparse forward links. Search across a level before descending and randomly promote inserted nodes."
);

guide(
  ["Insert into a Sorted Circular Linked List"],
  ["Traversal", "Two Pointer", "Linked List"],
  ["Sorting"],
  "Find a gap containing the new value or the wrap from largest to smallest. Stop after a full cycle even when all values are equal."
);

guide(
  [
    "Next Greater Node in Linked List",
    "Next Greater Element I",
    "Next Greater Element II (circular)",
    "Daily Temperatures",
    "Sum of Subarray Minimums",
    "Online Stock Span",
    "132 Pattern",
    "Max of Min for Every Window Size",
  ],
  ["Monotonic Stack", "Brute Force"],
  ["Stack", "Monotonic Queue"],
  "Keep indices ordered by value. Pop candidates when a new value resolves their boundary or makes them unusable. Each index enters and leaves once."
);

guide(
  ["Maximum Width Ramp"],
  ["Monotonic Stack", "Brute Force", "Sorting"],
  ["Stack", "Monotonic Queue"],
  "Keep indices ordered by value. Pop candidates when a new value resolves their boundary or makes them unusable. Each index enters and leaves once."
);

guide(
  ["Sliding Window Maximum"],
  ["Monotonic Queue", "Heap", "Sliding Window", "Deque", "Brute Force", "Dynamic Programming"],
  ["Queue"],
  "Expire indices leaving the window and keep only candidates that can still answer the query. The front gives the current result."
);

guide(
  ["First Negative in Every Window of Size K"],
  ["Monotonic Queue", "Heap", "Sliding Window", "Deque", "Brute Force"],
  ["Queue"],
  "Expire indices leaving the window and keep only candidates that can still answer the query. The front gives the current result."
);

guide(
  ["Implement Stack using Queues"],
  ["Queue", "Stack Using Queue"],
  ["Stack"],
  "Rotate older queue entries behind the newest one so removal follows last-in-first-out order."
);

guide(
  ["Implement Queue using Stacks"],
  ["Stack", "Queue Using Stack"],
  ["Queue"],
  "Transfer the input stack to an output stack when the latter empties. The reversal exposes the oldest item first."
);

guide(
  ["Design Circular Queue", "Design Circular Deque"],
  ["Queue", "Deque", "Doubly Linked List", "Circular Buffer"],
  ["Two Pointer"],
  "Track front and rear positions and wrap them modulo capacity. Track size to distinguish full from empty."
);

guide(
  ["Shortest Subarray with Sum at Least K"],
  ["Monotonic Queue", "Deque", "Heap", "Segment Tree", "Binary Search Tree"],
  ["Sliding Window", "Prefix Sum"],
  "Subtract prefix sums and maintain increasing candidate prefixes in a deque. Negative values make simple window shrinking unreliable."
);

guide(
  ["Jump Game VI (DP + deque)", "Constrained Subsequence Sum"],
  ["Dynamic Programming", "Monotonic Queue", "Deque", "Heap", "Segment Tree"],
  ["Sliding Window"],
  "Compute the best score ending at each index. Keep the best eligible earlier score within the allowed distance."
);

guide(
  [
    "Task Scheduler",
    "Process Tasks Using Servers",
    "Single-Threaded CPU",
    "Find Servers That Handled Most Requests",
  ],
  ["Heap", "Greedy", "Ordered Map"],
  ["Queue"],
  "Process events in time order. Track which resources are available and choose the next eligible item using the specified priority."
);

guide(
  ["Number of Recent Calls"],
  ["Queue", "Deque", "Sliding Window", "Circular Buffer", "Binary Search"],
  ["Two Pointer"],
  "Add incoming events and expire entries that fall outside the time or size limit. Maintain a running count or sum."
);

guide(
  ["Design a Hit Counter"],
  ["Queue", "Deque", "Sliding Window", "Circular Buffer"],
  ["Two Pointer"],
  "Add incoming events and expire entries that fall outside the time or size limit. Maintain a running count or sum."
);

guide(
  ["Moving Average from Data Stream"],
  ["Queue", "Deque", "Sliding Window", "Circular Buffer", "Prefix Sum"],
  ["Two Pointer"],
  "Add incoming events and expire entries that fall outside the time or size limit. Maintain a running count or sum."
);

guide(
  ["Dota2 Senate", "Dota2 Senate (greedy queue)"],
  ["Queue", "Greedy", "Simulation"],
  ["Stack"],
  "Keep separate queues of upcoming turns. The earlier participant eliminates the other and reenters at the next round."
);

guide(
  ["Reveal Cards in Increasing Order"],
  ["Queue", "Deque", "Simulation"],
  ["Sorting"],
  "Simulate the positions being revealed, then assign the sorted values to those positions in reveal order."
);

guide(
  ["Rotten Oranges (BFS)", "Rotting Oranges", "Walls and Gates (multi-source BFS)"],
  ["BFS", "Dijkstra"],
  ["DFS", "Queue"],
  "Start from every source at once. Each breadth-first layer represents one more step, so the first arrival gives the minimum time or distance."
);

guide(
  ["01 Matrix (multi-source BFS)"],
  ["BFS", "Dynamic Programming"],
  ["DFS", "Queue"],
  "Start from every source at once. Each breadth-first layer represents one more step, so the first arrival gives the minimum time or distance."
);

guide(
  ["Search a 2D Matrix II"],
  ["Staircase Search", "Binary Search", "Two Pointer", "Brute Force", "Divide and Conquer"],
  ["Traversal"],
  "Start at the top right. A smaller target eliminates that column and a larger target eliminates that row."
);

guide(
  ["Kth Smallest Element in Sorted Matrix", "Kth Smallest Element in Sorted Matrix (Heap)"],
  ["Binary Search", "Heap", "Sorting", "Top K Elements"],
  ["Two Pointer"],
  "Count candidates at or below a trial value and find the smallest threshold reaching k. Alternatively, extract candidates in order."
);

guide(
  ["K-th Smallest Prime Fraction", "Find K-th Smallest Pair Distance"],
  ["Binary Search", "Heap", "Sorting"],
  ["Two Pointer"],
  "Count candidates at or below a trial value and find the smallest threshold reaching k. Alternatively, extract candidates in order."
);

guide(
  ["Find K Closest Elements"],
  ["Binary Search", "Two Pointer", "Heap", "Sorting"],
  ["Sliding Window"],
  "The closest values form a contiguous block in sorted order. Compare boundary distances and break ties toward smaller values."
);

guide(
  [
    "Capacity to Ship Packages Within D Days",
    "Koko Eating Bananas",
    "Minimum Number of Days to Make m Bouquets",
    "Magnetic Force Between Two Balls",
    "Find the Smallest Divisor Given a Threshold",
    "Aggressive Cows (SPOJ classic)",
    "EKO — Cutting Trees (binary search on height)",
    "Maximum Running Time of N Computers",
  ],
  ["Binary Search", "Parametric Search"],
  ["Greedy", "Divide and Conquer"],
  "Search the answer range. Test whether a proposed limit is feasible and use the monotonic change in feasibility to discard half the range."
);

guide(
  ["Split Array Largest Sum", "Allocate Minimum Number of Pages", "Painters Partition Problem"],
  ["Binary Search", "Dynamic Programming"],
  ["Greedy", "Divide and Conquer"],
  "Search the answer range. Test whether a proposed limit is feasible and use the monotonic change in feasibility to discard half the range."
);

guide(
  ["Median of Two Sorted Arrays"],
  ["Binary Search", "Divide and Conquer"],
  ["Two Pointer", "Merge Sort"],
  "Partition both arrays so the left side holds half the elements and every left boundary is at most the opposite right boundary. Adjust the smaller array’s cut."
);

guide(
  ["Count of Pairs with Sum Less Than Target"],
  ["Two Pointer", "Greedy", "Sorting", "Binary Search"],
  ["Sliding Window"],
  "Sort the values and compare opposite ends. Use the ordering to decide which end can be fixed or discarded."
);

guide(
  ["Boats to Save People", "Minimize Maximum Pair Sum in Array"],
  ["Two Pointer", "Greedy", "Sorting"],
  ["Sliding Window"],
  "Sort the values and compare opposite ends. Use the ordering to decide which end can be fixed or discarded."
);

guide(
  ["Longest Increasing Subsequence (O(n log n))", "Russian Doll Envelopes"],
  ["Dynamic Programming", "Segment Tree", "Fenwick Tree", "Binary Search", "Greedy"],
  ["Sorting"],
  "Track the best increasing subsequences ending at smaller values. For counting, combine counts only for equal best lengths. For envelopes, break equal widths by descending height."
);

guide(
  [
    "Number of Longest Increasing Subsequences",
    "Number of Longest Increasing Subsequences (Segment Tree)",
  ],
  ["Dynamic Programming", "Segment Tree", "Fenwick Tree"],
  ["Binary Search", "Greedy"],
  "Track the best increasing subsequences ending at smaller values. For counting, combine counts only for equal best lengths. For envelopes, break equal widths by descending height."
);

guide(
  [
    "Minimum Operations to Make Array Increasing",
    "Lemonade Change",
    "Minimum Cost to Move Chips to Same Position",
    "Minimum Time to Make Rope Colorful",
  ],
  ["Greedy", "Traversal"],
  ["Sorting", "Dynamic Programming"],
  "Identify the choice that leaves the most flexibility for later elements. Explain why exchanging it for another choice cannot improve the result."
);

guide(
  ["Maximum Coins You Can Get", "Queue Reconstruction by Height", "Two City Scheduling"],
  ["Greedy", "Sorting"],
  ["Dynamic Programming"],
  "Identify the choice that leaves the most flexibility for later elements. Explain why exchanging it for another choice cannot improve the result."
);

guide(
  ["Assign Cookies", "Advantage Shuffle"],
  ["Greedy", "Sorting", "Two Pointer"],
  ["Dynamic Programming"],
  "Identify the choice that leaves the most flexibility for later elements. Explain why exchanging it for another choice cannot improve the result."
);

guide(
  ["Minimum Deletions to Make Character Frequencies Unique"],
  ["Greedy", "Hashing", "Sorting"],
  ["Dynamic Programming"],
  "Identify the choice that leaves the most flexibility for later elements. Explain why exchanging it for another choice cannot improve the result."
);

guide(
  ["Minimum Swaps to Balance Parentheses"],
  ["Greedy", "Traversal", "Two Pointer"],
  ["Sorting", "Dynamic Programming"],
  "Identify the choice that leaves the most flexibility for later elements. Explain why exchanging it for another choice cannot improve the result."
);

guide(
  ["Wiggle Subsequence"],
  ["Greedy", "Dynamic Programming", "Traversal"],
  ["Sorting"],
  "Identify the choice that leaves the most flexibility for later elements. Explain why exchanging it for another choice cannot improve the result."
);

guide(
  ["Maximum Profit in Job Scheduling", "Minimum Difficulty of a Job Schedule"],
  ["Dynamic Programming", "Backtracking"],
  ["Greedy", "Binary Search"],
  "Consider the next compatible job or the next day boundary and reuse the best result for the remaining schedule."
);

guide(
  [
    "Binary Tree Inorder Traversal (iterative)",
    "Binary Tree Preorder Traversal (iterative)",
    "Binary Tree Postorder Traversal (iterative)",
    "Flatten Binary Tree to Linked List",
    "Convert BST to Greater Tree",
    "Recover Binary Search Tree (two nodes swapped)",
  ],
  ["DFS", "Stack", "Morris Traversal"],
  ["Recursion", "BFS"],
  "Use a stack or temporary tree links to visit nodes in the required order. The point where you process the root determines the traversal order."
);

guide(
  [
    "Binary Tree Level Order Traversal",
    "Binary Tree Zigzag Level Order",
    "Average of Levels in Binary Tree",
    "N-ary Tree Level Order Traversal",
    "Vertical Order Traversal",
    "Same Tree",
    "Symmetric Tree",
    "Invert Binary Tree",
    "Populating Next Right Pointers",
    "Serialize and Deserialize Binary Tree",
  ],
  ["BFS", "DFS"],
  ["Queue", "Recursion"],
  "Track each node’s depth and relative position. Process nodes by level or carry that information through recursive visits. Preserve missing children when reconstructing shape."
);

guide(
  ["Binary Tree Right Side View"],
  ["BFS", "DFS", "Recursion"],
  ["Queue"],
  "Track each node’s depth and relative position. Process nodes by level or carry that information through recursive visits. Preserve missing children when reconstructing shape."
);

guide(
  ["Count Complete Tree Nodes"],
  ["BFS", "DFS", "Binary Search"],
  ["Queue", "Recursion"],
  "Track each node’s depth and relative position. Process nodes by level or carry that information through recursive visits. Preserve missing children when reconstructing shape."
);

guide(
  [
    "Boundary Traversal of Binary Tree",
    "Maximum Depth of Binary Tree",
    "Minimum Depth of Binary Tree",
    "Sum of Left Leaves",
    "Path Sum",
    "Sum Root to Leaf Numbers",
  ],
  ["DFS", "BFS", "Recursion"],
  ["Stack", "Queue"],
  "Carry the path, depth or parent information from each node to its children. Combine the relevant paths or boundaries according to the requested result."
);

guide(
  ["Path Sum II (all paths)"],
  ["DFS", "BFS", "Recursion", "Backtracking"],
  ["Stack", "Queue"],
  "Carry the path, depth or parent information from each node to its children. Combine the relevant paths or boundaries according to the requested result."
);

guide(
  ["Lowest Common Ancestor of BST", "Lowest Common Ancestor of Binary Tree"],
  ["DFS", "BFS", "Recursion", "Lowest Common Ancestor"],
  ["Stack", "Queue"],
  "Carry the path, depth or parent information from each node to its children. Combine the relevant paths or boundaries according to the requested result."
);

guide(
  [
    "Diameter of Binary Tree",
    "Balanced Binary Tree",
    "Binary Tree Maximum Path Sum",
    "Diameter of N-ary Tree",
  ],
  ["DFS", "Dynamic Programming", "Recursion"],
  ["BFS", "Stack"],
  "Process children before their parent. Return each child’s best downward contribution and combine compatible contributions at the parent."
);

guide(
  ["Validate Binary Search Tree", "Kth Smallest Element in a BST"],
  ["Binary Search Tree", "DFS", "Recursion", "Morris Traversal"],
  ["Binary Search"],
  "Use the BST ordering to select a child or traverse in order for sorted values. Preserve the ordering after any structural change."
);

guide(
  ["Insert into a BST", "Delete Node in a BST"],
  ["Binary Search Tree", "DFS", "Recursion"],
  ["Binary Search"],
  "Use the BST ordering to select a child or traverse in order for sorted values. Preserve the ordering after any structural change."
);

guide(
  ["Convert Sorted Array to BST"],
  ["Divide and Conquer", "Recursion", "DFS"],
  ["Binary Search"],
  "Use the middle element as the root and construct the two subtrees from the remaining halves to keep their heights close."
);

guide(
  ["Unique Binary Search Trees (count)"],
  ["Dynamic Programming", "Combinatorics (nCr)", "Recursion"],
  ["Backtracking"],
  "Choose each possible root. Multiply the left and right subtree counts for that root, then sum across roots. The empty subtree contributes one."
);

guide(
  ["Unique Binary Search Trees II (generate all)"],
  ["Backtracking", "Recursion", "Dynamic Programming", "Divide and Conquer"],
  ["DFS"],
  "Try each root and combine every valid left subtree with every valid right subtree. Cache ranges to reuse generated subtrees."
);

guide(
  ["Binary Tree Cameras"],
  ["Dynamic Programming", "DFS", "Recursion", "Greedy"],
  ["Traversal"],
  "Return separate results for the possible states of a node. Combine children only when their states satisfy the parent’s coverage or adjacency constraint."
);

guide(
  ["House Robber III (tree DP)"],
  ["Dynamic Programming", "DFS", "Recursion"],
  ["Greedy"],
  "Return separate results for the possible states of a node. Combine children only when their states satisfy the parent’s coverage or adjacency constraint."
);

guide(
  ["Construct BST from Preorder Traversal"],
  ["Stack", "Recursion", "DFS", "Binary Search Tree"],
  ["Binary Search"],
  "Consume the preorder sequence using allowed key bounds or a stack of ancestors to place each node exactly once."
);

guide(
  ["Two Sum IV in BST"],
  ["Two Pointer", "Hashing", "DFS", "Binary Search Tree"],
  ["Sliding Window"],
  "Traverse in ascending and descending order looking for two distinct nodes, or check each complement against previously visited values."
);

guide(
  ["Range Sum Query — Mutable (Segment Tree / BIT)"],
  ["Segment Tree", "Fenwick Tree", "Square Root Decomposition"],
  ["Prefix Sum"],
  "Store sums for a hierarchy of ranges. A point update changes only its containing ranges and a query combines disjoint ranges."
);

guide(
  ["Range Minimum Query"],
  ["Segment Tree", "Sparse Table", "Square Root Decomposition", "Brute Force"],
  ["Fenwick Tree"],
  "Store minima for blocks or tree nodes. Cover the query with precomputed intervals and take their minimum."
);

guide(
  ["The Skyline Problem"],
  ["Segment Tree", "Line Sweep", "Ordered Map", "Heap"],
  ["Merge Intervals", "Sorting"],
  "Break the coordinate line at interval endpoints. Maintain the active coverage or height between consecutive boundaries and update only affected spans."
);

guide(
  [
    "My Calendar I, II, III",
    "Rectangle Area II (coordinate compression)",
    "Falling Squares",
    "My Calendar I / II / III",
    "Range Module (add/remove/query ranges)",
  ],
  ["Segment Tree", "Line Sweep", "Ordered Map"],
  ["Merge Intervals", "Sorting"],
  "Break the coordinate line at interval endpoints. Maintain the active coverage or height between consecutive boundaries and update only affected spans."
);

guide(
  ["Interval List Intersections"],
  ["Two Pointer", "Line Sweep"],
  ["Merge Intervals"],
  "Intersect the current intervals using the larger start and smaller end. Advance the interval that ends first."
);

guide(
  ["Data Stream as Disjoint Intervals"],
  ["Ordered Map", "Merge Intervals", "Binary Search Tree"],
  ["Sorting"],
  "Find neighboring intervals around each new value. Extend or join them when the value closes a gap."
);

guide(
  [
    "Implement Trie (Prefix Tree)",
    "Design Add and Search Words Data Structure",
    "Replace Words with Root (Trie)",
    "Design In-Memory File System",
    "Design Search Autocomplete System (Trie + heap)",
    "Implement Trie with Count",
    "Word Filter (prefix + suffix search, Trie)",
  ],
  ["Trie", "Hashing"],
  ["String Matching"],
  "Index entries by successive path components or characters. Cache the information needed at matching prefixes and branch when a wildcard permits multiple choices."
);

guide(
  ["Word Search II (Trie + DFS)"],
  ["Backtracking", "DFS", "Trie"],
  ["Recursion"],
  "Try adjacent cells matching the next character. Mark cells on the current path and restore them afterward. A trie can prune prefixes for multiple words."
);

guide(
  ["Word Search"],
  ["Backtracking", "DFS"],
  ["Trie", "Recursion"],
  "Try adjacent cells matching the next character. Mark cells on the current path and restore them afterward. A trie can prune prefixes for multiple words."
);

guide(
  ["Maximum XOR of Two Numbers (Trie)", "Maximum XOR of Two Numbers in Array"],
  ["Trie", "Hashing", "Bit Manipulation", "Brute Force", "XOR"],
  ["Traversal"],
  "Build the answer from the highest bit down. Prefer opposite bits when compatible prefixes exist, because higher bits dominate all lower bits."
);

guide(
  ["Palindrome Pairs (Trie)"],
  ["Trie", "Hashing", "Brute Force"],
  ["Palindrome"],
  "Split each word at every boundary. If one part is a palindrome, look for the reversed other part as a partner at a different index."
);

guide(
  ["Kth Largest Element in a Stream"],
  ["Heap", "Top K Elements", "Binary Search Tree"],
  ["Sorting"],
  "Keep a min heap of at most k largest values. Once it is full its smallest element is the current kth largest."
);

guide(
  [
    "Find K Pairs with Smallest Sums",
    "Smallest Range Covering Elements from K Lists",
    "Meeting Rooms III (heap-based room assignment)",
    "Design Twitter (top 10 tweets feed)",
    "Design Twitter (News Feed & Follow)",
  ],
  ["Heap", "Sorting"],
  ["Two Pointer", "Queue"],
  "Order the next available candidates by the required priority. When one is consumed, advance its source and update the candidates."
);

guide(
  ["Employee Free Time"],
  ["Heap", "Sorting", "Line Sweep", "Merge Intervals"],
  ["Two Pointer", "Queue"],
  "Order the next available candidates by the required priority. When one is consumed, advance its source and update the candidates."
);

guide(
  [
    "Reorganize String",
    "IPO (Maximize Capital)",
    "Furthest Building You Can Reach",
    "Maximum Performance of a Team",
  ],
  ["Greedy", "Heap"],
  ["Sorting"],
  "Maintain eligible choices ordered by benefit. Use the highest-priority feasible choice and update which choices remain available."
);

guide(
  ["Maximum Frequency Stack"],
  ["Stack", "Heap", "Counting"],
  ["Hashing"],
  "Track the extra priority alongside the ordinary stack order. Update that information on each push and restore the preceding state on pop."
);

guide(
  ["Design a Stack with getMin() / getMax()"],
  ["Stack", "Min Stack"],
  ["Hashing", "Heap"],
  "Track the extra priority alongside the ordinary stack order. Update that information on each push and restore the preceding state on pop."
);

guide(
  ["Find Median from Data Stream"],
  ["Heap", "Ordered Map", "Binary Search Tree", "Sorting"],
  ["Sliding Window"],
  "Keep the lower and upper halves balanced. Read the median at their boundary and remove expired entries for a moving window."
);

guide(
  ["Sliding Window Median"],
  ["Heap", "Ordered Map", "Binary Search Tree", "Sorting", "Fenwick Tree"],
  ["Sliding Window"],
  "Keep the lower and upper halves balanced. Read the median at their boundary and remove expired entries for a moving window."
);

guide(
  ["Minimum Cost to Connect Sticks"],
  ["Heap", "Greedy", "Queue"],
  ["Sorting"],
  "Combine the two smallest current lengths and reinsert their sum. Smaller lengths can participate in more merges at less cost."
);

guide(
  ["Ugly Number II", "Super Ugly Number"],
  ["Heap", "Dynamic Programming", "Two Pointer"],
  ["Greedy"],
  "Generate the next candidate from each allowed prime. Advance every source tied for the minimum to avoid duplicates."
);

guide(
  [
    "Number of Islands",
    "Max Area of Island",
    "Number of Connected Components in Undirected Graph",
    "Graph Valid Tree",
    "Redundant Connection (Union-Find)",
    "Accounts Merge (Union-Find / DFS)",
    "Find if Path Exists in Graph",
    "Number of Provinces",
    "Making a Large Island",
    "Minimum Score of a Path Between Two Cities",
  ],
  ["DFS", "BFS", "Union Find"],
  ["Queue", "Stack"],
  "Mark connected vertices by traversal or union adjacent vertices. Track component sizes, repeated connections or edge information as required."
);

guide(
  [
    "Flood Fill",
    "Pacific Atlantic Water Flow",
    "Clone Graph",
    "All Paths from Source to Target",
    "Is Graph Bipartite?",
    "Possible Bipartition",
    "Coloring a Border",
  ],
  ["DFS", "BFS"],
  ["Queue", "Stack"],
  "Traverse adjacent vertices while carrying the required color, path or mapping. Track visits per path when enumerating paths and globally when exploring components."
);

guide(
  ["Shortest Path in Binary Matrix", "Open the Lock", "Word Ladder"],
  ["BFS", "Dijkstra", "A Star"],
  ["DFS", "Queue"],
  "Treat each legal move as an edge. A breadth-first layer costs one move. For all shortest paths, keep every predecessor reaching a state at that same minimum distance."
);

guide(
  [
    "Snakes and Ladders",
    "Word Ladder II (all shortest paths)",
    "Minimum Knight Moves",
    "Bus Routes (BFS on routes)",
    "Cut Off Trees for Golf Event",
  ],
  ["BFS", "Dijkstra"],
  ["DFS", "Queue"],
  "Treat each legal move as an edge. A breadth-first layer costs one move. For all shortest paths, keep every predecessor reaching a state at that same minimum distance."
);

guide(
  [
    "Course Schedule (cycle detection)",
    "Course Schedule II (topological sort)",
    "Alien Dictionary",
    "Find Eventual Safe States",
    "Sort Items by Groups Respecting Dependencies",
  ],
  ["Topological Sort", "DFS", "BFS"],
  ["Queue"],
  "Process dependencies by indegree or track active nodes during DFS. A back edge signals a cycle. Reverse edges when finding safe terminal states."
);

guide(
  ["Sequence Reconstruction", "Parallel Courses (min semesters)"],
  ["Topological Sort", "BFS"],
  ["DFS", "Queue"],
  "Process currently available zero-indegree nodes. A single choice at every step tests uniqueness, and counting whole layers gives the number of rounds."
);

guide(
  ["Minimum Height Trees"],
  ["BFS", "DFS", "Topological Sort", "Greedy"],
  ["Queue"],
  "Peel leaves in layers until one or two centers remain, or find the middle of a longest tree path."
);

guide(
  ["Redundant Connection II (directed)", "Satisfiability of Equality Equations"],
  ["Union Find", "DFS"],
  ["BFS"],
  "Track component membership as constraints or edges are processed. A connection between nodes already joined signals redundancy. Check direction or equality constraints separately."
);

guide(
  ["Earliest Moment When Everyone Become Friends"],
  ["Union Find", "DFS", "BFS"],
  ["Traversal"],
  "Track component membership as constraints or edges are processed. A connection between nodes already joined signals redundancy. Check direction or equality constraints separately."
);

guide(
  ["Remove Max Number of Edges to Keep Graph Fully Traversable"],
  ["Union Find", "DFS", "Kruskal's MST"],
  ["BFS"],
  "Track component membership as constraints or edges are processed. A connection between nodes already joined signals redundancy. Check direction or equality constraints separately."
);

guide(
  ["Swim in Rising Water", "Path with Minimum Effort (Dijkstra / Binary Search)"],
  ["Dijkstra", "Binary Search", "Union Find", "Kruskal's MST"],
  ["BFS", "DFS"],
  "Minimize the largest obstacle along the path. Relax using the maximum so far or test reachability under successively chosen thresholds."
);

guide(
  ["Network Delay Time (Dijkstra)", "Minimum Weighted Subgraph with Required Paths"],
  ["Dijkstra", "Bellman-Ford", "Floyd-Warshall"],
  ["BFS"],
  "Accumulate edge weights and relax distances whenever a cheaper path is found. Counting hops alone ignores unequal weights."
);

guide(
  [
    "Path with Maximum Probability",
    "Number of Ways to Arrive at Destination",
    "Reachable Nodes in Subdivided Graph",
    "K-th Shortest Path (Yen's Algorithm concept)",
    "Minimum Cost to Reach City with Tolls",
  ],
  ["Dijkstra", "Priority Search"],
  ["Heap", "BFS"],
  "Prioritize states by cumulative path quality. Keep the additional counts, resource limits or path choices required by the question when relaxing edges."
);

guide(
  ["Cheapest Flights Within K Stops (Bellman-Ford)"],
  ["Bellman-Ford", "Dynamic Programming", "Dijkstra", "BFS"],
  ["Greedy"],
  "Include the number of flights in the state. Relax one flight per layer using the previous layer so the route respects the stop limit."
);

guide(
  ["Find the City with Smallest Number of Neighbors (Floyd-Warshall)"],
  ["Floyd-Warshall", "Dijkstra", "Bellman-Ford"],
  ["BFS"],
  "Compute shortest distances for every source, count destinations inside the threshold and apply the city tie rule."
);

guide(
  [
    "Min Cost to Connect All Points (Prim's)",
    "Optimize Water Distribution in a Village",
    "Find Critical and Pseudo-Critical Edges in MST",
  ],
  ["Prim's MST", "Kruskal's MST"],
  ["Union Find", "Greedy"],
  "Connect all vertices with minimum total cost using the lightest safe edges. Recompute with an edge forced or excluded when testing criticality."
);

guide(
  ["Critical Connections in a Network (Bridges)"],
  ["Bridges", "DFS", "Tarjan"],
  ["Union Find"],
  "Track discovery times and the earliest ancestor reachable below each child. A tree edge is a bridge when its child cannot reach the parent or an earlier vertex."
);

guide(
  ["Climbing Stairs", "Fibonacci Number"],
  ["Dynamic Programming", "Matrix Exponentiation", "Recursion", "Arithmetic"],
  ["Backtracking"],
  "Represent the allowed endings as states. Advance one step using the previous counts, or exponentiate the transition matrix for long sequences."
);

guide(
  [
    "Tribonacci Number",
    "N-th Tribonacci Number",
    "Student Attendance Record II",
    "Count Vowels Permutation",
  ],
  ["Dynamic Programming", "Matrix Exponentiation", "Recursion"],
  ["Backtracking"],
  "Represent the allowed endings as states. Advance one step using the previous counts, or exponentiate the transition matrix for long sequences."
);

guide(
  [
    "House Robber",
    "House Robber II (circular)",
    "Min Cost Climbing Stairs",
    "Count Ways to Build Good Strings",
    "Paint House",
    "Paint House II (k colors)",
    "Paint Fence",
    "Number of Ways to Stay in the Same Place After Some Steps",
  ],
  ["Dynamic Programming", "Backtracking"],
  ["Recursion", "Greedy"],
  "Define a state for the current position and any restriction inherited from the preceding choice. Combine only allowed transitions and reuse repeated states."
);

guide(
  ["Integer Break"],
  ["Dynamic Programming", "Backtracking", "Greedy"],
  ["Recursion"],
  "Define a state for the current position and any restriction inherited from the preceding choice. Combine only allowed transitions and reuse repeated states."
);

guide(
  ["Coin Path (min cost with k steps)"],
  ["Dynamic Programming", "Backtracking", "Dijkstra"],
  ["Recursion", "Greedy"],
  "Define a state for the current position and any restriction inherited from the preceding choice. Combine only allowed transitions and reuse repeated states."
);

guide(
  ["Coin Change (minimum coins)", "Perfect Squares"],
  ["Dynamic Programming", "BFS", "Backtracking"],
  ["Greedy", "Recursion"],
  "Treat each reachable total as a state. Adding one allowed value costs one step. Minimize the number of steps to the target."
);

guide(
  ["Coin Change II (number of ways)", "Unbounded Knapsack", "Combination Sum IV"],
  ["Dynamic Programming", "Backtracking"],
  ["Recursion", "Greedy"],
  "Allow a value to be reused by transitioning from smaller totals. Choose the loop order according to whether different orders count separately."
);

guide(
  ["Ugly Number III"],
  ["Binary Search", "Inclusion Exclusion"],
  ["Counting"],
  "Count multiples up to a trial number by inclusion and exclusion using least common multiples. Find the first value whose count reaches n."
);

guide(
  ["Unique Paths"],
  ["Dynamic Programming", "Backtracking", "Combinatorics (nCr)"],
  ["Recursion", "DFS"],
  "Store the answer for each grid position or pair of positions. Combine valid neighboring states in dependency order and handle boundaries explicitly."
);

guide(
  [
    "Unique Paths II (with obstacles)",
    "Dungeon Game (reverse DP)",
    "Maximal Square",
    "Count Square Submatrices with All Ones",
    "Cherry Pickup",
    "Cherry Pickup II (two robots)",
  ],
  ["Dynamic Programming", "Backtracking"],
  ["Recursion", "DFS"],
  "Store the answer for each grid position or pair of positions. Combine valid neighboring states in dependency order and handle boundaries explicitly."
);

guide(
  ["Minimum Path Sum in Grid"],
  ["Dynamic Programming", "Backtracking", "Dijkstra"],
  ["Recursion", "DFS"],
  "Store the answer for each grid position or pair of positions. Combine valid neighboring states in dependency order and handle boundaries explicitly."
);

guide(
  [
    "Longest Common Subsequence",
    "Shortest Common Supersequence",
    "Edit Distance",
    "Distinct Subsequences",
    "Interleaving String",
  ],
  ["Dynamic Programming", "Backtracking"],
  ["Recursion", "Two Pointer"],
  "Use a pair of indices to describe how much of each sequence has been consumed. Compare the current symbols and reuse answers for shorter prefixes."
);

guide(
  [
    "Scramble String",
    "Burst Balloons (interval DP)",
    "Matrix Chain Multiplication",
    "Strange Printer",
    "Remove Boxes",
    "Minimum Cost to Merge Stones",
    "Optimal Strategy for a Game",
    "Minimum Cost to Cut a Stick",
  ],
  ["Dynamic Programming", "Divide and Conquer", "Backtracking"],
  ["Recursion", "Greedy"],
  "Use interval endpoints as the state. Try each split or final operation and combine smaller intervals, retaining any boundary information that affects the cost."
);

guide(
  ["Minimum Cost Tree from Leaf Values"],
  ["Dynamic Programming", "Divide and Conquer", "Backtracking", "Monotonic Stack", "Greedy"],
  ["Recursion"],
  "Use interval endpoints as the state. Try each split or final operation and combine smaller intervals, retaining any boundary information that affects the cost."
);

guide(
  [
    "0/1 Knapsack Problem",
    "Ones and Zeroes (2D knapsack)",
    "Profitable Schemes",
    "Number of Dice Rolls with Target Sum",
    "Maximum Sum of 3 Non-Overlapping Subarrays",
    "Build Array Where You Can Find the Maximum Exactly K Comparisons",
    "Number of Music Playlists",
  ],
  ["Dynamic Programming", "Backtracking"],
  ["Recursion", "Greedy"],
  "Track the choices processed and the remaining budget or target. Combine valid choices from the previous state without reusing a limited choice."
);

guide(
  ["Partition Equal Subset Sum"],
  ["Dynamic Programming", "Backtracking", "Meet in the Middle", "Bit Manipulation"],
  ["Recursion", "Greedy"],
  "Track the choices processed and the remaining budget or target. Combine valid choices from the previous state without reusing a limited choice."
);

guide(
  ["Target Sum (assign +/- to reach target)"],
  ["Dynamic Programming", "Backtracking", "Meet in the Middle"],
  ["Recursion", "Greedy"],
  "Track the choices processed and the remaining budget or target. Combine valid choices from the previous state without reusing a limited choice."
);

guide(
  ["Last Stone Weight II (knapsack)"],
  ["Dynamic Programming", "Backtracking", "Bit Manipulation"],
  ["Recursion", "Greedy"],
  "Track the choices processed and the remaining budget or target. Combine valid choices from the previous state without reusing a limited choice."
);

guide(
  ["Zuma Game", "Stickers to Spell Word"],
  ["Dynamic Programming", "Backtracking", "BFS"],
  ["Bit Manipulation", "Recursion"],
  "Encode the choices already made and try eligible next choices. Cache equivalent states so different choice orders share work."
);

guide(
  [
    "Partition to K Equal Sum Subsets",
    "Minimum XOR Sum of Two Arrays (assignment)",
    "Maximum Students Taking Exam",
    "Number of Ways to Wear Different Hats to Each Other",
    "Count Ways to Distribute Candies",
    "Maximize Score After N Operations",
    "Find the Shortest Superstring (bitmask DP)",
  ],
  ["Dynamic Programming", "Backtracking"],
  ["Bit Manipulation", "Recursion"],
  "Encode the choices already made and try eligible next choices. Cache equivalent states so different choice orders share work."
);

guide(
  ["Palindrome Partitioning II (min cuts)", "Palindrome Partitioning IV (3 parts)"],
  ["Dynamic Programming", "Backtracking", "Center Expansion"],
  ["Palindrome"],
  "Identify palindromic intervals first. At each cut, combine a valid palindrome with a solution for the remaining suffix."
);

guide(
  [
    "Best Time to Buy and Sell Stock III (at most 2 transactions)",
    "Best Time to Buy and Sell Stock IV (at most k transactions)",
    "Best Time to Buy and Sell Stock with Cooldown",
    "Best Time to Buy and Sell Stock with Transaction Fee",
  ],
  ["Dynamic Programming", "Backtracking"],
  ["Greedy", "Recursion"],
  "Track holding and cash states across days. Apply the transaction limit, cooldown or fee at the transition where it matters."
);

guide(
  ["Traveling Salesman Problem (bitmask DP)"],
  ["Dynamic Programming", "Backtracking", "Brute Force"],
  ["Bit Manipulation", "Greedy"],
  "Store the visited subset and last city. Extend to each unvisited city and include the return edge when all cities have been visited."
);

guide(
  ["Shortest Path Visiting All Nodes (BFS + bitmask)"],
  ["BFS", "Dynamic Programming", "Dijkstra"],
  ["Bit Manipulation", "DFS"],
  "Track both the current vertex and a visited-node mask. Start from every vertex and stop at the first full mask in breadth-first order."
);

guide(
  [
    "Subsets",
    "Subsets II (with duplicates)",
    "Combinations",
    "Permutations",
    "Permutations II (with duplicates)",
  ],
  ["Backtracking", "Bit Manipulation", "Recursion", "DFS"],
  ["Traversal"],
  "Track chosen positions and branch on the next eligible choice. Skip equal choices at the same depth when duplicate outputs are forbidden."
);

guide(
  ["Maximum Length of a Concatenated String with Unique Characters"],
  ["Backtracking", "Bit Manipulation", "Recursion", "DFS", "Dynamic Programming"],
  ["Traversal"],
  "Track chosen positions and branch on the next eligible choice. Skip equal choices at the same depth when duplicate outputs are forbidden."
);

guide(
  [
    "Combination Sum",
    "Combination Sum II (each number once)",
    "Combination Sum III (exactly k numbers)",
    "Letter Combinations of a Phone Number",
    "Generate Parentheses",
    "Palindrome Partitioning",
    "Sudoku Solver",
    "Expression Add Operators",
    "Restore IP Addresses",
    "Splitting a String Into Descending Consecutive Values",
    "Tiling a Rectangle with the Fewest Squares",
    "Factor Combinations",
    "Construct the Lexicographically Largest Valid Sequence",
  ],
  ["Backtracking", "DFS", "Recursion"],
  ["Dynamic Programming"],
  "Build a candidate one choice at a time. Reject invalid prefixes immediately and undo each choice before exploring its siblings."
);

guide(
  ["N-Queens", "N-Queens II (count solutions)"],
  ["Backtracking", "DFS", "Recursion", "Bit Manipulation"],
  ["Dynamic Programming"],
  "Build a candidate one choice at a time. Reject invalid prefixes immediately and undo each choice before exploring its siblings."
);

guide(
  ["Letter Tile Possibilities", "Number of Squareful Arrays"],
  ["Backtracking", "DFS", "Recursion", "Dynamic Programming"],
  ["Traversal"],
  "Build a candidate one choice at a time. Reject invalid prefixes immediately and undo each choice before exploring its siblings."
);

guide(
  ["Count Numbers with Unique Digits", "Beautiful Arrangement"],
  ["Backtracking", "Dynamic Programming", "Counting"],
  ["Recursion"],
  "Track the digits or values already used and count valid ways to fill the next position. Cache repeated sets of remaining choices."
);

guide(
  ["Permutation Sequence (kth permutation)"],
  ["Combinatorics (nCr)", "Backtracking", "Brute Force"],
  ["Sorting"],
  "Each possible first digit occupies a block of factorial size. Skip whole blocks, remove the selected digit and continue within its block."
);

guide(
  ["Remove Invalid Parentheses"],
  ["Backtracking", "BFS", "DFS"],
  ["Stack"],
  "Remove only enough invalid parentheses to balance the expression. Search by deletion depth or track a removal budget and discard duplicate results."
);

guide(
  ["Job Sequencing Problem"],
  ["Greedy", "Sorting", "Heap", "Union Find"],
  ["Dynamic Programming"],
  "Order jobs according to the scheduling objective. Keep deadline feasibility as jobs are selected and choose the best feasible placement."
);

guide(
  ["Earliest Deadline First Scheduling"],
  ["Greedy", "Sorting", "Heap"],
  ["Dynamic Programming"],
  "Order jobs according to the scheduling objective. Keep deadline feasibility as jobs are selected and choose the best feasible placement."
);

guide(
  ["Fractional Knapsack", "Maximum Units on a Truck"],
  ["Greedy", "Sorting", "Heap"],
  ["Dynamic Programming"],
  "Take the highest value per unit of capacity first. Respect the available quantity and whether fractions are allowed."
);

guide(
  ["Longest Consecutive Sequence"],
  ["Hashing", "Union Find", "Sorting"],
  ["Two Pointer"],
  "Use a set and start counting only from values with no predecessor. Each consecutive run is then visited once."
);

guide(
  ["Brick Wall (maximum bricks not cut)"],
  ["Hashing", "Prefix Sum"],
  ["Counting"],
  "Count internal brick boundaries by cumulative width. Choose the boundary shared by the most rows and exclude the outer edges."
);

guide(
  ["Count Primes (Sieve of Eratosthenes)"],
  ["Sieve of Eratosthenes", "Brute Force"],
  ["Prime Factorization"],
  "Mark multiples beginning at each prime’s square. The unmarked values from two onward are prime."
);

guide(
  ["Power of Two / Three / Four"],
  ["Bit Manipulation", "Arithmetic", "Recursion"],
  ["XOR"],
  "Repeatedly divide by the base while divisible and check for one. Bit tests apply to base two and require extra conditions for other bases."
);

guide(
  ["Excel Sheet Column Number", "Nth Digit"],
  ["Arithmetic", "Simulation"],
  ["Counting"],
  "Work with positional values or groups of digits. Use integer division and remainders to separate contributions and check the required bounds."
);

guide(
  ["Reverse Integer"],
  ["Arithmetic", "Simulation", "Reversal"],
  ["Counting"],
  "Work with positional values or groups of digits. Use integer division and remainders to separate contributions and check the required bounds."
);

guide(
  ["Palindrome Number"],
  ["Arithmetic", "Simulation", "Two Pointer", "Reversal"],
  ["Counting"],
  "Work with positional values or groups of digits. Use integer division and remainders to separate contributions and check the required bounds."
);

guide(
  ["Factorial Trailing Zeroes"],
  ["Arithmetic", "Simulation", "Prime Factorization"],
  ["Counting"],
  "Work with positional values or groups of digits. Use integer division and remainders to separate contributions and check the required bounds."
);

guide(
  ["Ugly Number"],
  ["Prime Factorization", "Arithmetic", "Dynamic Programming"],
  ["Sieve of Eratosthenes"],
  "Remove all factors of two, three and five from a positive input. The number qualifies precisely when the remainder is one."
);

guide(
  ["Super Power (modular exponentiation)"],
  ["Modular Exponentiation", "Divide and Conquer", "Recursion"],
  ["Arithmetic"],
  "Break the exponent into smaller parts and reduce modulo the given modulus after every multiplication to keep intermediate values bounded."
);

guide(
  ["Single Number", "Single Number III (two unique)"],
  ["XOR", "Bit Manipulation", "Hashing", "Sorting"],
  ["Counting"],
  "XOR cancels equal pairs. For two distinct survivors, separate the values by a bit on which the survivors differ and cancel within each group."
);

guide(
  ["Missing Number"],
  ["XOR", "Bit Manipulation", "Hashing", "Sorting", "Arithmetic"],
  ["Counting"],
  "XOR cancels equal pairs. For two distinct survivors, separate the values by a bit on which the survivors differ and cancel within each group."
);

guide(
  ["Single Number II (bit counting)"],
  ["Bit Manipulation", "Counting", "Hashing"],
  ["XOR"],
  "Examine individual bit positions with masks and shifts. Combine the bit contributions according to the requested count, ordering or carry rule."
);

guide(
  [
    "Number of 1 Bits (Hamming Weight)",
    "Reverse Bits",
    "Sum of Two Integers (without + operator)",
    "UTF-8 Validation",
  ],
  ["Bit Manipulation", "Counting"],
  ["XOR"],
  "Examine individual bit positions with masks and shifts. Combine the bit contributions according to the requested count, ordering or carry rule."
);

guide(
  ["Counting Bits (0 to n)"],
  ["Bit Manipulation", "Counting", "Dynamic Programming"],
  ["XOR"],
  "Examine individual bit positions with masks and shifts. Combine the bit contributions according to the requested count, ordering or carry rule."
);

guide(
  ["Design a Rate Limiter (token bucket)"],
  ["Token Bucket", "Sliding Window", "Queue"],
  ["Counting"],
  "Track consumption over time. A token bucket replenishes capacity at a fixed rate and consumes one token per accepted request."
);

guide(
  ["Design a Phone Directory"],
  ["Hashing", "Queue"],
  ["Traversal", "Counting"],
  "Index each entry by its identifier for direct access. Maintain any required ordering or selection structure alongside the index as entries change."
);

guide(
  [
    "Design Underground System (check-in/check-out)",
    "Insert Delete GetRandom O(1)",
    "Insert Delete GetRandom O(1) — Duplicates Allowed",
    "Design a Log Aggregation System",
    "First Unique Number in Stream",
  ],
  ["Hashing", "Direct Addressing"],
  ["Traversal", "Counting"],
  "Index each entry by its identifier for direct access. Maintain any required ordering or selection structure alongside the index as entries change."
);

guide(
  ["Design an Ordered Stream"],
  ["Hashing", "Simulation"],
  ["Traversal", "Counting"],
  "Index each entry by its identifier for direct access. Maintain any required ordering or selection structure alongside the index as entries change."
);

guide(
  ["Shuffle an Array"],
  ["Fisher-Yates", "Random Sampling"],
  ["Sorting"],
  "For each remaining position, uniformly choose one of the remaining elements and swap it into place. This gives every permutation equal probability."
);

guide(
  ["Random Pick Index (reservoir sampling)"],
  ["Reservoir Sampling", "Random Sampling", "Hashing"],
  ["Traversal"],
  "When the ith eligible item arrives, replace the current sample with probability 1/i. Every eligible item then has equal probability of selection."
);

guide(
  ["Linked List Random Node"],
  ["Reservoir Sampling", "Random Sampling"],
  ["Traversal"],
  "When the ith eligible item arrives, replace the current sample with probability 1/i. Every eligible item then has equal probability of selection."
);

guide(
  ["Time-Based Key-Value Store", "Snapshot Array"],
  ["Binary Search", "Ordered Map"],
  ["Hashing"],
  "Keep changes ordered by time or snapshot ID. Find the last entry at or before the requested version using an upper bound."
);

guide(
  [
    "Exam Room (seat assignment)",
    "Design a Food Rating System",
    "Stock Price Fluctuation (max/min with updates)",
  ],
  ["Heap", "Ordered Map", "Binary Search Tree"],
  ["Hashing", "Sorting"],
  "Order candidates by priority and keep an index for updates. Remove obsolete entries or skip them when they reach the top."
);

guide(
  ["Booking Concert Tickets in Groups"],
  ["Segment Tree", "Square Root Decomposition"],
  ["Binary Search"],
  "Store both total and maximum available seats for each range. Locate the first feasible row or consume successive rows while updating both summaries."
);

guide(
  ["Subrectangle Queries"],
  ["Simulation", "Traversal", "Lazy Updates"],
  ["Segment Tree"],
  "Either write the rectangle directly or record updates and inspect them newest first when a cell is queried."
);
