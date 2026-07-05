const Exercises = {
  exercises: [
    {
      id: 1,
      chapter: 1,
      lesson: 1,
      title: "编程初体验",
      difficulty: "basic",
      difficultyText: "基础",
      topic: "编程概念",
      desc: "思考一下编程是什么，写下你的理解~",
      question: `
<p>请用一句话描述你理解的「编程」是什么？</p>
<p>💡 提示：想想编程和日常生活中有什么相似之处？</p>
      `,
      answer: `
<p>参考答案：</p>
<p>编程就是给电脑下达指令，让它帮我们做事情。就像给厨师一张菜谱，让他做出一道菜；或者给导航仪输入目的地，让它帮你规划路线。</p>
<p><strong>简单来说：</strong>编程 = 告诉电脑做什么 + 怎么做</p>
<p><strong>举个例子：</strong>想让电脑计算1+1，就写 <code>print(1 + 1)</code>，电脑就会输出 2~ 🎉</p>
      `
    },
    {
      id: 2,
      chapter: 1,
      lesson: 2,
      title: "第一个Python程序",
      difficulty: "basic",
      difficultyText: "基础",
      topic: "Hello World",
      desc: "写下你的第一个Python程序，让它打印一句话~",
      question: `
<p>请写一个Python程序，让它打印出 "Hello, Python!"</p>
<p>💡 提示：用 <code>print()</code> 函数哦~</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>print('Hello, Python!')</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li><code>print()</code> 是Python的输出函数，括号里放要打印的内容</li>
  <li>字符串要用单引号或双引号括起来</li>
</ul>
<p>恭喜你！这就是你的第一个Python程序！🎉</p>
      `
    },
    {
      id: 3,
      chapter: 1,
      lesson: 3,
      title: "变量的魔力",
      difficulty: "basic",
      difficultyText: "基础",
      topic: "变量",
      desc: "创建变量，给变量赋值，看看打印出来是什么~",
      question: `
<p>请完成以下练习：</p>
<ol>
  <li>创建一个变量叫 <code>name</code>，值是你的名字</li>
  <li>创建一个变量叫 <code>age</code>，值是你的年龄</li>
  <li>用 <code>print</code> 打印出 "我叫XXX，今年X岁"</li>
</ol>
<p>💡 提示：可以用 <code>+</code> 把字符串拼起来哦~</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>name = '小明'
age = 18
print('我叫' + name + '，今年' + str(age) + '岁')</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li>第1行：创建了一个叫 name 的变量，存了字符串 '小明'</li>
  <li>第2行：创建了一个叫 age 的变量，存了数字 18</li>
  <li>第3行：用 + 把字符串拼接起来，注意数字要先用 str() 转成字符串才能拼哦~</li>
</ul>
      `
    },
    {
      id: 4,
      chapter: 1,
      lesson: 4,
      title: "和用户对话",
      difficulty: "basic",
      difficultyText: "基础",
      topic: "输入输出",
      desc: "用input()获取用户输入，让程序能和用户对话~",
      question: `
<p>请写一个程序：</p>
<ol>
  <li>用 <code>input()</code> 让用户输入名字</li>
  <li>用 <code>input()</code> 让用户输入年龄</li>
  <li>打印出"你好，XXX！你今年X岁了~"</li>
</ol>
<p>💡 提示：input()得到的是字符串，如果要做数字运算需要用int()转换</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>name = input('请输入你的名字：')
age = input('请输入你的年龄：')
print('你好，' + name + '！你今年' + age + '岁了~')</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li><code>input('提示文字')</code> 会在屏幕上显示提示，然后等待用户输入</li>
  <li>用户输入的内容会保存到变量里</li>
</ul>
<p>试试运行这个程序，看看它能不能和你对话~ 💬</p>
      `
    },
    {
      id: 5,
      chapter: 1,
      lesson: 5,
      title: "第1章综合练习",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "综合练习",
      desc: "综合运用第1章的知识，做一个简单的自我介绍程序~",
      question: `
<p>请写一个完整的自我介绍程序：</p>
<ol>
  <li>让用户输入姓名、年龄、爱好</li>
  <li>打印出一段完整的自我介绍</li>
</ol>
<p>💡 示例输出：</p>
<pre>大家好！我叫小明，今年18岁。
我的爱好是打篮球，很高兴认识大家！</pre>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>name = input('请输入姓名：')
age = input('请输入年龄：')
hobby = input('请输入爱好：')

print('大家好！我叫' + name + '，今年' + age + '岁。')
print('我的爱好是' + hobby + '，很高兴认识大家！')</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li>先用input()获取三个信息</li>
  <li>然后用print()分两行输出</li>
</ul>
<p>恭喜你完成了第1章！🎉 接下来我们学习数据类型~</p>
      `
    },
    {
      id: 6,
      chapter: 1,
      lesson: 1,
      title: "print格式化输出",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "print格式化",
      desc: "练习使用%格式化输出多个变量~",
      question: `
<p>请完成以下练习：</p>
<ol>
  <li>定义变量 name = '小红'，age = 28</li>
  <li>使用 % 格式化输出 "我叫小红，今年28岁"</li>
  <li>定义变量 pi = 3.1415926</li>
  <li>使用 % 格式化输出圆周率，保留两位小数</li>
</ol>
<p>💡 提示：%s表示字符串，%d表示整数，%.2f表示保留两位小数</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>name = '小红'
age = 28
print('我叫%s，今年%d岁' % (name, age))

pi = 3.1415926
print('圆周率：%.2f' % pi)</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>我叫小红，今年28岁
圆周率：3.14</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li><code>%s</code> 用于字符串，<code>%d</code> 用于整数</li>
  <li><code>%.2f</code> 表示浮点数保留两位小数</li>
  <li>格式化参数需要放在括号里，按顺序对应</li>
</ul>
      `
    },
    {
      id: 7,
      chapter: 1,
      lesson: 1,
      title: "输出格式化表格",
      difficulty: "hard",
      difficultyText: "挑战",
      topic: "print格式化",
      desc: "输出格式化的员工信息表格~",
      question: `
<p>请写一个程序，输出格式化的员工信息表格：</p>
<pre>姓名    年龄    部门
小明    25      技术部
小红    28      市场部
小刚    30      财务部</pre>
<p>💡 提示：使用 % 格式化，通过空格对齐列</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>print('%s\t%s\t%s' % ('姓名', '年龄', '部门'))
print('%s\t%s\t%s' % ('小明', 25, '技术部'))
print('%s\t%s\t%s' % ('小红', 28, '市场部'))
print('%s\t%s\t%s' % ('小刚', 30, '财务部'))</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>姓名    年龄    部门
小明    25      技术部
小红    28      市场部
小刚    30      财务部</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li><code>\\t</code> 是制表符，用来对齐列</li>
  <li>也可以用固定宽度格式化，如 <code>%-8s</code> 表示左对齐8个字符宽度</li>
</ul>
      `
    },
    {
      id: 8,
      chapter: 1,
      lesson: 2,
      title: "创建Python脚本文件",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "脚本运行",
      desc: "创建并运行一个Python脚本文件~",
      question: `
<p>请完成以下练习：</p>
<ol>
  <li>在电脑上新建一个文件，命名为 hello.py</li>
  <li>在文件中写入以下代码：
<pre><code>print('=== 欢迎使用Python ===')
print('这是我的第一个脚本文件')
print('=== 感谢使用 ===')</code></pre></li>
  <li>打开命令行，切换到文件所在目录</li>
  <li>运行脚本：python hello.py</li>
</ol>
<p>💡 提示：Windows用cd切换目录，macOS/Linux也用cd</p>
      `,
      answer: `
<p>参考答案：</p>
<p><strong>步骤1：</strong>创建hello.py文件，内容：</p>
<pre><code>print('=== 欢迎使用Python ===')
print('这是我的第一个脚本文件')
print('=== 感谢使用 ===')</code></pre>
<p><strong>步骤2：</strong>打开命令行，切换目录：</p>
<pre><code>cd Documents  # 假设文件在Documents目录</code></pre>
<p><strong>步骤3：</strong>运行脚本：</p>
<pre><code>python hello.py</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>=== 欢迎使用Python ===
这是我的第一个脚本文件
=== 感谢使用 ===</code></pre>
      `
    },
    {
      id: 9,
      chapter: 1,
      lesson: 2,
      title: "命令行基本操作",
      difficulty: "hard",
      difficultyText: "挑战",
      topic: "命令行",
      desc: "学习命令行基本操作~",
      question: `
<p>请在命令行中完成以下操作：</p>
<ol>
  <li>创建一个新目录：python_projects</li>
  <li>进入该目录</li>
  <li>创建一个文件：test.py，内容是 print('测试成功')</li>
  <li>运行该脚本</li>
  <li>查看当前目录下有哪些文件</li>
</ol>
<p>💡 提示：Windows用mkdir创建目录，dir查看文件；macOS/Linux用mkdir和ls</p>
      `,
      answer: `
<p>参考答案（Windows）：</p>
<pre><code>mkdir python_projects
cd python_projects
echo print('测试成功') > test.py
python test.py
dir</code></pre>
<p>参考答案（macOS/Linux）：</p>
<pre><code>mkdir python_projects
cd python_projects
echo "print('测试成功')" > test.py
python test.py
ls</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>测试成功
test.py</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li><code>mkdir</code> 创建目录</li>
  <li><code>cd</code> 切换目录</li>
  <li><code>echo</code> 创建文件</li>
  <li><code>dir/ls</code> 查看目录内容</li>
</ul>
      `
    },
    {
      id: 10,
      chapter: 1,
      lesson: 3,
      title: "变量交换",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "变量操作",
      desc: "练习变量交换的技巧~",
      question: `
<p>请完成以下练习：</p>
<ol>
  <li>定义变量 a = 10，b = 20</li>
  <li>使用Python特有方式交换a和b的值（不使用临时变量）</li>
  <li>打印交换后的a和b</li>
</ol>
<p>💡 提示：Python支持 a, b = b, a 的交换方式</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>a = 10
b = 20
print('交换前：a=%d, b=%d' % (a, b))

a, b = b, a

print('交换后：a=%d, b=%d' % (a, b))</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>交换前：a=10, b=20
交换后：a=20, b=10</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li>Python支持元组解包，<code>a, b = b, a</code> 会先计算右边的值，再赋给左边</li>
  <li>这种方式简洁优雅，不需要临时变量</li>
</ul>
      `
    },
    {
      id: 11,
      chapter: 1,
      lesson: 3,
      title: "计算商品总价",
      difficulty: "hard",
      difficultyText: "挑战",
      topic: "变量计算",
      desc: "计算带折扣的商品总价~",
      question: `
<p>请完成以下练习：</p>
<ol>
  <li>定义变量：商品名称、单价、数量、折扣率</li>
  <li>计算原价（单价 × 数量）</li>
  <li>计算折后价（原价 × 折扣率）</li>
  <li>格式化输出结果，保留两位小数</li>
</ol>
<p>💡 示例数据：笔记本电脑，5999元，3台，0.9折</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>product_name = '笔记本电脑'
price = 5999
quantity = 3
discount = 0.9

original_price = price * quantity
final_price = original_price * discount

print('商品：%s' % product_name)
print('单价：%.2f元' % price)
print('数量：%d台' % quantity)
print('折扣：%.1f折' % (discount * 10))
print('原价：%.2f元' % original_price)
print('折后价：%.2f元' % final_price)</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>商品：笔记本电脑
单价：5999.00元
数量：3台
折扣：9.0折
原价：17997.00元
折后价：16197.30元</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li>使用变量存储中间结果，代码更清晰</li>
  <li><code>%.2f</code> 确保金额显示两位小数</li>
</ul>
      `
    },
    {
      id: 12,
      chapter: 1,
      lesson: 4,
      title: "成绩等级评定",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "输入输出",
      desc: "输入成绩，输出等级评定~",
      question: `
<p>请写一个程序：</p>
<ol>
  <li>让用户输入姓名和成绩</li>
  <li>根据成绩评定等级：
    <ul>
      <li>90-100：优秀</li>
      <li>80-89：良好</li>
      <li>60-79：及格</li>
      <li>60以下：不及格</li>
    </ul>
  </li>
  <li>格式化输出结果</li>
</ol>
<p>💡 提示：需要用int()转换成绩，用if-elif判断等级</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>name = input('请输入姓名：')
score = int(input('请输入成绩：'))

if score >= 90:
    grade = '优秀'
elif score >= 80:
    grade = '良好'
elif score >= 60:
    grade = '及格'
else:
    grade = '不及格'

print('%s的成绩是%d分，等级：%s' % (name, score, grade))</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>请输入姓名：小明
请输入成绩：85
小明的成绩是85分，等级：良好</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li>条件从上到下判断，一旦满足就执行对应分支</li>
  <li>所以不需要写 <code>score >= 80 and score < 90</code>，因为前面的条件已经排除了>=90的情况</li>
</ul>
      `
    },
    {
      id: 13,
      chapter: 1,
      lesson: 4,
      title: "简单计算器",
      difficulty: "hard",
      difficultyText: "挑战",
      topic: "输入输出",
      desc: "编写一个简单的计算器程序~",
      question: `
<p>请写一个简单计算器程序：</p>
<ol>
  <li>让用户输入两个数字</li>
  <li>让用户选择运算类型（+、-、*、/）</li>
  <li>根据选择进行计算并输出结果</li>
</ol>
<p>💡 提示：使用if-elif判断运算类型</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>num1 = float(input('请输入第一个数字：'))
num2 = float(input('请输入第二个数字：'))
op = input('请选择运算（+、-、*、/）：')

if op == '+':
    result = num1 + num2
elif op == '-':
    result = num1 - num2
elif op == '*':
    result = num1 * num2
elif op == '/':
    result = num1 / num2
else:
    result = '无效运算'

if op in ['+', '-', '*', '/']:
    print('%.2f %s %.2f = %.2f' % (num1, op, num2, result))
else:
    print(result)</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>请输入第一个数字：10
请输入第二个数字：5
请选择运算（+、-、*、/）：*
10.00 * 5.00 = 50.00</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li>使用float()转换，支持小数运算</li>
  <li>使用in判断运算是否有效</li>
</ul>
      `
    },
    {
      id: 14,
      chapter: 1,
      lesson: 5,
      title: "BMI健康建议",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "综合练习",
      desc: "为个人信息管理程序添加健康建议~",
      question: `
<p>请扩展个人信息管理程序，添加健康建议功能：</p>
<ol>
  <li>输入姓名、出生年份、身高、体重</li>
  <li>计算年龄和BMI指数</li>
  <li>根据BMI给出健康建议：
    <ul>
      <li>偏瘦：建议多补充营养，适当增加蛋白质摄入</li>
      <li>正常：继续保持健康的生活方式</li>
      <li>偏胖：建议控制饮食，增加运动量</li>
      <li>肥胖：建议咨询医生，制定健康减重计划</li>
    </ul>
  </li>
  <li>格式化输出完整报告</li>
</ol>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>print('=' * 30)
print('   个人健康管理系统   ')
print('=' * 30)

name = input('请输入姓名：')
birth_year = int(input('请输入出生年份：'))
height = float(input('请输入身高（米）：'))
weight = float(input('请输入体重（公斤）：'))

age = 2026 - birth_year
bmi = weight / (height * height)

print()
print('=' * 30)
print('      健康报告      ')
print('=' * 30)
print('姓名：%s' % name)
print('年龄：%d岁' % age)
print('身高：%.2f米' % height)
print('体重：%.2f公斤' % weight)
print('BMI指数：%.2f' % bmi)

if bmi < 18.5:
    print('状态：偏瘦')
    print('建议：多补充营养，适当增加蛋白质摄入')
elif bmi < 24:
    print('状态：正常')
    print('建议：继续保持健康的生活方式')
elif bmi < 28:
    print('状态：偏胖')
    print('建议：控制饮食，增加运动量')
else:
    print('状态：肥胖')
    print('建议：咨询医生，制定健康减重计划')

print('=' * 30)</code></pre>
      `
    },
    {
      id: 15,
      chapter: 1,
      lesson: 5,
      title: "多用户信息管理",
      difficulty: "hard",
      difficultyText: "挑战",
      topic: "综合练习",
      desc: "扩展程序支持多用户信息管理~",
      question: `
<p>请扩展个人信息管理程序，支持多用户：</p>
<ol>
  <li>让用户输入用户数量</li>
  <li>依次输入每个用户的信息（姓名、出生年份、身高、体重）</li>
  <li>计算每个用户的BMI并判断状态</li>
  <li>输出所有用户的健康报告汇总</li>
</ol>
<p>💡 提示：使用循环依次输入，使用列表存储用户信息</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>user_count = int(input('请输入用户数量：'))
users = []

for i in range(user_count):
    print()
    print('=== 第%d个用户 ===' % (i + 1))
    name = input('请输入姓名：')
    birth_year = int(input('请输入出生年份：'))
    height = float(input('请输入身高（米）：'))
    weight = float(input('请输入体重（公斤）：'))
    
    age = 2026 - birth_year
    bmi = weight / (height * height)
    
    if bmi < 18.5:
        status = '偏瘦'
    elif bmi < 24:
        status = '正常'
    elif bmi < 28:
        status = '偏胖'
    else:
        status = '肥胖'
    
    users.append({'name': name, 'age': age, 'bmi': bmi, 'status': status})

print()
print('=' * 40)
print('        用户健康报告汇总        ')
print('=' * 40)
for user in users:
    print('%s\t%d岁\tBMI:%.2f\t%s' % (user['name'], user['age'], user['bmi'], user['status']))
print('=' * 40)</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>请输入用户数量：2

=== 第1个用户 ===
请输入姓名：小明
请输入出生年份：2000
请输入身高（米）：1.75
请输入体重（公斤）：65

=== 第2个用户 ===
请输入姓名：小红
请输入出生年份：1998
请输入身高（米）：1.65
请输入体重（公斤）：55

========================================
        用户健康报告汇总        
========================================
小明    26岁    BMI:21.22  正常
小红    28岁    BMI:20.20  正常
========================================</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li>使用列表存储多个用户的字典数据</li>
  <li>使用循环依次处理每个用户</li>
  <li>最后遍历列表输出汇总报告</li>
</ul>
      `
    },
    {
      id: 16,
      chapter: 2,
      lesson: 1,
      title: "认识变量",
      difficulty: "basic",
      difficultyText: "基础",
      topic: "变量定义",
      desc: "创建你的第一个变量，让它帮你记住数据~",
      question: `
<p>请完成以下练习：</p>
<ol>
  <li>创建一个变量 <code>name</code>，存上你的名字</li>
  <li>创建一个变量 <code>age</code>，存上你的年龄</li>
  <li>创建一个变量 <code>city</code>，存上你所在的城市</li>
  <li>分别打印出这三个变量的值</li>
</ol>
<p>💡 提示：变量名 = 值，比如 <code>name = '小明'</code></p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>name = '小明'
age = 25
city = '北京'

print(name)
print(age)
print(city)</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>小明
25
北京</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li>变量就像一个贴了标签的盒子，<code>name</code>是标签，<code>'小明'</code>是盒子里装的东西</li>
  <li><code>=</code> 是赋值符号，表示"把右边的值放进左边的变量里"</li>
</ul>
      `
    },
    {
      id: 17,
      chapter: 2,
      lesson: 1,
      title: "变量更新",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "变量修改",
      desc: "变量的值可以随时改变，试试修改变量的值~",
      question: `
<p>请写一个程序：</p>
<ol>
  <li>创建一个变量 <code>score</code>，初始值为 80</li>
  <li>打印 "第一次考试：XX分"</li>
  <li>把 <code>score</code> 改成 95</li>
  <li>打印 "第二次考试：XX分"</li>
  <li>打印 "进步了XX分"（用第二次减第一次）</li>
</ol>
<p>💡 提示：变量可以重新赋值，新值会覆盖旧值</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>score = 80
print('第一次考试：%d分' % score)

score = 95
print('第二次考试：%d分' % score)

improvement = score - 80
print('进步了%d分' % improvement)</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>第一次考试：80分
第二次考试：95分
进步了15分</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li>第1行：score 初始值为 80</li>
  <li>第4行：score 被重新赋值为 95，原来的 80 就被覆盖了</li>
  <li>变量值可以随时修改，这就是"变"量的含义</li>
</ul>
      `
    },
    {
      id: 18,
      chapter: 2,
      lesson: 1,
      title: "商品价格计算",
      difficulty: "hard",
      difficultyText: "挑战",
      topic: "变量应用",
      desc: "用变量计算购物总价，体验变量的实用价值~",
      question: `
<p>请写一个购物结算程序：</p>
<ol>
  <li>定义变量：商品名 <code>product</code>、单价 <code>price</code>、数量 <code>quantity</code>、折扣 <code>discount</code></li>
  <li>计算：原价 = 单价 × 数量</li>
  <li>计算：折后价 = 原价 × 折扣</li>
  <li>打印格式化的结算单</li>
</ol>
<p>💡 提示：折扣用小数表示，比如八折就是 0.8</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>product = '笔记本电脑'
price = 5999
quantity = 2
discount = 0.85

original = price * quantity
final = original * discount

print('=== 购物结算单 ===')
print('商品：%s' % product)
print('单价：%d元' % price)
print('数量：%d台' % quantity)
print('原价：%d元' % original)
print('折扣：%.0f折' % (discount * 10))
print('实付：%.2f元' % final)</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>=== 购物结算单 ===
商品：笔记本电脑
单价：5999元
数量：2台
原价：11998元
折扣：8折
实付：10198.30元</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li>变量让计算过程清晰易懂，每个变量都有明确含义</li>
  <li>如果要改单价或数量，只需修改一处，所有计算自动更新</li>
  <li>这就是变量的核心价值：一处修改，处处生效</li>
</ul>
      `
    },
    {
      id: 19,
      chapter: 2,
      lesson: 2,
      title: "识别数据类型",
      difficulty: "basic",
      difficultyText: "基础",
      topic: "数据类型",
      desc: "用type()函数查看不同数据的类型~",
      question: `
<p>请完成以下练习：</p>
<ol>
  <li>创建一个整数变量 <code>age = 18</code></li>
  <li>创建一个浮点数变量 <code>price = 9.9</code></li>
  <li>创建一个字符串变量 <code>name = 'Python'</code></li>
  <li>创建一个布尔变量 <code>is_fun = True</code></li>
  <li>用 <code>type()</code> 查看每个变量的类型并打印</li>
</ol>
<p>💡 提示：<code>print(type(变量名))</code> 可以查看类型</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>age = 18
price = 9.9
name = 'Python'
is_fun = True

print(type(age))
print(type(price))
print(type(name))
print(type(is_fun))</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>&lt;type 'int'&gt;
&lt;type 'float'&gt;
&lt;type 'str'&gt;
&lt;type 'bool'&gt;</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li><code>int</code> = 整数，没有小数点</li>
  <li><code>float</code> = 浮点数，有小数点</li>
  <li><code>str</code> = 字符串，用引号括起来的文本</li>
  <li><code>bool</code> = 布尔值，只有 True 和 False</li>
</ul>
      `
    },
    {
      id: 20,
      chapter: 2,
      lesson: 2,
      title: "数据类型区分",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "数据类型",
      desc: "区分容易混淆的数据类型，理解它们的本质区别~",
      question: `
<p>请写一个程序，判断以下数据的类型：</p>
<ol>
  <li><code>100</code> 和 <code>100.0</code> 的类型一样吗？</li>
  <li><code>'18'</code> 和 <code>18</code> 的类型一样吗？</li>
  <li><code>True</code> 和 <code>'True'</code> 的类型一样吗？</li>
  <li>分别打印出它们的类型</li>
</ol>
<p>💡 提示：看起来一样的数据，类型可能完全不同！</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>print('100的类型：', type(100))
print('100.0的类型：', type(100.0))
print("'18'的类型：", type('18'))
print('18的类型：', type(18))
print('True的类型：', type(True))
print("'True'的类型：", type('True'))</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>100的类型： &lt;type 'int'&gt;
100.0的类型： &lt;type 'float'&gt;
'18'的类型： &lt;type 'str'&gt;
18的类型： &lt;type 'int'&gt;
True的类型： &lt;type 'bool'&gt;
'True'的类型： &lt;type 'str'&gt;</code></pre>
<p><strong>核心要点：</strong></p>
<ul>
  <li>100 是整数，100.0 是浮点数——虽然数值相等，但类型不同</li>
  <li>'18' 是字符串，18 是整数——外面有引号就是字符串</li>
  <li>True 是布尔值，'True' 是字符串——引号决定一切</li>
</ul>
      `
    },
    {
      id: 21,
      chapter: 2,
      lesson: 2,
      title: "数据类型综合应用",
      difficulty: "hard",
      difficultyText: "挑战",
      topic: "数据类型",
      desc: "综合运用不同数据类型，完成一个信息卡片~",
      question: `
<p>请写一个学生信息卡片程序：</p>
<ol>
  <li>定义以下变量：
    <ul>
      <li><code>name</code>：姓名（字符串）</li>
      <li><code>age</code>：年龄（整数）</li>
      <li><code>score</code>：分数（浮点数）</li>
      <li><code>is_passed</code>：是否及格（布尔值，60分以上为True）</li>
    </ul>
  </li>
  <li>输出格式化的学生信息卡片</li>
  <li>用 type() 验证每个变量的类型</li>
</ol>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>name = '小明'
age = 18
score = 85.5
is_passed = score >= 60

print('=== 学生信息卡 ===')
print('姓名：%s（类型：%s）' % (name, type(name).__name__))
print('年龄：%d（类型：%s）' % (age, type(age).__name__))
print('分数：%.1f（类型：%s）' % (score, type(score).__name__))
print('及格：%s（类型：%s）' % (is_passed, type(is_passed).__name__))</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>=== 学生信息卡 ===
姓名：小明（类型：str）
年龄：18（类型：int）
分数：85.5（类型：float）
及格：True（类型：bool）</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li><code>score >= 60</code> 是一个比较运算，结果是布尔值（True或False）</li>
  <li>不同类型的数据有不同的用途：姓名用字符串、年龄用整数、分数用浮点数、判断结果用布尔值</li>
</ul>
      `
    },
    {
      id: 22,
      chapter: 2,
      lesson: 3,
      title: "添加单行注释",
      difficulty: "basic",
      difficultyText: "基础",
      topic: "注释",
      desc: "学习用#号给代码添加说明，让代码更易读~",
      question: `
<p>请给下面的代码添加注释：</p>
<ol>
  <li>在代码开头添加一行注释，说明这个程序是做什么的</li>
  <li>在每行代码旁边添加注释，说明这行代码的作用</li>
</ol>
<pre><code>name = '小明'
age = 18
year = 2026 - age
print(name, '出生于', year, '年')</code></pre>
<p>💡 提示：单行注释用 <code>#</code> 开头</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code># 计算并输出用户的出生年份
name = '小明'  # 存储姓名
age = 18  # 存储年龄
year = 2026 - age  # 计算出生年份
print(name, '出生于', year, '年')  # 输出结果</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>小明 出生于 2008 年</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li><code>#</code> 后面的内容会被Python忽略，不会执行</li>
  <li>注释是写给人看的，帮助理解代码的意图</li>
  <li>好的注释解释"为什么"，而不是"做了什么"</li>
</ul>
      `
    },
    {
      id: 23,
      chapter: 2,
      lesson: 3,
      title: "多行注释说明",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "注释",
      desc: "使用多行注释为程序写一个完整的说明文档~",
      question: `
<p>请写一个计算圆面积和周长的程序，要求：</p>
<ol>
  <li>在程序开头用多行注释说明：
    <ul>
      <li>程序名称</li>
      <li>功能描述</li>
      <li>作者</li>
      <li>日期</li>
    </ul>
  </li>
  <li>定义变量 <code>radius = 5</code>（半径）</li>
  <li>定义变量 <code>pi = 3.14159</code></li>
  <li>计算并输出面积和周长</li>
</ol>
<p>💡 提示：多行注释用三个引号 <code>"""..."""</code> 或 <code>'''...'''</code></p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>"""
程序名称：圆面积与周长计算器
功能：根据半径计算圆的面积和周长
作者：小明
日期：2026年7月
"""

radius = 5  # 圆的半径
pi = 3.14159  # 圆周率

area = pi * radius * radius  # 面积 = πr²
circumference = 2 * pi * radius  # 周长 = 2πr

print('圆的半径：', radius)
print('圆的面积：', area)
print('圆的周长：', circumference)</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>圆的半径： 5
圆的面积： 78.53975
圆的周长： 31.4159</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li>开头的多行注释就像一个"程序说明书"，任何人都能快速了解程序的功能</li>
  <li>代码中的单行注释解释了关键变量的含义</li>
  <li>好的注释让代码像一本有目录和注解的书</li>
</ul>
      `
    },
    {
      id: 24,
      chapter: 2,
      lesson: 3,
      title: "代码注释实战",
      difficulty: "hard",
      difficultyText: "挑战",
      topic: "注释",
      desc: "给一段没有注释的代码添加完整注释，让它变得清晰易懂~",
      question: `
<p>下面是一段没有注释的代码，请：</p>
<ol>
  <li>添加程序说明（多行注释）</li>
  <li>在关键变量旁边添加注释</li>
  <li>在关键计算步骤旁边添加注释</li>
</ol>
<pre><code>length = 10
width = 6
height = 3

floor_area = length * width
wall_area = 2 * (length + width) * height
total_area = floor_area + wall_area

paint_needed = total_area / 8
cost = paint_needed * 120

print('总面积：', total_area, '平方米')
print('需要油漆：', paint_needed, '升')
print('总费用：', cost, '元')</code></pre>
<p>💡 提示：先理解代码在做什么，再添加注释</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>"""
程序名称：房间刷漆费用计算器
功能：计算刷一个房间需要多少油漆和费用
假设：每升油漆刷8平方米，每升120元
"""

# 房间尺寸（单位：米）
length = 10  # 长
width = 6  # 宽
height = 3  # 高

# 计算面积
floor_area = length * width  # 地板面积 = 长 × 宽
wall_area = 2 * (length + width) * height  # 墙面面积 = 周长 × 高
total_area = floor_area + wall_area  # 总面积 = 地板 + 墙面

# 计算费用
paint_needed = total_area / 8  # 需要油漆 = 总面积 ÷ 每升覆盖面积
cost = paint_needed * 120  # 总费用 = 油漆量 × 单价

# 输出结果
print('总面积：', total_area, '平方米')
print('需要油漆：', paint_needed, '升')
print('总费用：', cost, '元')</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li>注释让原本"天书"般的代码变得一目了然</li>
  <li>工程师大部分时间在读代码而不是写代码，注释能大幅提升阅读效率</li>
  <li>一个月后回头看自己的代码，注释就是最好的"回忆助手"</li>
</ul>
      `
    },
    {
      id: 25,
      chapter: 2,
      lesson: 4,
      title: "简单问候程序",
      difficulty: "basic",
      difficultyText: "基础",
      topic: "input输入",
      desc: "用input()获取用户输入，让程序和你对话~",
      question: `
<p>请写一个问候程序：</p>
<ol>
  <li>用 <code>input()</code> 让用户输入姓名</li>
  <li>让用户输入所在城市</li>
  <li>打印一句问候语，包含姓名和城市</li>
</ol>
<p>💡 提示：<code>name = input('请输入姓名：')</code></p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>name = input('请输入你的姓名：')
city = input('请输入你所在的城市：')
print('你好，%s！欢迎来到%s！' % (name, city))</code></pre>
<p><strong>运行示例：</strong></p>
<pre><code>请输入你的姓名：小明
请输入你所在的城市：北京
你好，小明！欢迎来到北京！</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li><code>input()</code> 会显示提示文字，等待用户输入</li>
  <li>用户输入的内容被存入变量中</li>
  <li>程序可以根据不同的输入，给出不同的输出</li>
</ul>
      `
    },
    {
      id: 26,
      chapter: 2,
      lesson: 4,
      title: "年龄计算器",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "input输入",
      desc: "获取用户输入并计算年龄，注意类型转换~",
      question: `
<p>请写一个年龄计算器：</p>
<ol>
  <li>让用户输入姓名</li>
  <li>让用户输入出生年份</li>
  <li>计算年龄（当前年份 - 出生年份）</li>
  <li>输出："XXX，你今年XX岁"</li>
</ol>
<p>⚠️ 注意：<code>input()</code> 返回的是字符串，需要用 <code>int()</code> 转换后才能计算！</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>name = input('请输入你的姓名：')
birth_year = int(input('请输入你的出生年份：'))
age = 2026 - birth_year
print('%s，你今年%d岁' % (name, age))</code></pre>
<p><strong>运行示例：</strong></p>
<pre><code>请输入你的姓名：小红
请输入你的出生年份：2000
小红，你今年26岁</code></pre>
<p><strong>常见错误：</strong></p>
<pre><code># 错误写法：忘记用int()转换
birth_year = input('请输入出生年份：')
age = 2026 - birth_year  # 报错！字符串不能和整数相减</code></pre>
<ul>
  <li>一定要记住：<code>input()</code> 永远返回字符串</li>
  <li>做数学计算前，必须用 <code>int()</code> 或 <code>float()</code> 转换</li>
</ul>
      `
    },
    {
      id: 27,
      chapter: 2,
      lesson: 4,
      title: "购物车计算",
      difficulty: "hard",
      difficultyText: "挑战",
      topic: "input输入",
      desc: "编写一个互动购物车程序，计算总价~",
      question: `
<p>请写一个购物车程序：</p>
<ol>
  <li>让用户输入商品名称</li>
  <li>让用户输入单价（浮点数）</li>
  <li>让用户输入购买数量（整数）</li>
  <li>计算总价（单价 × 数量）</li>
  <li>输出格式化的购物清单</li>
</ol>
<p>💡 提示：单价用 <code>float()</code>，数量用 <code>int()</code></p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>print('=== 购物车 ===')
product = input('请输入商品名称：')
price = float(input('请输入单价：'))
quantity = int(input('请输入数量：'))

total = price * quantity

print()
print('=== 购物清单 ===')
print('商品：%s' % product)
print('单价：%.2f元' % price)
print('数量：%d件' % quantity)
print('总价：%.2f元' % total)</code></pre>
<p><strong>运行示例：</strong></p>
<pre><code>=== 购物车 ===
请输入商品名称：机械键盘
请输入单价：299.5
请输入数量：2

=== 购物清单 ===
商品：机械键盘
单价：299.50元
数量：2件
总价：599.00元</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li>单价可能有小数，用 <code>float()</code> 转换</li>
  <li>数量是整数，用 <code>int()</code> 转换</li>
  <li><code>%.2f</code> 格式化输出保留两位小数</li>
</ul>
      `
    },
    {
      id: 28,
      chapter: 2,
      lesson: 5,
      title: "基本类型转换",
      difficulty: "basic",
      difficultyText: "基础",
      topic: "类型转换",
      desc: "练习int()、float()、str()三种基本类型转换~",
      question: `
<p>请完成以下类型转换练习：</p>
<ol>
  <li>把字符串 <code>'42'</code> 转换成整数，打印结果和类型</li>
  <li>把字符串 <code>'3.14'</code> 转换成浮点数，打印结果和类型</li>
  <li>把整数 <code>100</code> 转换成字符串，打印结果和类型</li>
  <li>把浮点数 <code>9.9</code> 转换成整数，观察结果有什么变化</li>
</ol>
<p>💡 提示：<code>int()</code>、<code>float()</code>、<code>str()</code></p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code># 字符串转整数
a = int('42')
print('int:', a, type(a))

# 字符串转浮点数
b = float('3.14')
print('float:', b, type(b))

# 整数转字符串
c = str(100)
print('str:', c, type(c))

# 浮点数转整数——注意会截断小数！
d = int(9.9)
print('int(9.9):', d, type(d))</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>int: 42 &lt;type 'int'&gt;
float: 3.14 &lt;type 'float'&gt;
str: 100 &lt;type 'str'&gt;
int(9.9): 9 &lt;type 'int'&gt;</code></pre>
<p><strong>注意：</strong></p>
<ul>
  <li><code>int(9.9)</code> 结果是 9，不是 10！</li>
  <li><code>int()</code> 会直接截断小数部分，不会四舍五入</li>
  <li>需要四舍五入用 <code>round(9.9)</code>，结果是 10</li>
</ul>
      `
    },
    {
      id: 29,
      chapter: 2,
      lesson: 5,
      title: "输入数字计算",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "类型转换",
      desc: "input + 类型转换，实现真正的交互式计算~",
      question: `
<p>请写一个成绩计算程序：</p>
<ol>
  <li>让用户输入学生姓名</li>
  <li>让用户输入语文、数学、英语三科成绩</li>
  <li>计算总分和平均分</li>
  <li>输出格式化的成绩单</li>
</ol>
<p>⚠️ 注意：所有成绩输入都需要用 <code>float()</code> 转换！</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>print('=== 成绩计算器 ===')
name = input('请输入学生姓名：')
chinese = float(input('请输入语文成绩：'))
math = float(input('请输入数学成绩：'))
english = float(input('请输入英语成绩：'))

total = chinese + math + english
average = total / 3

print()
print('=== 成绩单 ===')
print('姓名：%s' % name)
print('语文：%.1f分' % chinese)
print('数学：%.1f分' % math)
print('英语：%.1f分' % english)
print('总分：%.1f分' % total)
print('平均分：%.2f分' % average)</code></pre>
<p><strong>运行示例：</strong></p>
<pre><code>=== 成绩计算器 ===
请输入学生姓名：小明
请输入语文成绩：88.5
请输入数学成绩：95
请输入英语成绩：78.5

=== 成绩单 ===
姓名：小明
语文：88.5分
数学：95.0分
英语：78.5分
总分：262.0分
平均分：87.33分</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li><code>input()</code> 返回字符串 → 用 <code>float()</code> 转成数字 → 进行计算</li>
  <li>这是输入→转换→计算→输出 的完整流程</li>
</ul>
      `
    },
    {
      id: 30,
      chapter: 2,
      lesson: 5,
      title: "综合实战：BMI计算器",
      difficulty: "hard",
      difficultyText: "挑战",
      topic: "类型转换",
      desc: "综合运用本课知识，完成一个完整的BMI计算器~",
      question: `
<p>请写一个完整的BMI计算器：</p>
<ol>
  <li>获取用户输入：姓名、身高（米）、体重（公斤）</li>
  <li>计算BMI = 体重 / (身高 × 身高)</li>
  <li>根据BMI判断健康状态：
    <ul>
      <li>小于18.5：偏瘦</li>
      <li>18.5-24：正常</li>
      <li>24-28：偏胖</li>
      <li>大于28：肥胖</li>
    </ul>
  </li>
  <li>输出格式化的健康报告</li>
</ol>
<p>💡 提示：身高和体重用 <code>float()</code> 转换</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>print('=' * 30)
print('   BMI健康计算器   ')
print('=' * 30)

name = input('请输入姓名：')
height = float(input('请输入身高（米）：'))
weight = float(input('请输入体重（公斤）：'))

bmi = weight / (height * height)

print()
print('=' * 30)
print('     健康报告     ')
print('=' * 30)
print('姓名：%s' % name)
print('身高：%.2f米' % height)
print('体重：%.1f公斤' % weight)
print('BMI：%.2f' % bmi)

if bmi < 18.5:
    print('状态：偏瘦')
    print('建议：多补充营养哦~')
elif bmi < 24:
    print('状态：正常')
    print('建议：继续保持！')
elif bmi < 28:
    print('状态：偏胖')
    print('建议：多运动，控制饮食')
else:
    print('状态：肥胖')
    print('建议：咨询医生，制定健康计划')

print('=' * 30)</code></pre>
<p><strong>运行示例：</strong></p>
<pre><code>==============================
   BMI健康计算器   
==============================
请输入姓名：小明
请输入身高（米）：1.75
请输入体重（公斤）：70

==============================
     健康报告     
==============================
姓名：小明
身高：1.75米
体重：70.0公斤
BMI：22.86
状态：正常
建议：继续保持！
==============================</code></pre>
<p><strong>总结：</strong>这个程序综合运用了第2章的所有知识：变量、数据类型、注释、input()、类型转换，是检验学习成果的最佳实践！</p>
      `
    },
    {
      id: 11,
      chapter: 3,
      lesson: 1,
      title: "条件判断练习",
      difficulty: "basic",
      difficultyText: "基础",
      topic: "if语句",
      desc: "写一个程序，判断一个数字是正数、负数还是零~",
      question: `
<p>请写一个程序：</p>
<ul>
  <li>创建一个变量 <code>num</code>，给它一个数字</li>
  <li>如果 num 大于 0，打印 "正数"</li>
  <li>如果 num 小于 0，打印 "负数"</li>
  <li>如果 num 等于 0，打印 "零"</li>
</ul>
<p>💡 提示：用 if...elif...else 哦~</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>num = 5

if num > 0:
    print('正数')
elif num < 0:
    print('负数')
else:
    print('零')</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li>程序会先判断 num > 0，如果成立就执行下面的 print</li>
  <li>如果不成立，再判断 num < 0</li>
  <li>如果都不成立，就执行 else 里的内容</li>
</ul>
<p>你可以试试把 num 改成 -3 或者 0，看看结果有什么不同~ 🔍</p>
      `
    },
    {
      id: 12,
      chapter: 3,
      lesson: 1,
      title: "年龄判断进阶",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "if语句",
      desc: "根据年龄判断处于哪个阶段~",
      question: `
<p>请写一个程序：</p>
<ul>
  <li>让用户输入年龄</li>
  <li>根据年龄判断：
    <ul>
      <li>0-12岁：儿童</li>
      <li>13-17岁：青少年</li>
      <li>18-60岁：成年人</li>
      <li>60岁以上：老年人</li>
    </ul>
  </li>
</ul>
<p>💡 提示：用多个 elif 哦~</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>age = int(input('请输入年龄：'))

if age <= 12:
    print('儿童')
elif age <= 17:
    print('青少年')
elif age <= 60:
    print('成年人')
else:
    print('老年人')</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li>条件是从上到下依次判断的</li>
  <li>一旦某个条件满足，就执行对应的代码，后面的条件不再判断</li>
</ul>
<p>试试输入不同的年龄，看看判断准不准~ 🧑👧👴</p>
      `
    },
    {
      id: 13,
      chapter: 3,
      lesson: 2,
      title: "比较运算符",
      difficulty: "basic",
      difficultyText: "基础",
      topic: "比较运算符",
      desc: "练习使用比较运算符~",
      question: `
<p>请判断以下表达式的结果是 True 还是 False：</p>
<ol>
  <li>5 > 3</li>
  <li>5 < 3</li>
  <li>5 == 5</li>
  <li>5 != 3</li>
  <li>5 >= 5</li>
  <li>5 <= 3</li>
</ol>
<p>💡 提示：可以用 print() 打印出来看看~</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>print(5 > 3)    # True
print(5 < 3)    # False
print(5 == 5)   # True
print(5 != 3)   # True
print(5 >= 5)   # True
print(5 <= 3)   # False</code></pre>
<p><strong>小知识：</strong></p>
<ul>
  <li><code>==</code> 是判断相等，<code>=</code> 是赋值，不要搞混哦~</li>
  <li><code>!=</code> 是不等于</li>
</ul>
      `
    },
    {
      id: 14,
      chapter: 3,
      lesson: 2,
      title: "逻辑运算符",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "逻辑运算符",
      desc: "练习使用逻辑运算符 and、or、not~",
      question: `
<p>请写一个程序，判断用户是否成年且有驾照：</p>
<ul>
  <li>让用户输入年龄和是否有驾照（True/False）</li>
  <li>如果年龄>=18且有驾照，打印"可以开车"</li>
  <li>否则打印"还不能开车"</li>
</ul>
<p>💡 提示：用 <code>and</code> 连接两个条件</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>age = int(input('请输入年龄：'))
has_license = input('有驾照吗？(True/False) ') == 'True'

if age >= 18 and has_license:
    print('可以开车')
else:
    print('还不能开车')</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li><code>and</code> 表示两个条件都要满足</li>
  <li><code>or</code> 表示只要满足一个就行</li>
  <li><code>not</code> 表示取反</li>
</ul>
      `
    },
    {
      id: 15,
      chapter: 3,
      lesson: 3,
      title: "for循环入门",
      difficulty: "basic",
      difficultyText: "基础",
      topic: "for循环",
      desc: "用for循环打印数字~",
      question: `
<p>请用 for 循环打印出 1 到 10 的数字</p>
<p>💡 提示：用 <code>range(1, 11)</code></p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>for i in range(1, 11):
    print(i)</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>1
2
3
4
5
6
7
8
9
10</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li><code>range(1, 11)</code> 生成从1到10的数字（不包含11）</li>
  <li>循环会执行10次，每次 i 的值都不一样</li>
</ul>
      `
    },
    {
      id: 16,
      chapter: 3,
      lesson: 3,
      title: "循环打印小星星",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "for循环",
      desc: "用for循环打印出一个三角形的小星星~",
      question: `
<p>请用 for 循环打印出下面的图案：</p>
<pre><code>*
**
***
****
*****</code></pre>
<p>💡 提示：</p>
<ul>
  <li>可以用 <code>range(1, 6)</code> 来循环 1 到 5</li>
  <li>字符串可以用 <code>*</code> 重复，比如 <code>'*' * 3</code> 就是 '***'</li>
</ul>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>for i in range(1, 6):
    print('*' * i)</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li>第1次循环：i = 1，打印 '*' * 1 = '*'</li>
  <li>第2次循环：i = 2，打印 '*' * 2 = '**'</li>
  <li>……</li>
  <li>第5次循环：i = 5，打印 '*' * 5 = '*****'</li>
</ul>
<p>是不是很有趣？Python就是这么神奇~ ✨</p>
<p>你可以试试打印倒三角形，或者打印一个正方形！</p>
      `
    },
    {
      id: 17,
      chapter: 3,
      lesson: 4,
      title: "while循环入门",
      difficulty: "basic",
      difficultyText: "基础",
      topic: "while循环",
      desc: "用while循环打印数字~",
      question: `
<p>请用 while 循环打印出 1 到 5 的数字</p>
<p>💡 提示：需要一个计数器变量，每次循环加1</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>count = 1
while count <= 5:
    print(count)
    count = count + 1</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>1
2
3
4
5</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li>先初始化计数器 count = 1</li>
  <li>判断 count <= 5，如果成立就执行循环体</li>
  <li>循环体里打印 count，然后 count 加1</li>
  <li>重复这个过程，直到 count > 5</li>
</ul>
      `
    },
    {
      id: 18,
      chapter: 3,
      lesson: 4,
      title: "累加求和",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "while循环",
      desc: "用while循环计算1到100的和~",
      question: `
<p>请用 while 循环计算 1 + 2 + 3 + ... + 100 的结果</p>
<p>💡 提示：</p>
<ul>
  <li>需要一个变量存累加的和</li>
  <li>需要一个计数器变量</li>
</ul>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>total = 0
count = 1

while count <= 100:
    total = total + count
    count = count + 1

print('1到100的和是：', total)</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>1到100的和是：5050</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li>total 一开始是0，每次循环加上当前的 count</li>
  <li>count 从1开始，每次加1，直到超过100</li>
</ul>
<p>这就是著名的高斯求和问题，答案是5050~ 🎓</p>
      `
    },
    {
      id: 19,
      chapter: 3,
      lesson: 5,
      title: "第3章综合练习",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "综合练习",
      desc: "综合运用条件和循环，做一个猜数字小游戏！",
      question: `
<p>请写一个猜数字游戏：</p>
<ul>
  <li>程序预设一个数字（比如42）</li>
  <li>用户输入一个数字来猜</li>
  <li>如果猜大了，提示 "大了，再小一点~"</li>
  <li>如果猜小了，提示 "小了，再大一点~"</li>
  <li>如果猜对了，提示 "恭喜你猜对了！" 并结束游戏</li>
</ul>
<p>💡 提示：用 while 循环，猜对了才退出</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>answer = 42
print('我想了一个1-100之间的数字，你来猜猜看~')

while True:
    guess = int(input('请猜一个数字：'))
    
    if guess > answer:
        print('大了，再小一点~')
    elif guess < answer:
        print('小了，再大一点~')
    else:
        print('恭喜你猜对了！🎉')
        break</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li><code>while True</code> 是一个死循环，会一直跑，直到遇到 break</li>
  <li><code>break</code> 可以跳出循环</li>
  <li>每次循环都让用户输入一个数字，然后判断是大了还是小了</li>
</ul>
<p>这是一个经典的小游戏，能做出来你就很棒啦！👏</p>
      `
    },
    {
      id: 20,
      chapter: 3,
      lesson: 5,
      title: "乘法口诀表",
      difficulty: "hard",
      difficultyText: "挑战",
      topic: "嵌套循环",
      desc: "用嵌套循环打印九九乘法口诀表~",
      question: `
<p>请用嵌套循环打印九九乘法口诀表：</p>
<pre><code>1×1=1
1×2=2 2×2=4
1×3=3 2×3=6 3×3=9
...
1×9=9 2×9=18 ... 9×9=81</code></pre>
<p>💡 提示：外层循环控制行数，内层循环控制每行的乘法</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>for i in range(1, 10):
    for j in range(1, i+1):
        print('%d×%d=%d' % (j, i, j*i), end=' ')
    print()</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li>外层循环 i 从1到9，控制第几行</li>
  <li>内层循环 j 从1到i，控制每行有几个乘法</li>
  <li><code>end=' '</code> 让打印不换行，用空格隔开</li>
  <li>内层循环结束后，用 <code>print()</code> 换行</li>
</ul>
<p>太棒了！你已经学会嵌套循环了~ 🎉</p>
      `
    },
    {
      id: 21,
      chapter: 4,
      lesson: 1,
      title: "列表基础",
      difficulty: "basic",
      difficultyText: "基础",
      topic: "列表",
      desc: "创建列表，访问列表元素~",
      question: `
<p>请完成以下练习：</p>
<ol>
  <li>创建一个列表 <code>fruits</code>，包含 "苹果"、"香蕉"、"橙子"</li>
  <li>打印列表的第一个元素</li>
  <li>打印列表的最后一个元素</li>
  <li>打印列表的长度</li>
</ol>
<p>💡 提示：索引从0开始，最后一个元素可以用 -1</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>fruits = ['苹果', '香蕉', '橙子']
print(fruits[0])      # 第一个元素
print(fruits[-1])     # 最后一个元素
print(len(fruits))    # 列表长度</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>苹果
橙子
3</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li>列表用方括号 <code>[]</code> 创建</li>
  <li>索引从0开始，所以第一个元素是 <code>[0]</code></li>
  <li><code>-1</code> 表示最后一个元素</li>
</ul>
      `
    },
    {
      id: 22,
      chapter: 4,
      lesson: 1,
      title: "列表遍历",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "列表",
      desc: "用for循环遍历列表~",
      question: `
<p>请完成以下练习：</p>
<ol>
  <li>创建一个列表 <code>students</code>，包含几个同学的名字</li>
  <li>用 for 循环遍历列表，打印每个同学的名字</li>
</ol>
<p>💡 示例输出：</p>
<pre>小明
小红
小刚</pre>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>students = ['小明', '小红', '小刚']
for name in students:
    print(name)</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>小明
小红
小刚</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li><code>for name in students</code> 会依次把列表中的每个元素赋值给 name</li>
  <li>循环执行次数等于列表长度</li>
</ul>
      `
    },
    {
      id: 23,
      chapter: 4,
      lesson: 2,
      title: "列表增删改",
      difficulty: "basic",
      difficultyText: "基础",
      topic: "列表方法",
      desc: "练习列表的增删改操作~",
      question: `
<p>请完成以下练习：</p>
<ol>
  <li>创建一个列表 <code>numbers</code>，值是 [1, 2, 3]</li>
  <li>在末尾添加元素 4</li>
  <li>在开头插入元素 0</li>
  <li>把第二个元素改成 99</li>
  <li>删除最后一个元素</li>
  <li>打印最终的列表</li>
</ol>
<p>💡 提示：用 append()、insert()、pop() 方法</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>numbers = [1, 2, 3]
numbers.append(4)      # 添加到末尾
numbers.insert(0, 0)   # 在索引0处插入0
numbers[1] = 99        # 修改索引1的元素
numbers.pop()          # 删除最后一个元素
print(numbers)</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>[0, 99, 2, 3]</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li><code>append()</code> 添加到末尾</li>
  <li><code>insert(位置, 值)</code> 在指定位置插入</li>
  <li><code>pop()</code> 删除并返回最后一个元素</li>
</ul>
      `
    },
    {
      id: 24,
      chapter: 4,
      lesson: 2,
      title: "列表排序",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "列表方法",
      desc: "练习列表的排序和反转~",
      question: `
<p>请完成以下练习：</p>
<ol>
  <li>创建一个列表 <code>scores</code>，值是 [85, 92, 78, 90, 88]</li>
  <li>对列表进行升序排序</li>
  <li>打印排序后的列表</li>
  <li>对列表进行降序排序</li>
  <li>打印降序排序后的列表</li>
</ol>
<p>💡 提示：用 sort() 方法，参数 reverse=True 可以降序</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>scores = [85, 92, 78, 90, 88]
scores.sort()
print('升序：', scores)

scores.sort(reverse=True)
print('降序：', scores)</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>升序：[78, 85, 88, 90, 92]
降序：[92, 90, 88, 85, 78]</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li><code>sort()</code> 会直接修改原列表</li>
  <li><code>reverse=True</code> 让排序变成降序</li>
</ul>
      `
    },
    {
      id: 25,
      chapter: 4,
      lesson: 3,
      title: "字典基础",
      difficulty: "basic",
      difficultyText: "基础",
      topic: "字典",
      desc: "创建字典，访问字典的值~",
      question: `
<p>请完成以下练习：</p>
<ol>
  <li>创建一个字典 <code>person</code>，包含 name、age、city 三个键值对</li>
  <li>打印 name 的值</li>
  <li>打印 age 的值</li>
  <li>添加一个新键值对：hobby = "篮球"</li>
  <li>打印完整的字典</li>
</ol>
<p>💡 提示：字典用大括号 <code>{}</code> 创建，用键来访问值</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>person = {'name': '小明', 'age': 18, 'city': '北京'}
print(person['name'])
print(person['age'])
person['hobby'] = '篮球'
print(person)</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>小明
18
{'name': '小明', 'age': 18, 'city': '北京', 'hobby': '篮球'}</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li>字典是键值对的集合，键和值用冒号分隔</li>
  <li>用 <code>字典['键']</code> 来访问值</li>
  <li>直接赋值可以添加新的键值对</li>
</ul>
      `
    },
    {
      id: 26,
      chapter: 4,
      lesson: 3,
      title: "字典遍历",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "字典",
      desc: "遍历字典的键、值、键值对~",
      question: `
<p>请完成以下练习：</p>
<ol>
  <li>创建一个字典 <code>student</code>，包含 name、age、grade</li>
  <li>遍历字典的所有键，打印出来</li>
  <li>遍历字典的所有值，打印出来</li>
  <li>遍历字典的所有键值对，打印出来</li>
</ol>
<p>💡 提示：用 keys()、values()、items() 方法</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>student = {'name': '小明', 'age': 18, 'grade': '高三'}

print('键：')
for key in student.keys():
    print(key)

print('值：')
for value in student.values():
    print(value)

print('键值对：')
for key, value in student.items():
    print(key, '=', value)</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>键：
name
age
grade
值：
小明
18
高三
键值对：
name = 小明
age = 18
grade = 高三</code></pre>
      `
    },
    {
      id: 27,
      chapter: 4,
      lesson: 4,
      title: "元组和集合",
      difficulty: "basic",
      difficultyText: "基础",
      topic: "元组和集合",
      desc: "了解元组和集合的特点~",
      question: `
<p>请完成以下练习：</p>
<ol>
  <li>创建一个元组 <code>colors</code>，包含 "红"、"绿"、"蓝"</li>
  <li>创建一个集合 <code>numbers</code>，包含 [1, 2, 2, 3, 3, 3]</li>
  <li>打印元组和集合，看看有什么不同</li>
</ol>
<p>💡 提示：元组用小括号 <code>()</code>，集合用大括号 <code>{}</code></p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>colors = ('红', '绿', '蓝')
numbers = {1, 2, 2, 3, 3, 3}

print('元组：', colors)
print('集合：', numbers)</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>元组：('红', '绿', '蓝')
集合：{1, 2, 3}</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li>元组是不可变的，创建后不能修改</li>
  <li>集合会自动去重，所以重复的元素只保留一个</li>
</ul>
      `
    },
    {
      id: 28,
      chapter: 4,
      lesson: 4,
      title: "集合运算",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "集合",
      desc: "练习集合的交、并、差运算~",
      question: `
<p>请完成以下练习：</p>
<ol>
  <li>创建集合 A = {1, 2, 3, 4, 5}</li>
  <li>创建集合 B = {4, 5, 6, 7, 8}</li>
  <li>计算并打印 A 和 B 的交集</li>
  <li>计算并打印 A 和 B 的并集</li>
  <li>计算并打印 A 减去 B 的差集</li>
</ol>
<p>💡 提示：交集用 &，并集用 |，差集用 -</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>A = {1, 2, 3, 4, 5}
B = {4, 5, 6, 7, 8}

print('交集：', A & B)
print('并集：', A | B)
print('差集 A-B：', A - B)</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>交集：{4, 5}
并集：{1, 2, 3, 4, 5, 6, 7, 8}
差集 A-B：{1, 2, 3}</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li>交集：两个集合都有的元素</li>
  <li>并集：两个集合所有的元素（去重）</li>
  <li>差集：A有但B没有的元素</li>
</ul>
      `
    },
    {
      id: 29,
      chapter: 4,
      lesson: 5,
      title: "第4章综合练习",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "综合练习",
      desc: "综合运用列表和字典，做一个学生成绩管理程序~",
      question: `
<p>请写一个学生成绩管理程序：</p>
<ol>
  <li>创建一个列表，包含3个学生的字典</li>
  <li>每个学生字典包含 name 和 score</li>
  <li>遍历列表，打印每个学生的信息</li>
  <li>计算所有学生的平均分</li>
</ol>
<p>💡 示例数据：</p>
<pre>[{'name': '小明', 'score': 90}, {'name': '小红', 'score': 85}, {'name': '小刚', 'score': 95}]</pre>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>students = [
    {'name': '小明', 'score': 90},
    {'name': '小红', 'score': 85},
    {'name': '小刚', 'score': 95}
]

total = 0
for student in students:
    print(student['name'], ':', student['score'], '分')
    total = total + student['score']

average = total / len(students)
print('平均分：', average)</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>小明 : 90 分
小红 : 85 分
小刚 : 95 分
平均分：90.0</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li>列表里可以放字典，这是很常见的数据结构</li>
  <li>遍历列表时，每个元素是一个字典</li>
  <li>用 <code>字典['键']</code> 访问字典里的值</li>
</ul>
      `
    },
    {
      id: 30,
      chapter: 4,
      lesson: 5,
      title: "数据结构挑战",
      difficulty: "hard",
      difficultyText: "挑战",
      topic: "综合练习",
      desc: "用列表推导式创建列表~",
      question: `
<p>请用列表推导式完成以下练习：</p>
<ol>
  <li>创建一个列表，包含1到10的平方</li>
  <li>创建一个列表，包含1到10之间的偶数</li>
  <li>创建一个列表，把 ['apple', 'banana', 'orange'] 的每个单词变成大写</li>
</ol>
<p>💡 提示：列表推导式的格式是 [表达式 for 变量 in 序列]</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code># 1到10的平方
squares = [x*x for x in range(1, 11)]
print('平方：', squares)

# 1到10的偶数
evens = [x for x in range(1, 11) if x % 2 == 0]
print('偶数：', evens)

# 大写转换
fruits = ['apple', 'banana', 'orange']
upper_fruits = [fruit.upper() for fruit in fruits]
print('大写：', upper_fruits)</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>平方：[1, 4, 9, 16, 25, 36, 49, 64, 81, 100]
偶数：[2, 4, 6, 8, 10]
大写：['APPLE', 'BANANA', 'ORANGE']</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li>列表推导式可以快速创建列表</li>
  <li>可以加 if 条件过滤元素</li>
</ul>
<p>太棒了！你已经学会列表推导式了~ 🎉</p>
      `
    },
    {
      id: 31,
      chapter: 5,
      lesson: 1,
      title: "函数定义",
      difficulty: "basic",
      difficultyText: "基础",
      topic: "函数",
      desc: "定义一个简单的函数~",
      question: `
<p>请定义一个函数 <code>greet</code>，它接受一个参数 name，然后打印 "你好，XXX！"</p>
<p>然后调用这个函数，传入你的名字~</p>
<p>💡 提示：用 def 定义函数</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>def greet(name):
    print('你好，' + name + '！')

greet('小明')</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>你好，小明！</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li><code>def 函数名(参数):</code> 定义函数</li>
  <li>函数体要缩进</li>
  <li><code>函数名(参数)</code> 调用函数</li>
</ul>
      `
    },
    {
      id: 32,
      chapter: 5,
      lesson: 1,
      title: "函数返回值",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "函数",
      desc: "定义一个有返回值的函数~",
      question: `
<p>请定义一个函数 <code>add</code>，它接受两个参数 a 和 b，返回它们的和</p>
<p>然后调用这个函数，计算 10 + 20 和 5 + 8 的结果并打印</p>
<p>💡 提示：用 return 返回值</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>def add(a, b):
    return a + b

result1 = add(10, 20)
result2 = add(5, 8)

print('10 + 20 =', result1)
print('5 + 8 =', result2)</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>10 + 20 = 30
5 + 8 = 13</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li><code>return</code> 后面的值会作为函数的结果返回</li>
  <li>调用函数时，可以把返回值赋值给变量</li>
</ul>
      `
    },
    {
      id: 33,
      chapter: 5,
      lesson: 2,
      title: "默认参数",
      difficulty: "basic",
      difficultyText: "基础",
      topic: "函数参数",
      desc: "定义一个带默认参数的函数~",
      question: `
<p>请定义一个函数 <code>introduce</code>：</p>
<ul>
  <li>参数 name（必选）</li>
  <li>参数 age（可选，默认值18）</li>
  <li>打印 "我叫XXX，今年X岁"</li>
</ul>
<p>然后分别用1个参数和2个参数调用这个函数~</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>def introduce(name, age=18):
    print('我叫' + name + '，今年' + str(age) + '岁')

introduce('小明')
introduce('小红', 20)</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>我叫小明，今年18岁
我叫小红，今年20岁</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li>默认参数在函数定义时赋值</li>
  <li>调用时如果不传这个参数，就用默认值</li>
</ul>
      `
    },
    {
      id: 34,
      chapter: 5,
      lesson: 2,
      title: "可变参数",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "函数参数",
      desc: "定义一个可以接受任意多个参数的函数~",
      question: `
<p>请定义一个函数 <code>calc_sum</code>，它可以接受任意多个数字参数，返回它们的和</p>
<p>然后调用这个函数：</p>
<ul>
  <li>calc_sum(1, 2, 3)</li>
  <li>calc_sum(10, 20, 30, 40)</li>
  <li>calc_sum(5)</li>
</ul>
<p>💡 提示：用 *args 表示可变参数</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>def calc_sum(*args):
    total = 0
    for num in args:
        total = total + num
    return total

print(calc_sum(1, 2, 3))
print(calc_sum(10, 20, 30, 40))
print(calc_sum(5))</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>6
100
5</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li><code>*args</code> 会把所有传入的参数打包成一个元组</li>
  <li>可以用 for 循环遍历 args</li>
</ul>
      `
    },
    {
      id: 35,
      chapter: 5,
      lesson: 3,
      title: "变量作用域",
      difficulty: "basic",
      difficultyText: "基础",
      topic: "变量作用域",
      desc: "理解局部变量和全局变量~",
      question: `
<p>请阅读以下代码，判断输出结果：</p>
<pre><code>x = 10

def func():
    x = 20
    print('函数内：', x)

func()
print('函数外：', x)</code></pre>
<p>💡 提示：函数内部的变量是局部变量，不会影响外部</p>
      `,
      answer: `
<p>答案：</p>
<pre><code>函数内：20
函数外：10</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li>函数内部的 x 是局部变量，和外部的 x 是不同的变量</li>
  <li>函数内修改局部变量不会影响全局变量</li>
</ul>
<p>如果想在函数内修改全局变量，需要用 <code>global</code> 关键字声明哦~</p>
      `
    },
    {
      id: 36,
      chapter: 5,
      lesson: 3,
      title: "全局变量",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "变量作用域",
      desc: "练习使用global关键字~",
      question: `
<p>请写一个程序：</p>
<ul>
  <li>定义一个全局变量 <code>count</code>，初始值为0</li>
  <li>定义一个函数 <code>increment</code>，每次调用让 count 加1</li>
  <li>调用这个函数3次</li>
  <li>打印最终的 count 值</li>
</ul>
<p>💡 提示：需要用 global 关键字声明</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>count = 0

def increment():
    global count
    count = count + 1

increment()
increment()
increment()

print('count =', count)</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>count = 3</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li><code>global count</code> 告诉Python这是全局变量</li>
  <li>这样函数内就能修改全局变量了</li>
</ul>
      `
    },
    {
      id: 37,
      chapter: 5,
      lesson: 4,
      title: "内置函数",
      difficulty: "basic",
      difficultyText: "基础",
      topic: "内置函数",
      desc: "练习使用常用的内置函数~",
      question: `
<p>请使用内置函数完成以下练习：</p>
<ol>
  <li>用 len() 获取列表 [1, 2, 3, 4, 5] 的长度</li>
  <li>用 max() 获取列表 [1, 5, 3, 9, 2] 的最大值</li>
  <li>用 min() 获取列表 [1, 5, 3, 9, 2] 的最小值</li>
  <li>用 sum() 计算列表 [1, 2, 3, 4, 5] 的和</li>
  <li>用 sorted() 对列表 [5, 2, 8, 1, 9] 进行排序</li>
</ol>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>nums = [1, 2, 3, 4, 5]
print('长度：', len(nums))

nums2 = [1, 5, 3, 9, 2]
print('最大值：', max(nums2))
print('最小值：', min(nums2))

print('和：', sum(nums))

nums3 = [5, 2, 8, 1, 9]
print('排序：', sorted(nums3))</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>长度：5
最大值：9
最小值：1
和：15
排序：[1, 2, 5, 8, 9]</code></pre>
<p><strong>小知识：</strong></p>
<ul>
  <li><code>sorted()</code> 返回新列表，不修改原列表</li>
  <li><code>list.sort()</code> 直接修改原列表</li>
</ul>
      `
    },
    {
      id: 38,
      chapter: 5,
      lesson: 4,
      title: "类型转换函数",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "内置函数",
      desc: "练习使用类型转换函数~",
      question: `
<p>请使用类型转换函数完成以下练习：</p>
<ol>
  <li>把字符串 "123" 转换成整数</li>
  <li>把整数 456 转换成字符串</li>
  <li>把字符串 "3.14" 转换成浮点数</li>
  <li>把列表 [1, 2, 3] 转换成元组</li>
  <li>把字符串 "hello" 转换成列表</li>
</ol>
<p>💡 提示：用 int()、str()、float()、tuple()、list()</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>print(int('123'))
print(str(456))
print(float('3.14'))
print(tuple([1, 2, 3]))
print(list('hello'))</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>123
456
3.14
(1, 2, 3)
['h', 'e', 'l', 'l', 'o']</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li><code>list('hello')</code> 会把字符串拆成单个字符的列表</li>
  <li>类型转换函数非常常用，要记住哦~</li>
</ul>
      `
    },
    {
      id: 39,
      chapter: 5,
      lesson: 5,
      title: "第5章综合练习",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "综合练习",
      desc: "综合运用函数知识，做一个BMI计算器~",
      question: `
<p>请写一个BMI计算器程序：</p>
<ol>
  <li>定义一个函数 <code>calculate_bmi</code>，接受身高(米)和体重(公斤)，返回BMI值</li>
  <li>定义一个函数 <code>get_bmi_category</code>，接受BMI值，返回类别</li>
  <li>让用户输入身高和体重</li>
  <li>计算并打印BMI值和类别</li>
</ol>
<p>💡 BMI公式：体重 / 身高²</p>
<p>💡 类别：<18.5偏瘦，18.5-24正常，24-28超重，>=28肥胖</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>def calculate_bmi(height, weight):
    return weight / (height * height)

def get_bmi_category(bmi):
    if bmi < 18.5:
        return '偏瘦'
    elif bmi < 24:
        return '正常'
    elif bmi < 28:
        return '超重'
    else:
        return '肥胖'

height = float(input('请输入身高(米)：'))
weight = float(input('请输入体重(公斤)：'))

bmi = calculate_bmi(height, weight)
category = get_bmi_category(bmi)

print('你的BMI是：', bmi)
print('你的体重状况：', category)</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li>把计算和判断分成两个函数，代码更清晰</li>
  <li>函数可以互相调用</li>
</ul>
<p>恭喜你完成了第5章！🎉</p>
      `
    },
    {
      id: 40,
      chapter: 5,
      lesson: 5,
      title: "函数挑战",
      difficulty: "hard",
      difficultyText: "挑战",
      topic: "递归函数",
      desc: "用递归函数计算阶乘~",
      question: `
<p>请用递归函数计算阶乘：</p>
<ul>
  <li>定义一个函数 <code>factorial</code>，接受一个整数n，返回n的阶乘</li>
  <li>阶乘定义：n! = n × (n-1) × (n-2) × ... × 1，0! = 1</li>
  <li>调用这个函数计算 5! 和 10!</li>
</ul>
<p>💡 提示：递归函数要注意终止条件</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>def factorial(n):
    if n == 0:
        return 1
    else:
        return n * factorial(n - 1)

print('5! =', factorial(5))
print('10! =', factorial(10))</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>5! = 120
10! = 3628800</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li>递归函数就是自己调用自己</li>
  <li>一定要有终止条件（n == 0），否则会无限递归</li>
  <li>5! = 5 × 4 × 3 × 2 × 1 = 120</li>
</ul>
<p>太棒了！你已经学会递归了~ 🎉</p>
      `
    },
    {
      id: 41,
      chapter: 6,
      lesson: 1,
      title: "文件读写",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "文件操作",
      desc: "练习文件的读写操作~",
      question: `
<p>请写一个程序：</p>
<ol>
  <li>创建一个文件 <code>hello.txt</code></li>
  <li>向文件中写入 "Hello, Python!"</li>
  <li>关闭文件</li>
  <li>重新打开文件，读取内容并打印</li>
</ol>
<p>💡 提示：用 open() 函数，模式用 'w' 和 'r'</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code># 写入文件
f = open('hello.txt', 'w')
f.write('Hello, Python!')
f.close()

# 读取文件
f = open('hello.txt', 'r')
content = f.read()
f.close()

print(content)</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>Hello, Python!</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li><code>open('文件名', '模式')</code> 打开文件</li>
  <li>'w' 是写入模式（会覆盖原有内容）</li>
  <li>'r' 是读取模式（默认）</li>
  <li><code>close()</code> 关闭文件，释放资源</li>
</ul>
      `
    },
    {
      id: 42,
      chapter: 6,
      lesson: 1,
      title: "文件追加",
      difficulty: "hard",
      difficultyText: "挑战",
      topic: "文件操作",
      desc: "练习文件的追加操作~",
      question: `
<p>请写一个程序：</p>
<ol>
  <li>创建一个文件 <code>notes.txt</code></li>
  <li>写入第一行："第一条笔记"</li>
  <li>追加第二行："第二条笔记"</li>
  <li>追加第三行："第三条笔记"</li>
  <li>读取文件内容并打印</li>
</ol>
<p>💡 提示：追加模式用 'a'</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code># 创建并写入第一行
f = open('notes.txt', 'w')
f.write('第一条笔记\n')
f.close()

# 追加第二行
f = open('notes.txt', 'a')
f.write('第二条笔记\n')
f.close()

# 追加第三行
f = open('notes.txt', 'a')
f.write('第三条笔记\n')
f.close()

# 读取文件
f = open('notes.txt', 'r')
content = f.read()
f.close()

print(content)</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>第一条笔记
第二条笔记
第三条笔记</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li>'a' 是追加模式，不会覆盖原有内容</li>
  <li>每次追加都会在文件末尾添加内容</li>
</ul>
      `
    },
    {
      id: 43,
      chapter: 6,
      lesson: 2,
      title: "读取文件内容",
      difficulty: "basic",
      difficultyText: "基础",
      topic: "文件操作",
      desc: "练习读取文件的不同方式~",
      question: `
<p>请完成以下练习：</p>
<ol>
  <li>创建一个文件 <code>poem.txt</code>，写入三行诗</li>
  <li>用 <code>read()</code> 读取全部内容</li>
  <li>用 <code>readline()</code> 读取第一行</li>
  <li>用 <code>readlines()</code> 读取所有行到列表</li>
</ol>
<p>💡 提示：每次读取前要重新打开文件</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code># 写入文件
f = open('poem.txt', 'w')
f.write('床前明月光\n')
f.write('疑是地上霜\n')
f.write('举头望明月\n')
f.close()

# read() 读取全部
f = open('poem.txt', 'r')
print('read():')
print(f.read())
f.close()

# readline() 读取一行
f = open('poem.txt', 'r')
print('readline():')
print(f.readline())
f.close()

# readlines() 读取所有行
f = open('poem.txt', 'r')
print('readlines():')
print(f.readlines())
f.close()</code></pre>
      `
    },
    {
      id: 44,
      chapter: 6,
      lesson: 3,
      title: "第6章综合练习",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "综合练习",
      desc: "综合运用文件操作知识，做一个简单的日记程序~",
      question: `
<p>请写一个简单的日记程序：</p>
<ol>
  <li>让用户输入日期</li>
  <li>让用户输入日记内容</li>
  <li>把日期和内容追加到 <code>diary.txt</code> 文件中</li>
  <li>打印"日记已保存！"</li>
</ol>
<p>💡 示例输出格式：</p>
<pre>2024-01-01
今天天气真好！
---
</pre>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>date = input('请输入日期（格式：YYYY-MM-DD）：')
content = input('请输入日记内容：')

f = open('diary.txt', 'a')
f.write(date + '\n')
f.write(content + '\n')
f.write('---\n')
f.close()

print('日记已保存！')</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li>用追加模式 'a' 每次添加新日记</li>
  <li>在每篇日记之间加分隔线 '---'</li>
</ul>
      `
    },
    {
      id: 45,
      chapter: 7,
      lesson: 1,
      title: "类的定义",
      difficulty: "basic",
      difficultyText: "基础",
      topic: "面向对象",
      desc: "定义一个简单的类~",
      question: `
<p>请定义一个类 <code>Person</code>：</p>
<ul>
  <li>属性：name、age</li>
  <li>方法：introduce()，打印"我叫XXX，今年X岁"</li>
</ul>
<p>然后创建一个实例，调用 introduce() 方法~</p>
<p>💡 提示：用 class 定义类，__init__ 初始化属性</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>class Person:
    def __init__(self, name, age):
        self.name = name
        self.age = age
    
    def introduce(self):
        print('我叫' + self.name + '，今年' + str(self.age) + '岁')

p = Person('小明', 18)
p.introduce()</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>我叫小明，今年18岁</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li><code>__init__</code> 是构造方法，创建对象时自动调用</li>
  <li><code>self</code> 代表对象自身</li>
</ul>
      `
    },
    {
      id: 46,
      chapter: 7,
      lesson: 1,
      title: "类的继承",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "面向对象",
      desc: "练习类的继承~",
      question: `
<p>请完成以下练习：</p>
<ol>
  <li>定义父类 <code>Animal</code>，有属性 name 和方法 speak()</li>
  <li>定义子类 <code>Dog</code>，继承 Animal，重写 speak() 方法</li>
  <li>定义子类 <code>Cat</code>，继承 Animal，重写 speak() 方法</li>
  <li>创建 Dog 和 Cat 的实例，调用 speak() 方法</li>
</ol>
<p>💡 提示：子类继承父类用 <code>class 子类(父类)</code></p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>class Animal:
    def __init__(self, name):
        self.name = name
    
    def speak(self):
        print('动物叫')

class Dog(Animal):
    def speak(self):
        print(self.name + ' 汪汪汪！')

class Cat(Animal):
    def speak(self):
        print(self.name + ' 喵喵喵！')

dog = Dog('旺财')
cat = Cat('咪咪')
dog.speak()
cat.speak()</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>旺财 汪汪汪！
咪咪 喵喵喵！</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li>子类可以继承父类的属性和方法</li>
  <li>子类可以重写父类的方法，实现不同的行为</li>
</ul>
      `
    },
    {
      id: 47,
      chapter: 7,
      lesson: 2,
      title: "类的封装",
      difficulty: "basic",
      difficultyText: "基础",
      topic: "面向对象",
      desc: "练习类的封装~",
      question: `
<p>请定义一个类 <code>BankAccount</code>：</p>
<ul>
  <li>属性：balance（余额，私有）</li>
  <li>方法：deposit(amount) 存款</li>
  <li>方法：withdraw(amount) 取款</li>
  <li>方法：get_balance() 获取余额</li>
</ul>
<p>💡 提示：私有属性用 __ 开头</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>class BankAccount:
    def __init__(self):
        self.__balance = 0
    
    def deposit(self, amount):
        self.__balance = self.__balance + amount
    
    def withdraw(self, amount):
        if amount <= self.__balance:
            self.__balance = self.__balance - amount
        else:
            print('余额不足！')
    
    def get_balance(self):
        return self.__balance

account = BankAccount()
account.deposit(1000)
account.withdraw(500)
print('余额：', account.get_balance())</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>余额：500</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li><code>__balance</code> 是私有属性，外部不能直接访问</li>
  <li>通过方法来操作私有属性，保证安全性</li>
</ul>
      `
    },
    {
      id: 48,
      chapter: 7,
      lesson: 3,
      title: "第7章综合练习",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "综合练习",
      desc: "综合运用面向对象知识，做一个学生管理系统~",
      question: `
<p>请写一个学生管理系统：</p>
<ol>
  <li>定义类 <code>Student</code>，有属性 name、score</li>
  <li>定义类 <code>Classroom</code>，管理多个学生</li>
  <li>Classroom 方法：add_student() 添加学生</li>
  <li>Classroom 方法：get_average_score() 计算平均分</li>
</ol>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>class Student:
    def __init__(self, name, score):
        self.name = name
        self.score = score

class Classroom:
    def __init__(self):
        self.students = []
    
    def add_student(self, student):
        self.students.append(student)
    
    def get_average_score(self):
        total = 0
        for s in self.students:
            total = total + s.score
        return total / len(self.students)

classroom = Classroom()
classroom.add_student(Student('小明', 90))
classroom.add_student(Student('小红', 85))
classroom.add_student(Student('小刚', 95))

print('平均分：', classroom.get_average_score())</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>平均分：90.0</code></pre>
      `
    },
    {
      id: 49,
      chapter: 8,
      lesson: 1,
      title: "计算器项目",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "实战项目",
      desc: "做一个简单的计算器~",
      question: `
<p>请做一个简单的计算器：</p>
<ol>
  <li>让用户输入两个数字</li>
  <li>让用户选择运算：+、-、*、/</li>
  <li>根据选择进行计算</li>
  <li>打印结果</li>
</ol>
<p>💡 提示：用 if...elif 判断运算类型</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>num1 = float(input('请输入第一个数字：'))
num2 = float(input('请输入第二个数字：'))
op = input('请选择运算（+、-、*、/）：')

if op == '+':
    print(num1, '+', num2, '=', num1 + num2)
elif op == '-':
    print(num1, '-', num2, '=', num1 - num2)
elif op == '*':
    print(num1, '*', num2, '=', num1 * num2)
elif op == '/':
    print(num1, '/', num2, '=', num1 / num2)
else:
    print('无效的运算！')</code></pre>
      `
    },
    {
      id: 50,
      chapter: 8,
      lesson: 2,
      title: "待办清单项目",
      difficulty: "hard",
      difficultyText: "挑战",
      topic: "实战项目",
      desc: "做一个待办清单程序~",
      question: `
<p>请做一个待办清单程序：</p>
<ol>
  <li>显示菜单：1. 添加任务 2. 查看任务 3. 删除任务 4. 退出</li>
  <li>用户选择操作</li>
  <li>用列表存储任务</li>
  <li>用 while 循环持续运行</li>
</ol>
<p>💡 提示：用 while True 循环，选择4时 break 退出</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>todo_list = []

while True:
    print('===== 待办清单 =====')
    print('1. 添加任务')
    print('2. 查看任务')
    print('3. 删除任务')
    print('4. 退出')
    
    choice = input('请选择：')
    
    if choice == '1':
        task = input('请输入任务：')
        todo_list.append(task)
        print('任务已添加！')
    elif choice == '2':
        print('待办任务：')
        for i, task in enumerate(todo_list):
            print(str(i+1) + '. ' + task)
    elif choice == '3':
        index = int(input('请输入要删除的任务序号：')) - 1
        if 0 <= index < len(todo_list):
            todo_list.pop(index)
            print('任务已删除！')
        else:
            print('无效的序号！')
    elif choice == '4':
        print('再见！')
        break
    else:
        print('无效选择！')</code></pre>
<p><strong>解释：</strong></p>
<ul>
  <li><code>enumerate()</code> 可以同时获取索引和元素</li>
  <li>用 while True 循环持续运行程序</li>
</ul>
<p>恭喜你完成了所有练习！🎉</p>
      `
    },
    {
      id: 51,
      chapter: 6,
      lesson: 1,
      title: "列表切片练习",
      difficulty: "basic",
      difficultyText: "基础",
      topic: "列表",
      desc: "练习列表切片操作~",
      question: `
<p>给定列表 <code>numbers = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]</code>，请完成：</p>
<ol>
  <li>获取前3个元素</li>
  <li>获取后3个元素</li>
  <li>获取索引2到6的元素</li>
  <li>获取所有偶数索引的元素</li>
  <li>反转列表</li>
</ol>
<p>💡 提示：切片格式是 [起始:结束:步长]</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>numbers = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]

print('前3个：', numbers[:3])
print('后3个：', numbers[-3:])
print('索引2-6：', numbers[2:7])
print('偶数索引：', numbers[::2])
print('反转：', numbers[::-1])</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>前3个： [0, 1, 2]
后3个： [7, 8, 9]
索引2-6： [2, 3, 4, 5, 6]
偶数索引： [0, 2, 4, 6, 8]
反转： [9, 8, 7, 6, 5, 4, 3, 2, 1, 0]</code></pre>
      `
    },
    {
      id: 52,
      chapter: 6,
      lesson: 2,
      title: "列表推导式",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "列表",
      desc: "用列表推导式创建列表~",
      question: `
<p>请用列表推导式完成：</p>
<ol>
  <li>创建1-10的平方列表</li>
  <li>筛选1-20中的奇数</li>
  <li>把列表 ['a', 'b', 'c'] 的每个元素变成大写并加后缀 '_item'</li>
</ol>
<p>💡 提示：[表达式 for 变量 in 序列 if 条件]</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>squares = [x*x for x in range(1, 11)]
print('平方：', squares)

odds = [x for x in range(1, 21) if x % 2 == 1]
print('奇数：', odds)

items = [c.upper() + '_item' for c in ['a', 'b', 'c']]
print('大写：', items)</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>平方： [1, 4, 9, 16, 25, 36, 49, 64, 81, 100]
奇数： [1, 3, 5, 7, 9, 11, 13, 15, 17, 19]
大写： ['A_item', 'B_item', 'C_item']</code></pre>
      `
    },
    {
      id: 53,
      chapter: 7,
      lesson: 1,
      title: "集合去重",
      difficulty: "basic",
      difficultyText: "基础",
      topic: "集合",
      desc: "用集合去除列表中的重复元素~",
      question: `
<p>给定列表 <code>[1, 2, 2, 3, 3, 3, 4, 4, 4, 4]</code>，请：</p>
<ol>
  <li>用集合去除重复元素</li>
  <li>把结果转回列表</li>
  <li>打印去重后的列表</li>
</ol>
<p>💡 提示：用 set() 转换为集合</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>nums = [1, 2, 2, 3, 3, 3, 4, 4, 4, 4]
unique = list(set(nums))
print('去重后：', unique)</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>去重后： [1, 2, 3, 4]</code></pre>
      `
    },
    {
      id: 54,
      chapter: 7,
      lesson: 2,
      title: "字典合并",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "字典",
      desc: "合并两个字典~",
      question: `
<p>有两个字典：</p>
<pre><code>dict1 = {'a': 1, 'b': 2}
dict2 = {'b': 3, 'c': 4}</code></pre>
<p>请把它们合并成一个新字典，相同的键以后面的字典为准。</p>
<p>💡 提示：可以用 update() 方法或字典解包</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>dict1 = {'a': 1, 'b': 2}
dict2 = {'b': 3, 'c': 4}

merged = dict1.copy()
merged.update(dict2)
print('合并后：', merged)</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>合并后： {'a': 1, 'b': 3, 'c': 4}</code></pre>
<p><strong>另一种方法：</strong></p>
<pre><code>merged = {**dict1, **dict2}</code></pre>
      `
    },
    {
      id: 55,
      chapter: 8,
      lesson: 1,
      title: "元组解包",
      difficulty: "basic",
      difficultyText: "基础",
      topic: "元组",
      desc: "练习元组解包~",
      question: `
<p>请完成以下练习：</p>
<ol>
  <li>创建一个元组 <code>point = (100, 200)</code></li>
  <li>把元组解包到变量 x 和 y 中</li>
  <li>打印 x 和 y</li>
  <li>交换两个变量的值（不用临时变量）</li>
</ol>
<p>💡 提示：x, y = point</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>point = (100, 200)
x, y = point
print('x:', x, 'y:', y)

a = 10
b = 20
a, b = b, a
print('a:', a, 'b:', b)</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>x: 100 y: 200
a: 20 b: 10</code></pre>
      `
    },
    {
      id: 56,
      chapter: 9,
      lesson: 1,
      title: "递归求斐波那契",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "递归函数",
      desc: "用递归函数计算斐波那契数列~",
      question: `
<p>请定义一个递归函数 <code>fibonacci(n)</code>，返回第n个斐波那契数</p>
<p>斐波那契数列：1, 1, 2, 3, 5, 8, 13...</p>
<p>第1个和第2个都是1，后面的数等于前两个数之和</p>
<p>调用函数计算 fibonacci(10) 和 fibonacci(15)</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>def fibonacci(n):
    if n <= 2:
        return 1
    return fibonacci(n-1) + fibonacci(n-2)

print('第10个：', fibonacci(10))
print('第15个：', fibonacci(15))</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>第10个： 55
第15个： 610</code></pre>
      `
    },
    {
      id: 57,
      chapter: 10,
      lesson: 1,
      title: "with语句操作文件",
      difficulty: "basic",
      difficultyText: "基础",
      topic: "文件操作",
      desc: "用with语句读写文件~",
      question: `
<p>请用with语句完成：</p>
<ol>
  <li>写入文件：在 <code>greeting.txt</code> 中写入三行内容</li>
  <li>读取文件：读取并打印文件内容</li>
</ol>
<p>💡 提示：with open(...) as f: 会自动关闭文件</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>with open('greeting.txt', 'w') as f:
    f.write('Hello!\n')
    f.write('Welcome to Python!\n')
    f.write('Have fun!')

with open('greeting.txt', 'r') as f:
    content = f.read()
    print(content)</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>Hello!
Welcome to Python!
Have fun!</code></pre>
      `
    },
    {
      id: 58,
      chapter: 10,
      lesson: 2,
      title: "CSV文件读写",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "文件操作",
      desc: "用csv模块读写CSV文件~",
      question: `
<p>请完成以下练习：</p>
<ol>
  <li>导入csv模块</li>
  <li>写入CSV文件：包含姓名、年龄两列，3行数据</li>
  <li>读取CSV文件：打印每一行内容</li>
</ol>
<p>💡 提示：用 csv.writer 和 csv.reader</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>import csv

with open('people.csv', 'w', newline='') as f:
    writer = csv.writer(f)
    writer.writerow(['姓名', '年龄'])
    writer.writerow(['小明', 18])
    writer.writerow(['小红', 20])
    writer.writerow(['小刚', 19])

with open('people.csv', 'r') as f:
    reader = csv.reader(f)
    for row in reader:
        print(row)</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>['姓名', '年龄']
['小明', '18']
['小红', '20']
['小刚', '19']</code></pre>
      `
    },
    {
      id: 59,
      chapter: 11,
      lesson: 1,
      title: "异常处理基础",
      difficulty: "basic",
      difficultyText: "基础",
      topic: "异常处理",
      desc: "用try-except处理异常~",
      question: `
<p>请写一个程序：</p>
<ol>
  <li>让用户输入一个数字</li>
  <li>计算10除以这个数字</li>
  <li>用try-except处理两种异常：ValueError（输入不是数字）和ZeroDivisionError（除以零）</li>
</ol>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>try:
    num = int(input('请输入一个数字：'))
    result = 10 / num
    print('结果：', result)
except ValueError:
    print('请输入有效数字！')
except ZeroDivisionError:
    print('不能除以零！')</code></pre>
<p><strong>测试：</strong></p>
<ul>
  <li>输入abc → 请输入有效数字！</li>
  <li>输入0 → 不能除以零！</li>
  <li>输入5 → 结果：2.0</li>
</ul>
      `
    },
    {
      id: 60,
      chapter: 11,
      lesson: 2,
      title: "finally语句",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "异常处理",
      desc: "练习finally语句~",
      question: `
<p>请写一个程序：</p>
<ol>
  <li>打开一个文件</li>
  <li>尝试读取内容</li>
  <li>用finally确保文件一定被关闭</li>
</ol>
<p>💡 提示：不管有没有异常，finally都会执行</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>file = None
try:
    file = open('test.txt', 'r')
    content = file.read()
    print(content)
except FileNotFoundError:
    print('文件不存在')
finally:
    if file:
        file.close()
        print('文件已关闭')</code></pre>
      `
    },
    {
      id: 61,
      chapter: 12,
      lesson: 1,
      title: "导入标准库",
      difficulty: "basic",
      difficultyText: "基础",
      topic: "模块",
      desc: "练习导入和使用标准库~",
      question: `
<p>请完成以下练习：</p>
<ol>
  <li>导入math模块</li>
  <li>计算圆的面积（半径5）</li>
  <li>计算平方根（25）</li>
  <li>计算正弦值（math.pi/2）</li>
</ol>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>import math

radius = 5
area = math.pi * radius * radius
print('圆面积：', area)

print('平方根：', math.sqrt(25))
print('正弦值：', math.sin(math.pi/2))</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>圆面积： 78.53981633974483
平方根： 5.0
正弦值： 1.0</code></pre>
      `
    },
    {
      id: 62,
      chapter: 12,
      lesson: 2,
      title: "random模块",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "标准库",
      desc: "用random模块生成随机数~",
      question: `
<p>请完成以下练习：</p>
<ol>
  <li>导入random模块</li>
  <li>生成1-100的随机整数</li>
  <li>从列表 ['石头', '剪刀', '布'] 中随机选择一个</li>
  <li>打乱列表 [1, 2, 3, 4, 5]</li>
</ol>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>import random

print('随机整数：', random.randint(1, 100))
print('随机选择：', random.choice(['石头', '剪刀', '布']))

nums = [1, 2, 3, 4, 5]
random.shuffle(nums)
print('打乱后：', nums)</code></pre>
<p><strong>运行结果（示例）：</strong></p>
<pre><code>随机整数： 42
随机选择： 剪刀
打乱后： [3, 1, 5, 2, 4]</code></pre>
      `
    },
    {
      id: 63,
      chapter: 12,
      lesson: 3,
      title: "datetime模块",
      difficulty: "basic",
      difficultyText: "基础",
      topic: "标准库",
      desc: "用datetime模块处理日期时间~",
      question: `
<p>请完成以下练习：</p>
<ol>
  <li>导入datetime模块</li>
  <li>获取当前日期和时间</li>
  <li>打印年份、月份、日期</li>
  <li>格式化输出日期（格式：YYYY-MM-DD）</li>
</ol>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>import datetime

now = datetime.datetime.now()
print('当前时间：', now)
print('年：', now.year, '月：', now.month, '日：', now.day)
print('格式化：', now.strftime('%Y-%m-%d'))</code></pre>
<p><strong>运行结果（示例）：</strong></p>
<pre><code>当前时间： 2024-01-15 10:30:00.123456
年： 2024 月： 1 日： 15
格式化： 2024-01-15</code></pre>
      `
    },
    {
      id: 64,
      chapter: 13,
      lesson: 1,
      title: "类的基本用法",
      difficulty: "basic",
      difficultyText: "基础",
      topic: "面向对象",
      desc: "定义类并创建对象~",
      question: `
<p>请定义一个类 <code>Car</code>：</p>
<ul>
  <li>属性：brand（品牌）、color（颜色）、speed（速度，初始0）</li>
  <li>方法：accelerate()，让速度增加20</li>
  <li>方法：brake()，让速度减少10（不能小于0）</li>
</ul>
<p>创建对象并测试加速和刹车功能。</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>class Car:
    def __init__(self, brand, color):
        self.brand = brand
        self.color = color
        self.speed = 0
    
    def accelerate(self):
        self.speed = self.speed + 20
        print(self.brand, '加速到', self.speed)
    
    def brake(self):
        self.speed = max(0, self.speed - 10)
        print(self.brand, '减速到', self.speed)

my_car = Car('宝马', '红色')
my_car.accelerate()
my_car.accelerate()
my_car.brake()
my_car.brake()</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>宝马 加速到 20
宝马 加速到 40
宝马 减速到 30
宝马 减速到 20</code></pre>
      `
    },
    {
      id: 65,
      chapter: 13,
      lesson: 2,
      title: "类属性",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "面向对象",
      desc: "练习类属性~",
      question: `
<p>请定义一个类 <code>Student</code>：</p>
<ul>
  <li>类属性：count（学生总数，初始0）</li>
  <li>实例属性：name、age</li>
  <li>每次创建实例时，count加1</li>
</ul>
<p>创建3个学生对象，打印学生总数。</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>class Student:
    count = 0
    
    def __init__(self, name, age):
        self.name = name
        self.age = age
        Student.count = Student.count + 1

s1 = Student('小明', 18)
s2 = Student('小红', 20)
s3 = Student('小刚', 19)

print('学生总数：', Student.count)</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>学生总数： 3</code></pre>
      `
    },
    {
      id: 66,
      chapter: 13,
      lesson: 3,
      title: "继承练习",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "面向对象",
      desc: "练习类的继承~",
      question: `
<p>请完成以下练习：</p>
<ol>
  <li>定义父类 <code>Person</code>，有属性 name、age，方法 greet()</li>
  <li>定义子类 <code>Teacher</code>，继承 Person，增加属性 subject</li>
  <li>重写 greet() 方法，打印"我是老师XXX，教XXX"</li>
  <li>创建Teacher对象并调用greet()</li>
</ol>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>class Person:
    def __init__(self, name, age):
        self.name = name
        self.age = age
    
    def greet(self):
        print('你好，我是' + self.name)

class Teacher(Person):
    def __init__(self, name, age, subject):
        super().__init__(name, age)
        self.subject = subject
    
    def greet(self):
        print('我是老师' + self.name + '，教' + self.subject)

teacher = Teacher('张老师', 35, '数学')
teacher.greet()</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>我是老师张老师，教数学</code></pre>
      `
    },
    {
      id: 67,
      chapter: 13,
      lesson: 4,
      title: "多态练习",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "面向对象",
      desc: "练习多态~",
      question: `
<p>请完成以下练习：</p>
<ol>
  <li>定义基类 <code>Shape</code>，有方法 area()</li>
  <li>定义子类 <code>Rectangle</code>，实现矩形面积</li>
  <li>定义子类 <code>Circle</code>，实现圆形面积</li>
  <li>创建一个函数，接受Shape对象，打印面积</li>
  <li>传入不同形状的对象，测试多态</li>
</ol>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>class Shape:
    def area(self):
        pass

class Rectangle(Shape):
    def __init__(self, w, h):
        self.w = w
        self.h = h
    
    def area(self):
        return self.w * self.h

class Circle(Shape):
    def __init__(self, r):
        self.r = r
    
    def area(self):
        return 3.14 * self.r * self.r

def print_area(shape):
    print('面积：', shape.area())

print_area(Rectangle(3, 4))
print_area(Circle(5))</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>面积： 12
面积： 78.5</code></pre>
      `
    },
    {
      id: 68,
      chapter: 14,
      lesson: 1,
      title: "封装练习",
      difficulty: "basic",
      difficultyText: "基础",
      topic: "面向对象",
      desc: "练习封装和私有属性~",
      question: `
<p>请定义一个类 <code>Student</code>：</p>
<ul>
  <li>私有属性：__score（分数）</li>
  <li>方法：set_score(score)，设置分数（必须0-100）</li>
  <li>方法：get_score()，获取分数</li>
</ul>
<p>测试：设置分数为120，应该被拒绝。</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>class Student:
    def __init__(self):
        self.__score = 0
    
    def set_score(self, score):
        if 0 <= score <= 100:
            self.__score = score
        else:
            print('分数必须在0-100之间！')
    
    def get_score(self):
        return self.__score

stu = Student()
stu.set_score(90)
print('分数：', stu.get_score())
stu.set_score(120)</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>分数： 90
分数必须在0-100之间！</code></pre>
      `
    },
    {
      id: 69,
      chapter: 14,
      lesson: 2,
      title: "魔术方法",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "面向对象",
      desc: "练习魔术方法~",
      question: `
<p>请定义一个类 <code>Vector</code>：</p>
<ul>
  <li>属性：x、y</li>
  <li>__str__方法：返回"(x,y)"格式</li>
  <li>__add__方法：实现向量加法</li>
</ul>
<p>测试：v1=(1,2), v2=(3,4), v1+v2=(4,6)</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>class Vector:
    def __init__(self, x, y):
        self.x = x
        self.y = y
    
    def __str__(self):
        return '(' + str(self.x) + ',' + str(self.y) + ')'
    
    def __add__(self, other):
        return Vector(self.x + other.x, self.y + other.y)

v1 = Vector(1, 2)
v2 = Vector(3, 4)
v3 = v1 + v2
print('v1:', v1)
print('v2:', v2)
print('v1+v2:', v3)</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>v1: (1,2)
v2: (3,4)
v1+v2: (4,6)</code></pre>
      `
    },
    {
      id: 70,
      chapter: 14,
      lesson: 3,
      title: "静态方法和类方法",
      difficulty: "basic",
      difficultyText: "基础",
      topic: "面向对象",
      desc: "练习静态方法和类方法~",
      question: `
<p>请定义一个类 <code>MathUtils</code>：</p>
<ul>
  <li>静态方法：add(a, b)，返回a+b</li>
  <li>静态方法：multiply(a, b)，返回a*b</li>
  <li>类方法：print_info()，打印"这是一个数学工具类"</li>
</ul>
<p>调用这些方法，不需要创建对象。</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>class MathUtils:
    @staticmethod
    def add(a, b):
        return a + b
    
    @staticmethod
    def multiply(a, b):
        return a * b
    
    @classmethod
    def print_info(cls):
        print('这是一个数学工具类')

print('3+5=', MathUtils.add(3, 5))
print('4*6=', MathUtils.multiply(4, 6))
MathUtils.print_info()</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>3+5= 8
4*6= 24
这是一个数学工具类</code></pre>
      `
    },
    {
      id: 71,
      chapter: 15,
      lesson: 1,
      title: "项目实战：通讯录",
      difficulty: "hard",
      difficultyText: "挑战",
      topic: "项目实战",
      desc: "综合项目：简易通讯录~",
      question: `
<p>请完成简易通讯录项目：</p>
<ol>
  <li>定义Contact类：name、phone、email</li>
  <li>定义AddressBook类：管理联系人列表</li>
  <li>实现方法：添加、查找、删除联系人</li>
  <li>实现方法：保存到CSV文件、从CSV加载</li>
  <li>写一个主程序界面，让用户可以操作</li>
</ol>
<p>💡 提示：参考第15章的项目实战内容</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>import csv

class Contact:
    def __init__(self, name, phone, email):
        self.name = name
        self.phone = phone
        self.email = email
    
    def __str__(self):
        return '姓名：' + self.name + '\\n电话：' + self.phone + '\\n邮箱：' + self.email

class AddressBook:
    def __init__(self):
        self.contacts = []
    
    def add_contact(self, contact):
        self.contacts.append(contact)
        print('添加成功！')
    
    def find_contact(self, name):
        for c in self.contacts:
            if c.name == name:
                return c
        return None
    
    def delete_contact(self, name):
        c = self.find_contact(name)
        if c:
            self.contacts.remove(c)
            print('删除成功！')
        else:
            print('未找到')
    
    def save_to_file(self, filename):
        with open(filename, 'w', newline='') as f:
            writer = csv.writer(f)
            for c in self.contacts:
                writer.writerow([c.name, c.phone, c.email])
        print('保存成功！')

ab = AddressBook()
ab.add_contact(Contact('小明', '13800138001', 'xiaoming@example.com'))
ab.add_contact(Contact('小红', '13800138002', 'xiaohong@example.com'))
ab.save_to_file('contacts.csv')</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>添加成功！
添加成功！
保存成功！</code></pre>
      `
    },
    {
      id: 72,
      chapter: 3,
      lesson: 4,
      title: "字符串格式化练习",
      difficulty: "basic",
      difficultyText: "基础",
      topic: "字符串",
      desc: "练习字符串格式化~",
      question: `
<p>请用.format()方法完成以下格式化：</p>
<ol>
  <li>姓名：小明，年龄：18 → "我叫小明，今年18岁"</li>
  <li>圆周率：3.1415926 → 保留两位小数</li>
  <li>数字：123 → 显示为6位，前面补0</li>
</ol>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>name = '小明'
age = 18
print('我叫{}，今年{}岁'.format(name, age))

pi = 3.1415926
print('圆周率：{:.2f}'.format(pi))

num = 123
print('补零：{:06d}'.format(num))</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>我叫小明，今年18岁
圆周率：3.14
补零：000123</code></pre>
      `
    },
    {
      id: 73,
      chapter: 4,
      lesson: 3,
      title: "赋值运算符",
      difficulty: "basic",
      difficultyText: "基础",
      topic: "运算符",
      desc: "练习赋值运算符~",
      question: `
<p>请用赋值运算符完成：</p>
<ol>
  <li>x = 10，x += 5 → x是多少？</li>
  <li>x = 100，x //= 3 → x是多少？</li>
  <li>x = 10，x **= 2 → x是多少？</li>
</ol>
<p>写代码验证你的答案。</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>x = 10
x += 5
print('x += 5:', x)

x = 100
x //= 3
print('x //= 3:', x)

x = 10
x **= 2
print('x **= 2:', x)</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>x += 5: 15
x //= 3: 33
x **= 2: 100</code></pre>
      `
    },
    {
      id: 74,
      chapter: 5,
      lesson: 4,
      title: "嵌套条件",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "条件判断",
      desc: "练习嵌套条件判断~",
      question: `
<p>请写一个程序：</p>
<ul>
  <li>输入成绩</li>
  <li>如果>=60：再判断是否>=80，>=80优秀，否则及格</li>
  <li>如果<60：再判断是否<40，<40很差，否则不及格</li>
</ul>
<p>💡 提示：用嵌套if</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>score = int(input('请输入成绩：'))

if score >= 60:
    if score >= 80:
        print('优秀！')
    else:
        print('及格！')
else:
    if score < 40:
        print('很差！')
    else:
        print('不及格')</code></pre>
<p><strong>测试：</strong></p>
<ul>
  <li>85 → 优秀！</li>
  <li>70 → 及格！</li>
  <li>50 → 不及格</li>
  <li>30 → 很差！</li>
</ul>
      `
    },
    {
      id: 75,
      chapter: 6,
      lesson: 3,
      title: "break和continue",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "循环",
      desc: "练习break和continue~",
      question: `
<p>请写一个程序：</p>
<ol>
  <li>用for循环遍历1-10</li>
  <li>遇到偶数跳过（continue）</li>
  <li>遇到7停止（break）</li>
</ol>
<p>预期输出：1 3 5</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>for i in range(1, 11):
    if i % 2 == 0:
        continue
    if i == 7:
        break
    print(i)</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>1
3
5</code></pre>
      `
    },
    {
      id: 76,
      chapter: 9,
      lesson: 2,
      title: "关键字参数",
      difficulty: "basic",
      difficultyText: "基础",
      topic: "函数",
      desc: "练习关键字参数~",
      question: `
<p>请定义一个函数 <code>print_info</code>：</p>
<ul>
  <li>参数：name、age、city</li>
  <li>打印"XXX，X岁，住在XX"</li>
</ul>
<p>用关键字参数调用，顺序随意。</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>def print_info(name, age, city):
    print(name + '，' + str(age) + '岁，住在' + city)

print_info(name='小明', city='北京', age=18)
print_info(city='上海', name='小红', age=20)</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>小明，18岁，住在北京
小红，20岁，住在上海</code></pre>
      `
    },
    {
      id: 77,
      chapter: 10,
      lesson: 3,
      title: "文件编码",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "文件操作",
      desc: "练习读写中文文件~",
      question: `
<p>请写一个程序：</p>
<ol>
  <li>写入中文内容到文件（注意编码）</li>
  <li>读取文件内容并打印</li>
</ol>
<p>💡 提示：打开文件时指定 encoding='utf-8'</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>with open('chinese.txt', 'w', encoding='utf-8') as f:
    f.write('你好，世界！\\n')
    f.write('Python很有趣！')

with open('chinese.txt', 'r', encoding='utf-8') as f:
    content = f.read()
    print(content)</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>你好，世界！
Python很有趣！</code></pre>
      `
    },
    {
      id: 78,
      chapter: 11,
      lesson: 4,
      title: "自定义异常",
      difficulty: "hard",
      difficultyText: "挑战",
      topic: "异常处理",
      desc: "练习自定义异常~",
      question: `
<p>请完成以下练习：</p>
<ol>
  <li>定义自定义异常 <code>InvalidAgeError</code></li>
  <li>定义函数 <code>set_age(age)</code>，如果age<0或age>150，抛出异常</li>
  <li>调用函数，用try-except捕获异常</li>
</ol>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>class InvalidAgeError(Exception):
    pass

def set_age(age):
    if age < 0 or age > 150:
        raise InvalidAgeError('年龄必须在0-150之间')
    print('年龄设置为：', age)

try:
    set_age(200)
except InvalidAgeError as e:
    print('错误：', e)</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>错误： 年龄必须在0-150之间</code></pre>
      `
    },
    {
      id: 79,
      chapter: 12,
      lesson: 4,
      title: "模块导入练习",
      difficulty: "basic",
      difficultyText: "基础",
      topic: "模块",
      desc: "练习不同的导入方式~",
      question: `
<p>请完成以下导入方式：</p>
<ol>
  <li>import math → 使用 math.pi</li>
  <li>from math import pi, sqrt → 直接使用 pi, sqrt</li>
  <li>import math as m → 使用 m.pi</li>
</ol>
<p>分别打印圆周率和25的平方根。</p>
      `,
      answer: `
<p>参考答案：</p>
<pre><code>import math
print('方法1：', math.pi, math.sqrt(25))

from math import pi, sqrt
print('方法2：', pi, sqrt(25))

import math as m
print('方法3：', m.pi, m.sqrt(25))</code></pre>
<p><strong>运行结果：</strong></p>
<pre><code>方法1： 3.141592653589793 5.0
方法2： 3.141592653589793 5.0
方法3： 3.141592653589793 5.0</code></pre>
      `
    },
    {
      id: 80,
      chapter: 15,
      lesson: 6,
      title: "项目总结",
      difficulty: "medium",
      difficultyText: "进阶",
      topic: "项目实战",
      desc: "回顾项目开发流程~",
      question: `
<p>请回答以下问题：</p>
<ol>
  <li>项目开发的基本流程是什么？</li>
  <li>简易通讯录项目包含哪些类？</li>
  <li>为什么要把数据保存到文件？</li>
  <li>你觉得开发项目最难的地方是什么？</li>
</ol>
      `,
      answer: `
<p>参考答案：</p>
<ol>
  <li><strong>项目开发流程：</strong>需求分析 → 设计 → 编码 → 测试 → 优化</li>
  <li><strong>通讯录项目的类：</strong>
    <ul>
      <li>Contact类：存储单个联系人信息（姓名、电话、邮箱）</li>
      <li>AddressBook类：管理多个联系人（添加、删除、查找、保存到文件）</li>
    </ul>
  </li>
  <li><strong>保存到文件的原因：</strong>数据只存在内存中的话，程序关闭后就丢失了。保存到文件可以永久保存数据。</li>
  <li><strong>最难的地方：</strong>因人而异，常见的难点包括：需求分析、设计合理的数据结构、处理边界情况、调试和测试。</li>
</ol>
<p>恭喜你完成了所有80个练习题！🎉 你已经掌握了Python的基础知识，可以开始写自己的程序了~</p>
      `
    }
  ],
  
  init() {
    this.render();
  },
  
  render() {
    const container = document.getElementById('exercises-container');
    if (!container) return;
    
    let html = `
      <div class="tabs">
        <button class="tab-btn active" data-level="all">全部</button>
        <button class="tab-btn" data-level="basic">基础题</button>
        <button class="tab-btn" data-level="medium">进阶题</button>
        <button class="tab-btn" data-level="hard">挑战题</button>
      </div>
      <div id="exercise-list">
    `;
    
    this.exercises.forEach(ex => {
      html += `
        <div class="exercise-card" data-level="${ex.difficulty}">
          <div class="exercise-header">
            <div class="exercise-title">${ex.title}</div>
            <span class="exercise-difficulty ${ex.difficulty}">${ex.difficultyText}</span>
          </div>
          <div class="exercise-topic" style="font-size:13px;color:var(--text-light);margin-bottom:12px;">知识点：${ex.topic}</div>
          <div class="exercise-desc">${ex.desc}</div>
          <div class="exercise-question" style="margin-bottom:16px;">${ex.question}</div>
          <button class="btn-secondary toggle-answer-btn" data-id="${ex.id}">
            📖 查看答案
          </button>
          <div class="exercise-answer" id="answer-${ex.id}">
            ${ex.answer}
          </div>
        </div>
      `;
    });
    
    html += '</div>';
    container.innerHTML = html;
    
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.filterExercises(btn.dataset.level);
      });
    });
    
    document.querySelectorAll('.toggle-answer-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        const answerDiv = document.getElementById('answer-' + id);
        const isOpen = answerDiv.classList.contains('show');
        
        if (isOpen) {
          answerDiv.classList.remove('show');
          btn.textContent = '📖 查看答案';
        } else {
          answerDiv.classList.add('show');
          btn.textContent = '🙈 收起答案';
        }
      });
    });
  },
  
  filterExercises(level) {
    const cards = document.querySelectorAll('.exercise-card');
    cards.forEach(card => {
      if (level === 'all' || card.dataset.level === level) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  }
};