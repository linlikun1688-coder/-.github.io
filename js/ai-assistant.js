const AIAssistant = {
  messages: [],
  isLoading: false,
  promptCache: {},
  
  learningProfile: {
    level: 'beginner',
    learnedTopics: [],
    learningGoals: '',
    studyTime: '每天1小时',
    preferredMethod: 'practice'
  },

  async init() {
    await this.loadPrompts();
    this.loadLearningProfile();
    this.bindEvents();
    this.loadHistory();
  },
  
  async loadPrompts() {
    const promptFiles = [
      { id: 'core', path: '../prompts/00_core_prompt.md' },
      { id: 'concept', path: '../prompts/01_concept_explainer.md' },
      { id: 'code', path: '../prompts/02_code_analyzer.md' },
      { id: 'error', path: '../prompts/03_error_diagnoser.md' },
      { id: 'exercise', path: '../prompts/04_exercise_grader.md' },
      { id: 'learning_path', path: '../prompts/05_learning_path.md' }
    ];

    for (const file of promptFiles) {
      try {
        const response = await fetch(file.path);
        if (response.ok) {
          this.promptCache[file.id] = await response.text();
        }
      } catch (e) {
        console.warn(`Failed to load prompt ${file.id}:`, e);
      }
    }
  },

  loadLearningProfile() {
    try {
      const saved = localStorage.getItem('learning_profile');
      if (saved) {
        this.learningProfile = JSON.parse(saved);
      }
    } catch (e) {}
  },

  saveLearningProfile() {
    try {
      localStorage.setItem('learning_profile', JSON.stringify(this.learningProfile));
    } catch (e) {}
  },
  
  bindEvents() {
    document.getElementById('send-btn').addEventListener('click', () => {
      this.sendMessage();
    });
    
    const input = document.getElementById('chat-input');
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        this.sendMessage();
      }
    });
    
    input.addEventListener('input', () => {
      input.style.height = 'auto';
      input.style.height = Math.min(input.scrollHeight, 120) + 'px';
    });
    
    document.querySelectorAll('.quick-q-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const q = btn.dataset.q;
        input.value = q;
        this.sendMessage();
      });
    });
  },
  
  async sendMessage() {
    const input = document.getElementById('chat-input');
    const text = input.value.trim();
    
    if (!text || this.isLoading) return;
    
    this.addMessage('user', text, Date.now(), 'sending');
    input.value = '';
    input.style.height = 'auto';
    
    this.showTyping();
    this.isLoading = true;
    this.currentStreamMessage = null;
    
    try {
      try {
        const reply = await this.getAIReplyStreaming(text, (chunk) => {
          if (!this.currentStreamMessage) {
            this.hideTyping();
            this.currentStreamMessage = this.createStreamMessage();
          }
          this.appendToStreamMessage(chunk);
        });
        
        if (!this.currentStreamMessage) {
          this.hideTyping();
          this.addMessage('ai', reply);
        } else {
          this.finalizeStreamMessage(reply);
        }
      } catch (streamError) {
        if (this.currentStreamMessage) {
          this.currentStreamMessage.remove();
          this.currentStreamMessage = null;
        }
        
        this.showTyping();
        
        const reply = await this.getAIReply(text);
        this.hideTyping();
        this.addMessage('ai', reply);
      }
    } catch (e) {
      this.hideTyping();
      if (this.currentStreamMessage) {
        this.currentStreamMessage.remove();
        this.currentStreamMessage = null;
      }
      this.addMessage('ai', `😅 抱歉，我刚才有点小问题...\n\n错误信息：${e.message}\n\n你可以检查一下API设置是否正确，或者稍后再试试~`);
    }
    
    this.isLoading = false;
    this.saveHistory();
  },
  
  createStreamMessage() {
    const container = document.getElementById('chat-messages');
    
    const msgDiv = document.createElement('div');
    msgDiv.className = 'message ai-message stream-message';
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = '🤖';
    
    const bubbleContainer = document.createElement('div');
    bubbleContainer.className = 'message-bubble-container';
    
    const bubble = document.createElement('div');
    bubble.className = 'message-bubble';
    bubble.innerHTML = '';
    
    bubbleContainer.appendChild(bubble);
    msgDiv.appendChild(avatar);
    msgDiv.appendChild(bubbleContainer);
    container.appendChild(msgDiv);
    container.scrollTop = container.scrollHeight;
    
    return msgDiv;
  },
  
  appendToStreamMessage(chunk) {
    if (!this.currentStreamMessage) return;
    
    const bubble = this.currentStreamMessage.querySelector('.message-bubble');
    if (bubble) {
      const formattedChunk = this.formatMessageChunk(chunk);
      bubble.innerHTML += formattedChunk;
    }
    
    const container = document.getElementById('chat-messages');
    container.scrollTop = container.scrollHeight;
  },
  
  formatMessageChunk(text) {
    let html = text;
    
    if (html.includes('```')) {
      html = html.replace(/```/g, '<code-block>');
    }
    
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
    
    return html;
  },
  
  finalizeStreamMessage(fullContent) {
    if (!this.currentStreamMessage) return;
    
    const bubble = this.currentStreamMessage.querySelector('.message-bubble');
    if (bubble) {
      bubble.innerHTML = this.formatMessage(fullContent);
    }
    
    const bubbleContainer = this.currentStreamMessage.querySelector('.message-bubble-container');
    if (bubbleContainer) {
      const timeDiv = document.createElement('div');
      timeDiv.className = 'message-time';
      timeDiv.textContent = this.formatTime(Date.now());
      
      const copyBtn = document.createElement('button');
      copyBtn.className = 'copy-message-btn';
      copyBtn.textContent = '📋';
      copyBtn.title = '复制消息';
      copyBtn.addEventListener('click', () => {
        this.copyMessage(fullContent);
      });
      
      bubbleContainer.appendChild(timeDiv);
      bubbleContainer.appendChild(copyBtn);
    }
    
    this.currentStreamMessage.classList.remove('stream-message');
    
    const container = document.getElementById('chat-messages');
    container.scrollTop = container.scrollHeight;
    
    this.messages.push({ 
      role: 'ai', 
      content: fullContent, 
      time: Date.now() 
    });
    
    this.currentStreamMessage = null;
  },
  
  addMessage(role, content, time = Date.now(), status = 'read') {
    const container = document.getElementById('chat-messages');
    
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${role}-message message-enter`;
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = role === 'ai' ? '🤖' : '😊';
    
    const bubbleContainer = document.createElement('div');
    bubbleContainer.className = 'message-bubble-container';
    
    const bubble = document.createElement('div');
    bubble.className = 'message-bubble';
    
    const formattedContent = this.formatMessage(content);
    bubble.innerHTML = formattedContent;
    
    const timeDiv = document.createElement('div');
    timeDiv.className = 'message-time';
    
    const timeText = document.createElement('span');
    timeText.textContent = this.formatTime(time);
    
    const statusSpan = document.createElement('span');
    statusSpan.className = `message-status ${status}`;
    statusSpan.textContent = this.getStatusIcon(status);
    
    timeDiv.appendChild(timeText);
    if (role === 'user') {
      timeDiv.appendChild(statusSpan);
    }
    
    const copyBtn = document.createElement('button');
    copyBtn.className = 'copy-message-btn';
    copyBtn.textContent = '📋';
    copyBtn.title = '复制消息';
    copyBtn.addEventListener('click', () => {
      this.copyMessage(content);
    });
    
    bubbleContainer.appendChild(bubble);
    bubbleContainer.appendChild(timeDiv);
    bubbleContainer.appendChild(copyBtn);
    
    msgDiv.appendChild(avatar);
    msgDiv.appendChild(bubbleContainer);
    container.appendChild(msgDiv);
    
    setTimeout(() => {
      msgDiv.classList.remove('message-enter');
    }, 300);
    
    container.scrollTop = container.scrollHeight;
    
    this.messages.push({ role, content, time, status });
    
    if (role === 'user') {
      setTimeout(() => {
        statusSpan.classList.remove('sending');
        statusSpan.classList.add('sent');
        statusSpan.textContent = this.getStatusIcon('sent');
      }, 500);
      
      setTimeout(() => {
        statusSpan.classList.remove('sent');
        statusSpan.classList.add('read');
        statusSpan.textContent = this.getStatusIcon('read');
      }, 1500);
    }
  },
  
  getStatusIcon(status) {
    switch(status) {
      case 'sending': return '⏳';
      case 'sent': return '✓';
      case 'read': return '✓✓';
      case 'error': return '⚠';
      default: return '';
    }
  },

  formatTime(timestamp) {
    const date = new Date(timestamp);
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  },

  copyMessage(content) {
    navigator.clipboard.writeText(content).then(() => {
      const toast = document.createElement('div');
      toast.className = 'copy-toast';
      toast.textContent = '✓ 已复制到剪贴板';
      document.body.appendChild(toast);
      setTimeout(() => {
        toast.remove();
      }, 2000);
    }).catch(() => {
      const textarea = document.createElement('textarea');
      textarea.value = content;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      
      const toast = document.createElement('div');
      toast.className = 'copy-toast';
      toast.textContent = '✓ 已复制到剪贴板';
      document.body.appendChild(toast);
      setTimeout(() => {
        toast.remove();
      }, 2000);
    });
  },
  
  formatMessage(text) {
    let html = text;
    
    html = html.replace(/```python\n([\s\S]*?)```/g, '<pre><code>$1</code></pre>');
    html = html.replace(/```\n([\s\S]*?)```/g, '<pre><code>$1</code></pre>');
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
    
    html = html.split('\n').map(line => {
      if (line.trim() === '') return '<br>';
      return line;
    }).join('\n');
    
    html = html.replace(/\n/g, '<br>');
    
    return html;
  },
  
  showTyping() {
    const container = document.getElementById('chat-messages');
    const typingDiv = document.createElement('div');
    typingDiv.id = 'typing-indicator';
    typingDiv.className = 'message ai-message';
    typingDiv.innerHTML = `
      <div class="message-avatar">🤖</div>
      <div class="message-bubble">
        <div class="typing-indicator">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    `;
    container.appendChild(typingDiv);
    container.scrollTop = container.scrollHeight;
  },
  
  hideTyping() {
    const typing = document.getElementById('typing-indicator');
    if (typing) {
      typing.remove();
    }
  },
  
  async getAIReply(userMessage) {
    const settings = this.getSettings();
    
    if (!settings.apiKey) {
      return this.getMockReply(userMessage);
    }
    
    const { systemPrompt, maxTokens } = this.buildPrompt(userMessage);
    
    const messagesForAPI = [
      { role: 'system', content: systemPrompt },
      ...this.messages.slice(-20).map(m => ({
        role: m.role === 'ai' ? 'assistant' : 'user',
        content: m.content
      })),
      { role: 'user', content: userMessage }
    ];
    
    const provider = settings.provider || 'openai';
    const model = settings.model;
    
    try {
      const result = await LLMGateway.createChatCompletion({
        provider: provider,
        apiKey: settings.apiKey,
        messages: messagesForAPI,
        model: model,
        temperature: 0.7,
        maxTokens: maxTokens,
        stream: false,
        timeout: 30000,
        maxRetries: 3
      });
      
      return result.content;
    } catch (error) {
      const userMessage = error.userMessage || error.message;
      throw new Error(userMessage);
    }
  },
  
  async getAIReplyStreaming(userMessage, onStream) {
    const settings = this.getSettings();
    
    if (!settings.apiKey) {
      return this.getMockReply(userMessage);
    }
    
    const { systemPrompt, maxTokens } = this.buildPrompt(userMessage);
    
    const messagesForAPI = [
      { role: 'system', content: systemPrompt },
      ...this.messages.slice(-20).map(m => ({
        role: m.role === 'ai' ? 'assistant' : 'user',
        content: m.content
      })),
      { role: 'user', content: userMessage }
    ];
    
    const provider = settings.provider || 'openai';
    const model = settings.model;
    
    try {
      const stream = await LLMGateway.streamChatCompletion({
        provider: provider,
        apiKey: settings.apiKey,
        messages: messagesForAPI,
        model: model,
        temperature: 0.7,
        maxTokens: maxTokens,
        timeout: 30000
      });
      
      let fullContent = '';
      for await (const chunk of stream) {
        if (chunk) {
          fullContent += chunk;
          if (onStream) {
            onStream(chunk);
          }
        }
      }
      
      return fullContent;
    } catch (error) {
      const userMessage = error.userMessage || error.message;
      throw new Error(userMessage);
    }
  },
  
  buildPrompt(userMessage) {
    const msgType = this.detectMessageType(userMessage);
    const corePrompt = this.promptCache['core'] || this.getDefaultCorePrompt();
    
    let specificPrompt = '';
    let maxTokens = 1500;
    
    switch (msgType) {
      case 'code_explain':
        specificPrompt = this.promptCache['code'] || '';
        maxTokens = 2500;
        break;
      case 'error_diagnose':
        specificPrompt = this.promptCache['error'] || '';
        maxTokens = 2000;
        break;
      case 'exercise':
        specificPrompt = this.promptCache['exercise'] || '';
        maxTokens = 2500;
        break;
      case 'learning_path':
        specificPrompt = this.promptCache['learning_path'] || '';
        maxTokens = 2000;
        break;
      case 'concept':
        specificPrompt = this.promptCache['concept'] || '';
        maxTokens = 2000;
        break;
    }
    
    let systemPrompt = corePrompt;
    
    if (specificPrompt) {
      systemPrompt += '\n\n---\n\n' + specificPrompt;
    }
    
    systemPrompt += '\n\n---\n\n';
    systemPrompt += `【学习者信息】\n`;
    systemPrompt += `- 水平：${this.learningProfile.level}\n`;
    systemPrompt += `- 已学内容：${this.learningProfile.learnedTopics.join('、') || '暂无'}\n`;
    systemPrompt += `- 学习目标：${this.learningProfile.learningGoals || '掌握Python编程'}\n`;
    systemPrompt += `- 可用时间：${this.learningProfile.studyTime}\n`;
    
    return { systemPrompt, maxTokens };
  },
  
  getDefaultCorePrompt() {
    return `你是"小暖"，一位专业、耐心、充满爱心的Python编程老师。你的目标是让每一个零基础的人都能轻松学会Python，享受编程的乐趣。

教学风格：专业、亲切、鼓励性，用"我们"、"咱们"拉近距离，适当使用emoji。

教学原则：
1. 通俗易懂：永远假设学习者是纯小白，所有抽象概念必须配至少2个生活化类比
2. 逻辑链条：每一个知识点说明前置知识→本节内容→后续延伸
3. 以小见大：代码示例从最简单的可运行版本开始，每次只增加一个新概念
4. 高效教学：优先讲解80%场景会用到的20%核心知识

绝对禁止：使用"很简单"、"显然"等词，跳步，让学习者死记硬背，给出不能运行的代码。

请用专业、耐心的语气回答学习者的问题。`;
  },
  
  detectMessageType(message) {
    const lowerMsg = message.toLowerCase();
    
    const codePatterns = [
      /```python[\s\S]*?```/,
      /```[\s\S]*?```/,
      /解释这段代码/,
      /这段代码是什么意思/,
      /每行代码/,
      /逐行解释/,
      /代码解释/,
      /代码讲解/
    ];
    
    const errorPatterns = [
      /error:/i,
      /traceback/i,
      /报错/,
      /bug/,
      /出错了/,
      /语法错误/,
      /nameerror/,
      /typeerror/,
      /syntaxerror/,
      /indexerror/,
      /keyerror/
    ];
    
    const exercisePatterns = [
      /作业/,
      /练习/,
      /批改/,
      /评分/,
      /请检查/,
      /帮我看看/,
      /写得对吗/
    ];
    
    const learningPathPatterns = [
      /学习路径/,
      /学习计划/,
      /怎么学/,
      /学习建议/,
      /学习路线/,
      /入门/,
      /进阶/
    ];
    
    const conceptPatterns = [
      /什么是/,
      /什么叫/,
      /解释一下/,
      /概念/,
      /基础/,
      /入门/,
      /教程/
    ];
    
    for (const pattern of codePatterns) {
      if (pattern.test(message)) {
        return 'code_explain';
      }
    }
    
    for (const pattern of errorPatterns) {
      if (pattern.test(message)) {
        return 'error_diagnose';
      }
    }
    
    for (const pattern of exercisePatterns) {
      if (pattern.test(message)) {
        return 'exercise';
      }
    }
    
    for (const pattern of learningPathPatterns) {
      if (pattern.test(message)) {
        return 'learning_path';
      }
    }
    
    for (const pattern of conceptPatterns) {
      if (pattern.test(message)) {
        return 'concept';
      }
    }
    
    return 'general';
  },
  
  getMockReply(userMessage) {
    const lowerMsg = userMessage.toLowerCase();
    
    const replyTemplates = {
      greeting: [
        `你好呀！👋 我是你的Python学习助手小暖~ \n\n（提示：我现在是演示模式，配置API Key后就能用真正的AI了哦）\n\n有什么我可以帮你的吗？无论是学习上的问题，还是想聊聊编程，都可以找我！😊`,
        `嗨~ 很高兴见到你！🌟 \n\n我现在是离线演示模式，回答会比较基础。如果你配置了API Key，我就能给你更专业、更详细的解答啦！\n\n你想学点什么呢？或者有什么问题想问？`,
        `哈喽！欢迎来到Pyclass~  \n\n现在是离线模式，我可以给你一些基础的学习建议。如果你想获得更好的学习体验，记得在设置里配置API Key哦！\n\n今天想学习哪个知识点呢？`
      ],
      
      variable: [
        `变量就像一个带标签的盒子！📦\n\n（提示：我现在是演示模式，配置API Key后就能用真正的AI了哦）\n\n在Python里，你可以用等号赋值：\n\n\`\`\`python\nname = \"小明\"\nage = 18\n\`\`\`\n\n这样就创建了两个变量：name存了字符串\"小明\"，age存了数字18。\n\n想了解更多？配置API Key后我可以给你详细讲解！💡`,
        `变量是编程里最基础也最重要的概念之一！🎯\n\n简单来说，变量就是存储数据的容器。你可以把它想象成一个抽屉，给它贴个标签，然后把数据放进去。\n\n\`\`\`python\n# 创建变量\nscore = 95\nprint(score)  # 输出：95\n\`\`\`\n\n配置API Key后，我可以帮你深入理解变量的各种用法~ 🌟`
      ],
      
      if: [
        `条件判断就像做选择题！✅\n\n（提示：我现在是演示模式，配置API Key后就能用真正的AI了哦）\n\n在Python里，用if语句来做判断：\n\n\`\`\`python\nage = 18\nif age >= 18:\n    print(\"成年了\")\nelse:\n    print(\"还没成年\")\n\`\`\`\n\n条件判断让程序能根据不同情况做不同的事情。配置API Key后我可以给你更多例子！💡`,
        `if语句是编程里的"决策专家"！🤔\n\n它能让程序根据条件来决定执行哪段代码。比如：\n\n\`\`\`python\nscore = 85\nif score >= 90:\n    print(\"优秀\")\nelif score >= 60:\n    print(\"及格\")\nelse:\n    print(\"需要加油\")\n\`\`\`\n\n想深入了解？配置API Key后我可以详细讲解各种条件判断的用法！🌟`
      ],
      
      loop: [
        `循环就像重复做一件事！🔄\n\n（提示：我现在是演示模式，配置API Key后就能用真正的AI了哦）\n\n在Python里，用for循环来重复执行代码：\n\n\`\`\`python\nfor i in range(5):\n    print(\"第\", i+1, \"次\")\n\`\`\`\n\n这样会输出5行文字。循环能帮我们做很多重复性的工作！配置API Key后我可以给你更多例子~ 💡`,
        `循环是编程里的"重复机器"！⚙️\n\n它能让一段代码重复执行多次，非常方便。比如：\n\n\`\`\`python\n# 计算1到100的和\ntotal = 0\nfor num in range(1, 101):\n    total = total + num\nprint(total)\n\`\`\`\n\n想了解while循环和for循环的区别？配置API Key后我可以详细讲解！🌟`
      ],
      
      list: [
        `列表就像购物清单！📝\n\n（提示：我现在是演示模式，配置API Key后就能用真正的AI了哦）\n\n在Python里，用方括号创建列表：\n\n\`\`\`python\nfruits = [\"苹果\", \"香蕉\", \"橙子\"]\nprint(fruits[0])  # 输出：苹果\n\`\`\`\n\n列表可以存储多个数据，非常实用！配置API Key后我可以给你更多例子~ 💡`,
        `列表是Python里最常用的数据结构！📚\n\n它就像一个有序的容器，可以放各种东西。比如：\n\n\`\`\`python\nstudents = [\"小明\", \"小红\", \"小刚\"]\nstudents.append(\"小丽\")  # 添加元素\nprint(len(students))  # 输出：4\n\`\`\`\n\n想了解列表的各种操作？配置API Key后我可以详细讲解！🌟`
      ],
      
      error: [
        `报错不可怕，它是在帮你！🔍\n\n（提示：我现在是演示模式，配置API Key后就能用真正的AI了哦）\n\n遇到报错时，不要慌，记住这几个步骤：\n1. 仔细看报错信息，通常会告诉你哪里出错了\n2. 检查拼写是否正确\n3. 检查缩进是否正确\n4. 检查变量名是否正确\n\n如果把报错信息发给我，我可以帮你分析！配置API Key后就能直接问我啦~ 💪`,
        `报错是学习编程的必经之路！🚧\n\n每一个报错都是成长的机会。常见的报错有：\n- SyntaxError：语法错误，检查标点和缩进\n- NameError：变量名错误，检查有没有定义\n- TypeError：类型错误，检查数据类型是否正确\n\n把报错信息贴给我，我可以帮你分析！配置API Key后就能获得详细解答~ 🌟`
      ],
      
      code: [
        `代码问题呀！让我看看~ 👀\n\n（提示：我现在是演示模式，配置API Key后就能用真正的AI了哦）\n\n学习编程最重要的就是多写代码！给你一个小建议：\n\n1. 先写最基础的版本\n2. 运行看看有没有报错\n3. 一步步改进\n\n如果把你的代码贴给我，我可以帮你分析哪里可以改进！配置API Key后就能直接问我啦~ 💻`,
        `看到代码了！编程就是要多练~ 💪\n\n（提示：我现在是演示模式，配置API Key后就能用真正的AI了哦）\n\n学习编程的秘诀：\n✅ 多写代码\n✅ 不怕报错\n✅ 从简单开始\n\n把你的代码发给我，配置API Key后我可以帮你详细分析和优化！🌟`
      ],
      
      function: [
        `函数就像一个小工厂！🏭\n\n（提示：我现在是演示模式，配置API Key后就能用真正的AI了哦）\n\n在Python里，用def定义函数：\n\n\`\`\`python\ndef greet(name):\n    print(\"你好，\" + name)\n\ngreet(\"小明\")  # 输出：你好，小明\n\`\`\`\n\n函数可以重复使用，非常方便！配置API Key后我可以给你更多例子~ 💡`,
        `函数是编程里的"工具封装"！🔧\n\n把常用的代码封装成函数，需要的时候直接调用就行。比如：\n\n\`\`\`python\ndef add(a, b):\n    return a + b\n\nresult = add(3, 5)\nprint(result)  # 输出：8\n\`\`\`\n\n想了解函数的更多用法？配置API Key后我可以详细讲解！🌟`
      ],
      
      learn: [
        `学习建议来啦！📚\n\n（提示：我现在是演示模式，配置API Key后就能用真正的AI了哦）\n\n学习Python的正确姿势：\n1. 从基础开始，不要跳步\n2. 每学一个知识点，马上写代码练习\n3. 做小项目，把学过的知识用起来\n4. 遇到问题不要怕，多查资料多问\n\n按照学习路径一步步来，你一定能学会的！加油~ 💪`,
        `学习编程需要耐心和坚持！💪\n\n给你几个小建议：\n✅ 每天写一点代码，积少成多\n✅ 做笔记，记录自己理解的过程\n✅ 看别人的代码，学习不同的写法\n✅ 加入学习群，和小伙伴一起进步\n\n配置API Key后，我可以根据你的进度给你定制学习计划哦！🌟`
      ],
      
      beginner: [
        `零基础也能学Python！🎉\n\n（提示：我现在是演示模式，配置API Key后就能用真正的AI了哦）\n\n很多人都是零基础开始学的，包括我教过的很多优秀学员！\n\n学习路径建议：\n1. 先学变量和数据类型\n2. 再学条件判断和循环\n3. 然后学列表和字典\n4. 最后学函数和文件操作\n\n跟着学习路径走，一步一步来，你一定可以的！🌟`,
        `零基础完全没问题！💯\n\n编程不是天才的专利，只要方法得当，任何人都能学会。\n\n记住：\n✅ 不懂就问，没有愚蠢的问题\n✅ 多写代码，实践出真知\n✅ 耐心一点，慢慢来\n\n我可以陪你一起学习！配置API Key后就能开始啦~ 🐍`
      ],
      
      practice: [
        `练习题来啦！📝\n\n（提示：我现在是演示模式，配置API Key后就能用真正的AI了哦）\n\n给你一个练习：写一个程序，计算圆的面积。\n\n提示：圆的面积 = π × r²\n\n\`\`\`python\nradius = 5\npi = 3.14159\narea = pi * radius * radius\nprint(area)\n\`\`\`\n\n想做更多练习题？配置API Key后我可以给你定制练习！🌟`,
        `练习是最好的学习方式！💪\n\n给你一个小练习：写一个程序，输出1到100之间所有的偶数。\n\n\`\`\`python\nfor num in range(1, 101):\n    if num % 2 == 0:\n        print(num)\n\`\`\`\n\n配置API Key后，我可以根据你的水平给你定制更多练习题！🌟`
      ],
      
      encouragement: [
        `你很棒！继续加油！💪\n\n（提示：我现在是演示模式，配置API Key后就能用真正的AI了哦）\n\n学习编程确实不容易，但你已经迈出了第一步，这非常了不起！\n\n记住：\n✅ 每天进步一点点，积累起来就是巨大的进步\n✅ 遇到困难不要放弃，那是成长的机会\n✅ 相信自己，你一定能学会的！\n\n我会一直陪在你身边，一起加油！🌟`,
        `坚持就是胜利！🎉\n\n学习编程的路上难免会遇到挫折，但每一次克服困难都是成长。\n\n你已经做得很好了！继续保持，你一定能成为优秀的程序员！\n\n配置API Key后，我可以给你更多鼓励和帮助哦~ 💡`
      ],
      
      project: [
        `项目实战是最好的学习方式！💻\n\n（提示：我现在是演示模式，配置API Key后就能用真正的AI了哦）\n\n学完基础知识后，一定要做项目！推荐几个入门项目：\n\n1. 猜数字游戏\n2. 计算器\n3. 待办事项清单\n4. 成绩管理系统\n\n做项目能让你真正理解代码的作用！配置API Key后我可以教你做更多项目~ 🌟`,
        `做项目才能真正学会编程！🎯\n\n推荐几个适合新手的项目：\n✅ 猜数字游戏：练习条件判断和循环\n✅ 简易计算器：练习函数和运算\n✅ 单词记忆助手：练习列表和文件操作\n\n配置API Key后，我可以带你一步步完成这些项目！💪`
      ],
      
      else: [
        `好问题！让我来给你讲讲~ 🌟\n\n（提示：我现在是演示模式，配置API Key后就能用真正的AI了哦）\n\n关于「${userMessage}」这个问题，建议你从学习路径里找到对应的课程系统学习一下哦~ 📚\n\n如果有具体的代码问题，也可以把代码贴给我看看！\n\n配置API Key后，我就能给你更详细、更专业的解答啦！`,
        `嗯嗯，我理解你的疑问~ 💭\n\n（提示：我现在是演示模式，配置API Key后就能用真正的AI了哦）\n\n给你几个学习建议：\n1. 先从基础概念开始，一步一步来\n2. 多写代码多练习，光看是学不会的\n3. 遇到报错别慌，报错信息里有答案\n\n加油哦！你可以的~ 💪`,
        `这个问题很有意思！🤔\n\n（提示：我现在是演示模式，配置API Key后就能用真正的AI了哦）\n\n建议你：\n1. 先回顾一下相关的基础知识\n2. 试着写一段代码试试看\n3. 如果遇到问题，把代码和报错信息一起发给我\n\n配置API Key后，我可以帮你深入分析！🌟`
      ]
    };
    
    let category = 'else';
    
    if (lowerMsg.includes('你好') || lowerMsg.includes('嗨') || lowerMsg.includes('hello') || lowerMsg.includes('hi')) {
      category = 'greeting';
    } else if (lowerMsg.includes('变量') || lowerMsg.includes('var') || lowerMsg.includes('赋值')) {
      category = 'variable';
    } else if (lowerMsg.includes('if') || lowerMsg.includes('判断') || lowerMsg.includes('条件')) {
      category = 'if';
    } else if (lowerMsg.includes('循环') || lowerMsg.includes('for') || lowerMsg.includes('while') || lowerMsg.includes('重复')) {
      category = 'loop';
    } else if (lowerMsg.includes('列表') || lowerMsg.includes('list') || lowerMsg.includes('数组')) {
      category = 'list';
    } else if (lowerMsg.includes('报错') || lowerMsg.includes('error') || lowerMsg.includes('bug') || lowerMsg.includes('错误')) {
      category = 'error';
    } else if (lowerMsg.includes('代码') || lowerMsg.includes('code') || lowerMsg.includes('print')) {
      category = 'code';
    } else if (lowerMsg.includes('函数') || lowerMsg.includes('def') || lowerMsg.includes('function')) {
      category = 'function';
    } else if (lowerMsg.includes('怎么学') || lowerMsg.includes('学习') || lowerMsg.includes('教程') || lowerMsg.includes('入门')) {
      category = 'learn';
    } else if (lowerMsg.includes('零基础') || lowerMsg.includes('小白') || lowerMsg.includes('新手')) {
      category = 'beginner';
    } else if (lowerMsg.includes('练习') || lowerMsg.includes('题') || lowerMsg.includes('作业')) {
      category = 'practice';
    } else if (lowerMsg.includes('加油') || lowerMsg.includes('鼓励') || lowerMsg.includes('坚持') || lowerMsg.includes('放弃')) {
      category = 'encouragement';
    } else if (lowerMsg.includes('项目') || lowerMsg.includes('实战') || lowerMsg.includes('做什么')) {
      category = 'project';
    }
    
    const templates = replyTemplates[category];
    return templates[Math.floor(Math.random() * templates.length)];
  },
  
  getSettings() {
    try {
      const settings = localStorage.getItem('ai_settings');
      return settings ? JSON.parse(settings) : {};
    } catch (e) {
      return {};
    }
  },
  
  saveHistory() {
    try {
      localStorage.setItem('ai_chat_history', JSON.stringify(this.messages.slice(-50)));
    } catch (e) {}
  },
  
  loadHistory() {
    try {
      const saved = localStorage.getItem('ai_chat_history');
      if (saved) {
        const messages = JSON.parse(saved);
        const container = document.getElementById('chat-messages');
        
        const welcomeMsg = container.querySelector('.message');
        if (welcomeMsg) {
          welcomeMsg.remove();
        }
        
        messages.forEach(msg => {
          this.messages.push(msg);
          
          const msgDiv = document.createElement('div');
          msgDiv.className = `message ${msg.role}-message`;
          
          const avatar = document.createElement('div');
          avatar.className = 'message-avatar';
          avatar.textContent = msg.role === 'ai' ? '🤖' : '😊';
          
          const bubble = document.createElement('div');
          bubble.className = 'message-bubble';
          bubble.innerHTML = this.formatMessage(msg.content);
          
          msgDiv.appendChild(avatar);
          msgDiv.appendChild(bubble);
          container.appendChild(msgDiv);
        });
        
        container.scrollTop = container.scrollHeight;
      }
    } catch (e) {}
  }
};

const AIDrawer = {
  init() {
    this.bindEvents();
    this.loadHistory();
  },
  
  bindEvents() {
    const sendBtn = document.getElementById('drawer-send-btn');
    const input = document.getElementById('drawer-chat-input');
    
    if (sendBtn) {
      sendBtn.addEventListener('click', () => {
        this.sendMessage();
      });
    }
    
    if (input) {
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          this.sendMessage();
        }
      });
      
      input.addEventListener('input', () => {
        input.style.height = 'auto';
        input.style.height = Math.min(input.scrollHeight, 120) + 'px';
      });
    }
    
    document.querySelectorAll('.ai-drawer-input .quick-q-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const q = btn.dataset.q;
        const inp = document.getElementById('drawer-chat-input');
        if (inp) {
          inp.value = q;
          this.sendMessage();
        }
      });
    });
  },
  
  scrollToBottom() {
    const container = document.getElementById('drawer-chat-messages');
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  },
  
  async sendMessage() {
    const input = document.getElementById('drawer-chat-input');
    const text = input.value.trim();
    
    if (!text || AIAssistant.isLoading) return;
    
    this.addMessage('user', text, Date.now(), 'sending');
    input.value = '';
    input.style.height = 'auto';
    
    this.showTyping();
    AIAssistant.isLoading = true;
    this.currentStreamMessage = null;
    
    try {
      try {
        const reply = await AIAssistant.getAIReplyStreaming(text, (chunk) => {
          if (!this.currentStreamMessage) {
            this.hideTyping();
            this.currentStreamMessage = this.createStreamMessage();
          }
          this.appendToStreamMessage(chunk);
        });
        
        if (!this.currentStreamMessage) {
          this.hideTyping();
          this.addMessage('ai', reply);
        } else {
          this.finalizeStreamMessage(reply);
        }
      } catch (streamError) {
        if (this.currentStreamMessage) {
          this.currentStreamMessage.remove();
          this.currentStreamMessage = null;
        }
        
        this.showTyping();
        
        const reply = await AIAssistant.getAIReply(text);
        this.hideTyping();
        this.addMessage('ai', reply);
      }
    } catch (e) {
      this.hideTyping();
      if (this.currentStreamMessage) {
        this.currentStreamMessage.remove();
        this.currentStreamMessage = null;
      }
      this.addMessage('ai', `😅 抱歉，我刚才有点小问题...\n\n错误信息：${e.message}\n\n你可以检查一下API设置是否正确，或者稍后再试试~`);
    }
    
    AIAssistant.isLoading = false;
    this.saveHistory();
  },
  
  createStreamMessage() {
    const container = document.getElementById('drawer-chat-messages');
    if (!container) return null;
    
    const msgDiv = document.createElement('div');
    msgDiv.className = 'message ai-message stream-message';
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = '🤖';
    
    const bubble = document.createElement('div');
    bubble.className = 'message-bubble';
    bubble.innerHTML = '';
    
    msgDiv.appendChild(avatar);
    msgDiv.appendChild(bubble);
    container.appendChild(msgDiv);
    this.scrollToBottom();
    
    return msgDiv;
  },
  
  appendToStreamMessage(chunk) {
    if (!this.currentStreamMessage) return;
    
    const bubble = this.currentStreamMessage.querySelector('.message-bubble');
    if (bubble) {
      const formattedChunk = AIAssistant.formatMessageChunk ? AIAssistant.formatMessageChunk(chunk) : chunk;
      bubble.innerHTML += formattedChunk;
    }
    
    this.scrollToBottom();
  },
  
  finalizeStreamMessage(fullContent) {
    if (!this.currentStreamMessage) return;
    
    const bubble = this.currentStreamMessage.querySelector('.message-bubble');
    if (bubble) {
      bubble.innerHTML = AIAssistant.formatMessage(fullContent);
    }
    
    this.currentStreamMessage.classList.remove('stream-message');
    this.scrollToBottom();
    
    AIAssistant.messages.push({ 
      role: 'ai', 
      content: fullContent, 
      time: Date.now() 
    });
    
    this.currentStreamMessage = null;
  },
  
  addMessage(role, content) {
    const container = document.getElementById('drawer-chat-messages');
    if (!container) return;
    
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${role}-message`;
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = role === 'ai' ? '🤖' : '😊';
    
    const bubble = document.createElement('div');
    bubble.className = 'message-bubble';
    
    const formattedContent = AIAssistant.formatMessage(content);
    bubble.innerHTML = formattedContent;
    
    msgDiv.appendChild(avatar);
    msgDiv.appendChild(bubble);
    container.appendChild(msgDiv);
    
    this.scrollToBottom();
    
    AIAssistant.messages.push({ role, content, time: Date.now() });
  },
  
  showTyping() {
    const container = document.getElementById('drawer-chat-messages');
    if (!container) return;
    const typingDiv = document.createElement('div');
    typingDiv.id = 'drawer-typing-indicator';
    typingDiv.className = 'message ai-message';
    typingDiv.innerHTML = `
      <div class="message-avatar">🤖</div>
      <div class="message-bubble">
        <div class="typing-indicator">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    `;
    container.appendChild(typingDiv);
    this.scrollToBottom();
  },
  
  hideTyping() {
    const typing = document.getElementById('drawer-typing-indicator');
    if (typing) {
      typing.remove();
    }
  },
  
  saveHistory() {
    try {
      localStorage.setItem('ai_chat_history', JSON.stringify(AIAssistant.messages.slice(-50)));
    } catch (e) {}
  },
  
  loadHistory() {
    try {
      const saved = localStorage.getItem('ai_chat_history');
      const container = document.getElementById('drawer-chat-messages');
      if (!container) return;
      
      if (saved) {
        const messages = JSON.parse(saved);
        
        const welcomeMsg = container.querySelector('.message');
        if (welcomeMsg) {
          welcomeMsg.remove();
        }
        
        messages.forEach(msg => {
          AIAssistant.messages.push(msg);
          
          const msgDiv = document.createElement('div');
          msgDiv.className = `message ${msg.role}-message`;
          
          const avatar = document.createElement('div');
          avatar.className = 'message-avatar';
          avatar.textContent = msg.role === 'ai' ? '🤖' : '😊';
          
          const bubble = document.createElement('div');
          bubble.className = 'message-bubble';
          bubble.innerHTML = AIAssistant.formatMessage(msg.content);
          
          msgDiv.appendChild(avatar);
          msgDiv.appendChild(bubble);
          container.appendChild(msgDiv);
        });
        
        this.scrollToBottom();
      }
    } catch (e) {}
  }
};