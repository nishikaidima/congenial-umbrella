import { useState } from 'react';

const Settings = () => {
  const [settings, setSettings] = useState({
    apiEndpoint: '',
    defaultTheme: 'light',
    autoSave: true,
    notifications: true
  });

  const handleSave = () => {
    localStorage.setItem('app-settings', JSON.stringify(settings));
    alert('设置已保存！');
  };

  const handleClearData = () => {
    if (!confirm('确定要清除所有本地数据吗？此操作不可恢复！')) return;
    
    localStorage.clear();
    alert('所有数据已清除，页面将刷新');
    window.location.reload();
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-8">系统设置</h1>

      {/* 基本设置 */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">基本设置</h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              AI API 端点（可选）
            </label>
            <input
              type="text"
              value={settings.apiEndpoint}
              onChange={(e) => setSettings({...settings, apiEndpoint: e.target.value})}
              placeholder="https://api.example.com"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <p className="mt-1 text-sm text-gray-500">配置自定义 AI 服务接口地址</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              默认主题
            </label>
            <select
              value={settings.defaultTheme}
              onChange={(e) => setSettings({...settings, defaultTheme: e.target.value})}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="light">浅色模式</option>
              <option value="dark">深色模式</option>
              <option value="auto">跟随系统</option>
            </select>
          </div>
        </div>
      </div>

      {/* 功能开关 */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">功能开关</h2>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-gray-700">自动保存</label>
              <p className="text-sm text-gray-500">编辑时自动保存到本地</p>
            </div>
            <button
              onClick={() => setSettings({...settings, autoSave: !settings.autoSave})}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                settings.autoSave ? 'bg-blue-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  settings.autoSave ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-gray-700">通知提醒</label>
              <p className="text-sm text-gray-500">显示操作成功/失败提示</p>
            </div>
            <button
              onClick={() => setSettings({...settings, notifications: !settings.notifications})}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                settings.notifications ? 'bg-blue-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  settings.notifications ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* 数据管理 */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">数据管理</h2>
        
        <div className="space-y-4">
          <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            📥 导出数据
          </button>
          
          <button className="px-6 py-3 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors">
            📤 导入数据
          </button>
          
          <button
            onClick={handleClearData}
            className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            🗑️ 清除所有数据
          </button>
        </div>
      </div>

      {/* 关于 */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">关于</h2>
        
        <div className="text-gray-600 space-y-2">
          <p><strong>应用名称：</strong>自媒体爆款智能创作系统</p>
          <p><strong>版本：</strong>v1.0.0</p>
          <p><strong>类型：</strong>个人免登录版</p>
          <p><strong>数据存储：</strong>本地浏览器存储（LocalStorage）</p>
          <p className="text-sm text-gray-500 mt-4">
            💡 提示：所有数据都存储在您的浏览器本地，不会上传到任何服务器。
            清除浏览器缓存会导致数据丢失，请定期导出备份。
          </p>
        </div>
      </div>

      {/* 保存按钮 */}
      <div className="mt-6">
        <button
          onClick={handleSave}
          className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
        >
          💾 保存设置
        </button>
      </div>
    </div>
  );
};

export default Settings;
