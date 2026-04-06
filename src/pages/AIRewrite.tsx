import { useState } from 'react';

const AIRewrite = () => {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedStyle, setSelectedStyle] = useState('professional');

  const styles = [
    { value: 'professional', label: '专业严谨' },
    { value: 'casual', label: '轻松幽默' },
    { value: 'emotional', label: '情感共鸣' },
    { value: 'storytelling', label: '故事叙述' },
  ];

  const handleRewrite = async () => {
    if (!inputText.trim()) {
      alert('请输入要改写的文章内容');
      return;
    }

    setIsLoading(true);
    
    // 模拟 AI 改写（实际使用时调用 AI API）
    setTimeout(() => {
      const rewritten = `[AI 改写结果 - ${styles.find(s => s.value === selectedStyle)?.label}风格]\n\n` + 
        inputText.split('\n').map(para => 
          para.length > 50 ? para.substring(0, 50) + '...' : para
        ).join('\n');
      
      setOutputText(rewritten);
      setIsLoading(false);
    }, 1500);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(outputText);
    alert('已复制到剪贴板');
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-8">AI 智能二创</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 输入区域 */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">原文输入</h2>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">改写风格</label>
            <div className="flex gap-2 flex-wrap">
              {styles.map(style => (
                <button
                  key={style.value}
                  onClick={() => setSelectedStyle(style.value)}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    selectedStyle === style.value
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {style.label}
                </button>
              ))}
            </div>
          </div>

          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="请粘贴要改写的文章内容..."
            className="w-full h-96 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          />

          <button
            onClick={handleRewrite}
            disabled={isLoading}
            className="mt-4 w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400"
          >
            {isLoading ? '✍️ 正在改写...' : '✨ 开始改写'}
          </button>
        </div>

        {/* 输出区域 */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">改写结果</h2>
          
          <div className="relative">
            <textarea
              value={outputText}
              readOnly
              placeholder="改写结果将显示在这里..."
              className="w-full h-96 px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 resize-none"
            />
            
            {outputText && (
              <button
                onClick={handleCopy}
                className="absolute top-2 right-2 px-3 py-1 bg-white border border-gray-300 rounded-lg text-sm hover:bg-gray-50 transition-colors"
              >
                📋 复制
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIRewrite;
