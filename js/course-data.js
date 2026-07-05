const courseData = {
  "dailyTips": [
    "编程就像学开车，一开始觉得复杂，但只要一步步来，很快就能上手！",
    "不要怕犯错，每一个错误都是进步的机会，比完美更重要的是开始。",
    "每天花30分钟练习，比周末突击3小时效果更好，坚持就是胜利！",
    "遇到问题时，试着把它分解成小问题，逐个解决，你会发现并没有那么难。",
    "代码不是写出来就完美的，好代码是不断修改和优化出来的。",
    "学会搜索和阅读文档，这是程序员最重要的技能之一。",
    "编程的本质是解决问题，保持好奇心，享受解决问题的过程！"
  ],
  "stages": [
    {
      "id": 1,
      "title": "第1章：Python实战入门 — 用代码解决实际问题",
      "subtitle": "编程概念、环境搭建、变量与输入输出",
      "duration": "约90分钟",
      "lessons": 5,
      "icon": "🌱",
      "lessonsList": [
        {
          "id": "1-1",
          "title": "编程是什么？为什么学Python？",
          "icon": "🤔",
          "status": "unlocked",
          "content": {
            "goals": ["理解编程的基本概念和Python的优势", "掌握print()函数的基本用法", "了解print()格式化输出", "能编写简单的Python程序"],
            "prerequisites": ["无（入门第一课）"],
            "storyOpening": "<p>你每天需要处理大量重复工作：</p><ul><li>📊 每个月整理几十份Excel报表，重复粘贴相同的公式</li><li>📧 回复几十封格式相似的邮件，只是改改名字和日期</li><li>📁 批量重命名上百个文件，按规则分类归档</li></ul><p>这些工作占用了你大量时间，却没有创造太多价值。如果有一种方法，能让电脑帮你自动完成这些任务，你想学吗？这就是编程。</p>",
            "dialogueScene": [
              {"speaker": "导师", "text": "你好，欢迎来到Python入门课程。在开始之前，我想先问你一个问题：你目前工作中最想自动化的任务是什么？"},
              {"speaker": "学习者", "text": "我每天要处理很多Excel表格，重复性的工作特别多。"},
              {"speaker": "导师", "text": "很好，这正是编程能帮你解决的问题。简单来说，编程就是用电脑能听懂的语言，告诉它「你要做什么」。就像写一份详细的操作手册，电脑会严格按照手册执行。"},
              {"speaker": "学习者", "text": "听起来不难，那为什么选择Python呢？"},
              {"speaker": "导师", "text": "Python是目前最流行的编程语言之一，有几个很突出的优点：第一，语法非常接近自然语言，学起来很轻松；第二，功能强大，能做的事情非常多，从数据处理到人工智能都可以；第三，社区活跃，遇到问题很容易找到解决方案。"},
              {"speaker": "学习者", "text": "我零基础也能学会吗？"},
              {"speaker": "导师", "text": "完全可以！Python就是为零基础学习者设计的。我们会从最基础的概念开始，一步一步带你掌握编程技能。"},
              {"speaker": "导师", "text": "让我们先从最基本的开始——让电脑说句话。"}
            ],
            "exploreTask": {
              "title": "动手探索：让电脑说话",
              "description": "在右侧代码编辑器中输入以下代码，点击运行按钮，看看会发生什么：",
              "instructions": [
                "输入：print('Hello World')",
                "点击运行按钮",
                "观察输出结果",
                "尝试修改括号里的内容，看看能不能让电脑说别的话"
              ],
              "expectedOutcome": "电脑会在输出区域显示你让它说的话。"
            },
            "codePlayground": [
              {
                "title": "示例1：最简单的输出",
                "description": "让电脑输出一行文字",
                "code": "print('Hello World')",
                "output": "Hello World",
                "explanation": "print是Python的内置函数，用来输出内容到屏幕。括号里的内容要用引号括起来，表示这是一段文字（字符串）。"
              },
              {
                "title": "示例2：输出多行内容",
                "description": "连续输出多行文字",
                "code": "print('自动化办公')\nprint('效率提升10倍')\nprint('告别重复工作')",
                "output": "自动化办公\n效率提升10倍\n告别重复工作",
                "explanation": "每个print语句会输出一行内容，Python会按顺序从上到下执行。"
              },
              {
                "title": "示例3：输出数字和计算",
                "description": "print不仅能输出文字，还能直接输出数字和计算结果",
                "code": "print(100)\nprint(1 + 2 + 3)\nprint(10 * 5)",
                "output": "100\n6\n50",
                "explanation": "数字不需要引号，Python会直接显示。还可以进行加减乘除等数学运算。"
              },
              {
                "title": "示例4：格式化输出",
                "description": "使用%格式化输出多个变量",
                "code": "name = '小明'\nage = 25\nprint('我叫%s，今年%d岁' % (name, age))\nprint('圆周率约为%.2f' % 3.14159)",
                "output": "我叫小明，今年25岁\n圆周率约为3.14",
                "explanation": "%s表示字符串，%d表示整数，%.2f表示保留两位小数的浮点数。这是Skulpt兼容的格式化方式。"
              }
            ],
            "principleExplained": "<h3>编程的本质</h3><p>编程就是编写一系列指令（代码），让计算机按照这些指令完成特定任务。计算机本身只懂二进制代码（0和1），而Python这样的高级语言把这些复杂的底层操作封装起来，让我们可以用接近自然语言的方式编写程序。</p><h3>Python的设计哲学</h3><p>Python的核心设计理念是「可读性优先」，代码应该像英语一样容易理解。这也是为什么Python特别适合初学者——你几乎可以直接读懂一段Python代码的意思。</p><h3>解释型语言 vs 编译型语言</h3><p>Python是解释型语言，这意味着代码不需要预先编译，可以直接运行。这让开发过程更加灵活，但运行速度通常比编译型语言（如C++）慢一些。不过对于绝大多数日常任务来说，这个速度差异可以忽略不计。</p>",
            "reflection": "<p>✍️ <strong>思考一下：</strong></p><ul><li>你目前工作中最想自动化的任务是什么？</li><li>如果用编程来解决这个问题，你觉得第一步应该做什么？</li><li>你对编程有什么期待或疑问？</li></ul>",
            "checkpoint": {
              "title": "动手练习：让电脑做自我介绍",
              "description": "编写一段代码，让电脑输出三句话介绍你为什么想学Python。",
              "hint": "使用三个print语句，每句输出一行。",
              "sampleAnswer": "print('我想学Python')\nprint('因为它能帮我自动化办公')\nprint('让工作更高效')",
              "sampleOutput": "我想学Python\n因为它能帮我自动化办公\n让工作更高效"
            },
            "commonPitfalls": [
              {"title": "忘记给字符串加引号", "description": "print(Hello)会报错，字符串必须用引号括起来：print('Hello')", "solution": "给所有文本内容加上单引号或双引号"},
              {"title": "中文编码问题", "description": "如果代码文件包含中文，需要确保文件编码为UTF-8", "solution": "在文件开头添加# -*- coding: utf-8 -*-"},
              {"title": "混用中英文标点", "description": "使用中文逗号或括号会导致语法错误", "solution": "确保使用英文标点符号"}
            ],
            "logicChain": {
              "from": [],
              "now": "编程概念 + print()基础",
              "to": ["搭建Python开发环境", "变量定义与使用"]
            },
            "nextAdventure": {
              "title": "搭建Python开发环境",
              "description": "要让Python在你的电脑上运行，需要先安装Python解释器和相关工具。就像厨师需要厨房和厨具一样，编写代码也需要相应的开发环境。",
              "preview": "下一课我们将学习如何下载和安装Python，以及如何打开命令行和Python交互界面。"
            }
          }
        },
        {
          "id": "1-2",
          "title": "搭建Python开发环境",
          "icon": "⚙️",
          "status": "unlocked",
          "content": {
            "goals": ["掌握Python的下载和安装方法", "理解环境变量PATH的作用", "学会使用命令行运行Python", "了解IDLE的基本使用"],
            "prerequisites": ["理解编程的基本概念"],
            "storyOpening": "<p>就像厨师需要厨房和厨具，编写代码也需要相应的工具。我们需要安装Python解释器——这个软件负责把我们写的Python代码翻译成电脑能懂的语言。</p><p>安装Python环境是学习编程的第一步，也是最基础的一步。一个好的开发环境能让你的学习过程事半功倍。</p><p><strong>官方下载地址：</strong><a href=\"https://www.python.org/downloads/\" target=\"_blank\">https://www.python.org/downloads/</a></p>",
            "dialogueScene": [
              {"speaker": "导师", "text": "上一课我们了解了编程的基本概念，现在需要准备好开发环境。你知道怎么安装软件吗？"},
              {"speaker": "学习者", "text": "知道，下载安装包然后双击安装。"},
              {"speaker": "导师", "text": "对，Python的安装也差不多。但有几个关键点需要注意。首先，我们需要从官方网站下载Python安装包，地址是 https://www.python.org/downloads/"},
              {"speaker": "学习者", "text": "应该选哪个版本呢？"},
              {"speaker": "导师", "text": "Python有两个主要版本：2.x和3.x。我们应该选择3.x版本，因为2.x已经停止维护了。选择最新的稳定版就可以。"},
              {"speaker": "学习者", "text": "除了下载安装包，还有其他安装方式吗？"},
              {"speaker": "导师", "text": "有的。如果你熟悉命令行，可以使用包管理器安装，更快捷方便。Windows用户可以用winget，macOS用户可以用brew，Linux用户可以用apt或yum。"},
              {"speaker": "学习者", "text": "这些命令是什么呢？"},
              {"speaker": "导师", "text": "Windows：winget install Python.Python.3；macOS：brew install python3；Ubuntu/Debian：sudo apt install python3 python3-pip。不过对于初学者来说，下载安装包是最稳妥的方式。"},
              {"speaker": "学习者", "text": "安装的时候有什么需要注意的吗？"},
              {"speaker": "导师", "text": "有一个非常重要的选项：「Add Python to PATH」。一定要勾选这个选项！它会把Python添加到系统环境变量中，这样我们才能在命令行中方便地使用Python。"},
              {"speaker": "学习者", "text": "PATH是什么？"},
              {"speaker": "导师", "text": "PATH是系统用来查找可执行文件的路径列表。就像你知道去超市的路一样，系统通过PATH知道去哪里找Python。如果不勾选这个选项，系统就找不到Python，你就无法在命令行中运行Python程序。"},
              {"speaker": "导师", "text": "安装完成后，我们需要验证一下安装是否成功。"}
            ],
            "exploreTask": {
              "title": "动手探索：验证Python安装",
              "description": "按照以下步骤检查你的Python是否安装成功：",
              "instructions": [
                "打开命令行（Windows按Win+R，输入cmd回车；macOS打开终端；Linux打开终端）",
                "输入：python --version 或 python3 --version",
                "如果显示类似Python 3.12.0的版本号，说明安装成功",
                "输入：python 或 python3 进入交互模式",
                "输入：print('Hello World')",
                "按Ctrl+Z（Windows）或Ctrl+D（macOS/Linux）退出交互模式"
              ],
              "expectedOutcome": "命令行显示Python版本号，并成功输出Hello World。",
              "installationMethods": [
                {"os": "Windows", "method": "官方安装包", "url": "https://www.python.org/downloads/", "note": "下载后双击安装，务必勾选「Add Python to PATH」"},
                {"os": "Windows", "method": "命令行安装", "command": "winget install Python.Python.3", "note": "需要先安装winget工具"},
                {"os": "macOS", "method": "官方安装包", "url": "https://www.python.org/downloads/", "note": "下载后双击安装"},
                {"os": "macOS", "method": "命令行安装", "command": "brew install python3", "note": "需要先安装Homebrew"},
                {"os": "Linux (Ubuntu/Debian)", "method": "命令行安装", "command": "sudo apt update && sudo apt install python3 python3-pip", "note": "使用系统包管理器"},
                {"os": "Linux (CentOS/RHEL)", "method": "命令行安装", "command": "sudo yum install python3 python3-pip", "note": "使用系统包管理器"}
              ]
            },
            "codePlayground": [
              {
                "title": "命令行操作",
                "description": "在命令行中运行Python",
                "code": "# 在命令行中输入\n# python --version\n# 输出：Python 3.12.0\n\n# 输入\n# python\n# 进入交互模式\n\n>>> print('Hello World')\nHello World",
                "output": "Python 3.12.0\nHello World",
                "explanation": "命令行是程序员最常用的工具之一，通过命令行我们可以执行各种操作。"
              },
              {
                "title": "运行第一个脚本",
                "description": "将代码保存为文件并运行",
                "code": "# 新建一个文件，命名为hello.py\n# 内容：\nprint('欢迎来到Python世界')\nprint('让我们开始学习吧')",
                "output": "欢迎来到Python世界\n让我们开始学习吧",
                "explanation": "在命令行中输入：python hello.py 即可运行这个脚本。"
              }
            ],
            "principleExplained": "<h3>Python解释器的作用</h3><p>Python解释器是一个程序，它负责读取和执行Python代码。当你运行Python程序时，解释器会逐行读取代码，将其转换为机器语言，然后让电脑执行。</p><h3>环境变量PATH的原理</h3><p>当你在命令行中输入一个命令时，系统会按照PATH中列出的路径依次查找对应的可执行文件。如果找到，就执行它；如果没找到，就会提示「命令未找到」。</p><h3>安装方式对比</h3><p>不同操作系统有不同的Python安装方式：官方安装包适合初学者，操作直观；包管理器安装适合有一定命令行基础的用户，更新方便。</p><h3>虚拟环境的意义</h3><p>虚拟环境是一个隔离的Python运行环境，不同项目可以使用不同版本的Python和不同的第三方库，避免版本冲突。在入门阶段我们暂时不需要使用虚拟环境，但了解这个概念对你以后的学习会有帮助。</p>",
            "reflection": "<p>✍️ <strong>思考一下：</strong></p><ul><li>为什么安装Python时必须勾选Add Python to PATH？</li><li>命令行和图形界面各有什么优缺点？</li><li>你觉得学习编程需要哪些工具？</li></ul>",
            "checkpoint": {
              "title": "动手练习：验证安装",
              "description": "在命令行中完成以下操作：",
              "instructions": [
                "检查Python版本",
                "进入Python交互模式",
                "输出三行欢迎信息",
                "退出交互模式"
              ],
              "hint": "使用python --version检查版本，python进入交互模式，print()输出内容，Ctrl+Z退出。"
            },
            "commonPitfalls": [
              {"title": "忘记勾选Add Python to PATH", "description": "安装时未勾选此选项会导致无法在命令行直接使用python命令", "solution": "重新安装并勾选该选项，或手动配置环境变量"},
              {"title": "命令行找不到python命令", "description": "输入python提示'命令未找到'", "solution": "检查PATH是否配置正确，尝试使用python3命令"},
              {"title": "多个Python版本冲突", "description": "系统中安装了多个Python版本导致混淆", "solution": "使用python --version检查当前版本，使用python3指定版本"}
            ],
            "logicChain": {
              "from": ["编程概念 + print()基础"],
              "now": "Python开发环境搭建",
              "to": ["变量定义与使用", "输入输出交互"]
            },
            "nextAdventure": {
              "title": "变量 — 程序的存储单元",
              "description": "学会了让电脑说话（输出），接下来我们要学习如何让电脑记住东西（存储）。变量就是程序中用来存储数据的容器。",
              "preview": "下一课我们将学习变量的定义、使用和命名规则，以及如何用变量进行计算。"
            }
          }
        },
        {
          "id": "1-3",
          "title": "变量 — 程序的存储单元",
          "icon": "📦",
          "status": "unlocked",
          "content": {
            "goals": ["理解变量的概念和作用", "掌握变量的定义和赋值", "了解变量命名规则和风格", "学会使用type()函数查看变量类型"],
            "prerequisites": ["掌握print()基本用法"],
            "storyOpening": "<p>你需要处理一份销售报表：商品名称是「笔记本电脑」，单价是5999元，数量是3台，总价需要计算。如果每次用到这些数据都重新输入，不仅麻烦，还容易出错。</p><p>在编程中，我们可以用变量来存储这些数据，给它们起个名字，需要的时候直接调用这个名字就可以了。</p>",
            "dialogueScene": [
              {"speaker": "导师", "text": "现在我们学会了让电脑输出内容，但如果需要处理数据，就需要一个地方来存储它们。你觉得变量是什么？"},
              {"speaker": "学习者", "text": "变量就是一个盒子，用来装数据的？"},
              {"speaker": "导师", "text": "非常形象！变量就像一个有名字的盒子，你可以把数据放进去，需要的时候再取出来。比如我们可以定义一个变量name来存储姓名，定义一个age来存储年龄。"},
              {"speaker": "学习者", "text": "怎么定义变量呢？"},
              {"speaker": "导师", "text": "在Python中，定义变量非常简单：变量名 = 值。等号左边是变量名，右边是要存储的值。比如name = '小明'，就是把字符串'小明'存储到变量name中。"},
              {"speaker": "学习者", "text": "变量名可以随便起吗？"},
              {"speaker": "导师", "text": "不行，变量名需要遵循一定的规则。只能包含字母、数字和下划线，不能以数字开头，也不能使用Python的关键字（如print、if、for等）。建议使用有意义的变量名，比如user_name而不是a。"},
              {"speaker": "学习者", "text": "等号不是表示相等吗？"},
              {"speaker": "导师", "text": "在编程中，等号表示「赋值」，意思是把右边的值放到左边的变量里。它和数学中的等号含义不同。比如a = 5，表示把5放到变量a中，而不是a等于5。"},
              {"speaker": "导师", "text": "让我们来动手试试定义变量吧。"}
            ],
            "exploreTask": {
              "title": "动手探索：定义和使用变量",
              "description": "在代码编辑器中尝试定义不同类型的变量：",
              "instructions": [
                "定义一个字符串变量存储姓名",
                "定义一个整数变量存储年龄",
                "定义一个浮点数变量存储身高",
                "输出这些变量的值",
                "尝试修改变量的值，再次输出"
              ],
              "expectedOutcome": "你可以看到变量存储的值，并且可以修改它们。"
            },
            "codePlayground": [
              {
                "title": "示例1：定义和输出变量",
                "description": "定义不同类型的变量并输出",
                "code": "name = '笔记本电脑'\nprice = 5999\nquantity = 3\nprint(name)\nprint(price)\nprint(quantity)",
                "output": "笔记本电脑\n5999\n3",
                "explanation": "name是字符串类型，price和quantity是整数类型。Python会自动识别变量的类型。"
              },
              {
                "title": "示例2：变量的计算",
                "description": "用变量进行数学运算",
                "code": "price = 5999\nquantity = 3\ntotal = price * quantity\nprint('总价:', total)",
                "output": "总价: 17997",
                "explanation": "变量可以像数字一样参与计算。这里total = price * quantity表示总价等于单价乘以数量。"
              },
              {
                "title": "示例3：修改变量的值",
                "description": "变量的值可以随时修改",
                "code": "score = 80\nprint('第一次考试:', score)\nscore = 95\nprint('第二次考试:', score)",
                "output": "第一次考试: 80\n第二次考试: 95",
                "explanation": "第二次赋值会覆盖第一次的值，变量的值始终是最后一次赋值的结果。"
              },
              {
                "title": "示例4：查看变量类型",
                "description": "使用type()函数查看变量的数据类型",
                "code": "name = '小明'\nage = 25\nheight = 1.75\nis_student = True\nprint(type(name))\nprint(type(age))\nprint(type(height))\nprint(type(is_student))",
                "output": "<type 'str'>\n<type 'int'>\n<type 'float'>\n<type 'bool'>",
                "explanation": "type()函数可以帮助我们了解变量的数据类型：str是字符串，int是整数，float是浮点数，bool是布尔值。"
              }
            ],
            "principleExplained": "<h3>变量的本质</h3><p>变量在计算机内存中占据一块空间，用来存储数据。变量名就是这块内存空间的标签，通过变量名我们可以访问和修改这块空间中的数据。</p><h3>Python的动态类型系统</h3><p>Python是动态类型语言，这意味着我们不需要在定义变量时指定它的类型，Python会根据赋值自动判断。而且同一个变量可以在不同时间存储不同类型的数据。</p><h3>赋值运算符的原理</h3><p>赋值运算符（=）的作用是将右边表达式的结果存储到左边的变量中。执行顺序是从右到左：先计算右边的值，再把它赋给左边的变量。</p>",
            "reflection": "<p>✍️ <strong>思考一下：</strong></p><ul><li>在你的工作中，哪些数据需要用变量存储？</li><li>为什么变量名要使用有意义的名称？</li><li>变量和常量有什么区别？</li></ul>",
            "checkpoint": {
              "title": "动手练习：计算个人月度支出",
              "description": "定义变量计算你的月度支出，包括房租、餐饮、交通和其他费用，然后输出总支出。",
              "hint": "定义四个变量存储各项支出，然后相加得到总支出。",
              "sampleAnswer": "rent = 3000\nfood = 1500\ntransport = 500\nother = 800\ntotal = rent + food + transport + other\nprint('月度总支出:', total)",
              "sampleOutput": "月度总支出: 5800"
            },
            "commonPitfalls": [
              {"title": "变量名以数字开头", "description": "1name = '小明'会报错，变量名不能以数字开头", "solution": "使用字母或下划线开头，如name1或_name"},
              {"title": "使用Python关键字作为变量名", "description": "if = 10会报错，if是Python保留关键字", "solution": "避免使用关键字，可使用is_if或if_flag等替代"},
              {"title": "变量名包含特殊字符", "description": "my-name = 10会报错，变量名只能包含字母、数字和下划线", "solution": "使用下划线连接，如my_name"},
              {"title": "赋值方向搞反", "description": "5 = x会报错，赋值运算符左边必须是变量名", "solution": "记住格式：变量名 = 值"}
            ],
            "logicChain": {
              "from": ["编程概念 + print()基础", "Python开发环境搭建"],
              "now": "变量定义与使用",
              "to": ["输入输出交互", "运算符与表达式"]
            },
            "nextAdventure": {
              "title": "输入与输出 — 程序与用户的交互",
              "description": "程序不仅能存储和处理数据，还能与用户交互。input函数可以接收用户的输入，让程序变得更加灵活和实用。",
              "preview": "下一课我们将学习如何使用input函数获取用户输入，以及如何进行类型转换。"
            }
          }
        },
        {
          "id": "1-4",
          "title": "输入与输出 — 程序与用户的交互",
          "icon": "💬",
          "status": "unlocked",
          "content": {
            "goals": ["掌握input()函数的使用方法", "理解input()返回字符串的特性", "学会使用int()/float()/str()进行类型转换", "能编写简单的交互式程序"],
            "prerequisites": ["掌握变量定义和print()用法"],
            "storyOpening": "<p>你需要写一个程序，让同事输入数据后自动生成报表。这需要程序能够接收用户输入的数据，并根据输入进行处理和输出。</p><p>输入输出是程序与用户沟通的桥梁。有了输入，程序不再是一成不变的，而是可以根据用户的不同输入做出不同的反应。</p>",
            "dialogueScene": [
              {"speaker": "导师", "text": "上一课我们学会了存储数据和计算，现在需要让程序能够与用户交互。你觉得input函数是做什么的？"},
              {"speaker": "学习者", "text": "应该是让用户输入内容的吧？"},
              {"speaker": "导师", "text": "对，input函数用来接收用户从键盘输入的内容。它会显示一个提示，等待用户输入，然后把输入的内容返回给我们。"},
              {"speaker": "学习者", "text": "怎么使用呢？"},
              {"speaker": "导师", "text": "用法很简单：变量 = input('提示文字')。提示文字会显示给用户看，告诉用户需要输入什么。用户输入的内容会被存储到变量中。"},
              {"speaker": "学习者", "text": "用户输入的是什么类型的数据？"},
              {"speaker": "导师", "text": "这是一个非常重要的问题！input函数返回的永远是字符串类型，不管用户输入的是数字还是文字。如果需要数字，我们需要进行类型转换。"},
              {"speaker": "学习者", "text": "怎么转换类型呢？"},
              {"speaker": "导师", "text": "可以使用int()函数把字符串转换成整数，使用float()函数转换成浮点数。比如age = int(input('请输入年龄：'))。"},
              {"speaker": "导师", "text": "让我们来动手写一个交互式程序吧。"}
            ],
            "exploreTask": {
              "title": "动手探索：编写交互式程序",
              "description": "编写一个简单的交互式程序：",
              "instructions": [
                "使用input获取用户的姓名",
                "使用input获取用户的年龄",
                "输出一段个性化的欢迎语",
                "尝试计算用户的出生年份（假设当前年份是2026）"
              ],
              "expectedOutcome": "程序能够接收用户输入，并根据输入输出个性化内容。"
            },
            "codePlayground": [
              {
                "title": "示例1：简单的问候程序",
                "description": "获取用户姓名并打招呼",
                "code": "name = input('请问你叫什么名字？')\nprint('你好，', name)\nprint('很高兴认识你！')",
                "output": "请问你叫什么名字？小明\n你好， 小明\n很高兴认识你！",
                "explanation": "input会显示提示文字，等待用户输入，然后把输入内容存储到name变量中。"
              },
              {
                "title": "示例2：计算年龄",
                "description": "输入出生年份，计算年龄",
                "code": "birth_year = input('请输入你的出生年份：')\nage = 2026 - int(birth_year)\nprint('你的年龄是：', age, '岁')",
                "output": "请输入你的出生年份：2000\n你的年龄是： 26 岁",
                "explanation": "input返回的是字符串，需要用int()转换成整数才能进行计算。"
              },
              {
                "title": "示例3：计算BMI指数",
                "description": "输入身高和体重，计算BMI指数",
                "code": "height = float(input('请输入你的身高（米）：'))\nweight = float(input('请输入你的体重（公斤）：'))\nbmi = weight / (height * height)\nprint('你的BMI指数是：', bmi)",
                "output": "请输入你的身高（米）：1.75\n请输入你的体重（公斤）：65\n你的BMI指数是： 21.224489795918366",
                "explanation": "身高和体重可能是小数，所以用float()进行转换。"
              }
            ],
            "principleExplained": "<h3>输入输出的原理</h3><p>输入输出是程序与外部世界交互的方式。输入是从外部获取数据（如键盘输入），输出是向外部发送数据（如屏幕显示）。</p><h3>字符串与数字的区别</h3><p>字符串是文本数据，用引号括起来；数字是数值数据，可以进行数学运算。input函数返回的始终是字符串，如果需要进行计算，必须先转换为数字类型。</p><h3>类型转换的必要性</h3><p>类型转换是编程中常见的操作。当我们需要将用户输入的字符串转换为数字进行计算时，就需要使用int()或float()函数。反之，如果需要将数字转换为字符串进行拼接，就需要使用str()函数。</p>",
            "reflection": "<p>✍️ <strong>思考一下：</strong></p><ul><li>为什么input返回的是字符串而不是数字？</li><li>什么时候需要进行类型转换？</li><li>你能想到哪些需要用户输入的程序场景？</li></ul>",
            "checkpoint": {
              "title": "动手练习：信息收集表单",
              "description": "编写一个程序，询问用户的姓名、年龄、职业，然后输出一段个性化的欢迎语。",
              "hint": "使用input获取三个信息，然后用print输出。",
              "sampleAnswer": "name = input('请输入你的姓名：')\nage = input('请输入你的年龄：')\njob = input('请输入你的职业：')\nprint('欢迎你，', name, '！')\nprint('年龄：', age, '岁')\nprint('职业：', job)",
              "sampleOutput": "请输入你的姓名：小红\n请输入你的年龄：25\n请输入你的职业：程序员\n欢迎你， 小红 ！\n年龄： 25 岁\n职业： 程序员"
            },
            "commonPitfalls": [
              {"title": "忘记转换input()的返回类型", "description": "age = input('年龄')后直接计算会报错，因为input返回字符串", "solution": "使用age = int(input('年龄'))进行类型转换"},
              {"title": "字符串与数字拼接错误", "description": "print('年龄:' + 18)会报错，不能直接拼接字符串和数字", "solution": "使用print('年龄:%d' % 18)或print('年龄:', 18)"},
              {"title": "类型转换失败", "description": "int('abc')会报错，无法将非数字字符串转为整数", "solution": "确保输入内容可以转换，或使用try-except处理"}
            ],
            "logicChain": {
              "from": ["编程概念 + print()基础", "变量定义与使用"],
              "now": "输入输出交互与类型转换",
              "to": ["综合实战项目", "条件判断"]
            },
            "nextAdventure": {
              "title": "综合实战 — 个人信息管理程序",
              "description": "将前四课所学知识整合，编写一个实用的个人信息管理程序。这是对第1章内容的综合检验。",
              "preview": "下一课我们将进行综合实战，从需求分析开始，一步步构建完整的程序。"
            }
          }
        },
        {
          "id": "1-5",
          "title": "综合实战 — 个人信息管理程序",
          "icon": "🏆",
          "status": "unlocked",
          "content": {
            "goals": ["综合运用前四课所学知识", "掌握程序设计的基本流程", "学会调试和优化代码", "能独立完成简单的实战项目"],
            "prerequisites": ["掌握变量、输入输出、类型转换、条件判断"],
            "storyOpening": "<p>恭喜你！你已经学会了Python的基础知识：输出、变量、输入和类型转换。现在是时候把这些知识整合起来，编写一个完整的程序了。</p><p>我们将开发一个简单的个人信息管理程序，这个程序可以收集用户信息，进行简单计算，并输出格式化的结果。这是一个非常实用的项目，可以应用到很多实际场景中。</p>",
            "dialogueScene": [
              {"speaker": "导师", "text": "这是第1章的最后一课，我们将进行一次综合实战。你觉得一个完整的程序应该包含哪些部分？"},
              {"speaker": "学习者", "text": "应该要有输入、处理和输出吧？"},
              {"speaker": "导师", "text": "非常好！一个完整的程序通常包括三个阶段：输入（获取数据）、处理（计算和逻辑）、输出（显示结果）。让我们按照这个思路来设计我们的程序。"},
              {"speaker": "学习者", "text": "我们要做什么程序呢？"},
              {"speaker": "导师", "text": "我们来做一个个人信息管理程序。它的功能包括：收集用户的基本信息（姓名、年龄、身高、体重），计算年龄和BMI指数，然后输出一份格式化的个人信息报告。"},
              {"speaker": "学习者", "text": "听起来挺实用的！"},
              {"speaker": "导师", "text": "对，这个程序虽然简单，但涵盖了我们学过的所有知识点。而且你可以很容易地扩展它，比如添加更多的信息字段，或者把数据保存到文件中。"},
              {"speaker": "导师", "text": "让我们开始开发吧！首先进行需求分析。"}
            ],
            "exploreTask": {
              "title": "综合实战：开发个人信息管理程序",
              "description": "按照以下步骤开发程序：",
              "instructions": [
                "需求分析：确定程序需要哪些功能",
                "数据设计：确定需要哪些变量",
                "代码编写：实现各个功能模块",
                "测试调试：运行程序，检查是否有错误",
                "优化改进：改进代码质量和用户体验"
              ],
              "expectedOutcome": "完成一个完整的个人信息管理程序，可以收集信息、计算BMI、输出报告。"
            },
            "codePlayground": [
              {
                "title": "步骤1：需求分析和数据设计",
                "description": "确定程序需要收集哪些信息，需要哪些变量",
                "code": "# 需求分析：\n# 1. 收集用户信息：姓名、出生年份、身高、体重\n# 2. 计算：年龄、BMI指数\n# 3. 输出：格式化的个人信息报告\n\n# 数据设计：\n# name - 姓名（字符串）\n# birth_year - 出生年份（整数）\n# height - 身高（浮点数，单位：米）\n# weight - 体重（浮点数，单位：公斤）\n# age - 年龄（整数）\n# bmi - BMI指数（浮点数）",
                "output": "",
                "explanation": "在编写代码之前，先进行需求分析和数据设计，可以让我们的思路更加清晰。"
              },
              {
                "title": "步骤2：代码编写",
                "description": "实现完整的个人信息管理程序",
                "code": "print('=== 个人信息管理系统 ===')\nprint()\n\nname = input('请输入你的姓名：')\nbirth_year = int(input('请输入你的出生年份：'))\nheight = float(input('请输入你的身高（米）：'))\nweight = float(input('请输入你的体重（公斤）：'))\n\nage = 2026 - birth_year\nbmi = weight / (height * height)\n\nprint()\nprint('=== 个人信息报告 ===')\nprint('姓名：', name)\nprint('年龄：', age, '岁')\nprint('身高：', height, '米')\nprint('体重：', weight, '公斤')\nprint('BMI指数：', round(bmi, 2))\n\nif bmi < 18.5:\n    print('体型：偏瘦')\nelif bmi < 24:\n    print('体型：正常')\nelif bmi < 28:\n    print('体型：偏胖')\nelse:\n    print('体型：肥胖')\n\nprint()\nprint('=== 报告结束 ===')",
                "output": "=== 个人信息管理系统 ===\n\n请输入你的姓名：小明\n请输入你的出生年份：2000\n请输入你的身高（米）：1.75\n请输入你的体重（公斤）：65\n\n=== 个人信息报告 ===\n姓名： 小明\n年龄： 26 岁\n身高： 1.75 米\n体重： 65 公斤\nBMI指数： 21.22\n体型： 正常\n\n=== 报告结束 ===",
                "explanation": "这个程序整合了输入、计算、条件判断和输出，是一个完整的应用程序。"
              },
              {
                "title": "步骤3：优化改进",
                "description": "改进用户体验，让程序更友好",
                "code": "print('=' * 30)\nprint('   个人信息管理系统   ')\nprint('=' * 30)\nprint()\n\nname = input('👤 请输入你的姓名：')\nbirth_year = int(input('📅 请输入你的出生年份：'))\nheight = float(input('📏 请输入你的身高（米）：'))\nweight = float(input('⚖️ 请输入你的体重（公斤）：'))\n\nage = 2026 - birth_year\nbmi = weight / (height * height)\n\nprint()\nprint('=' * 30)\nprint('      个人信息报告      ')\nprint('=' * 30)\nprint('👤 姓名：', name)\nprint('🎂 年龄：', age, '岁')\nprint('📏 身高：', height, '米')\nprint('⚖️ 体重：', weight, '公斤')\nprint('📊 BMI指数：', round(bmi, 2))\n\nif bmi < 18.5:\n    print('🏥 体型：偏瘦，建议多补充营养！')\nelif bmi < 24:\n    print('✅ 体型：正常，继续保持！')\nelif bmi < 28:\n    print('⚠️ 体型：偏胖，建议适当运动！')\nelse:\n    print('🚨 体型：肥胖，建议健康饮食和规律运动！')\n\nprint('=' * 30)\nprint('     感谢使用本系统     ')\nprint('=' * 30)",
                "output": "==============================\n   个人信息管理系统   \n==============================\n\n👤 请输入你的姓名：小明\n📅 请输入你的出生年份：2000\n📏 请输入你的身高（米）：1.75\n⚖️ 请输入你的体重（公斤）：65\n\n==============================\n      个人信息报告      \n==============================\n👤 姓名： 小明\n🎂 年龄： 26 岁\n📏 身高： 1.75 米\n⚖️ 体重： 65 公斤\n📊 BMI指数： 21.22\n✅ 体型：正常，继续保持！\n==============================\n     感谢使用本系统     \n==============================",
                "explanation": "通过添加装饰性字符和表情符号，可以让程序的输出更加美观和友好。"
              }
            ],
            "principleExplained": "<h3>程序设计的基本流程</h3><p>开发一个程序通常需要经过以下步骤：需求分析（确定程序要做什么）→ 数据设计（确定需要哪些数据）→ 代码编写（实现功能）→ 测试调试（检查错误）→ 优化改进（提升质量）。</p><h3>代码可读性原则</h3><p>好的代码不仅要能运行，还要容易理解。使用有意义的变量名、添加适当的注释、保持代码结构清晰，这些都是提高代码可读性的重要方法。</p><h3>调试的基本方法</h3><p>调试是程序开发中不可或缺的环节。常用的调试方法包括：添加print语句查看变量值、使用try-except捕获异常、使用调试工具等。</p>",
            "reflection": "<p>✍️ <strong>思考一下：</strong></p><ul><li>这个程序还可以扩展哪些功能？</li><li>如果需要存储多个人的信息，应该怎么做？</li><li>如何把数据保存到文件中？</li></ul>",
            "checkpoint": {
              "title": "综合练习：完成个人信息管理程序",
              "description": "编写一个完整的个人信息管理程序，要求：",
              "requirements": [
                "收集姓名、出生年份、身高、体重",
                "计算年龄和BMI指数",
                "输出格式化的报告，包含体型判断",
                "添加适当的装饰和表情符号"
              ],
              "hint": "参考上面的示例代码，加入自己的创意。"
            },
            "commonPitfalls": [
              {"title": "缩进错误", "description": "Python使用缩进来表示代码块，缩进不一致会导致SyntaxError", "solution": "统一使用4个空格或1个制表符进行缩进"},
              {"title": "条件判断缺少冒号", "description": "if bmi < 18.5后面忘记加冒号会报错", "solution": "在if/elif/else/for/while/def/class等语句后添加冒号"},
              {"title": "输入格式错误", "description": "用户输入非数字内容导致类型转换失败", "solution": "可以添加输入验证或使用try-except处理异常"}
            ],
            "logicChain": {
              "from": ["编程概念 + print()基础", "变量定义与使用", "输入输出交互与类型转换"],
              "now": "综合实战项目",
              "to": ["第2章：Python基础语法", "条件判断", "循环语句"]
            },
            "nextAdventure": {
              "title": "第2章：Python基础语法",
              "description": "恭喜你完成了第1章的学习！在第2章中，我们将学习Python的基础语法规则，包括数据类型、运算符、表达式等，为后续的学习打下坚实的基础。",
              "preview": "第2章内容包括：基本数据类型、运算符与表达式、字符串操作、类型转换等。"
            }
          }
        }
      ]
    },
    {
      "id": 2,
      "title": "第2章：Python基础语法",
      "subtitle": "变量、数据类型、基本输出",
      "duration": "约90分钟",
      "lessons": 5,
      "icon": "📝",
      "lessonsList":         [
          {
            "id": "2-1",
            "title": "变量是什么",
            "icon": "📦",
            "status": "unlocked",
            "content": {
              "goals": [
                "理解变量是用来存储数据的命名容器",
                "掌握变量的赋值语法（变量名 = 值）",
                "了解变量命名规则（字母/数字/下划线、不能数字开头、区分大小写、不能是关键字）",
                "理解变量值可以随时修改，养成snake_case命名习惯"
              ],
              "prerequisites": [
                "掌握print()函数的基本用法",
                "理解程序是按顺序从上到下执行的"
              ],
              "storyOpening": "<p>小张是公司的行政专员，每天要处理大量数据——员工姓名、年龄、部门、工资……她把这些数据记在便利贴上，贴在电脑屏幕旁边。但问题是：</p><ul><li>📌 便利贴越来越多，屏幕都快贴满了</li><li>📌 数据更新时，需要撕掉旧的贴上新的，很麻烦</li><li>📌 想计算总工资时，需要把所有便利贴上的数字加一遍，容易出错</li></ul><p>如果有一种方法，能让电脑帮忙「记住」这些数据，需要的时候直接调用，修改的时候只改一处，该多好啊！</p><p><strong>变量，就是程序中的「便利贴」——一个贴了标签的盒子，用来存储数据。</strong></p>",
              "dialogueScene": [
                {
                  "speaker": "导师",
                  "text": "欢迎回来！上一章我们学会了让电脑说话（输出），现在我们要让电脑学会「记住东西」。你觉得记忆对人类来说重要吗？"
                },
                {
                  "speaker": "学习者",
                  "text": "当然重要！没有记忆我们就没法学习、没法工作。"
                },
                {
                  "speaker": "导师",
                  "text": "对，程序也是一样。如果程序不能记住数据，那它每次都得从头开始，永远做不了复杂的事情。所以我们需要变量——给数据贴个标签，让电脑能记住它。"
                },
                {
                  "speaker": "学习者",
                  "text": "变量到底是什么呢？"
                },
                {
                  "speaker": "导师",
                  "text": "想象你有一个收纳盒，你在上面贴了一张标签写着「姓名」，然后把写着「小明」的纸条放进去。以后你想知道盒子里是谁，看看标签就知道了。这个盒子就是变量，标签就是变量名，纸条就是变量的值。"
                },
                {
                  "speaker": "学习者",
                  "text": "哦！所以变量就是一个有名字的盒子，用来装数据？"
                },
                {
                  "speaker": "导师",
                  "text": "非常棒，你理解得很快！在Python中，我们这样写：<code>name = '小明'</code>。等号左边是变量名（标签），等号右边是值（纸条），这个等号叫「赋值运算符」，意思是把右边的值放进左边的变量里。"
                },
                {
                  "speaker": "学习者",
                  "text": "变量名可以随便取吗？"
                },
                {
                  "speaker": "导师",
                  "text": "好问题！变量名有一些规则：只能用字母、数字和下划线，不能以数字开头，不能是Python的关键字（比如print、if、for），而且大写和小写是不同的变量哦。比如<code>Name</code>和<code>name</code>是两个不同的变量。"
                },
                {
                  "speaker": "学习者",
                  "text": "有没有推荐的命名方式？"
                },
                {
                  "speaker": "导师",
                  "text": "Python社区推荐使用snake_case（蛇形命名法），也就是用小写字母，单词之间用下划线连接，比如<code>user_name</code>、<code>total_price</code>。这样读起来很清晰，对吧？"
                },
                {
                  "speaker": "学习者",
                  "text": "明白了！那变量的值可以改吗？"
                },
                {
                  "speaker": "导师",
                  "text": "当然可以！这就是「变量」名字的由来——它的值是可以变化的。比如你第一次考试得了80分，第二次得了95分，你可以直接修改score变量的值，旧的就被覆盖了。"
                },
                {
                  "speaker": "导师",
                  "text": "纸上得来终觉浅，让我们动手试试吧！"
                }
              ],
              "exploreTask": {
                "title": "动手探索：创建你的第一个变量",
                "description": "在右侧代码编辑器中，按照以下步骤操作：",
                "instructions": [
                  "定义一个变量 name，存储你的名字",
                  "定义一个变量 age，存储你的年龄",
                  "使用 print() 输出这两个变量的值",
                  "修改 age 的值为另一个数字，再次输出，观察变化",
                  "尝试定义一个以数字开头的变量名（如 1test），看看会发生什么"
                ],
                "expectedOutcome": "你会看到变量可以存储数据、输出数据，并且值可以被修改。以数字开头的变量名会报错。"
              },
              "codePlayground": [
                {
                  "title": "示例1：创建变量并输出",
                  "description": "最简单的变量用法——把数据存起来，需要时再取出来",
                  "code": "name = '小明'\nage = 25\nprint(name)\nprint(age)",
                  "output": "小明\n25",
                  "explanation": "第1行：把字符串'小明'存入变量name；第2行：把整数25存入变量age；第3-4行：取出变量的值并输出。"
                },
                {
                  "title": "示例2：变量值可以修改",
                  "description": "同一个变量可以先后存储不同的值，后面的会覆盖前面的",
                  "code": "score = 80\nprint('第一次考试：%d分' % score)\nscore = 95\nprint('第二次考试：%d分' % score)",
                  "output": "第一次考试：80分\n第二次考试：95分",
                  "explanation": "score先被赋值为80，输出后又被重新赋值为95。变量的值永远是最后一次赋值的结果。"
                },
                {
                  "title": "示例3：变量参与计算",
                  "description": "变量不仅能存储数据，还能像普通数字一样参与运算",
                  "code": "price = 99\nquantity = 3\ntotal = price * quantity\nprint('单价：%d元' % price)\nprint('数量：%d个' % quantity)\nprint('总价：%d元' % total)",
                  "output": "单价：99元\n数量：3个\n总价：297元",
                  "explanation": "变量price和quantity参与乘法运算，结果存入新变量total。注意这里用了%d格式化输出整数。"
                },
                {
                  "title": "示例4：变量命名规则演示",
                  "description": "合法的变量名 vs 非法的变量名，以及大小写区分",
                  "code": "user_name = '小红'\nuser_name_2 = '小刚'\n_user_temp = '临时用户'\n\nprint(user_name)\nprint(user_name_2)\nprint(_user_temp)\n\nName = '大写版本'\nname = '小写版本'\nprint('Name:', Name)\nprint('name:', name)",
                  "output": "小红\n小刚\n临时用户\nName: 大写版本\nname: 小写版本",
                  "explanation": "合法的变量名：字母开头、含下划线和数字。注意Name和name是两个不同的变量！Python严格区分大小写。"
                }
              ],
              "principleExplained": "<h3>变量的本质</h3><p>变量在计算机内存中占据一块空间。当你写<code>name = '小明'</code>时，Python在内存中创建了一块空间存放字符串'小明'，并把变量名name指向这块空间。你可以通过变量名来访问和修改这块空间中的数据。</p><h3>赋值运算符 = 的原理</h3><p>在Python中，等号=表示「赋值」，而不是数学中的「等于」。执行顺序是从右到左：先计算右边的值，再把结果赋给左边的变量。<code>x = 5</code>的意思是「把5放到变量x里」。如果需要判断相等，用的是两个等号==。</p><h3>Python的动态类型</h3><p>Python是动态类型语言，定义变量时不需要指定类型。Python会根据你赋的值自动判断类型。同一个变量可以在不同时间存储不同类型的数据，比如先存数字再存字符串，Python都能处理。</p><h3>snake_case命名规范</h3><p>Python社区推荐使用snake_case：全部小写字母，单词之间用下划线分隔。例如<code>user_name</code>、<code>max_score</code>、<code>total_price</code>。这种命名方式清晰易读，是Python代码的「文化习惯」。</p>",
              "reflection": "<p>✍️ <strong>思考一下：</strong></p><ul><li>如果变量不能修改值，那它还能叫「变量」吗？这叫什么？</li><li>为什么变量名不能以数字开头？你觉得这样设计有什么好处？</li><li>在你的日常工作或生活中，有哪些数据适合用变量来管理？</li></ul>",
              "checkpoint": {
                "title": "动手练习：个人信息卡片",
                "description": "定义三个变量分别存储你的姓名、年龄和所在城市，然后用print输出一段完整的自我介绍。",
                "hint": "定义name、age、city三个变量，然后用print输出，可以用逗号分隔多个输出内容。",
                "sampleAnswer": "name = '小红'\nage = 28\ncity = '上海'\nprint('大家好，我叫%s，今年%d岁，来自%s。' % (name, age, city))",
                "sampleOutput": "大家好，我叫小红，今年28岁，来自上海。"
              },
              "commonPitfalls": [
                {
                  "title": "变量名以数字开头",
                  "description": "写1name = '小明'会报SyntaxError，Python不允许变量名以数字开头",
                  "solution": "改为name1 = '小明'，数字放在字母后面就可以了"
                },
                {
                  "title": "使用Python关键字作为变量名",
                  "description": "写if = 10或print = 'hello'会报错，这些是Python的保留关键字，有特殊用途",
                  "solution": "避免使用if、for、while、print、class等关键字。可以用is_valid、for_each等替代"
                },
                {
                  "title": "变量名包含特殊字符",
                  "description": "写my-name = 10会报错，因为连字符-被Python理解为减号运算符",
                  "solution": "使用下划线代替：my_name = 10。变量名只能包含字母、数字和下划线"
                },
                {
                  "title": "混淆大小写变量",
                  "description": "定义了userName = '张三'，后面却用username来访问，结果找不到变量",
                  "solution": "Python严格区分大小写，userName和username是不同的变量。建议统一使用snake_case避免混淆"
                }
              ],
              "logicChain": {
                "from": [
                  "print()函数——学会了输出内容",
                  "编程的基本概念——知道了什么是程序"
                ],
                "now": "变量——学会了用有名字的容器存储和管理数据",
                "to": [
                  "基本数据类型——了解变量能存储哪些类型的数据",
                  "input()函数——获取用户输入存入变量",
                  "运算符——用变量进行计算"
                ]
              },
              "nextAdventure": {
                "title": "基本数据类型",
                "description": "现在你知道了变量是一个「盒子」，但盒子里能装什么类型的东西呢？数字、文字、是非判断……不同的数据类型有不同的用途和特性。",
                "preview": "下一课我们将认识Python的四种基本数据类型：整数、浮点数、字符串和布尔值，并学会用type()函数查看变量的类型。"
              }
            }
          },
          {
            "id": "2-2",
            "title": "基本数据类型",
            "icon": "📊",
            "status": "unlocked",
            "content": {
              "goals": [
                "理解Python中四种基本数据类型：整数(int)、浮点数(float)、字符串(str)、布尔值(bool)",
                "掌握type()函数查看变量类型",
                "能够区分不同数据类型的用途和适用场景"
              ],
              "prerequisites": [
                "掌握变量的定义和赋值",
                "了解print()函数的基本用法"
              ],
              "storyOpening": "<p>你去超市购物，收银员扫商品时，不同商品有不同的计量方式：</p><ul><li>🍎 苹果按「个」卖——整数（int），3个就是3，不能是3.5个</li><li>🥩 猪肉按「公斤」卖——小数（float），可以是0.85公斤</li><li>📛 会员卡上印着你的「名字」——文字（str），是一串字符</li><li>✅ 收银员问你「有会员卡吗？」——是非（bool），只有是/否两种答案</li></ul><p>在Python中，数据也分不同类型。不同类型的数据有不同的特性和用途：数字可以加减乘除，文字可以拼接搜索，布尔值可以判断对错。今天我们就来认识这四种基本数据类型。</p>",
              "dialogueScene": [
                {
                  "speaker": "导师",
                  "text": "上一课我们学会了用变量存储数据。现在我问你一个问题：18和'18'有什么不同？"
                },
                {
                  "speaker": "学习者",
                  "text": "嗯……看起来一样啊，都是18。"
                },
                {
                  "speaker": "导师",
                  "text": "在Python眼中，它们完全不同！18是数字，可以加减乘除；'18'是文字，就像你名字里的字，不能用来做数学运算。这就是数据类型的区别。"
                },
                {
                  "speaker": "学习者",
                  "text": "Python中有哪些数据类型呢？"
                },
                {
                  "speaker": "导师",
                  "text": "Python有四种最基本的数据类型：整数（int）——像年龄、人数这种没有小数点的数字；浮点数（float）——像价格、身高这种带小数点的数字；字符串（str）——像姓名、地址这种文字信息；布尔值（bool）——只有True和False两种，表示「是」或「否」。"
                },
                {
                  "speaker": "学习者",
                  "text": "怎么知道一个变量是什么类型呢？"
                },
                {
                  "speaker": "导师",
                  "text": "用type()函数！就像你问「这个盒子是什么材质的」，type()会告诉你盒子里装的是什么类型的数据。试试<code>type(18)</code>和<code>type('18')</code>，看看结果有什么不同？"
                },
                {
                  "speaker": "学习者",
                  "text": "整数和浮点数不都是数字吗？为什么要分两种？"
                },
                {
                  "speaker": "导师",
                  "text": "好问题！整数是精确的，浮点数可能有微小误差。比如银行里你的余额，用整数表示「分」比用浮点数表示「元」更精确。但日常计算中，浮点数更方便，比如计算商品折扣价。"
                },
                {
                  "speaker": "学习者",
                  "text": "布尔值只有两个值，能有什么用？"
                },
                {
                  "speaker": "导师",
                  "text": "布尔值虽然简单，但非常重要！它就像开关一样——灯是开还是关？用户是否成年？成绩是否及格？后面学习条件判断时，你会发现布尔值无处不在。"
                },
                {
                  "speaker": "导师",
                  "text": "理论说完了，让我们动手认识这些数据类型吧！"
                }
              ],
              "exploreTask": {
                "title": "动手探索：认识数据类型",
                "description": "在右侧代码编辑器中，创建不同类型的变量并用type()查看它们的类型：",
                "instructions": [
                  "定义一个整数变量，存储你的年龄，用type()查看类型",
                  "定义一个浮点数变量，存储你的身高（米），用type()查看类型",
                  "定义一个字符串变量，存储你的名字，用type()查看类型",
                  "定义一个布尔变量，存储「是否成年」的判断结果，用type()查看类型",
                  "尝试用type()查看 18 和 '18' 的类型，感受区别"
                ],
                "expectedOutcome": "你会看到四种不同的类型名：int、float、str、bool，并且理解数字和字符串的区别。"
              },
              "codePlayground": [
                {
                  "title": "示例1：认识整数（int）",
                  "description": "整数是没有小数点的数字，比如年龄、人数、页码",
                  "code": "age = 25\ncount = 100\nyear = 2026\n\nprint('年龄：%d' % age)\nprint('年龄的类型：')\nprint(type(age))\nprint('计数的类型：')\nprint(type(count))",
                  "output": "年龄：25\n年龄的类型：\n<type 'int'>\n计数的类型：\n<type 'int'>",
                  "explanation": "整数（int）适合存储没有小数部分的数字。Python可以处理任意大小的整数，不像有些语言有上限。"
                },
                {
                  "title": "示例2：认识浮点数（float）",
                  "description": "浮点数是有小数点的数字，比如价格、身高、温度",
                  "code": "price = 9.99\nheight = 1.75\ntemperature = 36.5\n\nprint('单价：%.2f元' % price)\nprint('身高的类型：')\nprint(type(height))\nprint('100除以3的结果：')\nresult = 100 / 3\nprint(result)\nprint('除法结果的类型：')\nprint(type(result))",
                  "output": "单价：9.99元\n身高的类型：\n<type 'float'>\n100除以3的结果：\n33.3333333333\n除法结果的类型：\n<type 'float'>",
                  "explanation": "浮点数（float）适合存储有小数部分的数字。注意：在Python中，除法运算（/）的结果总是浮点数，即使能整除。"
                },
                {
                  "title": "示例3：认识字符串（str）",
                  "description": "字符串是文字信息，用引号括起来",
                  "code": "name = '小明'\ngreeting = \"你好，世界！\"\nnumber_str = '100'\n\nprint(name)\nprint(greeting)\nprint('字符串的拼接：')\nfull = name + '说：' + greeting\nprint(full)\nprint('number_str的类型：')\nprint(type(number_str))",
                  "output": "小明\n你好，世界！\n字符串的拼接：\n小明说：你好，世界！\nnumber_str的类型：\n<type 'str'>",
                  "explanation": "字符串（str）用单引号或双引号括起来。注意：'100'是字符串，不是数字！字符串可以用+号拼接。"
                },
                {
                  "title": "示例4：认识布尔值（bool）",
                  "description": "布尔值只有True和False，表示真或假",
                  "code": "is_student = True\nis_married = False\nage = 20\nis_adult = age >= 18\n\nprint('是学生吗？', is_student)\nprint('结婚了吗？', is_married)\nprint('成年了吗？', is_adult)\nprint('is_adult的类型：')\nprint(type(is_adult))",
                  "output": "是学生吗？ True\n结婚了吗？ False\n成年了吗？ True\nis_adult的类型：\n<type 'bool'>",
                  "explanation": "布尔值（bool）只有True和False两个值，首字母必须大写。布尔值可以通过比较运算产生（如age >= 18）。"
                }
              ],
              "principleExplained": "<h3>为什么需要数据类型</h3><p>计算机底层用0和1存储所有数据。数据类型告诉计算机：这些0和1应该被解释为数字还是文字？不同类型的存储方式和运算规则都不同。比如整数运算和字符串运算就是完全不同的操作。</p><h3>整数 vs 浮点数</h3><p>整数（int）是精确的，但浮点数（float）在计算机中有精度限制。比如0.1 + 0.2在Python中可能不等于0.3，而是0.30000000000000004，这是浮点数存储方式导致的，不是Python的bug。对于需要精确计算的场景（如金融），应该使用整数（以分为单位）或专门的Decimal类型。</p><h3>字符串的本质</h3><p>字符串是一串字符的序列。每个字符（包括中文字、英文字母、数字、标点）都在内存中占用一定空间。Python中字符串是不可变的——你不能修改字符串中的某个字符，但可以创建新的字符串。</p><h3>布尔值的真值</h3><p>布尔值只有True和False。但在Python中，很多值都可以被当作布尔值使用：0、空字符串''、None被认为是False，非0数字、非空字符串被认为是True。这在进行条件判断时非常有用。</p>",
              "reflection": "<p>✍️ <strong>思考一下：</strong></p><ul><li>为什么'18' + '18'的结果是'1818'，而18 + 18的结果是36？</li><li>如果你要存储一个人的电话号码，应该用整数还是字符串？为什么？</li><li>银行账户余额应该用整数（分）还是浮点数（元）存储？为什么？</li></ul>",
              "checkpoint": {
                "title": "动手练习：类型识别器",
                "description": "定义四个变量，分别存储不同类型的数据，然后输出每个变量的类型和值。要求至少包含int、float、str、bool各一个。",
                "hint": "先定义四个变量，然后对每个变量使用print(type(变量名))来查看类型。",
                "sampleAnswer": "my_int = 42\nmy_float = 3.14\nmy_str = 'Python'\nmy_bool = True\n\nprint('值：%d，类型：' % my_int)\nprint(type(my_int))\nprint('值：%.2f，类型：' % my_float)\nprint(type(my_float))\nprint('值：%s，类型：' % my_str)\nprint(type(my_str))\nprint('值：%s，类型：' % my_bool)\nprint(type(my_bool))",
                "sampleOutput": "值：42，类型：\n<type 'int'>\n值：3.14，类型：\n<type 'float'>\n值：Python，类型：\n<type 'str'>\n值：True，类型：\n<type 'bool'>"
              },
              "commonPitfalls": [
                {
                  "title": "混淆数字和数字字符串",
                  "description": "写了score = '95'（字符串），然后试图做 score + 5，结果报错TypeError",
                  "solution": "记住：带引号的是字符串，不带引号的才是数字。'95'是字符串，95是整数。"
                },
                {
                  "title": "布尔值首字母没有大写",
                  "description": "写了is_ok = true（小写），Python报错NameError: name 'true' is not defined",
                  "solution": "Python的布尔值必须首字母大写：True和False。这和很多其他语言不同，需要特别注意。"
                },
                {
                  "title": "字符串忘加引号",
                  "description": "写了name = 小明（没有引号），Python把小明当成了变量名，报错NameError",
                  "solution": "所有文本内容必须用引号括起来：name = '小明'。Python会把没加引号的内容当作变量名。"
                },
                {
                  "title": "整数和浮点数运算结果类型的误解",
                  "description": "以为整数除以整数一定得到整数，但Python中除法(/)总是返回浮点数",
                  "solution": "如果需要整数除法（向下取整），使用//运算符：10 // 3 = 3。普通除法/总是返回浮点数。"
                }
              ],
              "logicChain": {
                "from": [
                  "变量——学会了用有名字的容器存储数据"
                ],
                "now": "基本数据类型——知道了变量能存储哪些类型的数据及其特性",
                "to": [
                  "注释——学会给代码添加说明",
                  "input()函数——获取用户输入并判断类型",
                  "类型转换——在不同类型之间转换"
                ]
              },
              "nextAdventure": {
                "title": "注释的用法",
                "description": "你现在知道了不同类型的数据，但写代码不只是写给自己看的。如何让代码更容易被他人理解？如何给自己留「笔记」？",
                "preview": "下一课我们将学习注释——代码中的「便利贴」，它不会被执行，但能让代码变得清晰易懂。"
              }
            }
          },
          {
            "id": "2-3",
            "title": "注释的用法",
            "icon": "📝",
            "status": "unlocked",
            "content": {
              "goals": [
                "掌握单行注释（#）的写法",
                "掌握多行注释（\"\"\"或'''）的写法",
                "理解注释的作用：解释代码意图、辅助调试、编写文档",
                "养成良好的注释习惯——解释「为什么」而不是「做了什么」"
              ],
              "prerequisites": [
                "掌握变量和基本数据类型",
                "理解代码是按照从上到下顺序执行的"
              ],
              "storyOpening": "<p>小王一个月前写了一段代码，用来统计部门销售数据。今天老板让他修改一下统计规则，他打开代码一看——完全看不懂自己当时写了什么！变量名是a、b、c，逻辑绕来绕去，没有一句说明。他花了整整一个下午才重新理解自己的代码。</p><p>如果当时写代码的时候，加一些「笔记」就好了……</p><p><strong>注释，就是代码中的「笔记」。它是写给人看的，不是写给电脑看的。Python会自动忽略注释，但它能帮你（和同事）在未来理解代码。</strong></p>",
              "dialogueScene": [
                {
                  "speaker": "导师",
                  "text": "在学习新知识之前，我想问你一个问题：你平时看书或学习时，会做笔记吗？"
                },
                {
                  "speaker": "学习者",
                  "text": "会的，我会在重要的地方划线，或者写一些批注。"
                },
                {
                  "speaker": "导师",
                  "text": "为什么做笔记呢？"
                },
                {
                  "speaker": "学习者",
                  "text": "方便以后复习，能快速回忆起当时学的内容。"
                },
                {
                  "speaker": "导师",
                  "text": "对！代码中的注释就是同样的道理。你写的代码，一个月后可能自己都看不懂了，更别说同事来看。注释就是代码中的「批注」，帮助你和其他人理解代码。"
                },
                {
                  "speaker": "学习者",
                  "text": "Python中怎么写注释呢？"
                },
                {
                  "speaker": "导师",
                  "text": "最简单的是单行注释，用#号开头。Python看到#号，就会忽略这一行#号后面的内容。比如<code># 这是注释，不会被执行</code>。"
                },
                {
                  "speaker": "学习者",
                  "text": "那如果我想写很多行注释呢？"
                },
                {
                  "speaker": "导师",
                  "text": "可以用三个引号把注释内容包起来，三个单引号'''或三个双引号\"\"\"都可以。这种多行注释可以写很多行，适合写详细的说明，比如函数的功能介绍、参数说明等。"
                },
                {
                  "speaker": "学习者",
                  "text": "注释应该写什么内容呢？"
                },
                {
                  "speaker": "导师",
                  "text": "这是一个非常重要的问题！好的注释解释「为什么这样做」，而不是「做了什么」。比如<code># 乘以1.1是因为加上了10%的税</code>比<code># 乘以1.1</code>更有价值。代码本身已经说明了「做了什么」，注释应该补充「为什么」。"
                },
                {
                  "speaker": "学习者",
                  "text": "那注释是不是越多越好？"
                },
                {
                  "speaker": "导师",
                  "text": "不是哦。注释太多反而会干扰阅读。好的代码本身就应该有自解释性——变量名清晰、逻辑简单。注释是用来补充代码无法表达的信息的。就像做菜，调味料放适量就好，放太多反而毁了一道菜。"
                },
                {
                  "speaker": "导师",
                  "text": "让我们来试试写注释吧！"
                }
              ],
              "exploreTask": {
                "title": "动手探索：给代码添加注释",
                "description": "在右侧代码编辑器中，给一段代码添加不同类型的注释：",
                "instructions": [
                  "在代码开头用单行注释（#）写明这段代码的功能",
                  "在关键变量旁边用行尾注释说明变量的含义",
                  "在代码末尾用多行注释（\"\"\"...\"\"\"）写一段使用说明",
                  "尝试用#注释掉一行print代码，运行看看是否还执行"
                ],
                "expectedOutcome": "你会看到注释不会影响程序运行，但能让代码更加清晰易懂。被注释掉的代码不会被执行。"
              },
              "codePlayground": [
                {
                  "title": "示例1：单行注释",
                  "description": "使用#号写单行注释，说明代码的意图",
                  "code": "# 计算商品折后价格\n# 作者：小明，日期：2026年7月\n\noriginal_price = 200  # 原价\nprint('原价：%d元' % original_price)\n\ndiscount = 0.8  # 打八折\nfinal_price = original_price * discount\nprint('折后价：%.1f元' % final_price)",
                  "output": "原价：200元\n折后价：160.0元",
                  "explanation": "#号后面的内容被Python忽略，但能帮助读者理解代码。行尾注释（在代码后面加#）说明该行代码的作用。"
                },
                {
                  "title": "示例2：用注释临时禁用代码",
                  "description": "注释可以用来临时「关掉」某行代码，用于调试",
                  "code": "print('第一行：正常执行')\n# print('第二行：被注释掉了，不会执行')\nprint('第三行：正常执行')\n\n# 调试时可以用注释临时关闭某些代码\n# print('这段调试信息暂时不需要了')",
                  "output": "第一行：正常执行\n第三行：正常执行",
                  "explanation": "被#注释掉的行完全不会执行，这是一种常用的调试技巧——不想删除代码但又想暂时禁用它时，就加个#号。"
                },
                {
                  "title": "示例3：多行注释",
                  "description": "使用三个引号书写多行注释，适合写详细说明",
                  "code": "\"\"\"\n程序名称：BMI计算器\n功能：根据身高和体重计算BMI指数\n计算公式：BMI = 体重(kg) / 身高(m)的平方\n注意事项：\n  - 身高单位为米，不是厘米\n  - 体重单位为公斤，不是斤\n\"\"\"\n\nheight = 1.75\nweight = 70\nbmi = weight / (height * height)\nprint('BMI指数：%.1f' % bmi)",
                  "output": "BMI指数：22.9",
                  "explanation": "三个双引号之间的内容是多行注释，Python会忽略它们。适合在程序开头写功能说明、作者信息、使用注意事项等。"
                },
                {
                  "title": "示例4：好的注释 vs 坏的注释",
                  "description": "对比好注释和坏注释，理解注释应该写什么",
                  "code": "# 坏的注释：重复代码本身\n# x = x + 1  # 把x加1\n\n# 好的注释：解释为什么这样做\nx = 100\nx = x + 1  # 因为编号从1开始，而索引从0开始，所以需要+1\n\nprint('修正后的编号：%d' % x)",
                  "output": "修正后的编号：101",
                  "explanation": "好的注释解释「为什么」——为什么需要+1？因为业务规则要求编号从1开始。坏的注释只是重复代码，没有提供额外信息。"
                }
              ],
              "principleExplained": "<h3>注释的工作原理</h3><p>Python解释器在读取代码时，会跳过所有注释内容。注释不会被编译，不会影响程序的运行速度。所以不用担心注释会让程序变慢——大胆地写注释！</p><h3>单行注释 vs 多行注释</h3><p>单行注释（#）适合简短说明，多行注释（\"\"\"...\"\"\"）适合详细文档。在Python中，多行注释实际上是一个字符串字面量——Python读取它后发现它没有被赋给任何变量，就把它丢弃了。所以严格来说，Python没有真正的多行注释语法，但三引号字符串起到了同样的效果。</p><h3>注释的最佳实践</h3><p>1. 解释「为什么」而不是「做了什么」——代码本身已经说明了做了什么；2. 保持注释的时效性——修改代码时同步更新注释；3. 不要注释掉大段旧代码——直接删除，用版本控制工具（如Git）找回；4. 注释要简洁但不失完整性——一句话能说清楚就不要写一段话。</p>",
              "reflection": "<p>✍️ <strong>思考一下：</strong></p><ul><li>你曾经有没有过「看不懂自己写的代码」的经历？如果有注释会怎样？</li><li>为什么说「好代码本身就是最好的注释」？什么样的代码不需要注释也能看懂？</li><li>写注释时，你是否会考虑「这段注释对一个月后的我有没有帮助」？</li></ul>",
              "checkpoint": {
                "title": "动手练习：给代码写注释",
                "description": "下面有一段没有注释的代码。请为它添加合适的注释，让任何看到这段代码的人都能理解它的功能。",
                "hint": "考虑在程序开头写功能说明，在关键变量旁写含义，在计算逻辑旁写原因。",
                "sampleAnswer": "# 计算个人所得税（简化版）\n# 规则：月收入超过5000元的部分按20%征税\n\nincome = 8000  # 月收入\nthreshold = 5000  # 起征点\ntax_rate = 0.2  # 税率20%\n\ntaxable = income - threshold  # 应纳税所得额\ntax = taxable * tax_rate  # 应缴税额\n\nprint('月收入：%d元' % income)\nprint('起征点：%d元' % threshold)\nprint('应缴税额：%.1f元' % tax)",
                "sampleOutput": "月收入：8000元\n起征点：5000元\n应缴税额：600.0元"
              },
              "commonPitfalls": [
                {
                  "title": "注释符号写错",
                  "description": "用了其他语言的注释符号，如//或/*...*/，在Python中会报错",
                  "solution": "Python的单行注释只用#号，多行注释用三个引号'''或\"\"\"。不要混用其他语言的注释语法。"
                },
                {
                  "title": "注释和代码不一致",
                  "description": "修改了代码但没有更新注释，导致注释说的和代码做的不一样，误导读者",
                  "solution": "每次修改代码后，检查相关注释是否需要更新。过时的注释比没有注释更糟糕！"
                },
                {
                  "title": "过度注释",
                  "description": "每行代码都写注释，比如x = 1 # 把1赋给x，这种注释毫无意义",
                  "solution": "只注释「不明显的」内容。代码本身已经能说明的问题，不需要再加注释。注释应该补充代码无法表达的信息。"
                },
                {
                  "title": "用注释保留大段旧代码",
                  "description": "把不需要的代码用#注释掉保留着，导致代码文件越来越长，阅读困难",
                  "solution": "不需要的代码直接删除。如果担心以后会用到，用版本控制工具（如Git）管理代码历史。"
                }
              ],
              "logicChain": {
                "from": [
                  "变量——学会了存储数据",
                  "基本数据类型——知道了数据的分类"
                ],
                "now": "注释——学会了给代码添加说明，让代码更易读易维护",
                "to": [
                  "input()函数——获取用户输入",
                  "运算符——对数据进行计算",
                  "类型转换——在不同类型之间转换"
                ]
              },
              "nextAdventure": {
                "title": "input输入——让程序和你对话",
                "description": "现在你写的代码可以存储数据、区分类型、添加注释，但还缺少一个关键能力——和用户互动。如果程序能问你问题，你回答后它再处理，那该多好！",
                "preview": "下一课我们将学习input()函数，让程序能够接收用户的键盘输入，实现真正的交互式编程。"
              }
            }
          },
          {
            "id": "2-4",
            "title": "input输入——让程序和你对话",
            "icon": "⌨️",
            "status": "unlocked",
            "content": {
              "goals": [
                "掌握input()函数的使用方法，显示提示文字并获取用户输入",
                "理解input()返回值的类型——永远是字符串（str）",
                "学会input与print配合实现交互式程序"
              ],
              "prerequisites": [
                "掌握变量定义和赋值",
                "掌握print()函数输出",
                "了解基本数据类型（尤其是字符串）"
              ],
              "storyOpening": "<p>小李写了一个计算BMI指数的程序，每次运行之前都要手动修改代码里的身高和体重数值。他给同事用，同事说：「我还得打开代码改数字？太麻烦了！能不能让我直接输入？」</p><p>小李想了想——确实，如果程序能像聊天一样，问一句「请输入你的身高」，然后用户输入数据，程序自动计算，那该多方便！</p><p><strong>input()函数，就是让程序能和用户「对话」的工具。它显示提示文字，等待用户输入，然后把输入的内容返回给程序。</strong></p>",
              "dialogueScene": [
                {
                  "speaker": "导师",
                  "text": "到目前我们写的程序，数据都是写在代码里的。这样有个问题——每次处理不同的数据，都得改代码。有没有更好的办法？"
                },
                {
                  "speaker": "学习者",
                  "text": "能不能让程序在运行时问用户要数据？"
                },
                {
                  "speaker": "导师",
                  "text": "太棒了！这就是input()函数的作用。你可以把它想象成程序向用户提问：<code>name = input('请问你叫什么名字？')</code>。程序会显示「请问你叫什么名字？」，然后等着你输入，输入的内容会存到name变量里。"
                },
                {
                  "speaker": "学习者",
                  "text": "就这么简单？那我输入的内容是什么类型？"
                },
                {
                  "speaker": "导师",
                  "text": "这个问题问到点子上了！input()返回的永远是字符串（str），不管你输入的是数字还是文字。比如你输入了18，程序拿到的是字符串'18'，不是整数18。"
                },
                {
                  "speaker": "学习者",
                  "text": "那如果我想输入数字做计算怎么办？"
                },
                {
                  "speaker": "导师",
                  "text": "那就需要类型转换——用int()或float()把字符串转成数字。这是下一课的重点，今天我们先把input()的基本用法学好。"
                },
                {
                  "speaker": "学习者",
                  "text": "input()里面的提示文字一定要写吗？"
                },
                {
                  "speaker": "导师",
                  "text": "不一定，但强烈建议写！如果没有提示文字，用户看到一个空空的输入框，完全不知道要输入什么，体验会很差。好的提示文字应该清晰告诉用户：需要输入什么、格式是什么。"
                },
                {
                  "speaker": "学习者",
                  "text": "我可以写一个聊天机器人吗？"
                },
                {
                  "speaker": "导师",
                  "text": "当然可以！input()和print()配合使用，就能实现简单的对话。程序问一个问题，用户回答，程序再根据回答做出反应。这就是交互式程序的雏形！"
                },
                {
                  "speaker": "导师",
                  "text": "让我们来写一个「程序和你对话」的小程序吧！"
                }
              ],
              "exploreTask": {
                "title": "动手探索：让程序和你对话",
                "description": "在右侧代码编辑器中，编写一个交互式程序：",
                "instructions": [
                  "使用input()获取用户的姓名",
                  "使用input()获取用户的年龄（先不要做类型转换）",
                  "使用print()输出一段个性化的欢迎语",
                  "尝试用type()查看input()获取的内容是什么类型",
                  "思考：如果你输入了数字，它是什么类型？"
                ],
                "expectedOutcome": "你会看到程序能接收你的输入并输出个性化内容。type()会告诉你，无论输入什么，input()返回的都是str类型。"
              },
              "codePlayground": [
                {
                  "title": "示例1：最简单的交互",
                  "description": "获取用户姓名并打招呼",
                  "code": "name = input('请问你叫什么名字？')\nprint('你好，%s！' % name)\nprint('很高兴认识你！')",
                  "output": "请问你叫什么名字？小明\n你好，小明！\n很高兴认识你！",
                  "explanation": "input()显示提示文字，等待用户输入。用户输入的内容被存入name变量，然后print()用它来输出个性化问候。"
                },
                {
                  "title": "示例2：验证input返回的类型",
                  "description": "用type()检查input()返回值的类型，加深理解",
                  "code": "user_input = input('请输入任意内容：')\nprint('你输入的内容是：%s' % user_input)\nprint('它的类型是：')\nprint(type(user_input))",
                  "output": "请输入任意内容：123\n你输入的内容是：123\n它的类型是：\n<type 'str'>",
                  "explanation": "即使你输入了数字123，input()返回的依然是字符串'123'，不是整数。注意看输出中type()的结果是<type 'str'>。"
                },
                {
                  "title": "示例3：多轮对话",
                  "description": "用多个input()实现多轮对话，收集多项信息",
                  "code": "print('=== 用户信息收集 ===')\nname = input('你的姓名：')\nage = input('你的年龄：')\ncity = input('你所在的城市：')\n\nprint()\nprint('=== 信息确认 ===')\nprint('姓名：%s' % name)\nprint('年龄：%s' % age)\nprint('城市：%s' % city)\nprint('感谢你的配合！')",
                  "output": "=== 用户信息收集 ===\n你的姓名：小红\n你的年龄：28\n你所在的城市：北京\n\n=== 信息确认 ===\n姓名：小红\n年龄：28\n城市：北京\n感谢你的配合！",
                  "explanation": "每个input()都会等待用户输入后才能继续。程序会按顺序执行，一个接一个地收集信息，最后统一输出确认。"
                },
                {
                  "title": "示例4：input结合简单计算",
                  "description": "获取用户输入的数字，进行简单计算（需要类型转换）",
                  "code": "print('=== 年龄计算器 ===')\nbirth_year = input('请输入你的出生年份：')\ncurrent_year = 2026\nage = current_year - int(birth_year)\nprint('你今年大约%d岁' % age)",
                  "output": "=== 年龄计算器 ===\n请输入你的出生年份：2000\n你今年大约26岁",
                  "explanation": "注意这里用了int(birth_year)把字符串转换成整数，才能进行减法计算。如果不转换，字符串和整数不能直接相减。"
                }
              ],
              "principleExplained": "<h3>input()的工作原理</h3><p>当程序执行到input()时，会暂停运行，在屏幕上显示提示文字，等待用户从键盘输入内容并按下回车键。用户输入的内容作为字符串返回，程序继续执行。这个过程就像程序在等你回答问题。</p><h3>为什么input()总是返回字符串</h3><p>因为用户输入的是键盘敲击的字符序列，计算机接收到的是字符流，本质上就是字符串。即使你输入了数字，计算机也是先接收到字符'1'、'2'、'3'，然后组合成字符串'123'。Python选择让input()返回字符串而不是自动判断类型，是为了保持一致性——你可以后续根据需要自行转换。</p><h3>input()与print()的配合</h3><p>input()负责「输入」——从用户获取数据；print()负责「输出」——向用户展示数据。这两个函数配合使用，就构成了程序与用户交互的基础。这是所有交互式程序的核心模式。</p>",
              "reflection": "<p>✍️ <strong>思考一下：</strong></p><ul><li>如果你开发的程序要给别人用，input()的提示文字应该怎么写才能让用户不困惑？</li><li>用户输入的内容可能和程序期望的不一样（比如让你输入数字却输入了字母），程序应该怎么处理？</li><li>你能想到哪些场景非常适合用input()来实现交互？</li></ul>",
              "checkpoint": {
                "title": "动手练习：自我介绍生成器",
                "description": "编写一个程序，依次询问用户的姓名、年龄、爱好，然后输出一段格式化的自我介绍。",
                "hint": "用三个input()分别获取信息，然后用print()输出。年龄不需要计算，直接用字符串输出即可。",
                "sampleAnswer": "print('=== 自我介绍生成器 ===')\nprint()\nname = input('请输入你的姓名：')\nage = input('请输入你的年龄：')\nhobby = input('请输入你的爱好：')\nprint()\nprint('=== 自我介绍 ===')\nprint('大家好，我叫%s，今年%s岁，喜欢%s。很高兴认识大家！' % (name, age, hobby))",
                "sampleOutput": "=== 自我介绍生成器 ===\n\n请输入你的姓名：小红\n请输入你的年龄：25\n请输入你的爱好：编程\n\n=== 自我介绍 ===\n大家好，我叫小红，今年25岁，喜欢编程。很高兴认识大家！"
              },
              "commonPitfalls": [
                {
                  "title": "忘记input()返回的是字符串",
                  "description": "写了age = input('年龄：')，然后用age + 1计算，报错TypeError: cannot concatenate 'str' and 'int'",
                  "solution": "记住：input()永远返回字符串。如果需要数字计算，必须用int()或float()转换：age = int(input('年龄：'))。"
                },
                {
                  "title": "提示文字不够清晰",
                  "description": "input('输入：')，用户完全不知道要输入什么，体验很差",
                  "solution": "提示文字要明确：input('请输入你的年龄（整数）：')。告诉用户需要什么、格式是什么。"
                },
                {
                  "title": "忘记给input()的结果赋值",
                  "description": "写了input('姓名：')但没有用变量接收，输入的内容就丢失了",
                  "solution": "input()返回的值必须用变量接收：name = input('姓名：')。否则输入的内容会被丢弃，无法使用。"
                },
                {
                  "title": "在Python2环境中使用input()",
                  "description": "在Python2中，input()会尝试把输入当作代码执行，有安全风险",
                  "solution": "确保使用Python3环境。在Python3中，input()安全地返回字符串。本课程所有代码基于Python3。"
                }
              ],
              "logicChain": {
                "from": [
                  "变量——学会了存储数据",
                  "print()函数——学会了输出内容",
                  "数据类型——知道了字符串的概念"
                ],
                "now": "input()函数——学会了获取用户输入，实现程序与用户的交互",
                "to": [
                  "数据类型转换——学会把input的字符串转为数字进行计算",
                  "条件判断——根据用户输入做出不同反应",
                  "循环——反复获取用户输入"
                ]
              },
              "nextAdventure": {
                "title": "数据类型转换",
                "description": "你学会了用input()获取用户输入，但拿到的总是字符串。如果要计算用户输入的数字，就需要「类型转换」——把字符串变成整数或浮点数，把数字变成字符串来拼接。",
                "preview": "下一课我们将学习int()、float()、str()等转换函数，还会遇到一些有趣的「陷阱」——比如int(9.9)的结果是9而不是10！"
              }
            }
          },
          {
            "id": "2-5",
            "title": "数据类型转换",
            "icon": "🔄",
            "status": "unlocked",
            "content": {
              "goals": [
                "掌握int()、float()、str()、bool()转换函数的使用",
                "理解int(9.9)截断陷阱——int()是直接截断小数部分，不是四舍五入",
                "理解input()返回值需要先转换才能进行计算",
                "了解转换失败的情况（如int('abc')会报错）"
              ],
              "prerequisites": [
                "掌握input()函数的使用",
                "理解四种基本数据类型（int、float、str、bool）",
                "掌握变量赋值"
              ],
              "storyOpening": "<p>小陈写了一个购物计算器，让用户输入商品单价和数量，然后计算总价。他写了这样的代码：</p><pre>price = input('请输入单价：')\nquantity = input('请输入数量：')\ntotal = price * quantity\nprint('总价：', total)</pre><p>结果程序报错了！Python说：<code>can't multiply sequence by non-int of type 'str'</code>。小陈一头雾水——明明输入的是数字，怎么就不能乘了？</p><p>问题出在：input()返回的是字符串，字符串不能直接相乘。他需要先把字符串「转换」成数字。</p><p><strong>类型转换，就是在不同数据类型之间「翻译」——把字符串翻译成数字，把数字翻译成字符串，让不同类型的数据能够协作。</strong></p>",
              "dialogueScene": [
                {
                  "speaker": "导师",
                  "text": "上一课我们学了input()，你注意到了吗——input()返回的都是字符串，但有时候我们需要数字来做计算。这该怎么办呢？"
                },
                {
                  "speaker": "学习者",
                  "text": "是不是可以把字符串变成数字？"
                },
                {
                  "speaker": "导师",
                  "text": "没错！Python提供了几个内置函数来做类型转换：int()把数据转成整数，float()转成浮点数，str()转成字符串，bool()转成布尔值。就像把人民币换成美元一样——数值可能变了，但代表的价值是等价的。"
                },
                {
                  "speaker": "学习者",
                  "text": "怎么用呢？"
                },
                {
                  "speaker": "导师",
                  "text": "很简单，把要转换的数据放在括号里就行。比如<code>int('18')</code>把字符串'18'转成整数18，<code>str(18)</code>把整数18转成字符串'18'，<code>float('3.14')</code>把字符串'3.14'转成浮点数3.14。"
                },
                {
                  "speaker": "学习者",
                  "text": "那int(9.9)会变成什么？10吗？"
                },
                {
                  "speaker": "导师",
                  "text": "这是一个非常经典的陷阱！int(9.9)的结果是9，不是10。int()是直接截断小数部分，而不是四舍五入。如果你想要四舍五入，需要用round()函数：round(9.9)的结果是10。"
                },
                {
                  "speaker": "学习者",
                  "text": "原来如此！那如果转换失败会怎样？比如int('abc')？"
                },
                {
                  "speaker": "导师",
                  "text": "会报错！因为'abc'根本不是一个数字，Python不知道怎么把它转成整数。所以进行类型转换时，要确保内容是可以转换的。后面我们会学习异常处理来优雅地应对这种情况。"
                },
                {
                  "speaker": "学习者",
                  "text": "bool()转换有什么规则吗？"
                },
                {
                  "speaker": "导师",
                  "text": "bool()转换遵循一个简单的规则：空的东西（如0、0.0、''、None）转成False，非空的东西转成True。比如bool(0)是False，bool(1)是True，bool('')是False，bool('hello')是True。"
                },
                {
                  "speaker": "导师",
                  "text": "理论讲完了，让我们动手实践，特别注意那些容易踩的坑！"
                }
              ],
              "exploreTask": {
                "title": "动手探索：类型转换实战",
                "description": "在右侧代码编辑器中，进行各种类型转换实验：",
                "instructions": [
                  "用int()把字符串'123'转成整数，验证结果",
                  "用float()把字符串'3.14'转成浮点数，验证结果",
                  "用str()把整数456转成字符串，验证能否拼接",
                  "尝试int(9.9)，观察结果是不是9（截断而不是四舍五入）",
                  "尝试int('abc')，观察报错信息",
                  "用bool()转换不同的值（0、1、''、'hello'），观察规律"
                ],
                "expectedOutcome": "你会掌握四种转换函数的使用，理解int()截断陷阱，并且知道什么情况下转换会失败。"
              },
              "codePlayground": [
                {
                  "title": "示例1：字符串转数字进行计算",
                  "description": "把input()获取的字符串转成数字，然后进行计算",
                  "code": "price_str = input('请输入单价：')\nquantity_str = input('请输入数量：')\n\nprice = float(price_str)\nquantity = int(quantity_str)\ntotal = price * quantity\n\nprint('单价：%.2f元' % price)\nprint('数量：%d个' % quantity)\nprint('总价：%.2f元' % total)",
                  "output": "请输入单价：9.99\n请输入数量：3\n单价：9.99元\n数量：3个\n总价：29.97元",
                  "explanation": "关键步骤：float(price_str)把字符串'9.99'转成浮点数9.99，int(quantity_str)把字符串'3'转成整数3。转换后才能进行乘法运算。"
                },
                {
                  "title": "示例2：int()截断陷阱",
                  "description": "演示int()截断小数部分，以及round()四舍五入的区别",
                  "code": "print('int(9.9) = %d (截断，不是四舍五入!)' % int(9.9))\nprint('int(9.1) = %d' % int(9.1))\nprint('int(-3.7) = %d (负数也是截断)' % int(-3.7))\nprint()\nprint('round(9.9) = %d (四舍五入)' % round(9.9))\nprint('round(9.1) = %d' % round(9.1))\nprint('round(9.5) = %d' % round(9.5))",
                  "output": "int(9.9) = 9 (截断，不是四舍五入!)\nint(9.1) = 9\nint(-3.7) = -3 (负数也是截断)\n\nround(9.9) = 10 (四舍五入)\nround(9.1) = 9\nround(9.5) = 10",
                  "explanation": "int()直接丢弃小数部分，不进行四舍五入。int(9.9) → 9，int(-3.7) → -3。如果需要四舍五入，用round()函数。"
                },
                {
                  "title": "示例3：数字转字符串拼接",
                  "description": "把数字转成字符串，然后和其他字符串拼接",
                  "code": "score = 95\nrank = 3\n\nmessage = '你的成绩是' + str(score) + '分，排名第' + str(rank) + '名'\nprint(message)\n\npercent = 0.856\nprint('完成率：' + str(percent * 100) + '%')",
                  "output": "你的成绩是95分，排名第3名\n完成率：85.6%",
                  "explanation": "str(score)把整数95转成字符串'95'，然后才能和其他字符串用+号拼接。如果不转换，整数和字符串不能直接拼接。"
                },
                {
                  "title": "示例4：bool()转换规则",
                  "description": "探索bool()转换的规律——哪些值转成False，哪些转成True",
                  "code": "print('bool(0) = %s' % bool(0))\nprint('bool(1) = %s' % bool(1))\nprint('bool(-1) = %s' % bool(-1))\nprint('bool(0.0) = %s' % bool(0.0))\nprint('bool(0.1) = %s' % bool(0.1))\nprint('bool(\"\") = %s' % bool(''))\nprint('bool(\"hello\") = %s' % bool('hello'))\nprint('bool(0) and bool(1) = %s' % (bool(0) and bool(1)))",
                  "output": "bool(0) = False\nbool(1) = True\nbool(-1) = True\nbool(0.0) = False\nbool(0.1) = True\nbool(\"\") = False\nbool(\"hello\") = True\nbool(0) and bool(1) = False",
                  "explanation": "bool()转换规则：0、0.0、空字符串''转成False；非零数字、非空字符串转成True。注意：负数也是True！"
                }
              ],
              "principleExplained": "<h3>类型转换的本质</h3><p>类型转换不是改变原数据的类型（Python中数据是不可变的），而是创建一个新的、不同类型的数据。比如int('18')不是把字符串'18'变成整数，而是创建一个新的整数18。</p><h3>int()截断 vs round()四舍五入</h3><p>int()采用「向零取整」策略——直接丢弃小数部分。这对正数来说是向下取整，对负数来说是向上取整。int(3.7) = 3，int(-3.7) = -3。而round()采用四舍五入（严格说是银行家舍入法，对.5的情况向最近的偶数舍入）。日常使用中，如果需要四舍五入，用round()。</p><h3>转换失败的原因</h3><p>int('abc')会报ValueError，因为'abc'不是合法的数字格式。int('123abc')也不行。但是int(' 123 ')是可以的——Python会自动去除首尾空格。float('3.14')可以，float('3')也可以（自动变成3.0），但float('3.14.15')不行。</p><h3>隐式转换 vs 显式转换</h3><p>Python在有些情况下会自动进行类型转换（隐式转换），比如整数和浮点数运算时，整数会自动转为浮点数：3 + 0.14 = 3.14。但大多数情况下，我们需要显式调用转换函数来确保类型正确。</p>",
              "reflection": "<p>✍️ <strong>思考一下：</strong></p><ul><li>为什么Python不自动把input()返回的字符串转成数字？这样不是更方便吗？</li><li>如果用户输入了「十八」而不是「18」，int()能转换吗？这说明了什么？</li><li>在日常编程中，你觉得哪种类型转换最常用？为什么？</li></ul>",
              "checkpoint": {
                "title": "动手练习：实用的购物计算器",
                "description": "编写一个购物计算器程序，要求用户输入商品名称、单价、数量，然后计算总价并输出格式化的账单。要注意类型转换！",
                "hint": "名称用input直接获取（字符串），单价用float(input())，数量用int(input())，总价 = 单价 × 数量。",
                "sampleAnswer": "print('=' * 30)\nprint('   购物计算器')\nprint('=' * 30)\n\nname = input('请输入商品名称：')\nprice = float(input('请输入单价（元）：'))\nquantity = int(input('请输入数量：'))\n\ntotal = price * quantity\n\nprint()\nprint('=' * 30)\nprint('   购物小票')\nprint('=' * 30)\nprint('商品：%s' % name)\nprint('单价：%.2f元' % price)\nprint('数量：%d个' % quantity)\nprint('总价：%.2f元' % total)\nprint('=' * 30)",
                "sampleOutput": "==============================\n   购物计算器\n==============================\n请输入商品名称：笔记本电脑\n请输入单价（元）：5999\n请输入数量：2\n\n==============================\n   购物小票\n==============================\n商品：笔记本电脑\n单价：5999.00元\n数量：2个\n总价：11998.00元\n=============================="
              },
              "commonPitfalls": [
                {
                  "title": "int()截断不是四舍五入",
                  "description": "以为int(9.9)会得到10，实际得到9。在需要四舍五入的场景中这个错误很常见",
                  "solution": "如果需要四舍五入，使用round()函数：round(9.9) = 10。int()只做截断，丢弃小数部分。"
                },
                {
                  "title": "转换非数字字符串报错",
                  "description": "int('abc')或int('123abc')会报ValueError，因为内容不是合法的数字格式",
                  "solution": "转换前确保字符串内容是合法的数字格式。可以先检查或使用try-except异常处理（后面会学到）。"
                },
                {
                  "title": "数字和字符串拼接忘记转换",
                  "description": "写了'总价：' + total，如果total是数字会报TypeError",
                  "solution": "用str(total)转换：'总价：' + str(total)。或者用%格式化：'总价：%.2f' % total。"
                },
                {
                  "title": "float()转换整数格式的字符串",
                  "description": "float('3')可以正常转换得到3.0，但float('3,000')（带千分位逗号）会报错",
                  "solution": "float()只能转换纯数字格式的字符串，不能有逗号、货币符号等。需要先清理这些字符再转换。"
                }
              ],
              "logicChain": {
                "from": [
                  "input()函数——学会了获取用户输入",
                  "基本数据类型——知道了int、float、str、bool的区别",
                  "变量——学会了存储数据"
                ],
                "now": "数据类型转换——学会了在不同类型之间转换，让input()的数据能参与计算",
                "to": [
                  "运算符和表达式——用转换后的数据进行各种运算",
                  "条件判断——根据计算结果做出不同反应",
                  "字符串格式化——用更优雅的方式输出数据"
                ]
              },
              "nextAdventure": {
                "title": "第2章复习与实战",
                "description": "恭喜你完成了第2章全部5节课的学习！你学会了变量、数据类型、注释、输入和类型转换——这些都是Python编程的核心基础。",
                "preview": "接下来我们将进入第3章，学习更多数据类型（数字运算、字符串操作、布尔逻辑），让编程能力更进一步！"
              }
            }
          }
        ]
    },
    {
      "id": 3,
      "title": "第3章：简单数据类型",
      "subtitle": "数字、字符串、布尔值",
      "duration": "约45分钟",
      "lessons": 5,
      "icon": "🔢",
      "lessonsList": [
        {
          "id": "3-1",
          "title": "数字的运算",
          "icon": "➕",
          "status": "unlocked",
          "content": null
        },
        {
          "id": "3-2",
          "title": "字符串的基本操作",
          "icon": "🔤",
          "status": "unlocked",
          "content": null
        },
        {
          "id": "3-3",
          "title": "字符串的常用方法",
          "icon": "🔧",
          "status": "unlocked",
          "content": null
        },
        {
          "id": "3-4",
          "title": "字符串格式化",
          "icon": "🎨",
          "status": "unlocked",
          "content": null
        },
        {
          "id": "3-5",
          "title": "布尔值和比较运算",
          "icon": "✅",
          "status": "unlocked",
          "content": null
        }
      ]
    },
    {
      "id": 4,
      "title": "第4章：运算符和表达式",
      "subtitle": "算术、比较、赋值、逻辑运算符",
      "duration": "约40分钟",
      "lessons": 5,
      "icon": "⚙️",
      "lessonsList": [
        {
          "id": "4-1",
          "title": "算术运算符",
          "icon": "🔢",
          "status": "unlocked",
          "content": null
        },
        {
          "id": "4-2",
          "title": "比较运算符",
          "icon": "⚖️",
          "status": "unlocked",
          "content": null
        },
        {
          "id": "4-3",
          "title": "赋值运算符",
          "icon": "📦",
          "status": "unlocked",
          "content": null
        },
        {
          "id": "4-4",
          "title": "逻辑运算符",
          "icon": "🔗",
          "status": "unlocked",
          "content": null
        },
        {
          "id": "4-5",
          "title": "运算符优先级",
          "icon": "🎯",
          "status": "unlocked",
          "content": null
        }
      ]
    },
    {
      "id": 5,
      "title": "第5章：条件判断",
      "subtitle": "if语句、if-else、if-elif-else",
      "duration": "约35分钟",
      "lessons": 4,
      "icon": "🔀",
      "lessonsList": [
        {
          "id": "5-1",
          "title": "if语句",
          "icon": "🔀",
          "status": "unlocked",
          "content": null
        },
        {
          "id": "5-2",
          "title": "if-else语句",
          "icon": "⚖️",
          "status": "unlocked",
          "content": null
        },
        {
          "id": "5-3",
          "title": "if-elif-else语句",
          "icon": "🎯",
          "status": "unlocked",
          "content": null
        },
        {
          "id": "5-4",
          "title": "嵌套if语句",
          "icon": "🗂️",
          "status": "unlocked",
          "content": null
        }
      ]
    },
    {
      "id": 6,
      "title": "第6章：循环",
      "subtitle": "while循环、for循环、循环控制",
      "duration": "约40分钟",
      "lessons": 5,
      "icon": "🔄",
      "lessonsList": [
        {
          "id": "6-1",
          "title": "while循环",
          "icon": "🔄",
          "status": "unlocked",
          "content": null
        },
        {
          "id": "6-2",
          "title": "for循环",
          "icon": "📋",
          "status": "unlocked",
          "content": null
        },
        {
          "id": "6-3",
          "title": "range函数",
          "icon": "📐",
          "status": "unlocked",
          "content": null
        },
        {
          "id": "6-4",
          "title": "break和continue",
          "icon": "⏹️",
          "status": "unlocked",
          "content": null
        },
        {
          "id": "6-5",
          "title": "循环嵌套",
          "icon": "🧩",
          "status": "unlocked",
          "content": null
        }
      ]
    },
    {
      "id": 7,
      "title": "第7章：列表",
      "subtitle": "列表的创建、访问、修改、方法",
      "duration": "约50分钟",
      "lessons": 6,
      "icon": "📋",
      "lessonsList": []
    },
    {
      "id": 8,
      "title": "第8章：元组和字典",
      "subtitle": "元组的不可变性、字典的键值对",
      "duration": "约45分钟",
      "lessons": 5,
      "icon": "📚",
      "lessonsList": []
    },
    {
      "id": 9,
      "title": "第9章：字符串进阶",
      "subtitle": "字符串方法、格式化、切片",
      "duration": "约40分钟",
      "lessons": 5,
      "icon": "🔤",
      "lessonsList": []
    },
    {
      "id": 10,
      "title": "第10章：函数",
      "subtitle": "函数定义、参数、返回值、作用域",
      "duration": "约50分钟",
      "lessons": 6,
      "icon": "🔧",
      "lessonsList": []
    },
    {
      "id": 11,
      "title": "第11章：文件操作",
      "subtitle": "文件读写、CSV、JSON",
      "duration": "约45分钟",
      "lessons": 5,
      "icon": "📁",
      "lessonsList": []
    },
    {
      "id": 12,
      "title": "第12章：异常处理",
      "subtitle": "try-except、异常类型、自定义异常",
      "duration": "约35分钟",
      "lessons": 4,
      "icon": "🛡️",
      "lessonsList": []
    },
    {
      "id": 13,
      "title": "第13章：模块与包",
      "subtitle": "模块导入、标准库、自定义模块",
      "duration": "约40分钟",
      "lessons": 5,
      "icon": "📦",
      "lessonsList": []
    },
    {
      "id": 14,
      "title": "第14章：面向对象编程",
      "subtitle": "类与对象、继承、多态",
      "duration": "约55分钟",
      "lessons": 6,
      "icon": "🏠",
      "lessonsList": []
    },
    {
      "id": 15,
      "title": "第15章：项目实战",
      "subtitle": "综合应用、项目开发流程",
      "duration": "约60分钟",
      "lessons": 6,
      "icon": "🎯",
      "lessonsList": []
    }
  ]

};