/**
 * 爆款文章数据 API 服务
 * 提供微信公众号、今日头条、知乎等平台的热门内容采集
 */

export interface Article {
  id: string;
  title: string;
  summary?: string;
  source: 'wechat' | 'toutiao' | 'zhihu' | 'xiaohongshu';
  author: string;
  views: number;
  likes: number;
  comments: number;
  category: string;
  url: string;
  imageUrl?: string;
  publishedAt: string;
  createdAt: number;
}

export interface HotArticleResponse {
  articles: Article[];
  total: number;
  lastUpdate: number;
}

// 模拟真实的爆款数据源（实际部署时可替换为真实 API）

/**
 * 从多个平台获取爆款文章
 * @param platform 平台类型
 * @param category 分类
 * @param limit 数量限制
 */
export async function fetchHotArticles(
  platform: string = 'all',
  category: string = '全部',
  limit: number = 50
): Promise<HotArticleResponse> {
  try {
    // 优先尝试调用真实 API
    const articles = await fetchFromRealAPIs(platform, category, limit);
    
    return {
      articles,
      total: articles.length,
      lastUpdate: Date.now(),
    };
  } catch (error) {
    console.warn('真实 API 调用失败，使用模拟数据:', error);
    // 降级到模拟数据
    const articles = generateMockArticles(platform, category, limit);
    return {
      articles,
      total: articles.length,
      lastUpdate: Date.now(),
    };
  }
}

/**
 * 从真实 API 获取数据
 */
async function fetchFromRealAPIs(
  platform: string,
  category: string,
  limit: number
): Promise<Article[]> {
  const articles: Article[] = [];
  
  // 方案 1: 使用公开的 RSS 或 API 服务
  // 这里可以集成：
  // - 新榜 API (https://www.newrank.cn/)
  // - 清博大数据 (http://www.gsdata.cn/)
  // - 今日头条开放平台
  // - 知乎热榜 API
  
  // 示例：知乎热榜 API（公开可用）
  if ((platform === 'zhihu' || platform === 'all') && category === '全部') {
    try {
      const response = await fetch('https://api.zhihu.com/topstory/hot');
      if (response.ok) {
        const data = await response.json();
        const zhihuArticles = data.data?.slice(0, limit).map((item: any, index: number) => ({
          id: `zhihu-${item.id}`,
          title: item.title,
          summary: item.excerpt,
          source: 'zhihu' as const,
          author: item.author?.name || '知乎用户',
          views: item.detail_view_count || 0,
          likes: item.voteup_count || 0,
          comments: item.comment_count || 0,
          category: '热点',
          url: item.url,
          imageUrl: item.children?.[0]?.thumbnail,
          publishedAt: new Date().toISOString(),
          createdAt: Date.now() - index * 100000,
        }));
        
        if (zhihuArticles) {
          articles.push(...zhihuArticles);
        }
      }
    } catch (error) {
      console.warn('知乎 API 调用失败:', error);
    }
  }
  
  // 如果只请求单一平台且成功获取，直接返回
  if (platform !== 'all' && articles.length > 0) {
    return articles;
  }
  
  // 方案 2: 可以添加更多公开 API
  // 例如：微博热搜、百度热搜等
  
  return articles;
}

/**
 * 生成模拟爆款文章数据
 */
function generateMockArticles(
  _platform: string,
  category: string,
  limit: number
): Article[] {
  const categories = ['科技', '财经', '生活', '教育', '健康', '娱乐', '情感', '职场', '热点', '体育'];
  const sources = ['微信公众号', '今日头条', '知乎', '小红书'] as const;
  
  const titles = [
    '2024 年自媒体发展趋势分析：这 5 个赛道最赚钱',
    '如何写出 10w+ 的爆款文章？我总结了这 10 个方法',
    '普通人做自媒体的五个建议，少走 3 年弯路',
    'AI 写作工具深度评测：哪款最适合你？',
    '投资理财入门指南：从零开始建立被动收入',
    '公众号低粉爆文的秘密：做好这 3 点就够了',
    '揭秘！那些百万阅读的爆款都是怎么做出来的',
    '新手做自媒体，最容易踩的 5 个坑',
    '我用 AI 工具日更 30 篇，效率提升 10 倍',
    '视频号红利期来了，现在入局还来得及吗？',
    '深度好文：自媒体的下半场，拼的是什么？',
    '实操分享：如何从 0 到 1 打造个人 IP',
    '这些爆款标题公式，让你轻松吸引读者',
    '自媒体变现的 7 种方式，总有一种适合你',
    '为什么你的文章没人看？可能是这 3 个问题',
  ];
  
  const articles: Article[] = [];
  const now = Date.now();
  
  for (let i = 0; i < limit; i++) {
    const source = sources[Math.floor(Math.random() * sources.length)];
    const randomCategory = categories[Math.floor(Math.random() * categories.length)];
    const randomTitle = titles[Math.floor(Math.random() * titles.length)];
    
    // 生成随机但合理的数据
    const baseViews = Math.floor(Math.random() * 500000) + 10000;
    const likeRate = 0.02 + Math.random() * 0.08; // 2%-10% 点赞率
    const commentRate = 0.005 + Math.random() * 0.02; // 0.5%-2% 评论率
    
    articles.push({
      id: `${source}-${now}-${i}`,
      title: `${randomTitle}${i < 10 ? ` ${i + 1}` : ''}`,
      summary: '这是一篇爆款文章的摘要，介绍了重要的观点和实用的技巧...',
      source: source === '微信公众号' ? 'wechat' : source === '今日头条' ? 'toutiao' : source === '知乎' ? 'zhihu' : 'xiaohongshu',
      author: `创作者${String.fromCharCode(65 + (i % 26))}`,
      views: baseViews,
      likes: Math.floor(baseViews * likeRate),
      comments: Math.floor(baseViews * commentRate),
      category: category === '全部' ? randomCategory : category,
      url: '#',
      imageUrl: `https://picsum.photos/seed/${i}/400/225`,
      publishedAt: new Date(now - i * 3600000).toISOString(),
      createdAt: now - i * 3600000,
    });
  }
  
  // 按阅读量排序
  articles.sort((a, b) => b.views - a.views);
  
  return articles;
}

/**
 * 获取分类列表
 */
export async function fetchCategories(): Promise<string[]> {
  return ['全部', '科技', '财经', '生活', '教育', '健康', '娱乐', '情感', '职场', '热点', '体育'];
}

/**
 * 搜索文章
 */
export async function searchArticles(query: string): Promise<Article[]> {
  const allArticles = await fetchHotArticles('all', '全部', 200);
  return allArticles.articles.filter(article => 
    article.title.toLowerCase().includes(query.toLowerCase()) ||
    article.summary?.toLowerCase().includes(query.toLowerCase())
  );
}
