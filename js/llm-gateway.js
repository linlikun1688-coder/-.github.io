const LLMGatewayErrorCodes = {
  AUTH_FAILED: 'LLM_AUTH_FAILED',
  RATE_LIMIT: 'LLM_RATE_LIMIT',
  QUOTA_EXCEEDED: 'LLM_QUOTA_EXCEEDED',
  MODEL_OVERLOADED: 'LLM_MODEL_OVERLOADED',
  CONTEXT_TOO_LONG: 'LLM_CONTEXT_TOO_LONG',
  MODEL_NOT_FOUND: 'LLM_MODEL_NOT_FOUND',
  INVALID_REQUEST: 'LLM_INVALID_REQUEST',
  NETWORK_ERROR: 'LLM_NETWORK_ERROR',
  TIMEOUT: 'LLM_TIMEOUT',
  UNKNOWN_ERROR: 'LLM_UNKNOWN_ERROR'
};

const LLMGatewayErrorMessages = {
  [LLMGatewayErrorCodes.AUTH_FAILED]: 'API密钥无效或已过期，请检查配置',
  [LLMGatewayErrorCodes.RATE_LIMIT]: '请求过于频繁，请稍后再试',
  [LLMGatewayErrorCodes.QUOTA_EXCEEDED]: 'API调用额度已用完，请充值或升级账户',
  [LLMGatewayErrorCodes.MODEL_OVERLOADED]: '模型服务暂时繁忙，请稍后重试',
  [LLMGatewayErrorCodes.CONTEXT_TOO_LONG]: '对话上下文过长，请缩短对话历史',
  [LLMGatewayErrorCodes.MODEL_NOT_FOUND]: '指定的模型不存在，请检查模型名称',
  [LLMGatewayErrorCodes.INVALID_REQUEST]: '请求参数格式错误，请检查配置',
  [LLMGatewayErrorCodes.NETWORK_ERROR]: '网络连接失败，请检查网络',
  [LLMGatewayErrorCodes.TIMEOUT]: '请求超时，请重试或增加超时时间',
  [LLMGatewayErrorCodes.UNKNOWN_ERROR]: '发生未知错误，请联系技术支持'
};

const LLMGatewayErrorMappings = {
  openai: {
    'invalid_api_key': LLMGatewayErrorCodes.AUTH_FAILED,
    'rate_limit_exceeded': LLMGatewayErrorCodes.RATE_LIMIT,
    'quota_exceeded': LLMGatewayErrorCodes.QUOTA_EXCEEDED,
    'context_length_exceeded': LLMGatewayErrorCodes.CONTEXT_TOO_LONG,
    'model_not_found': LLMGatewayErrorCodes.MODEL_NOT_FOUND,
    'invalid_request': LLMGatewayErrorCodes.INVALID_REQUEST
  },
  deepseek: {
    'Unauthorized': LLMGatewayErrorCodes.AUTH_FAILED,
    'TooManyRequests': LLMGatewayErrorCodes.RATE_LIMIT,
    'ModelNotFound': LLMGatewayErrorCodes.MODEL_NOT_FOUND,
    'InvalidRequest': LLMGatewayErrorCodes.INVALID_REQUEST
  },
  dashscope: {
    'InvalidApiKey': LLMGatewayErrorCodes.AUTH_FAILED,
    'RateLimit': LLMGatewayErrorCodes.RATE_LIMIT,
    'QuotaExceeded': LLMGatewayErrorCodes.QUOTA_EXCEEDED,
    'ContextLengthExceeded': LLMGatewayErrorCodes.CONTEXT_TOO_LONG,
    'ModelNotFound': LLMGatewayErrorCodes.MODEL_NOT_FOUND
  },
  moonshot: {
    'invalid_api_key': LLMGatewayErrorCodes.AUTH_FAILED,
    'rate_limit_exceeded': LLMGatewayErrorCodes.RATE_LIMIT,
    'quota_exceeded': LLMGatewayErrorCodes.QUOTA_EXCEEDED,
    'context_length_exceeded': LLMGatewayErrorCodes.CONTEXT_TOO_LONG,
    'model_not_found': LLMGatewayErrorCodes.MODEL_NOT_FOUND
  },
  zhipu: {
    'E000001': LLMGatewayErrorCodes.AUTH_FAILED,
    'E000002': LLMGatewayErrorCodes.RATE_LIMIT,
    'E000003': LLMGatewayErrorCodes.QUOTA_EXCEEDED,
    'E000004': LLMGatewayErrorCodes.CONTEXT_TOO_LONG,
    'E000005': LLMGatewayErrorCodes.MODEL_NOT_FOUND,
    'E000006': LLMGatewayErrorCodes.INVALID_REQUEST
  },
  baichuan: {
    'Unauthorized': LLMGatewayErrorCodes.AUTH_FAILED,
    'TooManyRequests': LLMGatewayErrorCodes.RATE_LIMIT,
    'ModelNotFound': LLMGatewayErrorCodes.MODEL_NOT_FOUND
  },
  minimax: {
    'Unauthorized': LLMGatewayErrorCodes.AUTH_FAILED,
    'TooManyRequests': LLMGatewayErrorCodes.RATE_LIMIT,
    'ModelNotFound': LLMGatewayErrorCodes.MODEL_NOT_FOUND
  },
  siliconflow: {
    'invalid_api_key': LLMGatewayErrorCodes.AUTH_FAILED,
    'rate_limit_exceeded': LLMGatewayErrorCodes.RATE_LIMIT,
    'model_not_found': LLMGatewayErrorCodes.MODEL_NOT_FOUND
  }
};

const RETRYABLE_ERRORS = [
  LLMGatewayErrorCodes.RATE_LIMIT,
  LLMGatewayErrorCodes.MODEL_OVERLOADED,
  LLMGatewayErrorCodes.NETWORK_ERROR
];

const LLMGateway = {
  createChatCompletion: async function(params) {
    const { provider: providerId, apiKey, messages, model, temperature = 0.7, maxTokens = 1500, stream = false, timeout = 30000, maxRetries = 3 } = params;
    
    return this.createChatCompletionWithRetry({
      provider: providerId,
      apiKey,
      messages,
      model,
      temperature,
      maxTokens,
      stream,
      timeout
    }, maxRetries);
  },
  
  createChatCompletionWithRetry: async function(params, maxRetries = 3) {
    let lastError;
    
    for (let i = 0; i < maxRetries; i++) {
      try {
        return await this.executeChatCompletion(params);
      } catch (error) {
        lastError = error;
        
        if (!RETRYABLE_ERRORS.includes(error.code)) {
          throw error;
        }
        
        if (i < maxRetries - 1) {
          const delay = Math.pow(2, i) * 1000;
          await new Promise(resolve => setTimeout(resolve, delay));
        }
      }
    }
    
    throw lastError;
  },
  
  executeChatCompletion: async function(params) {
    const { provider: providerId, apiKey, messages, model, temperature = 0.7, maxTokens = 1500, stream = false, timeout = 30000 } = params;
    
    const provider = LLMProviderRegistry.getProvider(providerId);
    if (!provider) {
      throw this.createError(LLMGatewayErrorCodes.INVALID_REQUEST, `未知的提供商: ${providerId}`);
    }
    
    this.validateRequest(params);
    
    const controller = new AbortController();
    const timeoutId = setTimeout(() => {
      controller.abort();
    }, timeout);
    
    try {
      const headers = {
        'Content-Type': 'application/json'
      };
      
      if (provider.authType === 'bearer' && apiKey) {
        headers[provider.authHeader] = `Bearer ${apiKey}`;
      } else if (provider.authType === 'api-key' && apiKey) {
        headers[provider.authHeader] = apiKey;
      }
      
      const body = JSON.stringify({
        model: model || provider.defaultModel,
        messages: messages,
        temperature: temperature,
        max_tokens: maxTokens,
        stream: stream
      });
      
      const response = await fetch(provider.endpoint, {
        method: 'POST',
        headers: headers,
        body: body,
        signal: controller.signal
      });
      
      clearTimeout(timeoutId);
      
      if (!response.ok) {
        throw await this.handleHTTPError(providerId, response);
      }
      
      if (stream) {
        return response.body;
      }
      
      const data = await response.json();
      return this.normalizeResponse(data, provider);
      
    } catch (error) {
      clearTimeout(timeoutId);
      
      if (error.name === 'AbortError') {
        throw this.createError(LLMGatewayErrorCodes.TIMEOUT, '请求超时');
      }
      
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        throw this.createError(LLMGatewayErrorCodes.NETWORK_ERROR, '网络连接失败');
      }
      
      throw error;
    }
  },
  
  streamChatCompletion: async function(params) {
    const { provider: providerId, apiKey, messages, model, temperature = 0.7, maxTokens = 1500, timeout = 30000, onStream } = params;
    
    const provider = LLMProviderRegistry.getProvider(providerId);
    if (!provider) {
      throw this.createError(LLMGatewayErrorCodes.INVALID_REQUEST, `未知的提供商: ${providerId}`);
    }
    
    this.validateRequest(params);
    
    const controller = new AbortController();
    const timeoutId = setTimeout(() => {
      controller.abort();
    }, timeout);
    
    try {
      const headers = {
        'Content-Type': 'application/json'
      };
      
      if (provider.authType === 'bearer' && apiKey) {
        headers[provider.authHeader] = `Bearer ${apiKey}`;
      }
      
      const body = JSON.stringify({
        model: model || provider.defaultModel,
        messages: messages,
        temperature: temperature,
        max_tokens: maxTokens,
        stream: true
      });
      
      const response = await fetch(provider.endpoint, {
        method: 'POST',
        headers: headers,
        body: body,
        signal: controller.signal
      });
      
      clearTimeout(timeoutId);
      
      if (!response.ok) {
        throw await this.handleHTTPError(providerId, response);
      }
      
      return this.parseStream(response, onStream);
      
    } catch (error) {
      clearTimeout(timeoutId);
      
      if (error.name === 'AbortError') {
        throw this.createError(LLMGatewayErrorCodes.TIMEOUT, '请求超时');
      }
      
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        throw this.createError(LLMGatewayErrorCodes.NETWORK_ERROR, '网络连接失败');
      }
      
      throw error;
    }
  },
  
  parseStream: async function*(response, onStream) {
    const reader = response.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let buffer = '';
    
    try {
      while (true) {
        const { done, value } = await reader.read();
        
        if (done) {
          break;
        }
        
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';
        
        for (const line of lines) {
          if (line.trim().startsWith('data: ')) {
            const data = line.trim().slice(6);
            
            if (data === '[DONE]') {
              return;
            }
            
            try {
              const json = JSON.parse(data);
              const content = json.choices?.[0]?.delta?.content || '';
              
              if (content && onStream) {
                onStream(content);
              }
              
              yield content;
            } catch (e) {
              continue;
            }
          }
        }
      }
    } finally {
      reader.releaseLock();
    }
  },
  
  normalizeResponse: function(data, provider) {
    let content = '';
    let usage = {};
    let model = '';
    
    if (data.choices && data.choices[0] && data.choices[0].message) {
      content = data.choices[0].message.content || '';
    }
    
    if (data.usage) {
      usage = {
        promptTokens: data.usage.prompt_tokens || 0,
        completionTokens: data.usage.completion_tokens || 0,
        totalTokens: data.usage.total_tokens || 0
      };
    }
    
    if (data.model) {
      model = data.model;
    } else if (provider.defaultModel) {
      model = provider.defaultModel;
    }
    
    return {
      success: true,
      content: content,
      model: model,
      usage: usage,
      error: null,
      raw: data
    };
  },
  
  handleHTTPError: async function(providerId, response) {
    let errorData;
    
    try {
      errorData = await response.json();
    } catch (e) {
      errorData = {};
    }
    
    const provider = LLMProviderRegistry.getProvider(providerId);
    const errorMessage = errorData.error?.message || errorData.message || `HTTP错误 ${response.status}`;
    const providerErrorCode = errorData.error?.code || errorData.code || '';
    
    let errorCode = this.mapErrorCode(providerId, providerErrorCode, response.status);
    
    return this.createError(errorCode, errorMessage);
  },
  
  mapErrorCode: function(providerId, providerErrorCode, httpStatus) {
    const mappings = LLMGatewayErrorMappings[providerId] || {};
    
    if (mappings[providerErrorCode]) {
      return mappings[providerErrorCode];
    }
    
    if (httpStatus === 401 || httpStatus === 403) {
      return LLMGatewayErrorCodes.AUTH_FAILED;
    }
    
    if (httpStatus === 429) {
      if (providerErrorCode?.toLowerCase().includes('quota')) {
        return LLMGatewayErrorCodes.QUOTA_EXCEEDED;
      }
      return LLMGatewayErrorCodes.RATE_LIMIT;
    }
    
    if (httpStatus === 404) {
      return LLMGatewayErrorCodes.MODEL_NOT_FOUND;
    }
    
    if (httpStatus === 400) {
      if (providerErrorCode?.toLowerCase().includes('context') || providerErrorCode?.toLowerCase().includes('length')) {
        return LLMGatewayErrorCodes.CONTEXT_TOO_LONG;
      }
      return LLMGatewayErrorCodes.INVALID_REQUEST;
    }
    
    if (httpStatus === 503) {
      return LLMGatewayErrorCodes.MODEL_OVERLOADED;
    }
    
    return LLMGatewayErrorCodes.UNKNOWN_ERROR;
  },
  
  createError: function(code, message) {
    const error = new Error(message);
    error.code = code;
    error.userMessage = LLMGatewayErrorMessages[code] || message;
    return error;
  },
  
  validateRequest: function(params) {
    if (!params.provider) {
      throw this.createError(LLMGatewayErrorCodes.INVALID_REQUEST, '必须指定提供商');
    }
    
    if (!LLMProviderRegistry.hasProvider(params.provider)) {
      throw this.createError(LLMGatewayErrorCodes.INVALID_REQUEST, `未知的提供商: ${params.provider}`);
    }
    
    if (!params.apiKey || !params.apiKey.trim()) {
      throw this.createError(LLMGatewayErrorCodes.AUTH_FAILED, 'API密钥不能为空');
    }
    
    if (!Array.isArray(params.messages) || params.messages.length === 0) {
      throw this.createError(LLMGatewayErrorCodes.INVALID_REQUEST, '消息列表不能为空');
    }
    
    for (const msg of params.messages) {
      if (!msg.role || !msg.content) {
        throw this.createError(LLMGatewayErrorCodes.INVALID_REQUEST, '消息必须包含role和content字段');
      }
    }
    
    return true;
  },
  
  encryptApiKey: async function(apiKey) {
    const encoder = new TextEncoder();
    const keyMaterial = encoder.encode('llm-gateway-security-key');
    
    const hash = await crypto.subtle.digest('SHA-256', keyMaterial);
    const key = await crypto.subtle.importKey(
      'raw',
      hash,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt']
    );
    
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const encrypted = await crypto.subtle.encrypt(
      { name: 'AES-GCM', iv: iv },
      key,
      encoder.encode(apiKey)
    );
    
    return {
      iv: Array.from(iv),
      data: Array.from(new Uint8Array(encrypted))
    };
  },
  
  decryptApiKey: async function(encryptedData) {
    try {
      const encoder = new TextEncoder();
      const keyMaterial = encoder.encode('llm-gateway-security-key');
      
      const hash = await crypto.subtle.digest('SHA-256', keyMaterial);
      const key = await crypto.subtle.importKey(
        'raw',
        hash,
        { name: 'AES-GCM', length: 256 },
        false,
        ['decrypt']
      );
      
      const iv = new Uint8Array(encryptedData.iv);
      const data = new Uint8Array(encryptedData.data);
      
      const decrypted = await crypto.subtle.decrypt(
        { name: 'AES-GCM', iv: iv },
        key,
        data
      );
      
      const decoder = new TextDecoder();
      return decoder.decode(decrypted);
    } catch (e) {
      return null;
    }
  },
  
  getErrorInfo: function(errorCode) {
    return {
      code: errorCode,
      message: LLMGatewayErrorMessages[errorCode] || '未知错误',
      isRetryable: RETRYABLE_ERRORS.includes(errorCode)
    };
  },
  
  getProviders: function() {
    return LLMProviderRegistry.getAllProviders();
  },
  
  getProviderById: function(providerId) {
    return LLMProviderRegistry.getProvider(providerId);
  }
};