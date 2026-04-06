import { useState } from 'react';

interface Prompt {
  id: number;
  title: string;
  content: string;
  category: string;
}

const PromptLibrary = () => {
  const [prompts, setPrompts] = useState<Prompt[]>([
    { id: 1, title: '爆款标题生成', content: '请为以下主题生成 5 个吸引人的爆款标题，要求包含数字、对比、悬念等元素：', category: '标题' },
    { id: 2, title: '文章大纲生成', content: '请根据以下主题生成一篇完整的大纲，包含引言、3-5 个主要论点和结论：', category: '大纲' },
    { id: 3, title: '内容改写优化', content: '请将以下内容改写成更加生动有趣、易于理解的版本，保持原意但增加可读性：', category: '改写' },
    { id: 4, title: 'SEO 优化建议', content: '请分析以下文章的 SEO 优化空间，并提供具体的关键词建议和优化方案：', category: 'SEO' },
    { id: 5, title: '社交媒体文案', content: '请将以下内容改编成适合小红书/微博发布的社交媒体文案，要求简短有力、带 emoji：', category: '社媒' },
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newPrompt, setNewPrompt] = useState({ title: '', content: '', category: '通用' });

  const handleCopy = (content: string) => {
    navigator.clipboard.writeText(content);
    alert('已复制到剪贴板');
  };

  const handleAddPrompt = () => {
    if (!newPrompt.title.trim() || !newPrompt.content.trim()) {
      alert('请填写完整的提示词信息');
      return;
    }

    const prompt: Prompt = {
      id: Date.now(),
      title: newPrompt.title,
      content: newPrompt.content,
      category: newPrompt.category
    };

    setPrompts([...prompts, prompt]);
    setNewPrompt({ title: '', content: '', category: '通用' });
    setShowAddModal(false);
    alert('提示词已添加');
  };

  const categories = ['全部', '通用', '标题', '大纲', '改写', 'SEO', '社媒'];
  const [selectedCategory, setSelectedCategory] = useState('全部');

  const filteredPrompts = selectedCategory === '全部'
    ? prompts
    : prompts.filter(p => p.category === selectedCategory);

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-8">提示词模板库</h1>

      {/* 分类筛选和添加按钮 */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6 flex justify-between items-center flex-wrap gap-4">
        <div className="flex gap-2 flex-wrap">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
        >
          ➕ 添加提示词
        </button>
      </div>

      {/* 提示词列表 */}
      <div className="grid gap-4">
        {filteredPrompts.map(prompt => (
          <div key={prompt.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-800">{prompt.title}</h3>
                <span className="inline-block mt-2 px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                  {prompt.category}
                </span>
              </div>
              <button
                onClick={() => handleCopy(prompt.content)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                📋 复制
              </button>
            </div>
            <p className="text-gray-600 bg-gray-50 p-4 rounded-lg">{prompt.content}</p>
          </div>
        ))}
      </div>

      {/* 添加提示词模态框 */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">添加新提示词</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">标题</label>
                <input
                  type="text"
                  value={newPrompt.title}
                  onChange={(e) => setNewPrompt({...newPrompt, title: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="输入提示词标题"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">分类</label>
                <select
                  value={newPrompt.category}
                  onChange={(e) => setNewPrompt({...newPrompt, category: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {categories.filter(c => c !== '全部').map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">提示词内容</label>
                <textarea
                  value={newPrompt.content}
                  onChange={(e) => setNewPrompt({...newPrompt, content: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 h-32 resize-none"
                  placeholder="输入提示词内容"
                />
              </div>
            </div>

            <div className="flex gap-4 mt-6">
              <button
                onClick={handleAddPrompt}
                className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                保存
              </button>
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                取消
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PromptLibrary;
