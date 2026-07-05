﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿let currentPage = 'home';

function initShadcnInteractions() {
  document.addEventListener('DOMContentLoaded', () => {
    addButtonRipple();
    addCardHoverEffects();
    addInputFocusEffects();
  });
}

function addButtonRipple() {
  const buttons = document.querySelectorAll('button');
  buttons.forEach(btn => {
    btn.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const ripple = document.createElement('span');
      ripple.className = 'ripple-effect';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
      
      if (this.style.position !== 'relative' && this.style.position !== 'absolute') {
        this.style.position = 'relative';
      }
      this.appendChild(ripple);
      
      requestAnimationFrame(() => {
        ripple.style.transform = 'translate(-50%, -50%) scale(4)';
        ripple.style.opacity = '0';
      });
      
      setTimeout(() => {
        ripple.remove();
      }, 300);
    });
  });
}

function addCardHoverEffects() {
  const cards = document.querySelectorAll('.stat-card, .quick-card, .category-card, .achievement-card');
  cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-2px)';
      this.style.boxShadow = 'var(--shadow-lg)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
      this.style.boxShadow = '';
    });
  });
}

function addInputFocusEffects() {
  const inputs = document.querySelectorAll('.form-input, .chat-input, .achievements-search-input');
  inputs.forEach(input => {
    input.addEventListener('focus', function() {
      this.style.borderColor = 'var(--color-primary)';
      this.style.boxShadow = '0 0 0 2px var(--color-primary-background)';
    });
    
    input.addEventListener('blur', function() {
      this.style.borderColor = '';
      this.style.boxShadow = '';
    });
  });
}

function navigateTo(page, data = null) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  
  const targetPage = document.getElementById('page-' + page);
  if (targetPage) {
    targetPage.classList.add('active');
    currentPage = page;
  }
  
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.remove('active');
    if (item.dataset.page === page || 
        (page === 'lesson' && item.dataset.page === 'course') ||
        (page === 'exercises' && item.dataset.page === 'practice')) {
      item.classList.add('active');
    }
  });
  
  updateBreadcrumb(page, data);
  
  if (page === 'course') {
    renderCoursePage();
  } else if (page === 'lesson' && data) {
    renderLessonPage(data);
  } else if (page === 'exercises') {
    Exercises.init();
  } else if (page === 'achievements') {
    renderAchievementsPage();
  }
  
  window.scrollTo({ top: 0, behavior: 'smooth' });
  const pageContainer = document.querySelector('.page-container');
  if (pageContainer) {
    pageContainer.scrollTop = 0;
  }
  const mainContent = document.querySelector('.main-content');
  if (mainContent) {
    mainContent.scrollTop = 0;
  }
}

function openAIDrawer() {
  const drawer = document.getElementById('ai-drawer');
  const overlay = document.getElementById('ai-drawer-overlay');
  if (drawer) drawer.classList.add('open');
  if (overlay) overlay.classList.add('show');
  document.body.style.overflow = 'hidden';
  if (typeof AIDrawer !== 'undefined' && AIDrawer.scrollToBottom) {
    setTimeout(() => AIDrawer.scrollToBottom(), 300);
  }
}

function closeAIDrawer() {
  const drawer = document.getElementById('ai-drawer');
  const overlay = document.getElementById('ai-drawer-overlay');
  if (drawer) drawer.classList.remove('open');
  if (overlay) overlay.classList.remove('show');
  document.body.style.overflow = '';
}

function toggleAIDrawer() {
  const drawer = document.getElementById('ai-drawer');
  if (drawer && drawer.classList.contains('open')) {
    closeAIDrawer();
  } else {
    openAIDrawer();
  }
}

function updateBreadcrumb(page, data) {
  const breadcrumb = document.getElementById('breadcrumb');
  const labels = {
    home: '🏠 学习首页',
    course: '📚 学习路径',
    lesson: '📖 课程详情',
    practice: '💻 代码练习',
    exercises: '✏️ 练习题',
    assistant: '🤖 AI助教',
    achievements: '🏆 成就中心',
    settings: '⚙️ 设置'
  };
  
  if (page === 'lesson' && data) {
    breadcrumb.innerHTML = `<span onclick="navigateTo('home')" style="cursor:pointer;">🏠 首页</span> / <span onclick="navigateTo('course')" style="cursor:pointer;">📚 学习路径</span> / <span>${data.title}</span>`;
  } else {
    breadcrumb.textContent = labels[page] || '';
  }
}

function renderCoursePage() {
  const container = document.getElementById('stages-container');
  if (!container) return;
  
  const done = JSON.parse(localStorage.getItem('done_lessons') || '[]');
  
  let html = '';
  let completedCount = 0;
  
  courseData.stages.forEach((stage, index) => {
    const isExpanded = index === 0;
    
    const totalLessons = stage.lessonsList ? stage.lessonsList.length : stage.lessons;
    const completedLessons = stage.lessonsList
      ? stage.lessonsList.filter(l => done.includes(l.id)).length
      : 0;
    const isCompleted = totalLessons > 0 && completedLessons >= totalLessons;
    const isCurrent = !isCompleted && index === completedCount;
    
    if (isCompleted) completedCount++;
    
    let statusClass = '';
    if (isCompleted) statusClass = 'completed';
    else if (isCurrent) statusClass = 'current';
    
    html += `
      <div class="stage-card ${isExpanded ? 'expanded' : ''} ${statusClass}" data-stage="${stage.id}">
        <div class="stage-header" onclick="toggleStage(${stage.id})">
          <div class="stage-number">${isCompleted ? '' : stage.id}</div>
          <div class="stage-info">
            <div class="stage-title">${stage.icon} ${stage.title}</div>
            <div class="stage-meta">
              <span>${stage.subtitle}</span>
              <span>·</span>
              <span>${completedLessons}/${totalLessons}节课</span>
              <span>·</span>
              <span>${stage.duration}</span>
            </div>
          </div>
          <div class="stage-toggle">▼</div>
        </div>
        <div class="stage-body">
          <div class="lessons-list">
    `;
    
    stage.lessonsList.forEach(lesson => {
      let statusText = '';
      let statusClass = '';
      
      if (lesson.status === 'done') {
        statusText = '已完成';
        statusClass = 'done';
      } else {
        statusText = '开始学习';
        statusClass = 'learning';
      }
      
      html += `
        <button class="lesson-item" onclick="openLesson('${lesson.id}', ${stage.id})">
          <span class="lesson-icon">${lesson.icon}</span>
          <span class="lesson-name">${lesson.title}</span>
          <span class="lesson-status ${statusClass}">${statusText}</span>
        </button>
      `;
    });
    
    html += `
          </div>
        </div>
      </div>
    `;
  });
  
  container.innerHTML = html;
  
  updateTotalLessons();
}

function toggleStage(stageId) {
  const card = document.querySelector(`.stage-card[data-stage="${stageId}"]`);
  if (card) {
    card.classList.toggle('expanded');
  }
}

function openLesson(lessonId, stageId) {
  const stage = courseData.stages.find(s => s.id === stageId);
  if (!stage) return;
  
  const lesson = stage.lessonsList.find(l => l.id === lessonId);
  if (!lesson) return;
  
  navigateTo('lesson', {
    id: lessonId,
    title: lesson.title,
    stageId: stageId,
    stageTitle: stage.title,
    content: lesson.content
  });
  
  setTimeout(() => {
    const pageContainer = document.querySelector('.page-container');
    if (pageContainer) {
      pageContainer.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, 200);
  
  setTimeout(() => {
    const pageContainer = document.querySelector('.page-container');
    if (pageContainer) {
      pageContainer.scrollTop = 0;
    }
    window.scrollTo(0, 0);
  }, 500);
}

function renderLessonPage(data) {
  currentStageId = data.stageId;
  document.getElementById('lesson-stage').textContent = data.stageTitle;
  document.getElementById('lesson-title').textContent = data.title;
  
  const contentDiv = document.getElementById('lesson-content');
  
  if (!data.content) {
    contentDiv.innerHTML = `
      <div style="text-align:center;padding:60px 20px;">
        <div style="font-size:64px;margin-bottom:20px;">🚧</div>
        <h2>课程建设中...</h2>
        <p style="color:var(--text-secondary);margin-top:12px;">
          这节课的内容还在准备中，敬请期待哦~<br>
          你可以先学习前面的课程，或者去代码练习区玩玩~ ✨
        </p>
        <div style="margin-top:24px;">
          <button class="btn-primary" onclick="navigateTo('practice')">
            去写代码玩玩 →
          </button>
        </div>
      </div>
    `;
    return;
  }
  
  const c = data.content;
  let html = '';
  
  if (c.goals && c.goals.length > 0) {
    html += `
      <div class="info-card info-card-goals">
        <h2><span class="section-icon section-icon-goals">🎯</span>学习目标</h2>
        <ul>
          ${c.goals.map(goal => `<li>${goal}</li>`).join('')}
        </ul>
      </div>
    `;
  }
  
  if (c.prerequisites && c.prerequisites.length > 0) {
    html += `
      <div class="info-card info-card-prerequisites">
        <h2><span class="section-icon section-icon-prerequisites">📋</span>前置知识</h2>
        <ul>
          ${c.prerequisites.map(req => `<li>${req}</li>`).join('')}
        </ul>
      </div>
    `;
  }
  
  if (c.storyOpening) {
    html += `
      <div class="info-card info-card-story">
        <h2><span class="section-icon section-icon-story">🎬</span>本节场景</h2>
        ${c.storyOpening}
      </div>
    `;
  }
  
  if (c.dialogueScene) {
    html += `
      <div class="info-card info-card-dialogue">
        <h2><span class="section-icon section-icon-dialogue">💬</span>对话教学</h2>
    `;
    
    c.dialogueScene.forEach((dialogue, idx) => {
      const isTeacher = dialogue.speaker === '导师';
      html += `
        <div style="display:flex;gap:12px;margin-bottom:16px;${idx > 0 ? 'margin-top:16px;' : ''}">
          <div style="width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:600;font-size:14px;${isTeacher ? 'background:var(--color-primary);color:white;' : 'background:var(--color-border);color:var(--color-foreground);'}">
            ${isTeacher ? '师' : '你'}
          </div>
          <div style="flex:1;">
            <div style="font-size:12px;color:var(--color-foreground-muted);margin-bottom:4px;">${dialogue.speaker}</div>
            <div style="background:${isTeacher ? 'var(--color-primary-background)' : 'var(--color-card)'};padding:12px 16px;border-radius:var(--radius-lg);border:1px solid var(--color-border);line-height:1.6;color:var(--color-foreground-secondary);">${dialogue.text}</div>
          </div>
        </div>
      `;
    });
    
    html += `</div>`;
  }
  
  if (c.exploreTask) {
    html += `
      <div class="info-card info-card-explore">
        <h2><span class="section-icon section-icon-explore">🔍</span>动手探索</h2>
        <h3>${c.exploreTask.title}</h3>
        <p>${c.exploreTask.description}</p>
        <ol>
          ${(c.exploreTask.instructions || []).map(inst => `<li>${inst}</li>`).join('')}
        </ol>
        <div style="background:var(--color-primary-background);padding:12px 16px;border-radius:var(--radius-lg);border:1px solid var(--color-primary-border);">
          <strong style="color:var(--color-primary);">预期结果：</strong>${c.exploreTask.expectedOutcome}
        </div>
        
        ${c.exploreTask.installationMethods && c.exploreTask.installationMethods.length > 0 ? `
          <div style="margin-top:20px;">
            <h4 style="margin-bottom:12px;color:var(--color-foreground);">📦 安装方式汇总</h4>
            <table style="width:100%;border-collapse:collapse;font-size:14px;">
              <thead>
                <tr style="background:var(--color-background-tertiary);">
                  <th style="border:1px solid var(--color-border);padding:8px;text-align:left;color:var(--color-foreground);">操作系统</th>
                  <th style="border:1px solid var(--color-border);padding:8px;text-align:left;color:var(--color-foreground);">安装方式</th>
                  <th style="border:1px solid var(--color-border);padding:8px;text-align:left;color:var(--color-foreground);">命令/地址</th>
                  <th style="border:1px solid var(--color-border);padding:8px;text-align:left;color:var(--color-foreground);">备注</th>
                </tr>
              </thead>
              <tbody>
                ${c.exploreTask.installationMethods.map(method => `
                  <tr>
                    <td style="border:1px solid var(--color-border);padding:8px;color:var(--color-foreground-secondary);">${method.os}</td>
                    <td style="border:1px solid var(--color-border);padding:8px;color:var(--color-foreground-secondary);">${method.method}</td>
                    <td style="border:1px solid var(--color-border);padding:8px;color:var(--color-foreground-secondary);">${method.url ? `<a href="${method.url}" target="_blank" style="color:var(--color-primary);">${method.url}</a>` : `<code style="background:#1e1e1e;color:#d4d4d4;padding:2px 6px;border-radius:3px;">${method.command}</code>`}</td>
                    <td style="border:1px solid var(--color-border);padding:8px;color:var(--color-foreground-muted);">${method.note}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        ` : ''}
      </div>
    `;
  }
  
  if (c.codePlayground && c.codePlayground.length > 0) {
    html += `
      <h2><span class="section-icon section-icon-code">💻</span>代码演练</h2>
    `;
    
    c.codePlayground.forEach((example, idx) => {
      html += `
        <div class="info-card info-card-code">
          <h3>${idx + 1}. ${example.title}</h3>
          <p>${example.description}</p>
          <pre style="background:#1e1e1e;color:#d4d4d4;padding:16px;border-radius:var(--radius-lg);overflow-x:auto;font-size:14px;"><code>${example.code}</code></pre>
          ${example.output ? `
            <p style="margin:12px 0 4px;"><strong style="color:var(--color-foreground);">运行结果：</strong></p>
            <pre style="background:var(--color-background-tertiary);color:var(--color-foreground-secondary);padding:12px;border-radius:var(--radius-lg);overflow-x:auto;font-size:13px;">${example.output}</pre>
          ` : ''}
          <p style="margin-top:12px;color:var(--color-foreground-secondary);font-size:14px;">💡 ${example.explanation}</p>
        </div>
      `;
    });
  }
  
  if (c.principleExplained) {
    html += `
      <div class="info-card info-card-principle">
        <h2><span class="section-icon section-icon-principle">🔬</span>原理剖析</h2>
        ${c.principleExplained}
      </div>
    `;
  }
  
  if (c.reflection) {
    html += `
      <div class="info-card info-card-reflection">
        <h2><span class="section-icon section-icon-reflection">🤔</span>反思总结</h2>
        ${c.reflection}
      </div>
    `;
  }
  
  if (c.checkpoint) {
    html += `
      <div class="info-card info-card-checkpoint">
        <h2><span class="section-icon section-icon-checkpoint">✅</span>关卡检验</h2>
        <h3>${c.checkpoint.title}</h3>
        <p>${c.checkpoint.description}</p>
        
        ${Array.isArray(c.checkpoint.instructions) ? `
          <ol>
            ${c.checkpoint.instructions.map(inst => `<li>${inst}</li>`).join('')}
          </ol>
        ` : ''}
        
        ${Array.isArray(c.checkpoint.requirements) ? `
          <ul>
            ${c.checkpoint.requirements.map(req => `<li>${req}</li>`).join('')}
          </ul>
        ` : ''}
        
        ${c.checkpoint.hint ? `
          <div style="background:var(--color-primary-background);padding:12px 16px;border-radius:var(--radius-lg);border:1px solid var(--color-primary-border);margin-bottom:var(--spacing-4);">
            <strong style="color:var(--color-primary);">💡 提示：</strong>${c.checkpoint.hint}
          </div>
        ` : ''}
        
        <div style="margin-top:var(--spacing-4);">
          <h4 style="color:var(--color-foreground);margin-bottom:var(--spacing-3);">💻 动手练习</h4>
          <div class="checkpoint-code-editor">
            <div class="code-editor-header">
              <span class="editor-title">Python</span>
              <div class="editor-actions">
                <button class="btn-run" onclick="runCheckpointCode('${data.id}')">▶ 运行</button>
                <button class="btn-clear-editor" onclick="clearCheckpointCode('${data.id}')">🗑️ 清空</button>
              </div>
            </div>
            <div class="code-editor-body">
              <textarea id="checkpoint-code-${data.id}" class="code-textarea" placeholder="# 在这里编写代码...">${c.checkpoint.sampleAnswer || ''}</textarea>
            </div>
            <div class="code-output" id="checkpoint-output-${data.id}"></div>
          </div>
        </div>
        
        ${c.checkpoint.sampleAnswer ? `
          <details style="margin-top:12px;">
            <summary style="cursor:pointer;color:var(--color-primary);font-weight:500;">🔍 查看参考答案</summary>
            <div style="margin-top:12px;">
              <pre style="background:#1e1e1e;color:#d4d4d4;padding:16px;border-radius:var(--radius-lg);overflow-x:auto;font-size:14px;"><code>${c.checkpoint.sampleAnswer}</code></pre>
              ${c.checkpoint.sampleOutput ? `
                <p style="margin:12px 0 4px;"><strong style="color:var(--color-foreground);">参考输出：</strong></p>
                <pre style="background:var(--color-background-tertiary);color:var(--color-foreground-secondary);padding:12px;border-radius:var(--radius-lg);overflow-x:auto;font-size:13px;">${c.checkpoint.sampleOutput}</pre>
              ` : ''}
            </div>
          </details>
        ` : ''}
      </div>
    `;
  }
  
  if (c.commonPitfalls && c.commonPitfalls.length > 0) {
    html += `
      <div class="info-card info-card-common">
        <h2><span class="section-icon section-icon-common">⚠️</span>常见坑与避坑指南</h2>
        ${c.commonPitfalls.map(pitfall => `
          <div style="margin-bottom:16px;padding-bottom:16px;border-bottom:1px dashed var(--color-border);">
            <h4 style="margin:0 0 8px;color:var(--color-red);">${pitfall.title}</h4>
            <p style="color:var(--color-foreground-secondary);margin:0 0 8px;">${pitfall.description}</p>
            <p style="margin:0;"><strong style="color:var(--color-foreground);">💡 解决方案：</strong>${pitfall.solution}</p>
          </div>
        `).join('')}
      </div>
    `;
  }
  
  if (c.logicChain) {
    html += `
      <div class="info-card info-card-logic">
        <h2><span class="section-icon section-icon-logic">🔗</span>知识逻辑链</h2>
        <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap;">
          <div style="background:var(--color-background-tertiary);padding:12px 20px;border-radius:var(--radius-md);border:1px solid var(--color-border);">
            <span style="color:var(--color-foreground-secondary);font-size:12px;">前置知识</span>
            <div style="font-weight:500;margin-top:4px;color:var(--color-foreground);">${c.logicChain.from && c.logicChain.from.length > 0 ? c.logicChain.from.join(' → ') : '无'}</div>
          </div>
          <div style="font-size:24px;color:var(--color-primary);">→</div>
          <div style="background:var(--color-primary);color:white;padding:12px 20px;border-radius:var(--radius-md);">
            <span style="opacity:0.8;font-size:12px;">本节内容</span>
            <div style="font-weight:600;margin-top:4px;">${c.logicChain.now}</div>
          </div>
          <div style="font-size:24px;color:var(--color-primary);">→</div>
          <div style="background:var(--color-background-tertiary);padding:12px 20px;border-radius:var(--radius-md);border:1px solid var(--color-border);">
            <span style="color:var(--color-foreground-secondary);font-size:12px;">后续知识</span>
            <div style="font-weight:500;margin-top:4px;color:var(--color-foreground);">${c.logicChain.to && c.logicChain.to.length > 0 ? c.logicChain.to.join(' → ') : '无'}</div>
          </div>
        </div>
      </div>
    `;
  }
  
  if (c.nextAdventure) {
    html += `
      <h2>🚀 下节预告</h2>
      <div style="background:linear-gradient(135deg, var(--primary-bg), var(--bg-secondary));border-radius:var(--radius-lg);padding:24px;border:1px solid var(--border-color);">
        <h3 style="margin-top:0;color:var(--primary);">${c.nextAdventure.title}</h3>
        <p style="margin:8px 0;">${c.nextAdventure.description}</p>
        <p style="color:var(--text-secondary);">📌 ${c.nextAdventure.preview}</p>
      </div>
    `;
  }
  
  const nextLesson = getNextLesson(data.id, currentStageId);
  
  html += `
    <div class="lesson-actions">
      <button class="btn-secondary" onclick="navigateTo('course')">
        ← 返回课程列表
      </button>
      <button class="btn-primary" onclick="markLessonDone('${data.id}');navigateTo('practice')">
        💻 去练代码 →
      </button>
      ${nextLesson ? `
        <button class="btn-primary" onclick="markLessonDone('${data.id}');openLesson('${nextLesson.lessonId}', ${nextLesson.stageId});setTimeout(function(){var c=document.querySelector('.page-container');if(c)c.scrollTop=0;},300)">
          ${nextLesson.isLastChapter ? '🎉 课程完成' : nextLesson.isChapterEnd ? '📖 进入下一章 →' : '➡️ 下一课 →'}
        </button>
      ` : ''}
    </div>
  `;
  
  contentDiv.innerHTML = html;
  
  const lessonTitle = document.getElementById('lesson-title');
  if (lessonTitle) {
    lessonTitle.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  
  const pageContainer = document.querySelector('.page-container');
  if (pageContainer) {
    pageContainer.scrollTop = 0;
  }
  const mainContent = document.querySelector('.main-content');
  if (mainContent) {
    mainContent.scrollTop = 0;
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function getNextLesson(currentLessonId, stageId) {
  const currentStage = courseData.stages.find(s => s.id === stageId);
  if (!currentStage) return null;
  
  const lessonIndex = currentStage.lessonsList.findIndex(l => l.id === currentLessonId);
  
  if (lessonIndex === -1) return null;
  
  if (lessonIndex < currentStage.lessonsList.length - 1) {
    const nextLesson = currentStage.lessonsList[lessonIndex + 1];
    return {
      lessonId: nextLesson.id,
      stageId: stageId,
      isChapterEnd: false,
      isLastChapter: false
    };
  }
  
  const nextStage = courseData.stages.find(s => s.id === stageId + 1);
  if (nextStage && nextStage.lessonsList && nextStage.lessonsList.length > 0) {
    return {
      lessonId: nextStage.lessonsList[0].id,
      stageId: nextStage.id,
      isChapterEnd: true,
      isLastChapter: false
    };
  }
  
  return {
    lessonId: null,
    stageId: null,
    isChapterEnd: false,
    isLastChapter: true
  };
}

let currentStageId = null;

function markLessonDone(lessonId) {
  try {
    let done = JSON.parse(localStorage.getItem('done_lessons') || '[]');
    if (!done.includes(lessonId)) {
      done.push(lessonId);
      localStorage.setItem('done_lessons', JSON.stringify(done));
      
      if (currentStageId) {
        checkChapterCompletion(currentStageId, lessonId);
      }
    }
    updateProgress();
  } catch (e) {}
}

function checkChapterCompletion(stageId, lessonId) {
  const stage = courseData.stages.find(s => s.id === stageId);
  if (!stage) return;
  
  const allLessonsCompleted = stage.lessonsList.every(l => {
    const done = JSON.parse(localStorage.getItem('done_lessons') || '[]');
    return done.includes(l.id);
  });
  
  if (allLessonsCompleted) {
    showChapterAchievement(stage);
  }
}

function showChapterAchievement(stage) {
  const nextStage = courseData.stages.find(s => s.id === stage.id + 1);
  
  const knowledgePoints = [];
  stage.lessonsList.forEach(lesson => {
    if (lesson.content && lesson.content.concepts) {
      lesson.content.concepts.forEach(c => {
        knowledgePoints.push(c.title);
      });
    }
  });
  
  const achievement = AIAssistant.generateAchievement(
    stage.title,
    stage.subtitle,
    knowledgePoints.slice(0, 5),
    nextStage ? nextStage.title : '',
    nextStage ? nextStage.subtitle : ''
  );
  
  const modal = document.createElement('div');
  modal.className = 'achievement-modal';
  modal.innerHTML = `
    <div class="achievement-overlay" onclick="closeAchievementModal()"></div>
    <div class="achievement-content">
      <div class="achievement-icon">🎊</div>
      <h2>${achievement.content.split('\n')[0]}</h2>
      <div class="achievement-body">
        ${achievement.content.split('\n').slice(1).join('<br>')}
      </div>
      <button class="btn-primary" onclick="closeAchievementModal();${nextStage ? `navigateTo('course')` : ''}">
        ${nextStage ? '继续学习 →' : '太棒了！'}
      </button>
    </div>
  `;
  
  document.body.appendChild(modal);
  document.body.style.overflow = 'hidden';
  
  setTimeout(() => {
    modal.classList.add('show');
  }, 10);
}

function closeAchievementModal() {
  const modal = document.querySelector('.achievement-modal');
  if (modal) {
    modal.classList.remove('show');
    setTimeout(() => {
      modal.remove();
      document.body.style.overflow = '';
    }, 300);
  }
}

function updateProgress() {
  try {
    const done = JSON.parse(localStorage.getItem('done_lessons') || '[]');
    const total = 35;
    const percent = Math.min(100, Math.round((done.length / total) * 100));
    
    document.getElementById('progress-percent').textContent = percent + '%';
    document.getElementById('progress-fill').style.width = percent + '%';
    document.getElementById('stat-lessons').textContent = done.length;
    document.getElementById('stat-lessons-progress').style.width = percent + '%';
    document.getElementById('stat-lessons-text').textContent = `${done.length}/${total}`;
    
    const codeRuns = parseInt(localStorage.getItem('code_run_count') || '0');
    document.getElementById('stat-code').textContent = codeRuns;
    const codePercent = Math.min(100, Math.round((codeRuns / 100) * 100));
    document.getElementById('stat-code-progress').style.width = codePercent + '%';
    
    const learningTime = parseInt(localStorage.getItem('learning_time') || '0');
    document.getElementById('stat-time').textContent = learningTime + '分钟';
    const timePercent = Math.min(100, Math.round((learningTime / 60) * 100));
    document.getElementById('stat-time-progress').style.width = timePercent + '%';
    
    const streak = parseInt(localStorage.getItem('streak') || '0');
    document.getElementById('stat-streak').textContent = streak;
    const streakPercent = Math.min(100, Math.round((streak / 7) * 100));
    document.getElementById('stat-streak-progress').style.width = streakPercent + '%';
    
  } catch (e) {}
}

function updateTotalLessons() {
  let total = 0;
  courseData.stages.forEach(s => {
    total += s.lessons;
  });
  document.getElementById('total-lessons').textContent = total + '+';
}

function updateDailyTip() {
  const tips = courseData.dailyTips;
  const dayIndex = new Date().getDay() % tips.length;
  document.getElementById('daily-tip').textContent = tips[dayIndex];
}

function initSettings() {
  const apiProvider = document.getElementById('api-provider');
  const apiKey = document.getElementById('api-key');
  const apiUrl = document.getElementById('api-url');
  const apiModel = document.getElementById('api-model');
  const customUrlGroup = document.getElementById('custom-url-group');
  const providerWebsite = document.getElementById('provider-website');
  const providerWebsiteLink = document.getElementById('provider-website-link');
  
  function updateProviderInfo() {
    const providerId = apiProvider.value;
    const provider = LLMProviderRegistry.getProvider(providerId);
    
    if (provider) {
      apiModel.value = provider.defaultModel;
      apiModel.readOnly = true;
      apiModel.classList.add('readonly-input');
      
      if (provider.website) {
        providerWebsiteLink.href = provider.website;
        providerWebsiteLink.textContent = provider.website;
        providerWebsite.style.display = 'block';
      } else {
        providerWebsite.style.display = 'none';
      }
    } else if (providerId === 'custom') {
      apiModel.readOnly = false;
      apiModel.classList.remove('readonly-input');
      providerWebsite.style.display = 'none';
    }
    
    customUrlGroup.style.display = providerId === 'custom' ? 'block' : 'none';
  }
  
  try {
    const settings = JSON.parse(localStorage.getItem('ai_settings') || '{}');
    if (settings.provider) apiProvider.value = settings.provider;
    if (settings.apiKey) apiKey.value = settings.apiKey;
    if (settings.apiUrl) apiUrl.value = settings.apiUrl;
    if (settings.model) apiModel.value = settings.model;
    
    if (settings.provider === 'custom') {
      apiModel.readOnly = false;
      apiModel.classList.remove('readonly-input');
    } else {
      apiModel.readOnly = true;
      apiModel.classList.add('readonly-input');
    }
  } catch (e) {}
  
  updateProviderInfo();
  
  apiProvider.addEventListener('change', updateProviderInfo);
  
  document.getElementById('save-settings-btn').addEventListener('click', () => {
    const settings = {
      provider: apiProvider.value,
      apiKey: apiKey.value.trim(),
      apiUrl: apiUrl.value.trim(),
      model: apiModel.value.trim()
    };
    
    localStorage.setItem('ai_settings', JSON.stringify(settings));
    
    const status = document.getElementById('settings-status');
    status.textContent = '✅ 设置保存成功！';
    status.className = 'settings-status success';
    
    setTimeout(() => {
      status.style.display = 'none';
    }, 3000);
  });
  
  document.querySelectorAll('.theme-option').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.theme-option').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const theme = btn.dataset.theme;
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem('theme', theme);
    });
  });
  
  document.querySelectorAll('.font-size-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.font-size-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const size = btn.dataset.size;
      document.documentElement.setAttribute('data-fontsize', size);
      localStorage.setItem('fontsize', size);
    });
  });
  
  try {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      document.documentElement.setAttribute('data-theme', savedTheme);
      const btn = document.querySelector(`.theme-option[data-theme="${savedTheme}"]`);
      if (btn) {
        document.querySelectorAll('.theme-option').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      }
    }
    
    const savedFontSize = localStorage.getItem('fontsize');
    if (savedFontSize) {
      document.documentElement.setAttribute('data-fontsize', savedFontSize);
      const btn = document.querySelector(`.font-size-btn[data-size="${savedFontSize}"]`);
      if (btn) {
        document.querySelectorAll('.font-size-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      }
    }
  } catch (e) {}
  
  document.getElementById('export-data-btn').addEventListener('click', () => {
    const data = {
      done_lessons: localStorage.getItem('done_lessons') || '[]',
      code_run_count: localStorage.getItem('code_run_count') || '0',
      ai_settings: localStorage.getItem('ai_settings') || '{}',
      theme: localStorage.getItem('theme') || 'warm',
      fontsize: localStorage.getItem('fontsize') || 'medium',
      export_time: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'python-learning-data.json';
    a.click();
    URL.revokeObjectURL(url);
  });
  
  document.getElementById('reset-data-btn').addEventListener('click', () => {
    if (confirm('确定要重置所有学习数据吗？这个操作不可撤销哦~')) {
      localStorage.removeItem('done_lessons');
      localStorage.removeItem('code_run_count');
      localStorage.removeItem('ai_chat_history');
      updateProgress();
      alert('数据已重置~ 一切从新开始！🌱');
    }
  });
}

function initNavigation() {
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
      const page = item.dataset.page;
      if (page === 'assistant') {
        toggleAIDrawer();
      } else {
        navigateTo(page);
      }
    });
  });
  
  const aiQuickBtn = document.getElementById('ai-quick-btn');
  if (aiQuickBtn) {
    aiQuickBtn.addEventListener('click', (e) => {
      e.preventDefault();
      openAIDrawer();
    });
  }
  
  const aiFloatBtn = document.getElementById('ai-float-btn');
  if (aiFloatBtn) {
    aiFloatBtn.addEventListener('click', () => {
      openAIDrawer();
    });
  }
  
  const drawerClose = document.getElementById('ai-drawer-close');
  if (drawerClose) {
    drawerClose.addEventListener('click', () => {
      closeAIDrawer();
    });
  }
  
  const drawerOverlay = document.getElementById('ai-drawer-overlay');
  if (drawerOverlay) {
    drawerOverlay.addEventListener('click', () => {
      closeAIDrawer();
    });
  }

  const codeFloatBtn = document.getElementById('code-float-btn');
  if (codeFloatBtn) {
    codeFloatBtn.addEventListener('click', () => {
      openCodeFloatWindow();
    });
  }

  const codeFloatOverlay = document.getElementById('code-float-overlay');
  if (codeFloatOverlay) {
    codeFloatOverlay.addEventListener('click', () => {
      closeCodeFloatWindow();
    });
  }

  const codeFloatClose = document.querySelector('.code-float-close');
  if (codeFloatClose) {
    codeFloatClose.addEventListener('click', () => {
      closeCodeFloatWindow();
    });
  }

  const codeFloatMinimize = document.querySelector('.code-float-minimize');
  if (codeFloatMinimize) {
    codeFloatMinimize.addEventListener('click', () => {
      toggleCodeFloatMinimize();
    });
  }

  initCodeFloatDrag();
}

function openCodeFloatWindow() {
  const window = document.getElementById('code-float-window');
  const overlay = document.getElementById('code-float-overlay');
  if (window && overlay) {
    window.classList.remove('minimized');
    window.classList.add('open');
    overlay.classList.add('show');
  }
}

function closeCodeFloatWindow() {
  const window = document.getElementById('code-float-window');
  const overlay = document.getElementById('code-float-overlay');
  if (window && overlay) {
    window.classList.remove('open');
    window.classList.remove('minimized');
    overlay.classList.remove('show');
  }
}

function toggleCodeFloatMinimize() {
  const window = document.getElementById('code-float-window');
  if (window) {
    if (window.classList.contains('minimized')) {
      window.classList.remove('minimized');
      window.classList.add('open');
    } else {
      window.classList.add('minimized');
      window.classList.remove('open');
    }
  }
}

function initCodeFloatDrag() {
  const window = document.getElementById('code-float-window');
  const header = document.querySelector('.code-float-header');
  if (!window || !header) return;

  let isDragging = false;
  let isResizing = false;
  let startX, startY, startLeft, startTop, startWidth, startHeight;
  let resizeDirection = '';

  header.addEventListener('mousedown', (e) => {
    if (e.target.closest('.code-float-controls')) return;
    isDragging = true;
    startX = e.clientX;
    startY = e.clientY;
    startLeft = parseInt(window.style.left) || (window.offsetLeft + window.offsetWidth / 2);
    startTop = parseInt(window.style.top) || (window.offsetTop + window.offsetHeight / 2);
    window.style.cursor = 'grabbing';
    window.style.transform = 'none';
  });

  document.addEventListener('mousemove', (e) => {
    if (isDragging) {
      e.preventDefault();
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      window.style.left = (startLeft + dx) + 'px';
      window.style.top = (startTop + dy) + 'px';
    } else if (isResizing) {
      e.preventDefault();
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      
      if (resizeDirection.includes('e')) {
        const newWidth = Math.max(400, startWidth + dx);
        window.style.width = newWidth + 'px';
      }
      if (resizeDirection.includes('s')) {
        const newHeight = Math.max(350, startHeight + dy);
        window.style.height = newHeight + 'px';
      }
      if (resizeDirection.includes('w')) {
        const newWidth = Math.max(400, startWidth - dx);
        window.style.width = newWidth + 'px';
        window.style.left = (startLeft + dx) + 'px';
      }
      if (resizeDirection.includes('n')) {
        const newHeight = Math.max(350, startHeight - dy);
        window.style.height = newHeight + 'px';
        window.style.top = (startTop + dy) + 'px';
      }
    }
  });

  document.addEventListener('mouseup', () => {
    isDragging = false;
    isResizing = false;
    window.style.cursor = '';
  });

  const resizeHandles = ['se', 'sw', 'ne', 'nw', 's', 'e', 'n', 'w'];
  resizeHandles.forEach(dir => {
    const handle = document.createElement('div');
    handle.className = 'code-float-resize-handle code-float-resize-' + dir;
    handle.dataset.direction = dir;
    window.appendChild(handle);
    
    handle.addEventListener('mousedown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      isResizing = true;
      resizeDirection = dir;
      startX = e.clientX;
      startY = e.clientY;
      startWidth = window.offsetWidth;
      startHeight = window.offsetHeight;
      startLeft = parseInt(window.style.left) || window.offsetLeft;
      startTop = parseInt(window.style.top) || window.offsetTop;
      window.style.transform = 'none';
    });
  });
}

function openMobileSidebar() {
  const sidebar = document.getElementById('mobile-sidebar');
  const overlay = document.getElementById('mobile-sidebar-overlay');
  if (sidebar) sidebar.classList.add('open');
  if (overlay) overlay.classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeMobileSidebar() {
  const sidebar = document.getElementById('mobile-sidebar');
  const overlay = document.getElementById('mobile-sidebar-overlay');
  if (sidebar) sidebar.classList.remove('open');
  if (overlay) overlay.classList.remove('show');
  document.body.style.overflow = '';
}

const achievementsList = [
  { id: 'first_lesson', name: '初入编程', icon: '🌱', description: '完成你的第一节课', condition: 'lesson_count', target: 1 },
  { id: 'five_lessons', name: '渐入佳境', icon: '📚', description: '完成5节课', condition: 'lesson_count', target: 5 },
  { id: 'ten_lessons', name: '稳步前进', icon: '🚶', description: '完成10节课', condition: 'lesson_count', target: 10 },
  { id: 'twenty_lessons', name: '学有所成', icon: '🎓', description: '完成20节课', condition: 'lesson_count', target: 20 },
  { id: 'code_runner', name: '代码新手', icon: '💻', description: '运行10次代码', condition: 'code_runs', target: 10 },
  { id: 'code_master', name: '代码达人', icon: '🌟', description: '运行50次代码', condition: 'code_runs', target: 50 },
  { id: 'streak_3', name: '三天坚持', icon: '🔥', description: '连续学习3天', condition: 'streak', target: 3 },
  { id: 'streak_7', name: '一周达人', icon: '💪', description: '连续学习7天', condition: 'streak', target: 7 },
  { id: 'streak_14', name: '两周坚持', icon: '⭐', description: '连续学习14天', condition: 'streak', target: 14 },
  { id: 'first_chapter', name: '第一章完成', icon: '🎯', description: '完成第一章节', condition: 'chapter_count', target: 1 },
  { id: 'five_chapters', name: '章节过半', icon: '📖', description: '完成5个章节', condition: 'chapter_count', target: 5 },
  { id: 'all_chapters', name: '通关大师', icon: '🏆', description: '完成所有章节', condition: 'chapter_count', target: 15 }
];

function getAchievementProgress(achievement) {
  let current = 0;
  switch (achievement.condition) {
    case 'lesson_count':
      current = JSON.parse(localStorage.getItem('done_lessons') || '[]').length;
      break;
    case 'code_runs':
      current = parseInt(localStorage.getItem('code_run_count') || '0');
      break;
    case 'streak':
      current = getStreakCount();
      break;
    case 'chapter_count':
      current = getCompletedChapters();
      break;
  }
  return { current, target: achievement.target, percent: Math.min(100, Math.round((current / achievement.target) * 100)) };
}

function getCompletedChapters() {
  try {
    const done = JSON.parse(localStorage.getItem('done_lessons') || '[]');
    let completed = 0;
    courseData.stages.forEach(stage => {
      const allDone = stage.lessonsList.every(l => done.includes(l.id));
      if (allDone) completed++;
    });
    return completed;
  } catch (e) {
    return 0;
  }
}

function getStreakCount() {
  try {
    const history = JSON.parse(localStorage.getItem('learning_dates') || '[]');
    if (history.length === 0) return 0;
    
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    
    if (!history.includes(today) && !history.includes(yesterday)) {
      return 0;
    }
    
    let streak = 0;
    let checkDate = new Date();
    
    while (true) {
      const dateStr = checkDate.toISOString().split('T')[0];
      if (history.includes(dateStr)) {
        streak++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        break;
      }
    }
    
    return streak;
  } catch (e) {
    return 0;
  }
}

function recordLearningDate() {
  try {
    const today = new Date().toISOString().split('T')[0];
    const history = JSON.parse(localStorage.getItem('learning_dates') || '[]');
    if (!history.includes(today)) {
      history.push(today);
      localStorage.setItem('learning_dates', JSON.stringify(history));
    }
  } catch (e) {}
}

function renderAchievementsPage() {
  const grid = document.getElementById('achievements-grid');
  if (!grid) return;
  
  const unlockedIds = JSON.parse(localStorage.getItem('unlocked_achievements') || '[]');
  let unlockedCount = 0;
  
  let html = '';
  
  achievementsList.forEach(achievement => {
    const progress = getAchievementProgress(achievement);
    const isUnlocked = unlockedIds.includes(achievement.id);
    if (isUnlocked) unlockedCount++;
    
    html += `
      <div class="achievement-card ${isUnlocked ? 'unlocked' : 'locked'}" data-name="${achievement.name.toLowerCase()}" data-category="${isUnlocked ? 'unlocked' : 'locked'}">
        <div class="achievement-badge">${isUnlocked ? '🌟' : '🔒'}</div>
        <div class="achievement-icon">${achievement.icon}</div>
        <h3>${achievement.name}</h3>
        <p class="achievement-desc">${achievement.description}</p>
        ${!isUnlocked ? `
          <div class="achievement-progress">
            <div class="achievement-progress-fill" style="width:${progress.percent}%"></div>
          </div>
          <div class="achievement-progress-text">${progress.current}/${progress.target}</div>
        ` : `
          <div class="achievement-progress-text">已解锁 ✅</div>
        `}
      </div>
    `;
  });
  
  grid.innerHTML = html;
  
  document.getElementById('achievement-count').textContent = unlockedCount;
  document.getElementById('total-achievements').textContent = achievementsList.length;
  document.getElementById('achievement-percent').textContent = Math.round((unlockedCount / achievementsList.length) * 100) + '%';
  
  initAchievementsFilter();
}

function initAchievementsFilter() {
  const searchInput = document.getElementById('achievements-search');
  const filterBtns = document.querySelectorAll('.achievements-filter-btn');
  
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const keyword = searchInput.value.toLowerCase();
      filterAchievements(keyword, getActiveFilter());
    });
  }
  
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterAchievements(searchInput?.value.toLowerCase() || '', btn.dataset.filter);
    });
  });
}

function getActiveFilter() {
  const activeBtn = document.querySelector('.achievements-filter-btn.active');
  return activeBtn?.dataset.filter || 'all';
}

function filterAchievements(keyword, filter) {
  const cards = document.querySelectorAll('.achievement-card');
  
  cards.forEach(card => {
    const name = card.dataset.name || '';
    const category = card.dataset.category || '';
    
    const matchKeyword = !keyword || name.includes(keyword);
    const matchFilter = filter === 'all' || category === filter;
    
    card.style.display = (matchKeyword && matchFilter) ? '' : 'none';
  });
}

function checkAchievements() {
  const unlockedIds = JSON.parse(localStorage.getItem('unlocked_achievements') || '[]');
  let newUnlocked = [];
  
  achievementsList.forEach(achievement => {
    if (unlockedIds.includes(achievement.id)) return;
    
    const progress = getAchievementProgress(achievement);
    if (progress.current >= progress.target) {
      newUnlocked.push(achievement);
      unlockedIds.push(achievement.id);
    }
  });
  
  if (newUnlocked.length > 0) {
    localStorage.setItem('unlocked_achievements', JSON.stringify(unlockedIds));
    newUnlocked.forEach(achievement => {
      showAchievementNotification(achievement);
    });
  }
}

function showAchievementNotification(achievement) {
  const modal = document.createElement('div');
  modal.className = 'achievement-modal';
  modal.innerHTML = `
    <div class="achievement-overlay" onclick="closeAchievementModal()"></div>
    <div class="achievement-content">
      <div class="achievement-icon">${achievement.icon}</div>
      <h2>🎉 解锁成就：${achievement.name}</h2>
      <div class="achievement-body">
        <p>${achievement.description}</p>
        <p style="margin-top:16px;color:var(--primary);font-weight:600;">太棒了！你又向前迈进了一步！</p>
      </div>
      <button class="btn-primary" onclick="closeAchievementModal()">
        继续加油 →
      </button>
    </div>
  `;
  
  document.body.appendChild(modal);
  document.body.style.overflow = 'hidden';
  
  setTimeout(() => {
    modal.classList.add('show');
  }, 10);
}

function animateNumber(element, target, duration = 1000, suffix = '') {
  if (!element) return;
  
  const start = parseInt(element.textContent.replace(/[^0-9]/g, '')) || 0;
  const startTime = performance.now();
  
  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    const easeOut = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(start + (target - start) * easeOut);
    
    element.textContent = current + suffix;
    
    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }
  
  requestAnimationFrame(update);
}

function updateProgress() {
  try {
    const done = JSON.parse(localStorage.getItem('done_lessons') || '[]');
    
    let total = 0;
    courseData.stages.forEach(s => {
      if (s.lessonsList) {
        total += s.lessonsList.length;
      } else {
        total += s.lessons || 0;
      }
    });
    
    const percent = total > 0 ? Math.min(100, Math.round((done.length / total) * 100)) : 0;
    
    document.getElementById('progress-percent').textContent = percent + '%';
    document.getElementById('progress-fill').style.width = percent + '%';
    
    const ring = document.getElementById('course-progress-ring');
    const ringValue = document.getElementById('course-progress-value');
    if (ring) {
      const circumference = 2 * Math.PI * 36;
      const offset = circumference - (percent / 100) * circumference;
      ring.style.strokeDashoffset = offset;
    }
    if (ringValue) {
      ringValue.textContent = percent + '%';
    }
    
    animateNumber(document.getElementById('stat-lessons'), done.length);
    
    const mobilePercentEl = document.getElementById('mobile-progress-percent');
    const mobileFillEl = document.getElementById('mobile-progress-fill');
    if (mobilePercentEl) mobilePercentEl.textContent = percent + '%';
    if (mobileFillEl) mobileFillEl.style.width = percent + '%';
    
    const codeRuns = parseInt(localStorage.getItem('code_run_count') || '0');
    animateNumber(document.getElementById('stat-code'), codeRuns);
    
    const streak = getStreakCount();
    const streakEl = document.getElementById('stat-streak');
    if (streakEl) animateNumber(streakEl, streak);
    
    const streakOverviewEl = document.getElementById('learning-streak');
    if (streakOverviewEl) streakOverviewEl.textContent = streak + '天';
    
    const learningTime = parseInt(localStorage.getItem('learning_time') || '0');
    const timeEl = document.getElementById('stat-time');
    if (timeEl) {
      if (learningTime < 60) {
        animateNumber(timeEl, learningTime, 1000, '分钟');
      } else {
        const hours = Math.floor(learningTime / 60);
        const mins = learningTime % 60;
        timeEl.textContent = hours + '小时' + (mins > 0 ? mins + '分' : '');
      }
    }
    
    const todayTimeEl = document.getElementById('today-learning-time');
    if (todayTimeEl) {
      todayTimeEl.textContent = learningTime % 60 > 0 ? (learningTime % 60) + '分钟' : '0分钟';
    }
    
    const codeRunOverviewEl = document.getElementById('code-run-count');
    if (codeRunOverviewEl) codeRunOverviewEl.textContent = codeRuns + '次';
    
  } catch (e) {}
}

const categoryData = {
  beginner: [1, 2, 3, 4],
  intermediate: [5, 6, 7, 8, 9],
  advanced: [10, 11, 12, 13, 14, 15]
};

function renderCategoryCards(category = 'all') {
  const grid = document.getElementById('category-grid');
  if (!grid) return;

  let stagesToShow = [];
  if (category === 'all') {
    stagesToShow = courseData.stages;
  } else if (categoryData[category]) {
    stagesToShow = courseData.stages.filter(s => categoryData[category].includes(s.id));
  }

  const done = JSON.parse(localStorage.getItem('done_lessons') || '[]');

  grid.innerHTML = stagesToShow.map(stage => {
    const totalLessons = stage.lessonsList ? stage.lessonsList.length : stage.lessons;
    const completedLessons = stage.lessonsList
      ? stage.lessonsList.filter(l => done.includes(l.id)).length
      : 0;
    const percent = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

    return `
      <div class="category-card" onclick="navigateTo('course')">
        <div class="category-card-header">
          <div class="category-card-icon">${stage.icon || '📚'}</div>
          <div>
            <div class="category-card-title">${stage.title.replace(/第\d+章：/, '')}</div>
          </div>
        </div>
        <div class="category-card-subtitle">${stage.subtitle}</div>
        <div class="category-card-footer">
          <span>${stage.duration}</span>
          <div class="category-card-progress">
            <span>${percent}%</span>
            <div class="category-card-progress-bar">
              <div class="category-card-progress-fill" style="width: ${percent}%"></div>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function initCategoryTabs() {
  const tabs = document.querySelectorAll('.category-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderCategoryCards(tab.dataset.category);
    });
  });
}

let learningStartTime = Date.now();

function startLearningSession() {
  learningStartTime = Date.now();
  recordLearningDate();
}

function endLearningSession() {
  try {
    const sessionTime = Math.floor((Date.now() - learningStartTime) / 60000);
    if (sessionTime > 0) {
      const totalTime = parseInt(localStorage.getItem('learning_time') || '0') + sessionTime;
      localStorage.setItem('learning_time', totalTime.toString());
    }
  } catch (e) {}
}

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initSettings();
  CodeEditor.init();
  CodeFloatEditor.init();
  AIAssistant.init();
  if (typeof AIDrawer !== 'undefined') {
    AIDrawer.init();
  }
  updateProgress();
  updateDailyTip();
  
  initCategoryTabs();
  renderCategoryCards();
  
  // 练习题和成就中心已直接写在HTML中，无需动态添加

  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
      openMobileSidebar();
    });
  }
  
  const mobileSidebarClose = document.getElementById('mobile-sidebar-close');
  if (mobileSidebarClose) {
    mobileSidebarClose.addEventListener('click', () => {
      closeMobileSidebar();
    });
  }
  
  const mobileSidebarOverlay = document.getElementById('mobile-sidebar-overlay');
  if (mobileSidebarOverlay) {
    mobileSidebarOverlay.addEventListener('click', () => {
      closeMobileSidebar();
    });
  }
  
  document.querySelectorAll('.mobile-sidebar .nav-item').forEach(item => {
    item.addEventListener('click', () => {
      const page = item.dataset.page;
      closeMobileSidebar();
      if (page === 'assistant') {
        toggleAIDrawer();
      } else {
        navigateTo(page);
      }
    });
  });
  
  startLearningSession();
  
  window.addEventListener('beforeunload', () => {
    endLearningSession();
  });
  
  initShadcnInteractions();
  
  initOnboarding();
});

let currentOnboardingSlide = 1;
const totalSlides = 4;

function initOnboarding() {
  console.log('initOnboarding called');
  const hasSeenOnboarding = localStorage.getItem('has_seen_onboarding');
  console.log('hasSeenOnboarding:', hasSeenOnboarding);
  
  const overlay = document.getElementById('onboarding-overlay');
  console.log('overlay element:', overlay);
  if (overlay) {
    overlay.style.display = hasSeenOnboarding ? 'none' : 'flex';
    overlay.setAttribute('aria-hidden', hasSeenOnboarding ? 'true' : 'false');
    if (!hasSeenOnboarding) {
      document.body.style.overflow = 'hidden';
      currentOnboardingSlide = 1;
      updateOnboardingProgress();
    }
  }
  
  const skipBtn = document.getElementById('onboarding-skip');
  const prevBtn = document.getElementById('onboarding-prev');
  const nextBtn = document.getElementById('onboarding-next');
  const runBtn = document.getElementById('onboarding-run-btn');
  const codeInput = document.getElementById('onboarding-code-input');
  
  console.log('skipBtn:', skipBtn);
  console.log('prevBtn:', prevBtn);
  console.log('nextBtn:', nextBtn);
  
  if (skipBtn) {
    skipBtn.addEventListener('click', hideOnboarding);
  }
  
  if (prevBtn) {
    prevBtn.addEventListener('click', prevOnboardingSlide);
  }
  
  if (nextBtn) {
    nextBtn.addEventListener('click', function() {
      console.log('next button clicked!');
      nextOnboardingSlide();
    });
  }
  
  if (runBtn) {
    runBtn.addEventListener('click', runOnboardingCode);
  }
  
  if (codeInput) {
    codeInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        runOnboardingCode();
      }
    });
  }
  
  document.addEventListener('keydown', (e) => {
    const overlayEl = document.getElementById('onboarding-overlay');
    if (overlayEl && overlayEl.style.display === 'flex') {
      if (e.key === 'ArrowRight') {
        nextOnboardingSlide();
      } else if (e.key === 'ArrowLeft') {
        prevOnboardingSlide();
      } else if (e.key === 'Escape') {
        hideOnboarding();
      }
    }
  });
}

function showOnboarding() {
  const overlay = document.getElementById('onboarding-overlay');
  if (overlay) {
    overlay.style.display = 'flex';
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    currentOnboardingSlide = 1;
    updateOnboardingProgress();
  }
}

function hideOnboarding() {
  const overlay = document.getElementById('onboarding-overlay');
  if (overlay) {
    overlay.style.display = 'none';
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  localStorage.setItem('has_seen_onboarding', 'true');
}

function nextOnboardingSlide() {
  if (currentOnboardingSlide < totalSlides) {
    currentOnboardingSlide++;
    updateOnboardingSlide();
  } else {
    hideOnboarding();
  }
}

function prevOnboardingSlide() {
  if (currentOnboardingSlide > 1) {
    currentOnboardingSlide--;
    updateOnboardingSlide();
  }
}

function updateOnboardingSlide() {
  const slides = document.querySelectorAll('.onboarding-slide');
  slides.forEach((slide, index) => {
    if (index + 1 === currentOnboardingSlide) {
      slide.classList.add('active');
    } else {
      slide.classList.remove('active');
    }
  });
  
  updateOnboardingProgress();
  
  const prevBtn = document.getElementById('onboarding-prev');
  const nextBtn = document.getElementById('onboarding-next');
  
  if (prevBtn) {
    prevBtn.style.display = currentOnboardingSlide > 1 ? 'block' : 'none';
  }
  
  if (nextBtn) {
    nextBtn.textContent = currentOnboardingSlide === totalSlides ? '开始学习' : '下一步';
  }
}

function updateOnboardingProgress() {
  for (let i = 1; i <= totalSlides; i++) {
    const dot = document.getElementById('progress-dot-' + i);
    if (dot) {
      dot.classList.remove('active', 'completed');
      if (i < currentOnboardingSlide) {
        dot.classList.add('completed');
      } else if (i === currentOnboardingSlide) {
        dot.classList.add('active');
      }
    }
  }
}

function runOnboardingCode() {
  const input = document.getElementById('onboarding-code-input');
  const output = document.getElementById('onboarding-output');
  
  if (!input || !output) return;
  
  const code = input.value.trim();
  if (!code) {
    output.textContent = '请先输入代码哦~';
    output.style.color = '#f59e0b';
    return;
  }
  
  output.textContent = '⏳ 运行中...';
  output.style.color = '#6b7280';
  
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
      const result = outputLines.join('').trim();
      if (result) {
        output.textContent = result;
      } else {
        output.textContent = '代码运行成功！';
      }
      output.style.color = '#98c379';
      
      const terminal = document.getElementById('onboarding-terminal');
      if (terminal) {
        terminal.classList.add('success-flash');
        setTimeout(() => {
          terminal.classList.remove('success-flash');
        }, 300);
      }
      
      showCelebration();
    },
    function(err) {
      output.textContent = '❌ ' + err.toString();
      output.style.color = '#ef4444';
    }
  );
}

function showCelebration() {
  const container = document.createElement('div');
  container.className = 'confetti-container';
  
  for (let i = 0; i < 18; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    container.appendChild(piece);
  }
  
  document.body.appendChild(container);
  
  setTimeout(() => {
    container.remove();
  }, 3000);
}

function showToast(message, type = 'success') {
  const existingToast = document.querySelector('.scroll-toast');
  if (existingToast) {
    existingToast.remove();
  }
  
  const icons = {
    success: '✅',
    warning: '⚠️',
    info: 'ℹ️',
    error: '❌'
  };
  
  const toast = document.createElement('div');
  toast.className = `scroll-toast ${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${icons[type] || icons.success}</span>
    <span class="toast-message">${message}</span>
  `;
  
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3000);
}

function addButtonPressEffect() {
  const buttons = document.querySelectorAll('button');
  buttons.forEach(btn => {
    btn.addEventListener('mousedown', () => {
      btn.classList.add('btn-pressed');
    });
    btn.addEventListener('mouseup', () => {
      btn.classList.remove('btn-pressed');
    });
    btn.addEventListener('mouseleave', () => {
      btn.classList.remove('btn-pressed');
    });
    btn.addEventListener('touchstart', () => {
      btn.classList.add('btn-pressed');
    });
    btn.addEventListener('touchend', () => {
      btn.classList.remove('btn-pressed');
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  addButtonPressEffect();
  initSmartRecommend();
  initKeyboardShortcuts();
});

function initKeyboardShortcuts() {
  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
      return;
    }
    
    const ctrl = e.ctrlKey || e.metaKey;
    
    if (ctrl && e.key === 'Enter') {
      e.preventDefault();
      const runBtn = document.getElementById('run-code-btn') || document.getElementById('code-float-run-btn');
      if (runBtn) runBtn.click();
    }
    
    if (ctrl && e.key === 'r') {
      e.preventDefault();
      const runBtn = document.getElementById('run-code-btn') || document.getElementById('code-float-run-btn');
      if (runBtn) runBtn.click();
    }
    
    if (e.key === 'Escape') {
      const drawer = document.getElementById('ai-drawer');
      const codeWindow = document.getElementById('code-float-window');
      const onboarding = document.getElementById('onboarding-overlay');
      
      if (drawer && drawer.classList.contains('show')) {
        closeAIDrawer();
      } else if (codeWindow && codeWindow.classList.contains('open')) {
        closeCodeFloatWindow();
      } else if (onboarding && onboarding.style.display !== 'none') {
        hideOnboarding();
      }
    }
    
    if (ctrl && e.key === 'k') {
      e.preventDefault();
      openAIDrawer();
    }
    
    if (ctrl && e.key === 'b') {
      e.preventDefault();
      navigateTo('course');
    }
    
    if (ctrl && e.key === 'h') {
      e.preventDefault();
      navigateTo('home');
    }
    
    if (ctrl && e.key === 'p') {
      e.preventDefault();
      navigateTo('practice');
    }
  });
  
  const shortcutsInfo = document.createElement('div');
  shortcutsInfo.className = 'shortcuts-info';
  shortcutsInfo.innerHTML = `
    <div class="shortcuts-header">
      <span>⌨️ 快捷键</span>
      <button class="shortcuts-close">✕</button>
    </div>
    <div class="shortcuts-list">
      <div class="shortcut-item">
        <span class="shortcut-key">Ctrl + Enter</span>
        <span class="shortcut-action">运行代码</span>
      </div>
      <div class="shortcut-item">
        <span class="shortcut-key">Ctrl + R</span>
        <span class="shortcut-action">运行代码</span>
      </div>
      <div class="shortcut-item">
        <span class="shortcut-key">Ctrl + K</span>
        <span class="shortcut-action">打开 AI 助教</span>
      </div>
      <div class="shortcut-item">
        <span class="shortcut-key">Ctrl + H</span>
        <span class="shortcut-action">返回首页</span>
      </div>
      <div class="shortcut-item">
        <span class="shortcut-key">Ctrl + B</span>
        <span class="shortcut-action">学习路径</span>
      </div>
      <div class="shortcut-item">
        <span class="shortcut-key">Ctrl + P</span>
        <span class="shortcut-action">代码练习</span>
      </div>
      <div class="shortcut-item">
        <span class="shortcut-key">Esc</span>
        <span class="shortcut-action">关闭弹窗</span>
      </div>
    </div>
  `;
  document.body.appendChild(shortcutsInfo);
  
  document.addEventListener('keydown', (e) => {
    if (e.key === '?' && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      shortcutsInfo.classList.toggle('show');
    }
  });
  
  shortcutsInfo.querySelector('.shortcuts-close').addEventListener('click', () => {
    shortcutsInfo.classList.remove('show');
  });
  
  shortcutsInfo.addEventListener('click', (e) => {
    if (e.target === shortcutsInfo) {
      shortcutsInfo.classList.remove('show');
    }
  });
}

function initSmartRecommend() {
  setTimeout(() => {
    updateRecommendations();
  }, 500);
}

function updateRecommendations() {
  const done = JSON.parse(localStorage.getItem('done_lessons') || '[]');
  const codeRuns = parseInt(localStorage.getItem('code_run_count') || '0');
  
  let recommendation = {
    icon: '📚',
    title: '开始你的 Python 学习之旅',
    desc: '从零基础开始，掌握编程的基础知识',
    tags: ['入门', '基础语法', '变量'],
    action: 'course'
  };
  
  if (done.length === 0) {
    recommendation = {
      icon: '🌱',
      title: '第一章：Python 入门介绍',
      desc: '了解什么是 Python，为什么要学习它',
      tags: ['入门', '介绍', '安装'],
      action: 'course'
    };
  } else if (done.length < 5) {
    recommendation = {
      icon: '📝',
      title: '变量与数据类型',
      desc: '学习如何在 Python 中存储和操作数据',
      tags: ['基础', '变量', '数据类型'],
      action: 'course'
    };
  } else if (done.length < 10) {
    recommendation = {
      icon: '🔀',
      title: '条件判断与循环',
      desc: '让程序根据条件做出不同的选择',
      tags: ['逻辑', 'if语句', '循环'],
      action: 'course'
    };
  } else if (done.length < 20) {
    recommendation = {
      icon: '📋',
      title: '列表与字典',
      desc: '学习 Python 中最常用的数据结构',
      tags: ['数据结构', '列表', '字典'],
      action: 'course'
    };
  } else {
    recommendation = {
      icon: '🎯',
      title: '函数与模块',
      desc: '组织代码，让程序更高效、更可维护',
      tags: ['进阶', '函数', '模块'],
      action: 'course'
    };
  }
  
  if (codeRuns === 0) {
    recommendation = {
      icon: '💻',
      title: '动手写第一行代码',
      desc: '实践是最好的学习方式，来写点代码吧！',
      tags: ['实践', '代码练习', '即时反馈'],
      action: 'practice'
    };
  }
  
  if (done.length > 0 && codeRuns < done.length * 2) {
    recommendation = {
      icon: '⚡',
      title: '强化练习：巩固已学知识',
      desc: '代码练习次数偏少，建议多动手实践',
      tags: ['练习', '巩固', '实践'],
      action: 'practice'
    };
  }
  
  renderRecommendation(recommendation);
}

function renderRecommendation(data) {
  const iconEl = document.querySelector('.recommend-icon');
  const titleEl = document.getElementById('recommend-title');
  const descEl = document.getElementById('recommend-desc');
  const tagsEl = document.getElementById('recommend-tags');
  const btnEl = document.getElementById('recommend-btn');
  
  if (iconEl) iconEl.textContent = data.icon;
  if (titleEl) titleEl.textContent = data.title;
  if (descEl) descEl.textContent = data.desc;
  
  if (tagsEl) {
    tagsEl.innerHTML = data.tags.map(tag => 
      `<span class="recommend-tag">${tag}</span>`
    ).join('');
  }
  
  if (btnEl) {
    btnEl.onclick = () => {
      if (data.action === 'practice') {
        navigateTo('practice');
      } else {
        navigateTo('course');
      }
    };
  }
}

function runCheckpointCode(lessonId) {
  const codeInput = document.getElementById('checkpoint-code-' + lessonId);
  const outputDiv = document.getElementById('checkpoint-output-' + lessonId);
  if (!codeInput || !outputDiv) return;
  
  const code = codeInput.value;
  if (!code.trim()) {
    outputDiv.textContent = '💡 请输入代码后再运行';
    return;
  }
  
  outputDiv.textContent = '⏳ 运行中...';
  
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
        outputDiv.textContent = '✅ ' + output;
      } else {
        outputDiv.textContent = '✅ 代码运行成功！（没有输出内容）';
      }
      const codeRuns = parseInt(localStorage.getItem('code_run_count') || '0');
      localStorage.setItem('code_run_count', (codeRuns + 1).toString());
      updateProgress();
    },
    function(err) {
      outputDiv.textContent = '❌ 出错了：\n' + err.toString();
    }
  );
}

function clearCheckpointCode(lessonId) {
  const codeInput = document.getElementById('checkpoint-code-' + lessonId);
  const outputDiv = document.getElementById('checkpoint-output-' + lessonId);
  if (codeInput) codeInput.value = '';
  if (outputDiv) outputDiv.textContent = '';
}

function scrollToTop() {
  setTimeout(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const pageContainer = document.querySelector('.page-container');
    if (pageContainer) {
      pageContainer.scrollTop = 0;
    }
    const mainContent = document.querySelector('.main-content');
    if (mainContent) {
      mainContent.scrollTop = 0;
    }
  }, 100);
}
