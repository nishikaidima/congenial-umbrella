import { useState } from 'react';

interface Article {
  id: number;
  title: string;
  source: string;
  views: number;
  category: string;
  url: string;
}

const HotArticles = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('全部');

  const categories = ['全部', '科技', '财经', '生活', '教育', '健康'];

  // 模拟数据（实际使用时可以从 API 获取）
  const articles: Article[] = [
    { id: 1, title: '2024 年自媒体发展趋势分析', source: '知乎', views: 125000, category: '科技', url: '#' },
    { id: 2, title: '如何写出 10w+ 的爆款文章', source: '公众号', views: 98000, category: '教育', url: '#' },
    { id: 3, title: '普通人做自媒体的五个建议', source: '小红书', views: 87000, category: '生活', url: '#' },
    { id: 4, title: 'AI 写作工具深度评测', source: '掘金', views: 76000, category: '科技', url: '#' },
    { id: 5, title: '投资理财入门指南', source: '雪球', views: 65000, category: '财经', url: '#' },
  ];

  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === '全部' || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-8">爆款文章聚合</h1>

      {/* 搜索和筛选 */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex gap-4 flex-wrap">
          <input
            type="text"
            placeholder="搜索文章标题..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 min-w-[200px] px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      {/* 文章列表 */}
      <div className="grid gap-4">
        {filteredArticles.map(article => (
          <div key={article.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{article.title}</h3>
                <div className="flex gap-4 text-sm text-gray-500">
                  <span>📍 {article.source}</span>
                  <span>👁️ {article.views.toLocaleString()} 阅读</span>
                  <span>🏷️ {article.category}</span>
                </div>
              </div>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                AI 二创
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HotArticles;
