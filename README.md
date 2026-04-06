# 自媒体爆款智能创作系统 - 个人免登录版

一个完全免费、无需登录、可直接使用的自媒体内容创作工具。

## 🚀 快速开始

### 方法一：Vercel 一键部署（推荐）

1. 访问 [Vercel](https://vercel.com)
2. 使用 GitHub 账号登录
3. 点击 "Add New Project"
4. 导入此项目或上传代码
5. 点击 "Deploy" 即可

**或者使用命令行：**
```bash
npm install -g vercel
cd content-creator-system
vercel --prod
```

### 方法二：Netlify Drop（最简单）

1. 访问 [Netlify Drop](https://app.netlify.com/drop)
2. 将 `dist` 文件夹拖拽到页面
3. 立即生成可访问的 URL

### 方法三：GitHub Pages

1. 将代码推送到 GitHub
2. 在仓库设置中启用 GitHub Pages
3. 选择 `dist` 分支或文件夹
4. 获取公开访问链接

## 📦 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```

## ✨ 功能特性

- ✅ **完全免登录**：无需注册账号，打开即用
- ✅ **数据安全**：所有数据存储在本地浏览器（LocalStorage）
- ✅ **完全免费**：无任何付费功能
- ✅ **响应式设计**：支持电脑、平板、手机

### 核心功能模块

1. **📊 仪表盘** - 数据统计和快捷操作
2. **🔥 爆款聚合** - 热门文章收集和筛选
3. **✨ AI 二创** - 智能改写和优化文章
4. **📝 文章编辑** - 富文本编辑器和主题样式
5. **🚀 批量发布** - 多平台一键发布
6. **📁 历史管理** - 文章存储和管理
7. **💡 提示词库** - 常用 AI 提示词模板
8. **⚙️ 系统设置** - 个性化配置和数据管理

## 🛠️ 技术栈

- React 19 + TypeScript
- Vite（构建工具）
- Tailwind CSS v4（样式）
- React Router（路由）
- LocalStorage（本地存储）

## 📝 注意事项

- 所有数据存储在浏览器本地，清除缓存会导致数据丢失
- 建议定期使用"导出数据"功能备份重要内容
- 如需在不同设备间同步数据，请手动导出/导入

## 🌐 访问地址

部署成功后，您将获得一个类似以下的公开访问 URL：
- Vercel: `https://your-project.vercel.app`
- Netlify: `https://your-project.netlify.app`
- GitHub Pages: `https://username.github.io/repo-name`

## 📄 License

MIT License - 个人和商业用途均可

---

**享受创作的乐趣！** 🎉
