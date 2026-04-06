import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import HotArticles from './pages/HotArticles';
import AIRewrite from './pages/AIRewrite';
import ArticleEditor from './pages/ArticleEditor';
import BatchPublish from './pages/BatchPublish';
import HistoryManager from './pages/HistoryManager';
import PromptLibrary from './pages/PromptLibrary';
import Settings from './pages/Settings';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        {/* 侧边栏导航 */}
        <aside className="fixed left-0 top-0 h-full w-64 bg-white shadow-lg border-r border-gray-200">
          <div className="p-6">
            <h1 className="text-xl font-bold text-gray-800">自媒体爆款创作系统</h1>
            <p className="text-sm text-gray-500 mt-1">个人免登录版</p>
          </div>
          
          <nav className="mt-6">
            <Link to="/" className="flex items-center px-6 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors">
              <span className="text-lg mr-3">📊</span>
              仪表盘
            </Link>
            <Link to="/hot-articles" className="flex items-center px-6 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors">
              <span className="text-lg mr-3">🔥</span>
              爆款聚合
            </Link>
            <Link to="/ai-rewrite" className="flex items-center px-6 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors">
              <span className="text-lg mr-3">✨</span>
              AI 二创
            </Link>
            <Link to="/editor" className="flex items-center px-6 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors">
              <span className="text-lg mr-3">📝</span>
              文章编辑
            </Link>
            <Link to="/batch-publish" className="flex items-center px-6 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors">
              <span className="text-lg mr-3">🚀</span>
              批量发布
            </Link>
            <Link to="/history" className="flex items-center px-6 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors">
              <span className="text-lg mr-3">📁</span>
              历史管理
            </Link>
            <Link to="/prompts" className="flex items-center px-6 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors">
              <span className="text-lg mr-3">💡</span>
              提示词库
            </Link>
            <Link to="/settings" className="flex items-center px-6 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors">
              <span className="text-lg mr-3">⚙️</span>
              系统设置
            </Link>
          </nav>
        </aside>

        {/* 主内容区域 */}
        <main className="ml-64 p-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/hot-articles" element={<HotArticles />} />
            <Route path="/ai-rewrite" element={<AIRewrite />} />
            <Route path="/editor" element={<ArticleEditor />} />
            <Route path="/batch-publish" element={<BatchPublish />} />
            <Route path="/history" element={<HistoryManager />} />
            <Route path="/prompts" element={<PromptLibrary />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
