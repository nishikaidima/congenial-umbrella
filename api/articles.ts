import type { VercelRequest, VercelResponse } from '@vercel/node';

interface Article {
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

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // 设置 CORS 头
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  // 处理 OPTIONS 预检请求
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  // 只处理 GET 请求
  if (req.method !== 'GET') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const { platform = 'all', category = '全部', limit = '50' } = req.query;
  const limitNum = parseInt(limit as string, 10) || 50;

  try {
    const articles = await fetchHotArticles(platform as string, category as string, limitNum);
    
    res.status(200).json({
      success: true,
      data: {
        articles,
        total: articles.length,
        lastUpdate: Date.now(),
      },
    });
  } catch (error) {
    console.error('API Error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch articles',
    });
  }
}

/**
 * 获取爆款文章数据
 */
async function fetchHotArticles(
  platform: string,
  category: string,
  limit: number
): Promise<Article[]> {
  const articles: Article[] = [];
  
  // 尝试从知乎热榜 API 获取真实数据
  if (platform === 'zhihu' || platform === 'all') {
    try {
      const response = await fetch('https://api.zhihu.com/topstory/hot', {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        },
      });
      
      if (response.ok) {
        const data = await response.json();
        const zhihuArticles = data.data?.slice(0, Math.min(limit, 20)).map((item: any, index: number) => ({
          id: `zhihu-${item.id}`,
          title: item.title,
          summary: item.excerpt,
          source: 'zhihu' as const,
          author: item.author?.name || '知乎用户',
          views: item.detail_view_count || 0,
          likes: item.voteup_count || 0,
          comments: item.comment_count || 0,
          category: category === '全部' ? '热点' : category,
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
  
  // 如果只请求知乎且已获取数据，直接返回
  if (platform === 'zhihu' && articles.length > 0) {
    return articles;
  }
  
  // 生成模拟数据补充
  const mockArticles = generateMockArticles(platform, category, limit - articles.length);
  articles.push(...mockArticles);
  
  return articles.slice(0, limit);
}

/**
 * 生成模拟爆款文章数据
 */
function generateMockArticles(
  platform: string,
  category: string,
  limit: number
): Article[] {
  const categories = ['科技', '财经', '生活', '教育', '健康', '娱乐', '情感', '职场', '热点', '体育'];
  const sources: Array<'wechat' | 'toutiao' | 'zhihu' | 'xiaohongshu'> = ['wechat', 'toutiao', 'zhihu', 'xiaohongshu'];
  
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
    
    const baseViews = Math.floor(Math.random() * 500000) + 10000;
    const likeRate = 0.02 + Math.random() * 0.08;
    const commentRate = 0.005 + Math.random() * 0.02;
    
    articles.push({
      id: `${source}-${now}-${i}`,
      title: `${randomTitle}${i < 10 ? ` ${i + 1}` : ''}`,
      summary: '这是一篇爆款文章的摘要，介绍了重要的观点和实用的技巧...',
      source,
      author: `创作者${String.fromCharCode(65 + (i % 26))}`,
      views: baseViews,
      likes: Math.floor(baseViews * likeRate),
      comments: Math.floor(baseViews * commentRate),
      category: category === '全部' ? randomCategory : category,
      url: '#',
      imageUrl: `https://picsum.photos/seed/${i + 100}/400/225`,
      publishedAt: new Date(now - i * 3600000).toISOString(),
      createdAt: now - i * 3600000,
    });
  }
  
  articles.sort((a, b) => b.views - a.views);
  
  return articles;
}
