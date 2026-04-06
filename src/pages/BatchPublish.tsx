import { useState } from 'react';

interface Article {
  id: number;
  title: string;
  status: 'pending' | 'publishing' | 'published' | 'failed';
  platform: string;
}

const BatchPublish = () => {
  const [selectedArticles, setSelectedArticles] = useState<number[]>([]);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);

  const platforms = ['微信公众号', '知乎', '小红书', '今日头条', '百家号'];

  // 模拟文章列表
  const articles: Article[] = [
    { id: 1, title: '2024 年自媒体发展趋势分析', status: 'pending', platform: '-' },
    { id: 2, title: '如何写出 10w+ 的爆款文章', status: 'pending', platform: '-' },
    { id: 3, title: '普通人做自媒体的五个建议', status: 'published', platform: '微信公众号' },
  ];

  const toggleArticle = (id: number) => {
    setSelectedArticles(prev =>
      prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]
    );
  };

  const togglePlatform = (platform: string) => {
    setSelectedPlatforms(prev =>
      prev.includes(platform) ? prev.filter(p => p !== platform) : [...prev, platform]
    );
  };

  const handlePublish = () => {
    if (selectedArticles.length === 0) {
      alert('请选择要发布的文章');
      return;
    }
    if (selectedPlatforms.length === 0) {
      alert('请选择发布平台');
      return;
    }

    alert(`正在发布 ${selectedArticles.length} 篇文章到 ${selectedPlatforms.join(', ')}...`);
    
    // 模拟发布过程
    setTimeout(() => {
      alert('发布完成！');
    }, 2000);
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-8">批量发布</h1>

      {/* 平台选择 */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">选择发布平台</h2>
        <div className="flex gap-4 flex-wrap">
          {platforms.map(platform => (
            <button
              key={platform}
              onClick={() => togglePlatform(platform)}
              className={`px-6 py-3 rounded-lg border-2 transition-all ${
                selectedPlatforms.includes(platform)
                  ? 'border-blue-600 bg-blue-50 text-blue-600'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              {selectedPlatforms.includes(platform) ? '✅' : '⭕'} {platform}
            </button>
          ))}
        </div>
      </div>

      {/* 文章选择 */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">选择文章</h2>
        <div className="space-y-3">
          {articles.map(article => (
            <div
              key={article.id}
              className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={selectedArticles.includes(article.id)}
                  onChange={() => toggleArticle(article.id)}
                  className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                />
                <span className="text-gray-800">{article.title}</span>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm ${
                article.status === 'published'
                  ? 'bg-green-100 text-green-700'
                  : article.status === 'pending'
                  ? 'bg-yellow-100 text-yellow-700'
                  : 'bg-gray-100 text-gray-700'
              }`}>
                {article.status === 'published' ? '✅ 已发布' : '⏳ 待发布'}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 发布按钮 */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between">
          <div className="text-gray-600">
            已选择 <span className="font-bold text-blue-600">{selectedArticles.length}</span> 篇文章，
            发布到 <span className="font-bold text-blue-600">{selectedPlatforms.length}</span> 个平台
          </div>
          <button
            onClick={handlePublish}
            className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
          >
            🚀 立即发布
          </button>
        </div>
      </div>
    </div>
  );
};

export default BatchPublish;
