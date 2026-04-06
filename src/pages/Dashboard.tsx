import { useState, useEffect } from 'react';

interface Stats {
  totalArticles: number;
  aiRewrites: number;
  published: number;
  hotArticles: number;
}

const Dashboard = () => {
  const [stats, setStats] = useState<Stats>({
    totalArticles: 0,
    aiRewrites: 0,
    published: 0,
    hotArticles: 0
  });

  useEffect(() => {
    // 从本地存储加载统计数据
    const savedStats = localStorage.getItem('dashboard-stats');
    if (savedStats) {
      setStats(JSON.parse(savedStats));
    }
  }, []);

  const statCards = [
    { title: '我的文章', value: stats.totalArticles, change: '+12%', color: 'blue', icon: '📄' },
    { title: 'AI 二创', value: stats.aiRewrites, change: '+28%', color: 'purple', icon: '✨' },
    { title: '已发布', value: stats.published, change: '+8%', color: 'green', icon: '✅' },
    { title: '爆款文章', value: stats.hotArticles, change: '+45%', color: 'red', icon: '🔥' }
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-8">仪表盘</h1>
      
      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((card, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">{card.title}</p>
                <p className="text-3xl font-bold text-gray-800 mt-2">{card.value}</p>
                <p className={`text-sm mt-2 text-${card.color}-500`}>{card.change} 较上周</p>
              </div>
              <span className="text-4xl">{card.icon}</span>
            </div>
          </div>
        ))}
      </div>

      {/* 快捷操作 */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">快捷操作</h2>
        <div className="flex gap-4">
          <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            开始创作
          </button>
          <button className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
            查看教程
          </button>
        </div>
      </div>

      {/* 最近活动 */}
      <div className="mt-8 bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">最近活动</h2>
        <div className="text-gray-500">
          <p>暂无活动记录</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
