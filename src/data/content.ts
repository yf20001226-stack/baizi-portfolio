export type Language = 'zh' | 'en';

export interface NavContent {
  logo: string;
  home: string;
  about: string;
  works: string;
  contact: string;
}

export interface HeroContent {
  name: string;
  titleZh: string;
  titleEn: string;
  viewWorks: string;
  contactMe: string;
}

export interface AboutContent {
  titleZh: string;
  titleEn: string;
  descriptionZh: string;
  descriptionEn: string;
  skills: string[];
}

export interface WorkItem {
  id: string;
  titleZh: string;
  titleEn: string;
  descriptionZh: string;
  descriptionEn: string;
  cover: string;
  tags: string[];
}

export interface PptItem {
  id: string;
  titleZh: string;
  titleEn: string;
  descriptionZh: string;
  descriptionEn: string;
  cover: string;
  pdfUrl: string;
}

export interface ContactContent {
  titleZh: string;
  titleEn: string;
  email: string;
  xiaohongshu: string;
  wechatOfficial: string;
  github: string;
}

export interface Content {
  nav: NavContent;
  hero: HeroContent;
  about: AboutContent;
  works: {
    titleZh: string;
    titleEn: string;
    aigcTitleZh: string;
    aigcTitleEn: string;
    pptTitleZh: string;
    pptTitleEn: string;
    viewPreview: string;
    downloadPdf: string;
    scrollMode: string;
    gridMode: string;
  };
  contact: ContactContent;
  footer: {
    copyright: string;
    backToTop: string;
  };
}

export const content: Record<Language, Content> = {
  zh: {
    nav: {
      logo: '稗子',
      home: '首页',
      about: '关于我',
      works: '作品集',
      contact: '联系方式',
    },
    hero: {
      name: '稗子',
      titleZh: '用 AI 和自学能力，把想法做成作品。',
      titleEn: 'Turning self-learning and AI into practical creative works.',
      viewWorks: '查看作品',
      contactMe: '联系我',
    },
    about: {
      titleZh: '关于我',
      titleEn: 'About Me',
      descriptionZh:
        '我是稗子，一个持续自学、用 AI 解决真实问题的创作者。我关注 AI 工具、内容创作、AIGC 视觉表达和个人效率提升，希望把零散的想法整理成可以展示、可以复用、可以持续迭代的作品。',
      descriptionEn:
        'I am Baizi, a self-taught creator exploring AI tools, AIGC visuals, content creation, and personal productivity. I turn scattered ideas into practical, reusable, and evolving creative works.',
      skills: [
        'AI Content Creation',
        'AIGC Visual Design',
        'PPT Design',
        'Personal Knowledge Management',
        'Self-learning',
        'Workflow Optimization',
      ],
    },
    works: {
      titleZh: '作品集',
      titleEn: 'Works',
      aigcTitleZh: 'AIGC 作品',
      aigcTitleEn: 'AIGC Works',
      pptTitleZh: 'PPT 作品集',
      pptTitleEn: 'PPT Portfolio',
      viewPreview: '查看预览',
      downloadPdf: '下载 PDF',
      scrollMode: '滚动式',
      gridMode: '排列式',
    },
    contact: {
      titleZh: '联系方式',
      titleEn: 'Contact',
      email: 'yf20001226@gmail.com',
      xiaohongshu: '小红书：@稗子',
      wechatOfficial: '公众号：稗子说',
      github: 'GitHub：github.com/baizi',
    },
    footer: {
      copyright: 'Copyright © 2026 稗子',
      backToTop: '回到顶部',
    },
  },
  en: {
    nav: {
      logo: 'Baizi',
      home: 'Home',
      about: 'About',
      works: 'Works',
      contact: 'Contact',
    },
    hero: {
      name: 'Baizi',
      titleZh: '用 AI 和自学能力，把想法做成作品。',
      titleEn: 'Turning self-learning and AI into practical creative works.',
      viewWorks: 'View Works',
      contactMe: 'Contact Me',
    },
    about: {
      titleZh: 'About Me',
      titleEn: 'About Me',
      descriptionZh:
        '我是稗子，一个持续自学、用 AI 解决真实问题的创作者。我关注 AI 工具、内容创作、AIGC 视觉表达和个人效率提升，希望把零散的想法整理成可以展示、可以复用、可以持续迭代的作品。',
      descriptionEn:
        'I am Baizi, a self-taught creator exploring AI tools, AIGC visuals, content creation, and personal productivity. I turn scattered ideas into practical, reusable, and evolving creative works.',
      skills: [
        'AI Content Creation',
        'AIGC Visual Design',
        'PPT Design',
        'Personal Knowledge Management',
        'Self-learning',
        'Workflow Optimization',
      ],
    },
    works: {
      titleZh: 'Works',
      titleEn: 'Works',
      aigcTitleZh: 'AIGC Works',
      aigcTitleEn: 'AIGC Works',
      pptTitleZh: 'PPT Portfolio',
      pptTitleEn: 'PPT Portfolio',
      viewPreview: 'View Preview',
      downloadPdf: 'Download PDF',
      scrollMode: 'Scroll',
      gridMode: 'Grid',
    },
    contact: {
      titleZh: 'Contact',
      titleEn: 'Contact',
      email: 'yf20001226@gmail.com',
      xiaohongshu: 'Xiaohongshu: @Baizi',
      wechatOfficial: 'WeChat Official: Baizi',
      github: 'GitHub: github.com/baizi',
    },
    footer: {
      copyright: 'Copyright © 2026 Baizi',
      backToTop: 'Back to Top',
    },
  },
};

// Generate 27 AIGC works
const generateAigcWorks = (): WorkItem[] => {
  const works: WorkItem[] = [];
  for (let i = 1; i <= 27; i++) {
    const num = i.toString().padStart(2, '0');
    works.push({
      id: `aigc-${num}`,
      titleZh: `AIGC 视觉作品 ${num}`,
      titleEn: `AIGC Visual Work ${num}`,
      descriptionZh: '使用 AI 工具创作的视觉作品，探索创意与技术的结合。',
      descriptionEn: 'Visual work created with AI tools, exploring the combination of creativity and technology.',
      cover: `/works/aigc/aigc-${num}-cover.png`,
      tags: ['AIGC', 'Visual'],
    });
  }
  return works;
};

export const aigcWorks: WorkItem[] = generateAigcWorks();

export const pptWorks: PptItem[] = [
  {
    id: 'ppt-01',
    titleZh: '个人作品集 PPT',
    titleEn: 'Personal Portfolio PPT',
    descriptionZh: '用于展示个人项目、视觉设计和 AI 创作能力的作品集。',
    descriptionEn: 'Portfolio showcasing personal projects, visual design, and AI creative abilities.',
    cover: '/works/ppt/ppt-01-cover.png',
    pdfUrl: '/downloads/portfolio.pdf',
  },
];