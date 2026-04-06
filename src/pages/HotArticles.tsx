import { useState, useEffect } from 'react';
import { fetchHotArticles, type Article } from '../services/api';

const HotArticles = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('全部');
  const [sortBy, setSortBy] = useState<'views' | 'likes' | 'time'>('views');
  const [lastUpdate, setLastUpdate] = useState<number>(0);

  const platforms = [
    { value: 'all', label: '全部平台' },
    { value: 'wechat', label: '微信公众号' },
    { value: 'toutiao', label: '今日头条' },
    { value: 'zhihu', label: '知乎' },
    { value: 'xiaohongshu', label: '小红书' },
  ];

  const categories = ['全部', '科技', '财经', '生活', '教育', '健康', '娱乐', '情感', '职场', '热点', '体育'];

  // 加载爆款文章数据
  useEffect(() => {
    loadArticles();
  }, [selectedPlatform, selectedCategory]);

  const loadArticles = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchHotArticles(selectedPlatform, selectedCategory, 50);
      setArticles(result.articles);
      setLastUpdate(result.lastUpdate);
    } catch (err) {
      setError('加载数据失败，请稍后重试');
      console.error('Failed to load articles:', err);
    } finally {
      setLoading(false);
    }
  };

  // 筛选和排序文章
  const filteredAndSortedArticles = articles
    .filter(article => {
      const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           article.summary?.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesSearch;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'views':
          return b.views - a.views;
        case 'likes':
          return b.likes - a.likes;
        case 'time':
          return b.createdAt - a.createdAt;
        default:
          return 0;
      }
    });

  const formatNumber = (num: number) => {
    if (num >= 10000) {
      return `${(num / 10000).toFixed(1)}万`;
    }
    return num.toLocaleString();
  };

  const getSourceIcon = (source: string) => {
    switch (source) {
      case 'wechat': return '💬';
      case 'toutiao': return '📰';
      case 'zhihu': return '📚';
      case 'xiaohongshu': return '📕';
      default: return '📄';
    }
  };

  const getSourceName = (source: string) => {
    switch (source) {
      case 'wechat': return '微信公众号';
      case 'toutiao': return '今日头条';
      case 'zhihu': return '知乎';
      case 'xiaohongshu': return '小红书';
      default: return source;
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">🔥 爆款文章聚合</h1>
          <p className="text-gray-500">
            实时更新全网低粉爆款文章，精准对标，助力内容创作
            {lastUpdate > 0 && (
              <span className="ml-2 text-sm">
                · 最后更新：{new Date(lastUpdate).toLocaleTimeString()}
              </span>
            )}
          </p>
        </div>
        <button
          onClick={loadArticles}
          disabled={loading}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
        >
          {loading ? '加载中...' : '刷新数据'}
        </button>
      </div>

      {/* 搜索和筛选 */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* 搜索框 */}
          <div className="lg:col-span-2">
            <input
              type="text"
              placeholder="搜索文章标题或摘要..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* 平台筛选 */}
          <select
            value={selectedPlatform}
            onChange={(e) => setSelectedPlatform(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {platforms.map(platform => (
              <option key={platform.value} value={platform.value}>
                {platform.label}
              </option>
            ))}
          </select>

          {/* 分类筛选 */}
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

        {/* 排序选项 */}
        <div className="mt-4 flex items-center gap-2 text-sm text-gray-600">
          <span>排序：</span>
          <button
            onClick={() => setSortBy('views')}
            className={`px-3 py-1 rounded ${sortBy === 'views' ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'}`}
          >
            👁️ 阅读量
          </button>
          <button
            onClick={() => setSortBy('likes')}
            className={`px-3 py-1 rounded ${sortBy === 'likes' ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'}`}
          >
            👍 点赞数
          </button>
          <button
            onClick={() => setSortBy('time')}
            className={`px-3 py-1 rounded ${sortBy === 'time' ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'}`}
          >
            ⏰ 发布时间
          </button>
        </div>
      </div>

      {/* 数据统计 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-md p-4">
          <div className="text-2xl font-bold text-blue-600">{filteredAndSortedArticles.length}</div>
          <div className="text-sm text-gray-500">当前文章数</div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4">
          <div className="text-2xl font-bold text-green-600">
            {formatNumber(filteredAndSortedArticles.reduce((sum, a) => sum + a.views, 0))}
          </div>
          <div className="text-sm text-gray-500">总阅读量</div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4">
          <div className="text-2xl font-bold text-orange-600">
            {formatNumber(filteredAndSortedArticles.reduce((sum, a) => sum + a.likes, 0))}
          </div>
          <div className="text-sm text-gray-500">总点赞数</div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4">
          <div className="text-2xl font-bold text-purple-600">
            {new Set(filteredAndSortedArticles.map(a => a.source)).size}
          </div>
          <div className="text-sm text-gray-500">覆盖平台</div>
        </div>
      </div>

      {/* 加载状态 */}
      {loading && (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-500">正在加载爆款文章...</p>
        </div>
      )}

      {/* 错误提示 */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <p className="text-red-600">{error}</p>
          <button
            onClick={loadArticles}
            className="mt-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
          >
            重新加载
          </button>
        </div>
      )}

      {/* 文章列表 */}
      {!loading && !error && (
        <div className="grid gap-4">
          {filteredAndSortedArticles.length === 0 ? (
            <div className="bg-white rounded-lg shadow-md p-12 text-center">
              <div className="text-6xl mb-4">📭</div>
              <p className="text-gray-500 text-lg">没有找到符合条件的文章</p>
              <p className="text-gray-400 text-sm mt-2">试试调整搜索条件或筛选选项</p>
            </div>
          ) : (
            filteredAndSortedArticles.map(article => (
              <div
                key={article.id}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => window.open(article.url, '_blank')}
              >
                <div className="flex gap-4">
                  {/* 封面图 */}
                  {article.imageUrl && (
                    <div className="flex-shrink-0 w-32 h-24 rounded-lg overflow-hidden">
                      <img
                        src={article.imageUrl}
                        alt={article.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                        }}
                      />
                    </div>
                  )}

                  {/* 文章内容 */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">
                          {article.title}
                        </h3>
                        {article.summary && (
                          <p className="text-sm text-gray-500 mb-3 line-clamp-2">
                            {article.summary}
                          </p>
                        )}
                        <div className="flex flex-wrap items-center gap-3 text-sm">
                          <span className="flex items-center gap-1 text-gray-500">
                            {getSourceIcon(article.source)}
                            {getSourceName(article.source)}
                          </span>
                          <span className="text-gray-400">·</span>
                          <span className="flex items-center gap-1 text-gray-500">
                            👁️ {formatNumber(article.views)}
                          </span>
                          <span className="text-gray-400">·</span>
                          <span className="flex items-center gap-1 text-gray-500">
                            👍 {formatNumber(article.likes)}
                          </span>
                          <span className="text-gray-400">·</span>
                          <span className="flex items-center gap-1 text-gray-500">
                            💬 {formatNumber(article.comments)}
                          </span>
                          <span className="text-gray-400">·</span>
                          <span className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded text-xs">
                            {article.category}
                          </span>
                        </div>
                      </div>

                      {/* 操作按钮 */}
                      <div className="flex flex-col gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            // TODO: 跳转到 AI 二创页面
                            console.log('AI 二创', article);
                          }}
                          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm whitespace-nowrap"
                        >
                          ✨ AI 二创
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            // TODO: 收藏文章
                            console.log('收藏', article);
                          }}
                          className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm whitespace-nowrap"
                        >
                          📌 收藏
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default HotArticles;
