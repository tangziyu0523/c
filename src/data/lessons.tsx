import React from 'react';
import { PracticeMode } from '@/components/learning/PracticePanel';

export interface LessonContent {
  id: string;
  moduleId: string;
  title: {
    en: string;
    zh: string;
  };
  objectives: {
    en: string[];
    zh: string[];
  };
  introduction: {
    en: string;
    zh: string;
  };
  explanation: {
    en: React.ReactNode;
    zh: React.ReactNode;
  };
  practiceLevels: {
    mode: PracticeMode;
    label: {
      en: string;
      zh: string;
    };
    starterCode: string;
    solution: string;
    hints: {
      en: string[];
      zh: string[];
    };
  }[];
}

export const lessonsData: Record<string, LessonContent> = {
  // ==========================================
  // MODULE 1: STRUCTS
  // ==========================================
  'struct-concept': {
    id: 'struct-concept',
    moduleId: 'structs',
    title: {
      en: '1. What is a Struct?',
      zh: '1. 什么是结构体？'
    },
    objectives: {
      en: [
        'Understand the concept of grouping data',
        'Learn the basic syntax of a struct',
        'Differentiate between simple types and structs'
      ],
      zh: [
        '理解数据分组的概念',
        '学习结构体的基本语法',
        '区分简单类型和结构体'
      ]
    },
    introduction: {
      en: 'Imagine you have a student. A student has a name, an age, and a GPA. Instead of creating three separate variables, wouldn\'t it be nice to put them all in one "folder"? That folder is a Struct.',
      zh: '想象你有一个学生。学生有名字、年龄和GPA。与其创建三个独立的变量，不如把它们都放在一个"文件夹"里？这个文件夹就是结构体。'
    },
    explanation: {
      en: (
        <div className="space-y-4">
          <p>In C, a <code>struct</code> (short for structure) is a user-defined data type that allows you to combine data items of different kinds.</p>
          <p>Think of it like a <strong>form</strong> or a <strong>record</strong>.</p>
        </div>
      ),
      zh: (
        <div className="space-y-4">
          <p>在C语言中，<code>struct</code>（结构体的缩写）是一种用户自定义的数据类型，允许你组合不同类型的数据项。</p>
          <p>可以把它想象成一张<strong>表单</strong>或一条<strong>记录</strong>。</p>
        </div>
      )
    },
    practiceLevels: [
      {
        mode: 'fill-blank',
        label: {
          en: 'Level 1: Fill Blanks',
          zh: '第一关：填空'
        },
        starterCode: `
#include <stdio.h>

// Define a struct named 'Book'
______ Book {
    char title[50];
    int pages;
    float price;
};

int main() {
    return 0;
}
        `,
        solution: 'struct',
        hints: {
          en: ['The keyword starts with "s"', 'It is the short form of "structure"', 'Reference Answer: struct'],
          zh: ['关键字以 "s" 开头', '它是 "structure" 的缩写', '参考答案：struct']
        }
      },
      {
        mode: 'completion',
        label: {
          en: 'Level 2: Completion',
          zh: '第二关：补全'
        },
        starterCode: `
#include <stdio.h>

struct Point {
    int x;
    int y;
};

int main() {
    // Declare a variable 'p1' of type 'struct Point'
    ______ ______ p1;
    
    // Initialize x to 10
    p1.x = 10;
    
    return 0;
}
        `,
        solution: 'struct Point p1',
        hints: {
          en: ['You need to use the full type name "struct Point"', 'Followed by the variable name', 'Reference Answer: struct Point p1'],
          zh: ['你需要使用完整的类型名称 "struct Point"', '后面跟着变量名', '参考答案：struct Point p1']
        }
      },
      {
        mode: 'scratch',
        label: {
          en: 'Level 3: From Scratch',
          zh: '第三关：从零开始'
        },
        starterCode: `
#include <stdio.h>

// TODO: Define a struct named 'Person' with 'age' (int) and 'height' (float)

int main() {
    // TODO: Create a Person variable and print their age
    return 0;
}
        `,
        solution: 'struct Person',
        hints: {
          en: ['Start with "struct Person {"', 'Don\'t forget the semicolon at the end of the struct definition!', 'Reference Answer: struct Person { int age; float height; };'],
          zh: ['以 "struct Person {" 开始', '别忘了结构体定义末尾的分号！', '参考答案：struct Person { int age; float height; };']
        }
      }
    ]
  },

  'struct-decl': {
    id: 'struct-decl',
    moduleId: 'structs',
    title: {
      en: '2. Declaration & Definition',
      zh: '2. 声明与定义'
    },
    objectives: {
      en: ['Learn how to define a struct type', 'Learn how to declare struct variables', 'Understand the difference between type and instance'],
      zh: ['学习如何定义结构体类型', '学习如何声明结构体变量', '理解类型和实例的区别']
    },
    introduction: {
      en: 'Defining a struct is like creating a blueprint for a house. Declaring a struct variable is like actually building the house based on that blueprint.',
      zh: '定义结构体就像是绘制房屋的设计图。声明结构体变量就像是根据设计图实际建造房屋。'
    },
    explanation: {
      en: (
        <div className="space-y-4">
          <p>There are two steps to using a struct:</p>
          <ol className="list-decimal pl-5">
            <li><strong>Definition</strong>: Describes what the struct looks like.</li>
            <li><strong>Declaration</strong>: Creates an actual variable in memory.</li>
          </ol>
          <pre className="bg-gray-100 p-2 rounded">
            {`struct Student {
    char name[50];
    int age;
}; // Don't forget this semicolon!

int main() {
    struct Student s1; // Variable declaration
    return 0;
}`}
          </pre>
        </div>
      ),
      zh: (
        <div className="space-y-4">
          <p>使用结构体有两个步骤：</p>
          <ol className="list-decimal pl-5">
            <li><strong>定义</strong>：描述结构体长什么样。</li>
            <li><strong>声明</strong>：在内存中创建实际的变量。</li>
          </ol>
          <pre className="bg-gray-100 p-2 rounded">
            {`struct Student {
    char name[50];
    int age;
}; // 别忘了这个分号！

int main() {
    struct Student s1; // 变量声明
    return 0;
}`}
          </pre>
        </div>
      )
    },
    practiceLevels: [
      {
        mode: 'fill-blank',
        label: { en: 'Level 1: Syntax Check', zh: '第一关：语法检查' },
        starterCode: `
struct Car {
    int speed;
    int fuel;
}______

int main() {
    return 0;
}
        `,
        solution: ';',
        hints: { en: ['What comes after the closing brace?', 'It is a punctuation mark', 'Reference Answer: ;'], zh: ['右大括号后面应该是什么？', '是一个标点符号', '参考答案：;'] }
      },
      {
        mode: 'completion',
        label: { en: 'Level 2: Variable Creation', zh: '第二关：创建变量' },
        starterCode: `
struct Dog {
    int age;
};

int main() {
    // Create a Dog named 'buddy'
    ______ ______ buddy;
    return 0;
}
        `,
        solution: 'struct Dog',
        hints: { en: ['Type name is "struct Dog"', 'Reference Answer: struct Dog buddy'], zh: ['类型名称是 "struct Dog"', '参考答案：struct Dog buddy'] }
      },
      {
        mode: 'scratch',
        label: { en: 'Level 3: Full Definition', zh: '第三关：完整定义' },
        starterCode: `
// TODO: Define a struct 'Box' with width and height (ints)
// Then create a variable 'b1' in main

int main() {
    return 0;
}
        `,
        solution: 'struct Box',
        hints: { en: ['Define struct Box first', 'Then use "struct Box b1;" inside main', 'Reference Answer: struct Box { int width; int height; }; ... struct Box b1;'], zh: ['首先定义 struct Box', '然后在 main 中使用 "struct Box b1;"', '参考答案：struct Box { int width; int height; }; ... struct Box b1;'] }
      }
    ]
  },

  'struct-access': {
    id: 'struct-access',
    moduleId: 'structs',
    title: {
      en: '3. Member Access',
      zh: '3. 成员访问'
    },
    objectives: {
      en: ['Learn to use the dot operator (.)', 'Read and write struct members', 'Understand member scope'],
      zh: ['学会使用点运算符 (.)', '读写结构体成员', '理解成员作用域']
    },
    introduction: {
      en: 'Once you have a struct variable, you need to access its insides. We use the dot operator (.) to "open" the folder and look at specific files.',
      zh: '一旦你有了结构体变量，你需要访问它的内部。我们使用点运算符 (.) 来"打开"文件夹并查看特定的文件。'
    },
    explanation: {
      en: (
        <div className="space-y-4">
          <p>Use the dot operator <code>.</code> to access members of a struct variable.</p>
          <pre className="bg-gray-100 p-2 rounded">
            {`struct Point p1;
p1.x = 10;        // Set x to 10
int y_val = p1.y; // Get value of y`}
          </pre>
        </div>
      ),
      zh: (
        <div className="space-y-4">
          <p>使用点运算符 <code>.</code> 来访问结构体变量的成员。</p>
          <pre className="bg-gray-100 p-2 rounded">
            {`struct Point p1;
p1.x = 10;        // 将 x 设为 10
int y_val = p1.y; // 获取 y 的值`}
          </pre>
        </div>
      )
    },
    practiceLevels: [
      {
        mode: 'fill-blank',
        label: { en: 'Level 1: Dot Operator', zh: '第一关：点运算符' },
        starterCode: `
struct Cat {
    int age;
};

int main() {
    struct Cat c1;
    c1______age = 5;
    return 0;
}
        `,
        solution: '.',
        hints: { en: ['Use the dot operator', 'Reference Answer: .'], zh: ['使用点运算符', '参考答案：.'] }
      },
      {
        mode: 'completion',
        label: { en: 'Level 2: Assignment', zh: '第二关：赋值' },
        starterCode: `
#include <stdio.h>
struct Hero {
    int hp;
};

int main() {
    struct Hero h1;
    // Set hp to 100
    ______ = 100;
    return 0;
}
        `,
        solution: 'h1.hp',
        hints: { en: ['Access the hp member of h1', 'Reference Answer: h1.hp'], zh: ['访问 h1 的 hp 成员', '参考答案：h1.hp'] }
      },
      {
        mode: 'scratch',
        label: { en: 'Level 3: Print Members', zh: '第三关：打印成员' },
        starterCode: `
#include <stdio.h>

struct Date {
    int day;
    int month;
    int year;
};

int main() {
    struct Date today;
    today.day = 1;
    today.month = 1;
    today.year = 2024;
    
    // TODO: Print the date in format DD/MM/YYYY
    
    return 0;
}
        `,
        solution: 'printf',
        hints: { en: ['Use printf', 'Format specifiers: %d/%d/%d', 'Reference Answer: printf("%d/%d/%d", today.day, today.month, today.year);'], zh: ['使用 printf', '格式说明符：%d/%d/%d', '参考答案：printf("%d/%d/%d", today.day, today.month, today.year);'] }
      }
    ]
  },

  'struct-func': {
    id: 'struct-func',
    moduleId: 'structs',
    title: {
      en: '4. Structs & Functions',
      zh: '4. 结构体与函数'
    },
    objectives: {
      en: ['Pass structs to functions', 'Return structs from functions', 'Understand pass-by-value'],
      zh: ['将结构体传递给函数', '从函数返回结构体', '理解按值传递']
    },
    introduction: {
      en: 'Structs can be passed to functions just like integers or floats. By default, they are passed by value, meaning a copy is made.',
      zh: '结构体可以像整数或浮点数一样传递给函数。默认情况下，它们是按值传递的，这意味着会创建一个副本。'
    },
    explanation: {
      en: (
        <div className="space-y-4">
          <p>When you pass a struct to a function, the entire struct is copied.</p>
          <pre className="bg-gray-100 p-2 rounded">
            {`void printPoint(struct Point p) {
    printf("%d, %d", p.x, p.y);
}`}
          </pre>
          <p>Changes inside the function do NOT affect the original variable.</p>
        </div>
      ),
      zh: (
        <div className="space-y-4">
          <p>当你将结构体传递给函数时，整个结构体都会被复制。</p>
          <pre className="bg-gray-100 p-2 rounded">
            {`void printPoint(struct Point p) {
    printf("%d, %d", p.x, p.y);
}`}
          </pre>
          <p>函数内部的更改<strong>不会</strong>影响原始变量。</p>
        </div>
      )
    },
    practiceLevels: [
      {
        mode: 'fill-blank',
        label: { en: 'Level 1: Function Argument', zh: '第一关：函数参数' },
        starterCode: `
struct Box { int w; };

void printBox(______ Box b) {
    printf("%d", b.w);
}
        `,
        solution: 'struct',
        hints: { en: ['Type name requires "struct"', 'Reference Answer: struct'], zh: ['类型名称需要 "struct"', '参考答案：struct'] }
      },
      {
        mode: 'completion',
        label: { en: 'Level 2: Returning Struct', zh: '第二关：返回结构体' },
        starterCode: `
struct Point { int x; int y; };

______ createPoint(int x, int y) {
    struct Point p;
    p.x = x;
    p.y = y;
    return p;
}
        `,
        solution: 'struct Point',
        hints: { en: ['Return type must match the struct definition', 'Reference Answer: struct Point'], zh: ['返回类型必须与结构体定义匹配', '参考答案：struct Point'] }
      },
      {
        mode: 'scratch',
        label: { en: 'Level 3: Pass by Value', zh: '第三关：按值传递' },
        starterCode: `
#include <stdio.h>
struct Counter { int count; };

void increment(struct Counter c) {
    c.count++;
}

int main() {
    struct Counter myC;
    myC.count = 0;
    increment(myC);
    // TODO: Print myC.count. What will it be?
    return 0;
}
        `,
        solution: 'printf',
        hints: { en: ['It will still be 0 because of pass-by-value', 'Reference Answer: printf("%d", myC.count); // Output: 0'], zh: ['它仍然是 0，因为是按值传递', '参考答案：printf("%d", myC.count); // 输出: 0'] }
      }
    ]
  },

  'struct-ptr': {
    id: 'struct-ptr',
    moduleId: 'structs',
    title: {
      en: '5. Struct Pointers',
      zh: '5. 结构体指针'
    },
    objectives: {
      en: ['Use pointers to structs', 'Learn the arrow operator (->)', 'Understand pass-by-reference simulation'],
      zh: ['使用指向结构体的指针', '学习箭头运算符 (->)', '理解模拟按引用传递']
    },
    introduction: {
      en: 'Passing large structs by value is slow. Using pointers is faster and allows us to modify the original struct. The arrow operator (->) makes this easy.',
      zh: '按值传递大型结构体很慢。使用指针更快，并且允许我们要修改原始结构体。箭头运算符 (->) 让这一切变得简单。'
    },
    explanation: {
      en: (
        <div className="space-y-4">
          <p>To access members via a pointer, use the arrow operator <code>-&gt;</code>.</p>
          <pre className="bg-gray-100 p-2 rounded">
            {`struct Point p1 = {10, 20};
struct Point* ptr = &p1;

ptr->x = 30; // Same as (*ptr).x = 30;`}
          </pre>
        </div>
      ),
      zh: (
        <div className="space-y-4">
          <p>要通过指针访问成员，请使用箭头运算符 <code>-&gt;</code>。</p>
          <pre className="bg-gray-100 p-2 rounded">
            {`struct Point p1 = {10, 20};
struct Point* ptr = &p1;

ptr->x = 30; // 等同于 (*ptr).x = 30;`}
          </pre>
        </div>
      )
    },
    practiceLevels: [
      {
        mode: 'fill-blank',
        label: { en: 'Level 1: Arrow Operator', zh: '第一关：箭头运算符' },
        starterCode: `
struct Node { int data; };
struct Node n;
struct Node* p = &n;

p______data = 5;
        `,
        solution: '->',
        hints: { en: ['Use the arrow operator', 'Reference Answer: ->'], zh: ['使用箭头运算符', '参考答案：->'] }
      },
      {
        mode: 'completion',
        label: { en: 'Level 2: Pointer Declaration', zh: '第二关：指针声明' },
        starterCode: `
struct Item { float price; };
struct Item myItem;

// Create a pointer 'ptr' pointing to myItem
______ ______ ptr = &myItem;
        `,
        solution: 'struct Item*',
        hints: { en: ['Type is struct Item*', 'Reference Answer: struct Item*'], zh: ['类型是 struct Item*', '参考答案：struct Item*'] }
      },
      {
        mode: 'scratch',
        label: { en: 'Level 3: Modify via Pointer', zh: '第三关：通过指针修改' },
        starterCode: `
#include <stdio.h>
struct Score { int val; };

// TODO: Write a function 'addFive' that takes a POINTER to Score and adds 5 to val

int main() {
    struct Score s;
    s.val = 10;
    // TODO: Call addFive
    return 0;
}
        `,
        solution: 'addFive',
        hints: { en: ['Function signature: void addFive(struct Score* s)', 'Inside: s->val += 5', 'Call: addFive(&s)', 'Reference Answer: void addFive(struct Score* s) { s->val += 5; } ... addFive(&s);'], zh: ['函数签名：void addFive(struct Score* s)', '内部：s->val += 5', '调用：addFive(&s)', '参考答案：void addFive(struct Score* s) { s->val += 5; } ... addFive(&s);'] }
      }
    ]
  },

  'struct-nest': {
    id: 'struct-nest',
    moduleId: 'structs',
    title: {
      en: '6. Arrays & Nesting',
      zh: '6. 数组与嵌套'
    },
    objectives: {
      en: ['Create arrays of structs', 'Nest structs within structs', 'Manage complex data structures'],
      zh: ['创建结构体数组', '在结构体中嵌套结构体', '管理复杂数据结构']
    },
    introduction: {
      en: 'Structs can contain other structs, and we can make arrays of structs. This allows us to model complex real-world data like a "Classroom" of "Students".',
      zh: '结构体可以包含其他结构体，我们也可以创建结构体数组。这允许我们模拟复杂的现实世界数据，比如"学生"的"班级"。'
    },
    explanation: {
      en: (
        <div className="space-y-4">
          <p><strong>Array of Structs:</strong></p>
          <pre className="bg-gray-100 p-2 rounded">{`struct Point points[10];`}</pre>
          <p><strong>Nested Structs:</strong></p>
          <pre className="bg-gray-100 p-2 rounded">
            {`struct Date { int d, m, y; };
struct Student {
    char name[20];
    struct Date birthday; // Nested
};`}
          </pre>
        </div>
      ),
      zh: (
        <div className="space-y-4">
          <p><strong>结构体数组：</strong></p>
          <pre className="bg-gray-100 p-2 rounded">{`struct Point points[10];`}</pre>
          <p><strong>嵌套结构体：</strong></p>
          <pre className="bg-gray-100 p-2 rounded">
            {`struct Date { int d, m, y; };
struct Student {
    char name[20];
    struct Date birthday; // 嵌套
};`}
          </pre>
        </div>
      )
    },
    practiceLevels: [
      {
        mode: 'fill-blank',
        label: { en: 'Level 1: Nested Access', zh: '第一关：嵌套访问' },
        starterCode: `
struct Inner { int x; };
struct Outer { struct Inner in; };
struct Outer out;

// Access x inside out
out.______.x = 10;
        `,
        solution: 'in',
        hints: { en: ['Access the member named "in"', 'Reference Answer: in'], zh: ['访问名为 "in" 的成员', '参考答案：in'] }
      },
      {
        mode: 'completion',
        label: { en: 'Level 2: Array Indexing', zh: '第二关：数组索引' },
        starterCode: `
struct Pixel { int r, g, b; };
struct Pixel screen[100];

// Set red component of first pixel to 255
screen[0].______ = 255;
        `,
        solution: 'r',
        hints: { en: ['Access member r', 'Reference Answer: r'], zh: ['访问成员 r', '参考答案：r'] }
      },
      {
        mode: 'scratch',
        label: { en: 'Level 3: Complex Structure', zh: '第三关：复杂结构' },
        starterCode: `
#include <stdio.h>

// TODO: Define struct 'Address' (city, zip)
// TODO: Define struct 'User' (name, Address addr)

int main() {
    // TODO: Create a User and set city to "NY"
    return 0;
}
        `,
        solution: 'User',
        hints: { en: ['User.addr.city', 'Reference Answer: u.addr.city = "NY";'], zh: ['User.addr.city', '参考答案：u.addr.city = "NY";'] }
      }
    ]
  },

  'struct-typedef': {
    id: 'struct-typedef',
    moduleId: 'structs',
    title: {
      en: '7. Typedef',
      zh: '7. 类型定义'
    },
    objectives: {
      en: ['Understand typedef', 'Simplify struct declarations', 'Create cleaner code'],
      zh: ['理解 typedef', '简化结构体声明', '编写更整洁的代码']
    },
    introduction: {
      en: 'Tired of typing "struct" every time? typedef is here to save the day! It gives a new name to an existing type.',
      zh: '厌倦了每次都打 "struct" 吗？typedef 来拯救你了！它给现有类型起一个新的名字。'
    },
    explanation: {
      en: (
        <div className="space-y-4">
          <p>You can define a struct and give it a shorter name in one go:</p>
          <pre className="bg-gray-100 p-2 rounded">
            {`typedef struct {
    int x;
    int y;
} Point;

Point p1; // No need for 'struct' keyword now!`}
          </pre>
        </div>
      ),
      zh: (
        <div className="space-y-4">
          <p>你可以定义一个结构体并同时给它起一个更短的名字：</p>
          <pre className="bg-gray-100 p-2 rounded">
            {`typedef struct {
    int x;
    int y;
} Point;

Point p1; // 现在不需要 'struct' 关键字了！`}
          </pre>
        </div>
      )
    },
    practiceLevels: [
      {
        mode: 'fill-blank',
        label: { en: 'Level 1: Typedef Syntax', zh: '第一关：Typedef 语法' },
        starterCode: `
typedef struct {
    int id;
} ______; // Name it 'Student'
        `,
        solution: 'Student',
        hints: { en: ['The new name goes at the end', 'Reference Answer: Student'], zh: ['新名字放在最后', '参考答案：Student'] }
      },
      {
        mode: 'completion',
        label: { en: 'Level 2: Using Typedef', zh: '第二关：使用 Typedef' },
        starterCode: `
typedef struct { float weight; } Item;

int main() {
    // Declare variable 'i' of type Item
    ______ i;
    return 0;
}
        `,
        solution: 'Item',
        hints: { en: ['Just use the new name', 'Reference Answer: Item'], zh: ['直接使用新名字', '参考答案：Item'] }
      },
      {
        mode: 'scratch',
        label: { en: 'Level 3: Refactoring', zh: '第三关：重构' },
        starterCode: `
struct Node { int data; };

// TODO: Use typedef to define 'Node_t' so we don't need 'struct'

int main() {
    // Node_t n;
    return 0;
}
        `,
        solution: 'typedef struct',
        hints: { en: ['typedef struct { int data; } Node_t;', 'Reference Answer: typedef struct { int data; } Node_t;'], zh: ['typedef struct { int data; } Node_t;', '参考答案：typedef struct { int data; } Node_t;'] }
      }
    ]
  },

  // ==========================================
  // MODULE 2: LINKED LISTS
  // ==========================================
  'll-concept': {
    id: 'll-concept',
    moduleId: 'linked-list',
    title: {
      en: '1. Basic Concepts',
      zh: '1. 基础概念'
    },
    objectives: {
      en: [
        'Understand why we need Linked Lists',
        'Compare Arrays vs Linked Lists',
        'Learn the structure of a Node'
      ],
      zh: [
        '理解为什么需要链表',
        '比较数组和链表',
        '学习节点的结构'
      ]
    },
    introduction: {
      en: 'Arrays are like a rigid row of lockers. Linked Lists are like a treasure hunt where each clue leads to the next.',
      zh: '数组就像一排固定的储物柜。链表就像寻宝游戏，每一条线索都指向下一条。'
    },
    explanation: {
      en: (
        <div className="space-y-4">
          <p>A Linked List is a linear data structure where elements are not stored in contiguous memory locations.</p>
          <p>Each element is called a <strong>Node</strong>, and it contains two things:</p>
          <ul className="list-disc pl-5">
            <li><strong>Data</strong>: The value (e.g., an integer)</li>
            <li><strong>Next</strong>: A pointer to the next node</li>
          </ul>
        </div>
      ),
      zh: (
        <div className="space-y-4">
          <p>链表是一种线性数据结构，其中的元素不存储在连续的内存位置。</p>
          <p>每个元素被称为一个<strong>节点(Node)</strong>，它包含两样东西：</p>
          <ul className="list-disc pl-5">
            <li><strong>数据(Data)</strong>: 值（例如，一个整数）</li>
            <li><strong>Next</strong>: 指向下一个节点的指针</li>
          </ul>
        </div>
      )
    },
    practiceLevels: [
      {
        mode: 'fill-blank',
        label: {
          en: 'Level 1: Node Definition',
          zh: '第一关：节点定义'
        },
        starterCode: `
struct Node {
    int data;
    ______ Node* next;
};
        `,
        solution: 'struct',
        hints: {
          en: ['The pointer type must refer to the struct itself', 'It needs the "struct" keyword', 'Reference Answer: struct'],
          zh: ['指针类型必须引用结构体本身', '它需要 "struct" 关键字', '参考答案：struct']
        }
      },
      {
        mode: 'completion',
        label: {
          en: 'Level 2: Creating a Head',
          zh: '第二关：创建头节点'
        },
        starterCode: `
#include <stdlib.h>

struct Node {
    int data;
    struct Node* next;
};

int main() {
    // Allocate memory for the first node (head)
    struct Node* head = (struct Node*)malloc(______(struct Node));
    
    head->data = 1;
    head->next = NULL;
    
    return 0;
}
        `,
        solution: 'sizeof',
        hints: {
          en: ['We need to know how many bytes to allocate', 'Use the sizeof operator', 'Reference Answer: sizeof'],
          zh: ['我们需要知道要分配多少字节', '使用 sizeof 运算符', '参考答案：sizeof']
        }
      },
      {
        mode: 'scratch',
        label: {
          en: 'Level 3: Linking Two Nodes',
          zh: '第三关：连接两个节点'
        },
        starterCode: `
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node* next;
};

int main() {
    // TODO: Create two nodes and link them: Node1 -> Node2 -> NULL
    
    return 0;
}
        `,
        solution: 'head->next = second',
        hints: {
          en: ['Allocate memory for two nodes', 'Set head->next to the address of the second node', 'Reference Answer: ... head->next = second; ...'],
          zh: ['为两个节点分配内存', '将 head->next 设置为第二个节点的地址', '参考答案：... head->next = second; ...']
        }
      }
    ]
  },

  'll-create': {
    id: 'll-create',
    moduleId: 'linked-list',
    title: {
      en: '2. Create & Add Nodes',
      zh: '2. 创建与添加节点'
    },
    objectives: {
      en: ['Dynamically allocate nodes using malloc', 'Link nodes together', 'Add nodes to front/end'],
      zh: ['使用 malloc 动态分配节点', '连接节点', '添加到头部/尾部']
    },
    introduction: {
      en: 'Building a linked list involves asking the computer for memory one piece at a time and chaining them together using pointers.',
      zh: '构建链表涉及一次向计算机请求一块内存，并使用指针将它们链接在一起。'
    },
    explanation: {
      en: (
        <div className="space-y-4">
          <p>Use <code>malloc</code> to create a node, then set its data and next pointer.</p>
          <pre className="bg-gray-100 p-2 rounded">
            {`struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
newNode->data = 10;
newNode->next = NULL;

// Link it to head
head->next = newNode;`}
          </pre>
        </div>
      ),
      zh: (
        <div className="space-y-4">
          <p>使用 <code>malloc</code> 创建一个节点，然后设置它的数据和 next 指针。</p>
          <pre className="bg-gray-100 p-2 rounded">
            {`struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
newNode->data = 10;
newNode->next = NULL;

// 将其链接到头节点
head->next = newNode;`}
          </pre>
        </div>
      )
    },
    practiceLevels: [
      {
        mode: 'fill-blank',
        label: { en: 'Level 1: Malloc Syntax', zh: '第一关：Malloc 语法' },
        starterCode: `
struct Node* p = (struct Node*)______(sizeof(struct Node));
        `,
        solution: 'malloc',
        hints: { en: ['Function to allocate memory', 'Reference Answer: malloc'], zh: ['分配内存的函数', '参考答案：malloc'] }
      },
      {
        mode: 'completion',
        label: { en: 'Level 2: Push Front', zh: '第二关：头部插入' },
        starterCode: `
struct Node* head = NULL;
struct Node* new_node = malloc(sizeof(struct Node));
new_node->data = 5;

// Make new_node point to current head
new_node->next = ______;
// Update head
head = new_node;
        `,
        solution: 'head',
        hints: { en: ['New node should point to the old head', 'Reference Answer: head'], zh: ['新节点应该指向旧的头节点', '参考答案：head'] }
      },
      {
        mode: 'scratch',
        label: { en: 'Level 3: Add to End', zh: '第三关：尾部添加' },
        starterCode: `
// TODO: Given 'head', traverse to the end and add 'newNode'
// Assume head is not NULL for simplicity
        `,
        solution: 'while',
        hints: { en: ['Loop until current->next is NULL', 'Reference Answer: while(temp->next != NULL) temp = temp->next; temp->next = newNode;'], zh: ['循环直到 current->next 为 NULL', '参考答案：while(temp->next != NULL) temp = temp->next; temp->next = newNode;'] }
      }
    ]
  },

  'll-traverse': {
    id: 'll-traverse',
    moduleId: 'linked-list',
    title: {
      en: '3. Traversal & Search',
      zh: '3. 遍历与搜索'
    },
    objectives: {
      en: ['Iterate through a linked list', 'Print all elements', 'Search for a value'],
      zh: ['遍历链表', '打印所有元素', '搜索值']
    },
    introduction: {
      en: 'To read a linked list, you start at the head and follow the "next" arrows until you hit NULL. It\'s like following a trail of breadcrumbs.',
      zh: '要读取链表，你从头节点开始，沿着 "next" 箭头走，直到遇到 NULL。这就像沿着面包屑的痕迹走。'
    },
    explanation: {
      en: (
        <div className="space-y-4">
          <p>Standard traversal loop:</p>
          <pre className="bg-gray-100 p-2 rounded">
            {`struct Node* current = head;
while (current != NULL) {
    printf("%d ", current->data);
    current = current->next;
}`}
          </pre>
        </div>
      ),
      zh: (
        <div className="space-y-4">
          <p>标准遍历循环：</p>
          <pre className="bg-gray-100 p-2 rounded">
            {`struct Node* current = head;
while (current != NULL) {
    printf("%d ", current->data);
    current = current->next;
}`}
          </pre>
        </div>
      )
    },
    practiceLevels: [
      {
        mode: 'fill-blank',
        label: { en: 'Level 1: Loop Condition', zh: '第一关：循环条件' },
        starterCode: `
struct Node* temp = head;
while (temp != ______) {
    // do something
    temp = temp->next;
}
        `,
        solution: 'NULL',
        hints: { en: ['Stop when we reach the end', 'Reference Answer: NULL'], zh: ['到达末尾时停止', '参考答案：NULL'] }
      },
      {
        mode: 'completion',
        label: { en: 'Level 2: Moving Forward', zh: '第二关：向前移动' },
        starterCode: `
struct Node* ptr = head;
while (ptr != NULL) {
    printf("%d", ptr->data);
    // Move to next node
    ptr = ______;
}
        `,
        solution: 'ptr->next',
        hints: { en: ['Assign ptr to its next neighbor', 'Reference Answer: ptr->next'], zh: ['将 ptr 赋值为其下一个邻居', '参考答案：ptr->next'] }
      },
      {
        mode: 'scratch',
        label: { en: 'Level 3: Count Nodes', zh: '第三关：统计节点' },
        starterCode: `
// TODO: Write a loop to count how many nodes are in the list
int count = 0;
struct Node* current = head;
        `,
        solution: 'count++',
        hints: { en: ['Increment count inside the loop', 'Reference Answer: while(current){ count++; current=current->next; }'], zh: ['在循环中增加 count', '参考答案：while(current){ count++; current=current->next; }'] }
      }
    ]
  },

  'll-delete': {
    id: 'll-delete',
    moduleId: 'linked-list',
    title: {
      en: '4. Deletion',
      zh: '4. 删除节点'
    },
    objectives: {
      en: ['Remove nodes from the list', 'Handle edge cases (head deletion)', 'Free memory correctly'],
      zh: ['从链表中移除节点', '处理边缘情况（头节点删除）', '正确释放内存']
    },
    introduction: {
      en: 'Deleting a node involves re-routing the pointers so they skip the node you want to remove, and then returning the memory to the system.',
      zh: '删除节点涉及重新路由指针，以便它们跳过你想要移除的节点，然后将内存归还给系统。'
    },
    explanation: {
      en: (
        <div className="space-y-4">
          <p>To delete node B (A -&gt; B -&gt; C):</p>
          <ol className="list-decimal pl-5">
            <li>Find node A (previous node).</li>
            <li>Make A point to C (A-&gt;next = B-&gt;next).</li>
            <li>Free B.</li>
          </ol>
        </div>
      ),
      zh: (
        <div className="space-y-4">
          <p>删除节点 B (A -&gt; B -&gt; C)：</p>
          <ol className="list-decimal pl-5">
            <li>找到节点 A（前一个节点）。</li>
            <li>让 A 指向 C (A-&gt;next = B-&gt;next)。</li>
            <li>释放 B。</li>
          </ol>
        </div>
      )
    },
    practiceLevels: [
      {
        mode: 'fill-blank',
        label: { en: 'Level 1: Free Memory', zh: '第一关：释放内存' },
        starterCode: `
struct Node* temp = head;
head = head->next;
______(temp); // Delete the old head
        `,
        solution: 'free',
        hints: { en: ['Function to release memory', 'Reference Answer: free'], zh: ['释放内存的函数', '参考答案：free'] }
      },
      {
        mode: 'completion',
        label: { en: 'Level 2: Skipping a Node', zh: '第二关：跳过节点' },
        starterCode: `
// Deleting the node AFTER 'prev'
struct Node* target = prev->next;
prev->next = ______;
free(target);
        `,
        solution: 'target->next',
        hints: { en: ['Point prev to the node after target', 'Reference Answer: target->next'], zh: ['将 prev 指向 target 之后的节点', '参考答案：target->next'] }
      },
      {
        mode: 'scratch',
        label: { en: 'Level 3: Delete Logic', zh: '第三关：删除逻辑' },
        starterCode: `
// TODO: Complete logic to delete 'target' node given 'prev' node
struct Node* prev; 
struct Node* target = prev->next;
        `,
        solution: 'free',
        hints: { en: ['prev->next = target->next; free(target);', 'Reference Answer: prev->next = target->next; free(target);'], zh: ['prev->next = target->next; free(target);', '参考答案：prev->next = target->next; free(target);'] }
      }
    ]
  },

  'll-advanced': {
    id: 'll-advanced',
    moduleId: 'linked-list',
    title: {
      en: '5. Advanced Types',
      zh: '5. 高级链表类型'
    },
    objectives: {
      en: ['Understand Doubly Linked Lists', 'Understand Circular Linked Lists', 'Know when to use them'],
      zh: ['理解双向链表', '理解循环链表', '知道何时使用它们']
    },
    introduction: {
      en: 'Sometimes a simple one-way path isn\'t enough. Doubly linked lists let you go back and forth, and circular lists never end!',
      zh: '有时简单的单向路径是不够的。双向链表允许你来回移动，而循环链表永远不会结束！'
    },
    explanation: {
      en: (
        <div className="space-y-4">
          <p><strong>Doubly Linked List:</strong> Has <code>next</code> and <code>prev</code> pointers.</p>
          <p><strong>Circular Linked List:</strong> The last node points back to the head instead of NULL.</p>
        </div>
      ),
      zh: (
        <div className="space-y-4">
          <p><strong>双向链表：</strong> 拥有 <code>next</code> 和 <code>prev</code> 指针。</p>
          <p><strong>循环链表：</strong> 最后一个节点指向头节点而不是 NULL。</p>
        </div>
      )
    },
    practiceLevels: [
      {
        mode: 'fill-blank',
        label: { en: 'Level 1: Doubly Node', zh: '第一关：双向节点' },
        starterCode: `
struct DNode {
    int data;
    struct DNode* next;
    struct DNode* ______;
};
        `,
        solution: 'prev',
        hints: { en: ['Pointer to previous node', 'Reference Answer: prev'], zh: ['指向前一个节点的指针', '参考答案：prev'] }
      },
      {
        mode: 'completion',
        label: { en: 'Level 2: Circular Link', zh: '第二关：循环链接' },
        starterCode: `
struct Node* last = head;
while (last->next != NULL) {
    last = last->next;
}
// Make it circular
last->next = ______;
        `,
        solution: 'head',
        hints: { en: ['Point back to the start', 'Reference Answer: head'], zh: ['指回开始处', '参考答案：head'] }
      },
      {
        mode: 'scratch',
        label: { en: 'Level 3: Double Link Logic', zh: '第三关：双向链接逻辑' },
        starterCode: `
// TODO: Connect Node A and Node B in a doubly linked list
struct DNode* A = malloc(sizeof(struct DNode));
struct DNode* B = malloc(sizeof(struct DNode));
        `,
        solution: 'B->prev = A',
        hints: { en: ['A->next = B; B->prev = A;', 'Reference Answer: A->next = B; B->prev = A;'], zh: ['A->next = B; B->prev = A;', '参考答案：A->next = B; B->prev = A;'] }
      }
    ]
  },

  'll-practice': {
    id: 'll-practice',
    moduleId: 'linked-list',
    title: {
      en: '6. Practice: Josephus',
      zh: '6. 综合练习：约瑟夫环'
    },
    objectives: {
      en: ['Apply circular linked list concepts', 'Solve a classic problem', 'Practice complex logic'],
      zh: ['应用循环链表概念', '解决经典问题', '练习复杂逻辑']
    },
    introduction: {
      en: 'The Josephus problem is a famous theoretical problem related to a certain counting-out game. People stand in a circle and every k-th person is eliminated.',
      zh: '约瑟夫问题是一个著名的理论问题，与某种数数游戏有关。人们站成一圈，每第 k 个人被淘汰。'
    },
    explanation: {
      en: (
        <div className="space-y-4">
          <p>We can model this using a Circular Linked List. Each node is a person.</p>
          <p>Algorithm:</p>
          <ol className="list-decimal pl-5">
            <li>Create a circular list of N nodes.</li>
            <li>Traverse K-1 steps.</li>
            <li>Delete the K-th node.</li>
            <li>Repeat until one remains.</li>
          </ol>
        </div>
      ),
      zh: (
        <div className="space-y-4">
          <p>我们可以使用循环链表来模拟这个问题。每个节点是一个人。</p>
          <p>算法：</p>
          <ol className="list-decimal pl-5">
            <li>创建 N 个节点的循环链表。</li>
            <li>遍历 K-1 步。</li>
            <li>删除第 K 个节点。</li>
            <li>重复直到只剩一人。</li>
          </ol>
        </div>
      )
    },
    practiceLevels: [
      {
        mode: 'fill-blank',
        label: { en: 'Level 1: Circular Check', zh: '第一关：循环检查' },
        starterCode: `
// Check if list is circular
if (last->next == ______) {
    printf("It is circular");
}
        `,
        solution: 'head',
        hints: { en: ['Does it point back to head?', 'Reference Answer: head'], zh: ['它是否指回头节点？', '参考答案：head'] }
      },
      {
        mode: 'completion',
        label: { en: 'Level 2: Step Forward', zh: '第二关：前进一步' },
        starterCode: `
// Move k-1 steps
for (int i = 0; i < k-1; i++) {
    current = ______;
}
        `,
        solution: 'current->next',
        hints: { en: ['Move to the next node', 'Reference Answer: current->next'], zh: ['移动到下一个节点', '参考答案：current->next'] }
      },
      {
        mode: 'scratch',
        label: { en: 'Level 3: Eliminate', zh: '第三关：淘汰' },
        starterCode: `
// TODO: Delete 'target' node in circular list (given prev)
// Note: Special case if target is head or only one node left
        `,
        solution: 'free',
        hints: { en: ['prev->next = target->next; free(target);', 'Reference Answer: prev->next = target->next; free(target);'], zh: ['prev->next = target->next; free(target);', '参考答案：prev->next = target->next; free(target);'] }
      }
    ]
  }
};
