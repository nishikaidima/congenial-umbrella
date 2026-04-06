import { useState } from 'react';

const ArticleEditor = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [selectedTheme, setSelectedTheme] = useState('default');

  const themes = [
    { value: 'default', label: '默认', bg: 'bg-white' },
    { value: 'warm', label: '温暖', bg: 'bg-orange-50' },
    { value: 'cool', label: '清爽', bg: 'bg-blue-50' },
    { value: 'dark', label: '深色', bg: 'bg-gray-800' },
  ];

  const handleSave = () => {
    if (!title.trim()) {
      alert('请输入文章标题');
      return;
    }

    // 保存到本地存储
    const articles = JSON.parse(localStorage.getItem('articles') || '[]');
    const newArticle = {
      id: Date.now(),
      title,
      content,
      theme: selectedTheme,
      createdAt: new Date().toISOString()
    };
    
    articles.unshift(newArticle);
    localStorage.setItem('articles', JSON.stringify(articles));
    
    // 更新统计
    const stats = JSON.parse(localStorage.getItem('dashboard-stats') || '{"totalArticles":0,"aiRewrites":0,"published":0,"hotArticles":0}');
    stats.totalArticles += 1;
    localStorage.setItem('dashboard-stats', JSON.stringify(stats));
    
    alert('文章已保存！');
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-8">文章排版编辑器</h1>

      {/* 主题选择 */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">选择主题样式</h2>
        <div className="flex gap-4 flex-wrap">
          {themes.map(theme => (
            <button
              key={theme.value}
              onClick={() => setSelectedTheme(theme.value)}
              className={`px-6 py-3 rounded-lg border-2 transition-all ${
                selectedTheme === theme.value
                  ? 'border-blue-600 ring-2 ring-blue-200'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              {theme.label}
            </button>
          ))}
        </div>
      </div>

      {/* 编辑器 */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="输入文章标题..."
          className="w-full text-2xl font-bold px-4 py-3 border-b border-gray-300 focus:outline-none mb-4"
        />

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="开始写作或使用 AI 二创功能生成内容..."
          className={`w-full h-96 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none ${selectedTheme === 'dark' ? 'bg-gray-900 text-white' : ''}`}
        />

        <div className="mt-6 flex gap-4">
          <button
            onClick={handleSave}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            💾 保存文章
          </button>
          <button className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
            📤 导出 PDF
          </button>
          <button className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
            📋 复制到剪贴板
          </button>
        </div>
      </div>
    </div>
  );
};

export default ArticleEditor;
