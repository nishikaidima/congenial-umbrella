#!/bin/bash

# Vercel 部署脚本 - 自媒体爆款智能创作系统

echo "🚀 开始 Vercel 部署流程..."
echo ""

# 1. 检查 Git 状态
echo "📦 检查 Git 仓库状态..."
if [ ! -d ".git" ]; then
    echo "❌ 错误：未找到 Git 仓库"
    exit 1
fi

# 2. 显示当前远程仓库
echo ""
echo "📍 当前远程仓库配置："
git remote -v || echo "  （暂无远程仓库）"

# 3. 提供操作指引
echo ""
echo "=========================================="
echo "✅ 下一步操作指南"
echo "=========================================="
echo ""
echo "1️⃣ 在 GitHub 上创建新仓库："
echo "   👉 访问：https://github.com/new"
echo "   - 仓库名称：content-creator-system"
echo "   - 可见性：Public（公开）或 Private（私有）都可以"
echo "   - 不要勾选 'Initialize this repository with a README'"
echo "   - 点击 'Create repository'"
echo ""
echo "2️⃣ 复制 GitHub 提供的仓库地址，格式类似："
echo "   git@github.com:YOUR_USERNAME/content-creator-system.git"
echo "   或 https://github.com/YOUR_USERNAME/content-creator-system.git"
echo ""
echo "3️⃣ 在终端中执行以下命令（替换为您的实际地址）："
echo ""
echo "   # 添加远程仓库（二选一）"
echo "   git remote add origin git@github.com:YOUR_USERNAME/content-creator-system.git"
echo "   # 或使用 HTTPS："
echo "   git remote add origin https://github.com/YOUR_USERNAME/content-creator-system.git"
echo ""
echo "   # 推送代码"
echo "   git push -u origin main"
echo ""
echo "4️⃣ 部署到 Vercel："
echo "   👉 访问：https://vercel.com/new"
echo "   - 点击 'Import Git Repository'"
echo "   - 选择刚才推送的仓库"
echo "   - 点击 'Deploy'"
echo "   - 等待部署完成，获得公开访问 URL！"
echo ""
echo "=========================================="
echo ""
echo "💡 提示：如果您已经创建了 GitHub 仓库，可以直接执行："
echo "   git remote add origin <您的仓库地址>"
echo "   git push -u origin main"
echo ""
