const LLMCoreProviders = {
  openai: {
    id: 'openai',
    name: 'OpenAI',
    website: 'https://platform.openai.com',
    endpoint: 'https://api.openai.com/v1/chat/completions',
    defaultModel: 'gpt-3.5-turbo',
    maxTokens: 4096,
    supportsStreaming: true,
    authType: 'bearer',
    authHeader: 'Authorization',
    responsePath: 'choices[0].message.content',
    streamPath: 'choices[0].delta.content',
    errorPath: 'error.message',
    errorCodePath: 'error.code'
  },
  
  deepseek: {
    id: 'deepseek',
    name: 'DeepSeek',
    website: 'https://platform.deepseek.com',
    endpoint: 'https://api.deepseek.com/chat/completions',
    defaultModel: 'deepseek-chat',
    maxTokens: 4096,
    supportsStreaming: true,
    authType: 'bearer',
    authHeader: 'Authorization',
    responsePath: 'choices[0].message.content',
    streamPath: 'choices[0].delta.content',
    errorPath: 'error.message',
    errorCodePath: 'error.code'
  },
  
  dashscope: {
    id: 'dashscope',
    name: '阿里云通义千问',
    website: 'https://dashscope.console.aliyun.com',
    endpoint: 'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions',
    defaultModel: 'qwen-turbo',
    maxTokens: 4096,
    supportsStreaming: true,
    authType: 'bearer',
    authHeader: 'Authorization',
    responsePath: 'choices[0].message.content',
    streamPath: 'choices[0].delta.content',
    errorPath: 'error.message',
    errorCodePath: 'error.code'
  },
  
  moonshot: {
    id: 'moonshot',
    name: 'Moonshot（Kimi）',
    website: 'https://platform.moonshot.cn',
    endpoint: 'https://api.moonshot.cn/v1/chat/completions',
    defaultModel: 'moonshot-v1-8k',
    maxTokens: 8192,
    supportsStreaming: true,
    authType: 'bearer',
    authHeader: 'Authorization',
    responsePath: 'choices[0].message.content',
    streamPath: 'choices[0].delta.content',
    errorPath: 'error.message',
    errorCodePath: 'error.code'
  },
  
  zhipu: {
    id: 'zhipu',
    name: '智谱AI（GLM）',
    website: 'https://open.bigmodel.cn',
    endpoint: 'https://open.bigmodel.cn/api/paas/v4/chat/completions',
    defaultModel: 'glm-4',
    maxTokens: 8192,
    supportsStreaming: true,
    authType: 'bearer',
    authHeader: 'Authorization',
    responsePath: 'choices[0].message.content',
    streamPath: 'choices[0].delta.content',
    errorPath: 'error.message',
    errorCodePath: 'error.code'
  },
  
  baichuan: {
    id: 'baichuan',
    name: '百川智能',
    website: 'https://platform.baichuan-ai.com',
    endpoint: 'https://api.baichuan-ai.com/v1/chat/completions',
    defaultModel: 'Baichuan4',
    maxTokens: 8192,
    supportsStreaming: true,
    authType: 'bearer',
    authHeader: 'Authorization',
    responsePath: 'choices[0].message.content',
    streamPath: 'choices[0].delta.content',
    errorPath: 'error.message',
    errorCodePath: 'error.code'
  },
  
  minimax: {
    id: 'minimax',
    name: 'MiniMax',
    website: 'https://api.minimax.chat',
    endpoint: 'https://api.minimax.chat/v1/text/chatcompletion',
    defaultModel: 'abab5.5-chat',
    maxTokens: 8192,
    supportsStreaming: true,
    authType: 'bearer',
    authHeader: 'Authorization',
    responsePath: 'choices[0].message.content',
    streamPath: 'choices[0].delta.content',
    errorPath: 'error.message',
    errorCodePath: 'error.code'
  },
  
  siliconflow: {
    id: 'siliconflow',
    name: 'SiliconFlow',
    website: 'https://siliconflow.cn',
    endpoint: 'https://api.siliconflow.cn/v1/chat/completions',
    defaultModel: 'Qwen/Qwen2-7B-Instruct',
    maxTokens: 4096,
    supportsStreaming: true,
    authType: 'bearer',
    authHeader: 'Authorization',
    responsePath: 'choices[0].message.content',
    streamPath: 'choices[0].delta.content',
    errorPath: 'error.message',
    errorCodePath: 'error.code'
  }
};

const LLMProviderRegistry = {
  providers: LLMCoreProviders,
  
  getProvider(providerId) {
    return this.providers[providerId] || null;
  },
  
  getAllProviders() {
    return Object.values(this.providers);
  },
  
  getDefaultProvider() {
    return this.providers['openai'];
  },
  
  getProviderOptions() {
    return Object.values(this.providers).map(p => ({
      value: p.id,
      label: p.name,
      defaultModel: p.defaultModel
    }));
  },
  
  hasProvider(providerId) {
    return !!this.providers[providerId];
  },
  
  addProvider(providerConfig) {
    if (providerConfig.id && !this.providers[providerConfig.id]) {
      this.providers[providerConfig.id] = {
        ...providerConfig,
        supportsStreaming: providerConfig.supportsStreaming !== false,
        authType: providerConfig.authType || 'bearer',
        authHeader: providerConfig.authHeader || 'Authorization',
        maxTokens: providerConfig.maxTokens || 4096
      };
      return true;
    }
    return false;
  },
  
  removeProvider(providerId) {
    if (this.providers[providerId]) {
      delete this.providers[providerId];
      return true;
    }
    return false;
  }
};