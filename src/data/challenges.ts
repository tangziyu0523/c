export interface Challenge {
  id: string;
  title: {
    en: string;
    zh: string;
  };
  difficulty: 'easy' | 'medium' | 'hard';
  description: {
    en: string;
    zh: string;
  };
  starterCode: string;
  testCases: { input: string; expectedOutput: string }[];
  validationRules?: {
    requiredPatterns?: string[];
    forbiddenPatterns?: string[];
  };
}

export const challenges: Challenge[] = [
  // ==========================================
  // EASY CHALLENGES (1-10)
  // ==========================================
  {
    id: 'c1',
    title: { en: 'Hello World', zh: '你好，世界' },
    difficulty: 'easy',
    description: {
      en: "Background: The 'Hello, World!' program is a classic tradition in computer programming.\nTask: Write a complete C program that prints exactly \"Hello, World!\" to the console.\nInput: None.\nOutput: The string \"Hello, World!\" followed by a newline (optional but good practice).",
      zh: "背景：'Hello, World!' 程序是计算机编程中的经典传统。\n任务：编写一个完整的 C 程序，在控制台精确输出 \"Hello, World!\"。\n输入：无。\n输出：字符串 \"Hello, World!\"。"
    },
    starterCode: '#include <stdio.h>\n\nint main() {\n    // Your code here\n    return 0;\n}',
    testCases: [{ input: '', expectedOutput: 'Hello, World!' }],
    validationRules: {
      requiredPatterns: ['printf\\s*\\(\\s*"Hello, World!"\\s*\\)']
    }
  },
  {
    id: 'c2',
    title: { en: 'Sum of Two Numbers', zh: '两数之和' },
    difficulty: 'easy',
    description: {
      en: "Background: Basic arithmetic operations are fundamental to programming.\nTask: Implement a function `sum` that takes two integers as arguments and returns their sum.\nInput: Two integers `a` and `b`.\nOutput: An integer representing `a + b`.",
      zh: "背景：基本算术运算是编程的基础。\n任务：实现一个函数 `sum`，接收两个整数作为参数并返回它们的和。\n输入：两个整数 `a` 和 `b`。\n输出：表示 `a + b` 的整数。"
    },
    starterCode: 'int sum(int a, int b) {\n    return 0;\n}',
    testCases: [{ input: '2 3', expectedOutput: '5' }],
    validationRules: {
      requiredPatterns: ['return\\s+a\\s*\\+\\s*b', 'int\\s+sum']
    }
  },
  {
    id: 'c3',
    title: { en: 'Is Even?', zh: '偶数判断' },
    difficulty: 'easy',
    description: {
      en: "Background: Modulo operator (%) is commonly used to check divisibility.\nTask: Write a function `isEven` that returns 1 if the given integer `n` is even, and 0 if it is odd.\nInput: An integer `n`.\nOutput: 1 (true) or 0 (false).",
      zh: "背景：取模运算符 (%) 常用于检查整除性。\n任务：编写一个函数 `isEven`，如果给定的整数 `n` 是偶数则返回 1，奇数则返回 0。\n输入：一个整数 `n`。\n输出：1 (真) 或 0 (假)。"
    },
    starterCode: 'int isEven(int n) {\n    return 0;\n}',
    testCases: [{ input: '4', expectedOutput: '1' }],
    validationRules: {
      requiredPatterns: ['n\\s*%\\s*2', '==\\s*0']
    }
  },
  {
    id: 'c4',
    title: { en: 'Find Maximum', zh: '寻找最大值' },
    difficulty: 'easy',
    description: {
      en: "Background: Conditional logic allows programs to make decisions based on data.\nTask: Implement a function `max` that returns the largest of three given integers.\nInput: Three integers `a`, `b`, and `c`.\nOutput: The largest integer among the three.",
      zh: "背景：条件逻辑允许程序根据数据做出决策。\n任务：实现一个函数 `max`，返回三个给定整数中的最大值。\n输入：三个整数 `a`, `b`, `c`。\n输出：三个数中的最大整数。"
    },
    starterCode: 'int max(int a, int b, int c) {\n    return 0;\n}',
    testCases: [{ input: '1 5 2', expectedOutput: '5' }],
    validationRules: {
      requiredPatterns: ['if', '>']
    }
  },
  {
    id: 'c5',
    title: { en: 'Struct Basics', zh: '结构体基础' },
    difficulty: 'easy',
    description: {
      en: "Background: Structs allow grouping related data into a single unit.\nTask: Define a struct named `Point` with integer members `x` and `y`. In `main`, create a `Point` variable initialized to (1, 2) and print it.\nInput: None.\nOutput: \"1, 2\".",
      zh: "背景：结构体允许将相关数据分组为一个单元。\n任务：定义一个名为 `Point` 的结构体，包含整数成员 `x` 和 `y`。在 `main` 函数中，创建一个初始化为 (1, 2) 的 `Point` 变量并打印它。\n输入：无。\n输出：\"1, 2\"。"
    },
    starterCode: 'struct Point {\n    int x;\n    int y;\n};\n\nint main() {\n    return 0;\n}',
    testCases: [{ input: '', expectedOutput: '1, 2' }],
    validationRules: {
      requiredPatterns: ['struct\\s+Point', '\\.x\\s*=', '\\.y\\s*=']
    }
  },
  {
    id: 'c6',
    title: { en: 'Pointer Swap', zh: '指针交换' },
    difficulty: 'easy',
    description: {
      en: "Background: Pointers allow functions to modify variables in the caller's scope.\nTask: Implement a function `swap` that takes two integer pointers and swaps the values they point to.\nInput: Two integer pointers `a` and `b`.\nOutput: The values at the memory addresses should be swapped.",
      zh: "背景：指针允许函数修改调用者作用域中的变量。\n任务：实现一个函数 `swap`，接收两个整数指针并交换它们指向的值。\n输入：两个整数指针 `a` 和 `b`。\n输出：内存地址处的值应当被交换。"
    },
    starterCode: 'void swap(int *a, int *b) {\n}',
    testCases: [{ input: '10 20', expectedOutput: '20 10' }],
    validationRules: {
      requiredPatterns: ['\\*a', '\\*b', 'int\\s+temp', 'temp\\s*=']
    }
  },
  {
    id: 'c7',
    title: { en: 'Array Sum', zh: '数组求和' },
    difficulty: 'easy',
    description: {
      en: "Background: Arrays allow storing multiple values of the same type.\nTask: Write a function `arraySum` that calculates the sum of all elements in an integer array.\nInput: An integer array `arr` and its size `size`.\nOutput: The sum of all elements.",
      zh: "背景：数组允许存储多个相同类型的值。\n任务：编写一个函数 `arraySum`，计算整数数组中所有元素的和。\n输入：整数数组 `arr` 和它的大小 `size`。\n输出：所有元素的和。"
    },
    starterCode: 'int arraySum(int arr[], int size) {\n    return 0;\n}',
    testCases: [{ input: '1 2 3 4 5', expectedOutput: '15' }],
    validationRules: {
      requiredPatterns: ['for\\s*\\(', '\\+=', 'arr\\[']
    }
  },
  {
    id: 'c8',
    title: { en: 'String Length', zh: '字符串长度' },
    difficulty: 'easy',
    description: {
      en: "Background: Strings in C are null-terminated character arrays.\nTask: Implement a function `myStrlen` that returns the length of a string without using the standard library `strlen`.\nInput: A character pointer `str`.\nOutput: The number of characters before the null terminator.",
      zh: "背景：C 语言中的字符串是以空字符结尾的字符数组。\n任务：实现一个函数 `myStrlen`，返回字符串的长度，不得使用标准库 `strlen`。\n输入：字符指针 `str`。\n输出：空终止符之前的字符数。"
    },
    starterCode: 'int myStrlen(char *str) {\n    return 0;\n}',
    testCases: [{ input: 'hello', expectedOutput: '5' }],
    validationRules: {
      requiredPatterns: ['while', '\\*str', '\\+\\+']
    }
  },
  {
    id: 'c9',
    title: { en: 'Factorial', zh: '阶乘计算' },
    difficulty: 'easy',
    description: {
      en: "Background: Factorial (n!) is the product of all positive integers less than or equal to n.\nTask: Implement a function `factorial` that calculates n!.\nInput: A non-negative integer `n`.\nOutput: The factorial of n.",
      zh: "背景：阶乘 (n!) 是所有小于或等于 n 的正整数的乘积。\n任务：实现一个函数 `factorial` 计算 n!。\n输入：非负整数 `n`。\n输出：n 的阶乘。"
    },
    starterCode: 'int factorial(int n) {\n    return 0;\n}',
    testCases: [{ input: '5', expectedOutput: '120' }],
    validationRules: {
      requiredPatterns: ['if\\s*\\(n\\s*<=\\s*1\\)', 'return\\s+1']
    }
  },
  {
    id: 'c10',
    title: { en: 'Struct Size', zh: '结构体大小' },
    difficulty: 'easy',
    description: {
      en: "Background: Understanding memory layout and padding is crucial for low-level programming.\nTask: Use the `sizeof` operator to print the size of `struct Data` containing one `int` and one `char`.\nInput: None.\nOutput: The size in bytes (typically 8 on 64-bit systems due to alignment).",
      zh: "背景：理解内存布局和填充对于底层编程至关重要。\n任务：使用 `sizeof` 运算符打印包含一个 `int` 和一个 `char` 的 `struct Data` 的大小。\n输入：无。\n输出：字节大小（由于对齐，64位系统上通常为8）。"
    },
    starterCode: 'struct Data { int i; char c; };\n\nint main() {\n    return 0;\n}',
    testCases: [{ input: '', expectedOutput: '8' }],
    validationRules: {
      requiredPatterns: ['sizeof\\s*\\(struct\\s+Data\\)']
    }
  },

  // ==========================================
  // MEDIUM CHALLENGES (11-20)
  // ==========================================
  {
    id: 'c11',
    title: { en: 'Linked List: Create Node', zh: '链表：创建节点' },
    difficulty: 'medium',
    description: {
      en: "Background: Dynamic memory allocation is essential for creating flexible data structures like linked lists.\nTask: Write a function `createNode` that allocates memory for a new `Node`, sets its data to `d`, and its next pointer to `NULL`.\nInput: An integer `d`.\nOutput: A pointer to the newly created `Node`.",
      zh: "背景：动态内存分配对于创建像链表这样灵活的数据结构至关重要。\n任务：编写一个函数 `createNode`，为新 `Node` 分配内存，将其数据设为 `d`，next 指针设为 `NULL`。\n输入：一个整数 `d`。\n输出：指向新创建 `Node` 的指针。"
    },
    starterCode: 'struct Node* createNode(int d) {\n    return NULL;\n}',
    testCases: [{ input: '10', expectedOutput: '10' }],
    validationRules: {
      requiredPatterns: ['malloc', 'sizeof\\(struct\\s+Node\\)', '->data\\s*=\\s*d', '->next\\s*=\\s*NULL']
    }
  },
  {
    id: 'c12',
    title: { en: 'Linked List: Print', zh: '链表：打印' },
    difficulty: 'medium',
    description: {
      en: "Background: Traversing a linked list involves following pointers from one node to the next.\nTask: Implement `printList` to iterate through the list and print each node's data separated by spaces.\nInput: The head pointer of the list.\nOutput: Space-separated integers (e.g., \"1 2 3\").",
      zh: "背景：遍历链表涉及从一个节点沿着指针到下一个节点。\n任务：实现 `printList` 遍历链表并打印每个节点的数据，用空格分隔。\n输入：链表的头指针。\n输出：空格分隔的整数（例如 \"1 2 3\"）。"
    },
    starterCode: 'void printList(struct Node* head) {\n}',
    testCases: [{ input: '1->2->3', expectedOutput: '1 2 3' }],
    validationRules: {
      requiredPatterns: ['while', '->next', 'printf']
    }
  },
  {
    id: 'c13',
    title: { en: 'Reverse String', zh: '反转字符串' },
    difficulty: 'medium',
    description: {
      en: "Background: In-place algorithms minimize memory usage.\nTask: Write a function `reverseString` to reverse a string in-place using two pointers (start and end).\nInput: A mutable character string `str`.\nOutput: The string should be modified to be the reverse of the original.",
      zh: "背景：原地算法可最大限度地减少内存使用。\n任务：编写一个函数 `reverseString`，使用两个指针（起点和终点）原地反转字符串。\n输入：可变字符串 `str`。\n输出：字符串应被修改为原始字符串的倒序。"
    },
    starterCode: 'void reverseString(char* str) {\n}',
    testCases: [{ input: 'hello', expectedOutput: 'olleh' }],
    validationRules: {
      requiredPatterns: ['strlen', 'while', 'temp']
    }
  },
  {
    id: 'c14',
    title: { en: 'Struct Array Sort', zh: '结构体数组排序' },
    difficulty: 'medium',
    description: {
      en: "Background: Sorting complex data requires comparing specific fields.\nTask: Sort an array of `Student` structs based on their `grade` field in descending order (highest grade first).\nInput: An array of `Student` and its size.\nOutput: The array should be sorted in-place.",
      zh: "背景：排序复杂数据需要比较特定字段。\n任务：根据 `grade` 字段按降序（最高分在前）对 `Student` 结构体数组进行排序。\n输入：`Student` 数组及其大小。\n输出：数组应被原地排序。"
    },
    starterCode: 'void sortStudents(struct Student arr[], int n) {\n}',
    testCases: [{ input: 'Alice:80, Bob:90', expectedOutput: 'Bob, Alice' }],
    validationRules: {
      requiredPatterns: ['for', 'if', 'struct\\s+Student\\s+temp']
    }
  },
  {
    id: 'c15',
    title: { en: 'Linked List: Delete', zh: '链表：删除节点' },
    difficulty: 'medium',
    description: {
      en: "Background: Deleting a node requires adjusting the previous node's pointer and freeing memory.\nTask: Implement `deleteNode` to remove the first occurrence of `key` from the list. Handle the case where the head itself needs to be deleted.\nInput: A pointer to the head pointer (`struct Node** head`) and the `key` to delete.\nOutput: The list with the node removed.",
      zh: "背景：删除节点需要调整前一个节点的指针并释放内存。\n任务：实现 `deleteNode` 以从列表中移除第一次出现的 `key`。处理头节点本身需要被删除的情况。\n输入：指向头指针的指针 (`struct Node** head`) 和要删除的 `key`。\n输出：移除了节点的链表。"
    },
    starterCode: 'void deleteNode(struct Node** head, int key) {\n}',
    testCases: [{ input: '1->2->3, del 2', expectedOutput: '1 3' }],
    validationRules: {
      requiredPatterns: ['free', '->next']
    }
  },
  {
    id: 'c16',
    title: { en: 'Palindrome Check', zh: '回文检查' },
    difficulty: 'medium',
    description: {
      en: "Background: A palindrome reads the same forwards and backwards.\nTask: Check if a given string is a palindrome. Return 1 if true, 0 if false.\nInput: A string `str`.\nOutput: 1 or 0.",
      zh: "背景：回文正读和反读都一样。\n任务：检查给定字符串是否为回文。如果是返回 1，否则返回 0。\n输入：字符串 `str`。\n输出：1 或 0。"
    },
    starterCode: 'int isPalindrome(char* str) {\n    return 0;\n}',
    testCases: [{ input: 'racecar', expectedOutput: '1' }],
    validationRules: {
      requiredPatterns: ['strlen', 'while']
    }
  },
  {
    id: 'c17',
    title: { en: 'Dynamic Array', zh: '动态数组' },
    difficulty: 'medium',
    description: {
      en: "Background: `realloc` allows changing the size of an allocated memory block.\nTask: Implement `resizeArray` to resize a dynamic integer array from `oldSize` to `newSize` using `realloc`. Return the new pointer.\nInput: Pointer `arr`, integers `oldSize` and `newSize`.\nOutput: Pointer to the resized memory.",
      zh: "背景：`realloc` 允许更改已分配内存块的大小。\n任务：实现 `resizeArray`，使用 `realloc` 将动态整数数组的大小从 `oldSize` 调整为 `newSize`。返回新指针。\n输入：指针 `arr`，整数 `oldSize` 和 `newSize`。\n输出：指向调整后内存的指针。"
    },
    starterCode: 'int* resizeArray(int* arr, int oldSize, int newSize) {\n    return NULL;\n}',
    testCases: [{ input: 'size 2->4', expectedOutput: 'success' }],
    validationRules: {
      requiredPatterns: ['realloc']
    }
  },
  {
    id: 'c18',
    title: { en: 'Find Middle Node', zh: '寻找中间节点' },
    difficulty: 'medium',
    description: {
      en: "Background: The \"Runner Technique\" (Fast & Slow Pointers) is efficient for finding the midpoint.\nTask: Find the middle node of a linked list in a single pass. If there are two middle nodes, return the second one.\nInput: Head of the linked list.\nOutput: Pointer to the middle node.",
      zh: "背景：\"快慢指针\"技巧对于寻找中点非常高效。\n任务：一次遍历找到链表的中间节点。如果有两个中间节点，返回第二个。\n输入：链表头节点。\n输出：指向中间节点的指针。"
    },
    starterCode: 'struct Node* findMiddle(struct Node* head) {\n    return NULL;\n}',
    testCases: [{ input: '1->2->3->4->5', expectedOutput: '3' }],
    validationRules: {
      requiredPatterns: ['slow', 'fast', '->next->next']
    }
  },
  {
    id: 'c19',
    title: { en: 'Matrix Transpose', zh: '矩阵转置' },
    difficulty: 'medium',
    description: {
      en: "Background: Transposing a matrix involves swapping rows and columns.\nTask: Write a function to transpose a 3x3 integer matrix in-place.\nInput: A 3x3 integer array `mat`.\nOutput: The matrix should be modified to be its transpose.",
      zh: "背景：矩阵转置涉及交换行和列。\n任务：编写一个函数原地转置 3x3 整数矩阵。\n输入：3x3 整数数组 `mat`。\n输出：矩阵应被修改为其转置矩阵。"
    },
    starterCode: 'void transpose(int mat[3][3]) {\n}',
    testCases: [{ input: '[[1,2,3]...]', expectedOutput: '[[1,4,7]...]' }],
    validationRules: {
      requiredPatterns: ['for', 'for', 'mat\\[']
    }
  },
  {
    id: 'c20',
    title: { en: 'Binary Search', zh: '二分查找' },
    difficulty: 'medium',
    description: {
      en: "Background: Binary search is an O(log n) algorithm for finding an element in a sorted array.\nTask: Implement binary search. Return the index of `x` if found, otherwise -1.\nInput: Sorted array `arr`, range `l` to `r`, value `x`.\nOutput: Index of `x` or -1.",
      zh: "背景：二分查找是一种在排序数组中查找元素的 O(log n) 算法。\n任务：实现二分查找。如果找到 `x` 返回其索引，否则返回 -1。\n输入：排序数组 `arr`，范围 `l` 到 `r`，值 `x`。\n输出：`x` 的索引或 -1。"
    },
    starterCode: 'int binarySearch(int arr[], int l, int r, int x) {\n    return -1;\n}',
    testCases: [{ input: '1 2 3 4 5, find 4', expectedOutput: '3' }],
    validationRules: {
      requiredPatterns: ['mid', '<', '>']
    }
  },

  // ==========================================
  // HARD CHALLENGES (21-30)
  // ==========================================
  {
    id: 'c21',
    title: { en: 'Reverse Linked List', zh: '反转链表' },
    difficulty: 'hard',
    description: {
      en: "Background: Reversing a linked list is a common interview question that tests pointer manipulation.\nTask: Reverse a singly linked list iteratively or recursively.\nInput: Head of the list.\nOutput: New head of the reversed list.",
      zh: "背景：反转链表是一个常见的面试题，考察指针操作。\n任务：迭代或递归地反转单链表。\n输入：链表头节点。\n输出：反转后链表的新头节点。"
    },
    starterCode: 'struct Node* reverseList(struct Node* head) {\n    return NULL;\n}',
    testCases: [{ input: '1->2->3', expectedOutput: '3->2->1' }],
    validationRules: {
      requiredPatterns: ['prev', 'current', 'next']
    }
  },
  {
    id: 'c22',
    title: { en: 'Detect Cycle', zh: '环检测' },
    difficulty: 'hard',
    description: {
      en: "Background: Floyd's Cycle-Finding Algorithm (Tortoise and Hare) allows detecting cycles with O(1) space.\nTask: Detect if a linked list has a cycle. Return 1 if yes, 0 if no.\nInput: Head of the list.\nOutput: 1 (Cycle) or 0 (No Cycle).",
      zh: "背景：Floyd 判圈算法（龟兔赛跑算法）允许以 O(1) 空间检测环。\n任务：检测链表是否有环。有则返回 1，无则返回 0。\n输入：链表头节点。\n输出：1 (有环) 或 0 (无环)。"
    },
    starterCode: 'int hasCycle(struct Node* head) {\n    return 0;\n}',
    testCases: [{ input: '1->2->3->1', expectedOutput: '1' }],
    validationRules: {
      requiredPatterns: ['slow', 'fast', '==']
    }
  },
  {
    id: 'c23',
    title: { en: 'Merge Sorted Lists', zh: '合并有序链表' },
    difficulty: 'hard',
    description: {
      en: "Background: Merging is a key step in Merge Sort.\nTask: Merge two sorted linked lists into one sorted linked list.\nInput: Heads of two sorted lists `l1` and `l2`.\nOutput: Head of the merged sorted list.",
      zh: "背景：合并是归并排序中的关键步骤。\n任务：将两个有序链表合并为一个有序链表。\n输入：两个有序链表的头节点 `l1` 和 `l2`。\n输出：合并后有序链表的头节点。"
    },
    starterCode: 'struct Node* mergeLists(struct Node* l1, struct Node* l2) {\n    return NULL;\n}',
    testCases: [{ input: '1->3, 2->4', expectedOutput: '1->2->3->4' }],
    validationRules: {
      requiredPatterns: ['if', '->next']
    }
  },
  {
    id: 'c24',
    title: { en: 'Generic Stack', zh: '泛型栈' },
    difficulty: 'hard',
    description: {
      en: "Background: `void*` allows creating data structures that can hold any type.\nTask: Implement a stack using `void*` pointers. Implement `push` and `pop`.\nInput: Mixed data types.\nOutput: Last-In-First-Out (LIFO) order.",
      zh: "背景：`void*` 允许创建可以容纳任何类型的数据结构。\n任务：使用 `void*` 指针实现一个栈。实现 `push` 和 `pop`。\n输入：混合数据类型。\n输出：后进先出 (LIFO) 顺序。"
    },
    starterCode: 'struct Stack {\n    void** items;\n    int top;\n};\n',
    testCases: [{ input: 'push int, push char', expectedOutput: 'pop char, pop int' }]
  },
  {
    id: 'c25',
    title: { en: 'Doubly Linked List', zh: '双向链表' },
    difficulty: 'hard',
    description: {
      en: "Background: Doubly linked lists allow traversal in both directions.\nTask: Implement `insert` and `delete` for a doubly linked list.\nInput: Operations.\nOutput: Modified list.",
      zh: "背景：双向链表允许双向遍历。\n任务：实现双向链表的 `insert` 和 `delete`。\n输入：操作。\n输出：修改后的链表。"
    },
    starterCode: 'struct DNode { int data; struct DNode *prev, *next; };',
    testCases: [{ input: 'insert 5', expectedOutput: '5 <->' }]
  },
  {
    id: 'c26',
    title: { en: 'LRU Cache', zh: 'LRU 缓存' },
    difficulty: 'hard',
    description: {
      en: "Background: Least Recently Used (LRU) is a common cache replacement policy.\nTask: Simulate an LRU cache mechanism using a combination of a hash map (simulated) and a doubly linked list.\nInput: Page accesses.\nOutput: Cache state.",
      zh: "背景：最近最少使用 (LRU) 是一种常见的缓存替换策略。\n任务：结合哈希表（模拟）和双向链表模拟 LRU 缓存机制。\n输入：页面访问。\n输出：缓存状态。"
    },
    starterCode: 'void accessPage(int pageNumber) {\n}',
    testCases: [{ input: '1 2 3 1 4', expectedOutput: 'cache state' }]
  },
  {
    id: 'c27',
    title: { en: 'Binary Tree to List', zh: '二叉树转链表' },
    difficulty: 'hard',
    description: {
      en: "Background: Flattening a tree linearizes its structure.\nTask: Flatten a binary tree into a linked list in-place (following Pre-order traversal).\nInput: Root of a binary tree.\nOutput: The tree modified into a linked list (right pointers act as next).",
      zh: "背景：展平树会将其结构线性化。\n任务：原地将二叉树展平为链表（遵循前序遍历）。\n输入：二叉树的根节点。\n输出：修改为链表的树（右指针作为 next）。"
    },
    starterCode: 'void flatten(struct TreeNode* root) {\n}',
    testCases: [{ input: 'tree', expectedOutput: 'list' }]
  },
  {
    id: 'c28',
    title: { en: 'Memory Allocator', zh: '内存分配器' },
    difficulty: 'hard',
    description: {
      en: "Background: Implementing `malloc` helps understand heap management.\nTask: Implement a simple `myMalloc` and `myFree` using a free list strategy.\nInput: Allocation requests.\nOutput: Pointers to allocated memory.",
      zh: "背景：实现 `malloc` 有助于理解堆管理。\n任务：使用空闲链表策略实现简单的 `myMalloc` 和 `myFree`。\n输入：分配请求。\n输出：指向已分配内存的指针。"
    },
    starterCode: 'void* myMalloc(size_t size) {\n    return NULL;\n}',
    testCases: [{ input: 'malloc(10)', expectedOutput: 'pointer' }]
  },
  {
    id: 'c29',
    title: { en: 'Sparse Matrix', zh: '稀疏矩阵' },
    difficulty: 'hard',
    description: {
      en: "Background: Sparse matrices have mostly zero values. Storing them efficiently saves space.\nTask: Represent a sparse matrix using a linked list where each node stores row, col, and value.\nInput: A matrix with many zeros.\nOutput: Linked list representation.",
      zh: "背景：稀疏矩阵的大部分值为零。高效存储它们可以节省空间。\n任务：使用链表表示稀疏矩阵，每个节点存储行、列和值。\n输入：包含许多零的矩阵。\n输出：链表表示。"
    },
    starterCode: 'struct Element { int row, col, val; struct Element* next; };',
    testCases: [{ input: 'matrix', expectedOutput: 'list rep' }]
  },
  {
    id: 'c30',
    title: { en: 'Josephus Problem', zh: '约瑟夫问题' },
    difficulty: 'hard',
    description: {
      en: "Background: The Josephus problem is a theoretical counting-out puzzle.\nTask: Solve the Josephus problem for `n` people and step `k` using a circular linked list. Return the position of the survivor.\nInput: Integers `n` and `k`.\nOutput: Survivor's position (1-based).",
      zh: "背景：约瑟夫问题是一个理论性的计数谜题。\n任务：使用循环链表解决 `n` 个人和步长 `k` 的约瑟夫问题。返回幸存者的位置。\n输入：整数 `n` 和 `k`。\n输出：幸存者的位置（从 1 开始）。"
    },
    starterCode: 'int josephus(int n, int k) {\n    return 0;\n}',
    testCases: [{ input: 'n=5, k=2', expectedOutput: '3' }],
    validationRules: {
      requiredPatterns: ['%']
    }
  }
];
