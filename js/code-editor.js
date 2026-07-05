const PYTHON_KEYWORDS = [
  'def', 'class', 'if', 'elif', 'else', 'for', 'while', 'return', 'import', 'from',
  'as', 'try', 'except', 'finally', 'raise', 'with', 'lambda', 'pass', 'break',
  'continue', 'yield', 'del', 'global', 'nonlocal', 'assert', 'async', 'await',
  'True', 'False', 'None', 'and', 'or', 'not', 'in', 'is'
];

const PYTHON_BUILTINS = [
  'print', 'len', 'range', 'str', 'int', 'float', 'bool', 'list', 'dict', 'tuple',
  'set', 'type', 'help', 'input', 'open', 'sum', 'max', 'min', 'abs', 'round',
  'sorted', 'reversed', 'enumerate', 'zip', 'map', 'filter', 'callable', 'isinstance'
];

function highlightPython(code) {
  if (!code) return '';
  
  const escapeHtml = (str) => {
    return str.replace(/&/g, '&amp;')
              .replace(/</g, '&lt;')
              .replace(/>/g, '&gt;')
              .replace(/"/g, '&quot;')
              .replace(/'/g, '&#039;');
  };

  let result = '';
  let i = 0;
  
  while (i < code.length) {
    let matched = false;
    
    if (code[i] === '#') {
      let end = code.indexOf('\n', i);
      if (end === -1) end = code.length;
      result += `<span class="syntax-comment">${escapeHtml(code.substring(i, end))}</span>`;
      i = end;
      matched = true;
    }
    
    else if (code[i] === '"' || code[i] === "'") {
      const quote = code[i];
      let j = i + 1;
      let escaped = false;
      while (j < code.length && (escaped || code[j] !== quote)) {
        if (!escaped && code[j] === '\\') {
          escaped = true;
        } else {
          escaped = false;
        }
        j++;
      }
      result += `<span class="syntax-string">${escapeHtml(code.substring(i, j + 1))}</span>`;
      i = j + 1;
      matched = true;
    }
    
    else if (/\d/.test(code[i])) {
      let j = i;
      while (j < code.length && /[\d.]/.test(code[j])) {
        j++;
      }
      result += `<span class="syntax-number">${escapeHtml(code.substring(i, j))}</span>`;
      i = j;
      matched = true;
    }
    
    else if (/[a-zA-Z_]/.test(code[i])) {
      let j = i;
      while (j < code.length && /[a-zA-Z0-9_]/.test(code[j])) {
        j++;
      }
      const word = code.substring(i, j);
      let className = 'syntax-operator';
      if (PYTHON_KEYWORDS.includes(word)) {
        className = 'syntax-keyword';
      } else if (PYTHON_BUILTINS.includes(word)) {
        className = 'syntax-builtin';
      } else if (/^[A-Z]/.test(word)) {
        className = 'syntax-class';
      } else {
        className = 'syntax-function';
      }
      result += `<span class="${className}">${escapeHtml(word)}</span>`;
      i = j;
      matched = true;
    }
    
    else {
      result += escapeHtml(code[i]);
      i++;
      matched = true;
    }
  }
  
  return result;
}

class PythonCodeEditor {
  constructor(editorId, outputId, runBtnId, clearBtnId, clearOutputBtnId) {
    this.editor = null;
    this.output = null;
    this.runBtnId = runBtnId;
    this.clearBtnId = clearBtnId;
    this.clearOutputBtnId = clearOutputBtnId;
    this.editorId = editorId;
    this.outputId = outputId;
    this.lineNumbers = null;
    this.syntaxHighlight = null;
    this.isRunning = false;
  }

  init() {
    this.editor = document.getElementById(this.editorId);
    this.output = document.getElementById(this.outputId);

    if (!this.editor || !this.output) return;

    this.setupLineNumbers();
    this.setupSyntaxHighlight();
    this.bindEvents();
    this.loadSavedCode();
    this.updateLineNumbers();
    this.updateSyntaxHighlight();
  }

  setupLineNumbers() {
    const wrapper = this.editor.parentElement;
    if (!wrapper) return;
    
    const lineNumDiv = document.createElement('div');
    const isFloatEditor = this.editorId === 'code-float-editor';
    lineNumDiv.className = isFloatEditor ? 'code-float-line-numbers' : 'line-numbers';
    lineNumDiv.id = this.editorId + '-line-numbers';
    
    wrapper.insertBefore(lineNumDiv, this.editor);
    this.lineNumbers = lineNumDiv;
  }

  updateLineNumbers() {
    if (!this.lineNumbers || !this.editor) return;
    
    const lines = this.editor.value.split('\n').length;
    const isFloatEditor = this.editorId === 'code-float-editor';
    const lineClassName = isFloatEditor ? 'code-float-line-number' : 'line-number';
    let html = '';
    for (let i = 1; i <= lines; i++) {
      html += `<div class="${lineClassName}">${i}</div>`;
    }
    this.lineNumbers.innerHTML = html;
    this.lineNumbers.scrollTop = this.editor.scrollTop;
  }

  setupSyntaxHighlight() {
    const wrapper = this.editor.parentElement;
    if (!wrapper) return;
    
    const highlightDiv = document.createElement('div');
    highlightDiv.className = 'syntax-highlight';
    highlightDiv.id = this.editorId + '-highlight';
    
    wrapper.appendChild(highlightDiv);
    this.syntaxHighlight = highlightDiv;
    
    this.editor.style.zIndex = '1';
    this.editor.style.position = 'relative';
  }

  updateSyntaxHighlight() {
    if (!this.syntaxHighlight || !this.editor) return;
    
    this.syntaxHighlight.innerHTML = highlightPython(this.editor.value);
    this.syntaxHighlight.scrollTop = this.editor.scrollTop;
  }

  bindEvents() {
    if (this.runBtnId) {
      const runBtn = document.getElementById(this.runBtnId);
      if (runBtn) {
        runBtn.addEventListener('click', () => {
          this.runCode();
        });
      }
    }

    if (this.clearBtnId) {
      const clearBtn = document.getElementById(this.clearBtnId);
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          this.editor.value = '';
          this.saveCode();
          this.updateLineNumbers();
        });
      }
    }

    if (this.clearOutputBtnId) {
      const clearOutputBtn = document.getElementById(this.clearOutputBtnId);
      if (clearOutputBtn) {
        clearOutputBtn.addEventListener('click', () => {
          this.clearOutput();
        });
      }
    }

    document.querySelectorAll('.example-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const example = btn.dataset.example;
        this.loadExample(example);
      });
    });

    this.editor.addEventListener('input', () => {
      this.saveCode();
      this.updateLineNumbers();
      this.updateSyntaxHighlight();
    });

    this.editor.addEventListener('scroll', () => {
      this.updateLineNumbers();
      this.updateSyntaxHighlight();
    });

    this.editor.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        e.preventDefault();
        const start = this.editor.selectionStart;
        const end = this.editor.selectionEnd;
        this.editor.value = this.editor.value.substring(0, start) + '    ' + this.editor.value.substring(end);
        this.editor.selectionStart = this.editor.selectionEnd = start + 4;
        this.updateLineNumbers();
        this.updateSyntaxHighlight();
      }

      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        this.runCode();
      }
    });
  }

  loadExample(name) {
    if (courseData.codeExamples && courseData.codeExamples[name]) {
      this.editor.value = courseData.codeExamples[name];
      this.saveCode();
      this.runCode();
    }
  }

  runCode() {
    if (this.isRunning) return;
    
    const code = this.editor.value;

    if (!code.trim()) {
      this.showOutput('📝 先写点代码再运行吧~');
      return;
    }

    this.setRunning(true);
    this.showOutput('<div class="running-animation">⏳ 正在运行代码...</div>');

    try {
      const outputLines = [];

      function outf(text) {
        outputLines.push(text);
      }

      function builtinRead(x) {
        if (Sk.builtinFiles === undefined || Sk.builtinFiles["files"][x] === undefined) {
          throw "File not found: '" + x + "'";
        }
        return Sk.builtinFiles["files"][x];
      }

      Sk.configure({
        output: outf,
        read: builtinRead,
        __future__: Sk.python3
      });

      const myPromise = Sk.misceval.asyncToPromise(function() {
        return Sk.importMainWithBody("<stdin>", false, code, true);
      });

      myPromise.then(
        function(mod) {
          const output = outputLines.join('');
          if (output.trim()) {
            this.showOutput(output);
          } else {
            this.showOutput('✅ 代码运行成功！（没有输出内容）');
          }
          this.addCodeRunCount();
          this.setRunning(false);
          this.checkAchievements();
        }.bind(this),
        function(err) {
          const errorMsg = this.formatError(err.toString());
          this.showOutput('❌ 出错了：\n' + errorMsg, true);
          this.setRunning(false);
        }.bind(this)
      );

    } catch (e) {
      this.showOutput('❌ 出错了：\n' + e.message, true);
      this.setRunning(false);
    }
  }

  setRunning(isRunning) {
    this.isRunning = isRunning;
    if (this.runBtnId) {
      const runBtn = document.getElementById(this.runBtnId);
      if (runBtn) {
        runBtn.disabled = isRunning;
        runBtn.style.opacity = isRunning ? '0.6' : '1';
        runBtn.style.cursor = isRunning ? 'not-allowed' : 'pointer';
      }
    }
  }

  checkAchievements() {
    if (typeof checkAchievements === 'function') {
      checkAchievements();
    }
  }

  formatError(errorStr) {
    if (errorStr.includes('SyntaxError')) {
      return errorStr + '\n\n💡 小提示：检查一下有没有少冒号、缩进对不对、引号有没有配对~';
    }
    if (errorStr.includes('NameError')) {
      return errorStr + '\n\n💡 小提示：检查一下变量名是不是写错了，或者变量是不是还没定义就用了~';
    }
    if (errorStr.includes('TypeError')) {
      return errorStr + '\n\n💡 小提示：检查一下数据类型对不对，比如是不是把字符串和数字混在一起用了~';
    }
    if (errorStr.includes('IndexError')) {
      return errorStr + '\n\n💡 小提示：列表索引越界啦！回忆一下，列表的索引是从0开始的哦~';
    }
    return errorStr;
  }

  showOutput(text, isError = false) {
    this.output.innerHTML = '';
    
    const lines = text.split('\n');
    lines.forEach(line => {
      const div = document.createElement('div');
      div.textContent = line;
      if (isError) {
        div.style.color = '#ff6b6b';
      }
      this.output.appendChild(div);
    });
  }

  clearOutput() {
    this.output.innerHTML = '<div class="output-placeholder">点击「运行」按钮看看效果吧~ ✨</div>';
  }

  saveCode() {
    try {
      localStorage.setItem('python_editor_code', this.editor.value);
    } catch (e) {}
  }

  loadSavedCode() {
    try {
      const saved = localStorage.getItem('python_editor_code');
      if (saved) {
        this.editor.value = saved;
      } else {
        this.editor.value = "# 在这里写你的Python代码吧~\n# 按 Ctrl+Enter 快速运行\n\nprint('Hello World!')";
      }
    } catch (e) {}
  }

  addCodeRunCount() {
    try {
      let count = parseInt(localStorage.getItem('code_run_count') || '0');
      count++;
      localStorage.setItem('code_run_count', count.toString());
    } catch (e) {}
  }
}

const CodeEditor = new PythonCodeEditor(
  'code-editor',
  'code-output',
  'run-code-btn',
  'clear-code-btn',
  'clear-output-btn'
);

const CodeFloatEditor = new PythonCodeEditor(
  'code-float-editor',
  'code-float-output',
  'code-float-run-btn',
  'code-float-clear-btn',
  'code-float-clear-output'
);
