const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();
const isIfEmpty = process.argv.includes('--if-empty');

async function main() {
  if (isIfEmpty) {
    const [adminCount, serviceCount] = await Promise.all([
      prisma.admin.count(),
      prisma.service.count(),
    ]);
    if (adminCount > 0 || serviceCount > 0) {
      console.log('Database already contains data; skipping initial seed.');
      return;
    }
  }

  console.log('Seeding initial data for GYR Studio...');

  // 1. Create Default Admin
  const adminPasswordHash = await bcrypt.hash('admin123456', 10);
  await prisma.admin.upsert({
    where: { email: 'admin@gyrstudio.com' },
    update: {},
    create: {
      email: 'admin@gyrstudio.com',
      passwordHash: adminPasswordHash,
      name: 'GYR Admin',
      role: 'ADMIN',
    },
  });

  // 2. Clear & Seed Services
  await prisma.service.deleteMany();
  const services = [
    {
      slug: 'creative-ideation-content',
      order: 1,
      icon: 'Lightbulb',
      titleEn: 'Creative Ideation & Content Creation',
      titleAr: 'الأفكار الإبداعية وصناعة المحتوى',
      taglineEn: 'Turning bold ideas into viral narratives & scripts',
      taglineAr: 'بنطوّر أفكار للبراند والحملات، ونحوّلها لخطة محتوى ونصوص تناسب رسالتك وجمهورك',
      descriptionEn: 'We develop breakthrough concepts for your brand and campaigns, translating them into content plans and scripts tailored to your message and target audience.',
      descriptionAr: 'بنطوّر أفكار للبراند والحملات، ونحوّلها لخطة محتوى ونصوص تناسب رسالتك وجمهورك عشان تلمس احتياجهم وتشد انتباههم.',
      pointsEn: JSON.stringify([
        'Creative ideas for campaigns & engaging content',
        'Strategic content planning, copywriting & scriptwriting',
        'Transforming conceptual ideas into visual & video stories'
      ]),
      pointsAr: JSON.stringify([
        'أفكار إبداعية للمحتوى والحملات.',
        'تخطيط المحتوى وكتابة النصوص والكابشن.',
        'تحويل الأفكار لمحتوى بصري وفيديو.'
      ]),
    },
    {
      slug: 'graphic-design-branding',
      order: 2,
      icon: 'Palette',
      titleEn: 'Graphic Design & Brand Identity',
      titleAr: 'التصميم الجرافيكي والهوية البصرية',
      taglineEn: 'Distinctive visual presence that commands attention',
      taglineAr: 'بنبني الشكل البصري للبراند، ونطبّقه على تصميماته عشان يظهر بشخصية واضحة ومتناسقة',
      descriptionEn: 'We craft and elevate your brand visual identity, applying cohesive design systems across all touchpoints so your business stands out with character and authority.',
      descriptionAr: 'بنبني الشكل البصري للبراند، ونطبّقه على تصميماته عشان يظهر بشخصية واضحة ومتناسقة تترسخ في ذهن العميل.',
      pointsEn: JSON.stringify([
        'Full brand identity & visual guidelines design',
        'High-converting social media creatives',
        'Visual assets for marketing campaigns & brand content'
      ]),
      pointsAr: JSON.stringify([
        'تصميم الهوية البصرية المتكاملة.',
        'تصميمات السوشيال ميديا الاحترافية.',
        'التصميمات البصرية للحملات والمحتوى التسويقي.'
      ]),
    },
    {
      slug: 'photography-video-production',
      order: 3,
      icon: 'Video',
      titleEn: 'Photography & Video Production',
      titleAr: 'التصوير وإنتاج الفيديو',
      taglineEn: 'Cinematic commercials, 3D, and AI-powered video ads',
      taglineAr: 'بنحوّل الفكرة لصور وفيديوهات، من التصوير لحد المونتاج والتجهيز للنشر',
      descriptionEn: 'We turn creative concepts into high-end visuals and cinematic videos, from on-ground filming and 3D/AI generation to surgical post-production and editing.',
      descriptionAr: 'بنحوّل الفكرة لصور وفيديوهات، من التصوير لحد المونتاج والتجهيز للنشر بكل احترافية وجودة عالية.',
      pointsEn: JSON.stringify([
        'High-resolution commercial photography',
        'Cinematic & AI-generated video production',
        'Precision video editing & platform-specific tailoring (Reels, TikTok, YouTube)'
      ]),
      pointsAr: JSON.stringify([
        'التصوير الفوتوغرافي التجاري.',
        'تصوير الفيديو والإنتاج الرقمي المدعوم بالذكاء الاصطناعي.',
        'مونتاج الفيديوهات وتجهيزها للمنصة المناسبة.'
      ]),
    },
    {
      slug: 'social-media-management',
      order: 4,
      icon: 'Share2',
      titleEn: 'Social Media Management',
      titleAr: 'إدارة السوشيال ميديا',
      taglineEn: 'Consistent brand presence & community growth',
      taglineAr: 'بنرتّب وجود البراند على السوشيال ميديا، من خطة المحتوى وكتابة الكابشن لحد النشر وإدارة الصفحات',
      descriptionEn: 'We orchestrate your entire social media presence: from editorial calendar planning and persuasive copy to systematic publishing and community management.',
      descriptionAr: 'بنرتّب وجود البراند على السوشيال ميديا، من خطة المحتوى وكتابة الكابشن لحد النشر وإدارة الصفحات لبناء جمهور وفيّ.',
      pointsEn: JSON.stringify([
        'Content calendar strategy & monthly planning',
        'Engaging caption writing & post optimization',
        'Automated publishing & brand page management'
      ]),
      pointsAr: JSON.stringify([
        'إعداد خطة المحتوى الدورية.',
        'كتابة الكابشن وتجهيز المنشورات الجذابة.',
        'نشر المحتوى وإدارة صفحات البراند والتفاعل.'
      ]),
    },
    {
      slug: 'paid-advertising-campaigns',
      order: 5,
      icon: 'TrendingUp',
      titleEn: 'Paid Ads & Media Buying',
      titleAr: 'الإعلانات الممولة',
      taglineEn: 'ROI-driven ad campaigns that drive sales & scale',
      taglineAr: 'بنجهّز وننفّذ الحملات الإعلانية على منصات التواصل المختلفة، حسب هدف البراند والجمهور اللي عايز يوصل له',
      descriptionEn: 'We build and scale paid media campaigns across Meta, TikTok, Google, and Snapchat, engineered around your target audience and conversion objectives.',
      descriptionAr: 'بنجهّز وننفّذ الحملات الإعلانية على منصات التواصل المختلفة، حسب هدف البراند والجمهور اللي عايز يوصل له لتحقيق أعلى عائد استثمار.',
      pointsEn: JSON.stringify([
        'High-converting ad creative angles & copy testing',
        'Precision campaign setup, execution & scaling',
        'Multi-platform media buying (Meta, TikTok, Google, Snapchat)'
      ]),
      pointsAr: JSON.stringify([
        'أفكار ومحتوى وتصميمات مخصصة للإعلانات.',
        'إعداد وتشغيل وإدارة الحملات الممولة باحترافية.',
        'اختيار المنصات المناسبة لكل حملة وتحليل النتائج.'
      ]),
    },
    {
      slug: 'web-design-development',
      order: 6,
      icon: 'Globe',
      titleEn: 'Web Design & Development',
      titleAr: 'تصميم وإنشاء المواقع',
      taglineEn: 'High-performance websites designed for maximum conversions',
      taglineAr: 'بنصمّم ونبني مواقع للبراندات، تعرض هويتها وخدماتها بشكل منظم وتسهّل على الزائر يفهم النشاط ويتواصل معاه',
      descriptionEn: 'We design and engineer bespoke web experiences that embody your brand identity, organize your services seamlessly, and convert visitors into loyal clients.',
      descriptionAr: 'بنصمّم ونبني مواقع للبراندات، تعرض هويتها وخدماتها بشكل منظم وتسهّل على الزائر يفهم النشاط ويتواصل معاه ويشتري بسهولة.',
      pointsEn: JSON.stringify([
        'Tailored UI/UX design matching your brand aesthetic',
        'Fast, mobile-responsive, modern web architecture',
        'Clear service presentation & high-converting lead funnels'
      ]),
      pointsAr: JSON.stringify([
        'تصميم شكل الموقع بما يناسب هوية البراند بدقة.',
        'إنشاء صفحات الموقع وتنظيم محتواها وسرعة تصفحها.',
        'عرض الخدمات وبيانات التواصل ومسارات التحويل بشكل واضح.'
      ]),
    },
    {
      slug: 'sales-support-deal-closing',
      order: 7,
      icon: 'CheckCircle2',
      titleEn: 'Sales Support & Deal Closing',
      titleAr: 'دعم المبيعات وإغلاق الصفقات',
      taglineEn: 'Bridging marketing leads to signed deals & revenue',
      taglineAr: 'بنساعد في التواصل البيعي وعرض الخدمة ومتابعة المناقشات مع العميل لحد الاتفاق، حسب نطاق الشغل المتفق عليه',
      descriptionEn: 'We empower your commercial pipeline through persuasive sales presentations, strategic client outreach, and deal closing negotiation support.',
      descriptionAr: 'بنساعد في التواصل البيعي وعرض الخدمة ومتابعة المناقشات مع العميل لحد الاتفاق، حسب نطاق الشغل المتفق عليه لتعظيم معدل التحويل.',
      pointsEn: JSON.stringify([
        'Sales pitch decks & client presentation materials',
        'Follow-up strategies and deal negotiations support',
        'Lead qualification and closing alignment'
      ]),
      pointsAr: JSON.stringify([
        'صياغة عروض الأسعار ونماذج تقديم الخدمات.',
        'المتابعة المستمرة للمناقشات مع العملاء المحتملين.',
        'دعم إغلاق الصفقات والوصول للاتفاق النهائي.'
      ]),
    },
  ];

  for (const s of services) {
    await prisma.service.create({ data: s });
  }

  // 3. Clear & Seed Portfolio Items
  await prisma.portfolioItem.deleteMany();
  const portfolioItems = [
    {
      order: 1,
      category: 'Commercial',
      titleEn: 'Aura Luxury Beverage Campaign',
      titleAr: 'حملة مشروبات أورا الفاخرة',
      descriptionEn: 'Photorealistic AI commercial crafted for high-impact social ads.',
      descriptionAr: 'إعلان تجاري فائق الواقعية تم إنتاجه بالكامل لاستهداف الحملات الإعلانية.',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-fashion-model-in-neon-light-39875-large.mp4',
      posterUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
      client: 'Aura Beverages',
      featured: true,
    },
    {
      order: 2,
      category: '3D Animation',
      titleEn: 'Nebula Tech Brand Film',
      titleAr: 'فيلم العلامة التجارية - نيبولا تيك',
      descriptionEn: 'Pixar-style 3D animation showing futuristic brand storytelling.',
      descriptionAr: 'أنيميشن ثلاثي الأبعاد بأسلوب سينمائي يروي قصة العلامة التجارية.',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-set-of-plateaus-seen-from-the-sky-in-a-sunset-26070-large.mp4',
      posterUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
      client: 'Nebula Labs',
      featured: true,
    },
    {
      order: 3,
      category: 'UGC & Social',
      titleEn: 'Lumina Skincare Viral Hook Ads',
      titleAr: 'سلسلة خطافات إعلانية لمنتجات لومينا',
      descriptionEn: 'Native UGC-style hooks engineered for TikTok and Instagram Reels.',
      descriptionAr: 'إعلانات تفاعلية بأسلوب UGC مخصصة للانتشار السريع على تيك توك وإنستغرام.',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-hands-holding-a-smartphone-with-a-green-screen-42358-large.mp4',
      posterUrl: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80',
      client: 'Lumina Skin',
      featured: true,
    },
    {
      order: 4,
      category: 'Brand Identity',
      titleEn: 'Kalyon Coffee Co. Visual Identity',
      titleAr: 'الهوية البصرية المتكاملة - كاليون كوفي',
      descriptionEn: 'End-to-end branding, packaging design, and launch campaign.',
      descriptionAr: 'بناء هوية بصرية كاملة وتصميم عبوات المنتجات وحملة الإطلاق.',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-barista-making-a-latte-art-41875-large.mp4',
      posterUrl: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80',
      client: 'Kalyon Coffee',
      featured: true,
    },
    {
      order: 5,
      category: 'Product Film',
      titleEn: 'Chronos Smartwatch 3D Explainer',
      titleAr: 'فيديو شرح ثلاثي الأبعاد لساعة كرونوس',
      descriptionEn: 'Micro-detail 3D product render highlighting premium engineering.',
      descriptionAr: 'استعراض دقيق ثلاثي الأبعاد يسلط الضوء على تفاصيل ومميزات المنتج.',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-young-woman-looking-at-her-smartwatch-41131-large.mp4',
      posterUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
      client: 'Chronos Gear',
      featured: true,
    },
    {
      order: 6,
      category: 'Commercial',
      titleEn: 'Elysian Fragrance Cinematic Reel',
      titleAr: 'ريل سينمائي لعطور إيليزيان',
      descriptionEn: 'High luxury visual aesthetics with zero physical filming days.',
      descriptionAr: 'إنتاج إعلاني فاخر بدون الحاجة لأيام تصوير تقليدية مجهدة.',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-woman-applying-perfume-on-her-neck-43285-large.mp4',
      posterUrl: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=800&q=80',
      client: 'Elysian Parfums',
      featured: true,
    },
  ];

  for (const item of portfolioItems) {
    await prisma.portfolioItem.create({ data: item });
  }

  // 4. Clear & Seed Social Links
  await prisma.socialLink.deleteMany();
  const socials = [
    {
      platform: 'WhatsApp',
      url: 'https://wa.me/201055100057',
      labelEn: 'WhatsApp Chat',
      labelAr: 'تواصل عبر واتساب',
      icon: 'MessageCircle',
      order: 1,
      isActive: true,
    },
    {
      platform: 'Phone',
      url: 'tel:+201055100057',
      labelEn: 'Direct Phone',
      labelAr: 'اتصال هاتفي مباشر',
      icon: 'Phone',
      order: 2,
      isActive: true,
    },
    {
      platform: 'Instagram',
      url: 'https://instagram.com/gyrstudio',
      labelEn: 'Instagram',
      labelAr: 'إنستغرام',
      icon: 'Instagram',
      order: 3,
      isActive: true,
    },
    {
      platform: 'LinkedIn',
      url: 'https://linkedin.com/company/gyrstudio',
      labelEn: 'LinkedIn',
      labelAr: 'لينكد إن',
      icon: 'Linkedin',
      order: 4,
      isActive: true,
    },
    {
      platform: 'Facebook',
      url: 'https://facebook.com/gyrstudio',
      labelEn: 'Facebook',
      labelAr: 'فيسبوك',
      icon: 'Facebook',
      order: 5,
      isActive: true,
    },
    {
      platform: 'TikTok',
      url: 'https://tiktok.com/@gyrstudio',
      labelEn: 'TikTok',
      labelAr: 'تيك توك',
      icon: 'Video',
      order: 6,
      isActive: true,
    },
  ];

  for (const s of socials) {
    await prisma.socialLink.create({ data: s });
  }

  // 5. Clear & Seed FAQs
  await prisma.faq.deleteMany();
  const faqs = [
    {
      order: 1,
      questionEn: 'What is GYR Studio, and how do you help brands?',
      questionAr: 'ما هو استوديو GYR Studio، وكيف نساعد علامتك التجارية؟',
      answerEn: 'GYR Studio is an integrated creative and production studio. We bridge strategy, ideation, content creation, visual identity, video production, paid ads, and web development to build an omnipresent, cohesive brand that drives measurable commercial growth.',
      answerAr: 'استوديو GYR Studio هو شريكك الإبداعي المتكامل؛ بنربط الفكرة بالمحتوى والتصميم والإنتاج المرئي والإعلانات الممولة وإنشاء المواقع، عشان يكون لبراندك حضور واضح ومؤثر يحقق أعلى مبيعات.',
    },
    {
      order: 2,
      questionEn: 'Can I choose single services or full end-to-end packages?',
      questionAr: 'هل يمكنني طلب خدمة معينة بشكل مستقل أم باقة متكاملة؟',
      answerEn: 'Both! Every service can function as a standalone delivery (such as a video campaign, identity design, or ad management) or as part of an end-to-end synergistic brand package tailored specifically to your stage of growth.',
      answerAr: 'بالتأكيد! كل خدمة ممكن تكون مستقلة (مثل إنتاج حملة فيديو، أو تصميم هوية، أو إدارة حملات)، أو ضمن باقة خدمات متكاملة ومترابطة حسب احتياج ومرحلة مشروعك.',
    },
    {
      order: 3,
      questionEn: 'How does the booking & consultation call work?',
      questionAr: 'كيف تتم آلية حجز واستشارة المكالمة المجانية؟',
      answerEn: 'You pick a 30-minute date and time that fits your schedule directly on our calendar. The call syncs instantly to Google Calendar and our team, where we discuss your brand goals, review your current creative assets, and provide actionable concepts.',
      answerAr: 'بكل سهولة تختار اليوم والوقت المناسب لك عبر التقويم التفاعلي في الموقع، وتصلك دعوة مباشرة على Google Calendar. في المكالمة بنناقش أهداف براندك ونقترح أفكاراً عملية للتنفيذ فوراً.',
    },
    {
      order: 4,
      questionEn: 'How fast is your production turnaround?',
      questionAr: 'كم يستغرق تنفيذ وتسليم المشاريع؟',
      answerEn: 'Because we integrate cutting-edge AI and agile digital workflows with experienced creative direction, ad concepts and test-ready variations can be delivered in 5 to 7 working days, without the multi-month delays of traditional agencies.',
      answerAr: 'بفضل دمج الذكاء الاصطناعي مع الخبرة الإبداعية وسرعة التنفيذ، بنسلّم الحملات والنسخ الإعلانية الجاهزة للاختبار في غضون 5 إلى 7 أيام عمل بدون شهور الانتظار للإنتاج التقليدي.',
    },
    {
      order: 5,
      questionEn: 'Do you work with international brands and agencies?',
      questionAr: 'هل تعملون مع البراندات والوكالات خارج مصر وفي الخليج والعالم؟',
      answerEn: 'Yes! We collaborate with brands and e-commerce companies across Egypt, Saudi Arabia, the UAE, the Gulf, and globally with seamless remote workflows and localized messaging.',
      answerAr: 'نعم! بنتعاون مع براندات ومتاجر إلكترونية في مصر، السعودية، الإمارات، الخليج العربي، وحول العالم عبر دورات عمل رقمية سلسة وتواصل مباشر.',
    },
  ];

  for (const faq of faqs) {
    await prisma.faq.create({ data: faq });
  }

  // 6. Seed Site Settings
  await prisma.siteSetting.deleteMany();
  const settings = [
    { key: 'phone', value: '+201055100057', description: 'Primary contact phone' },
    { key: 'whatsapp', value: '+201055100057', description: 'Primary WhatsApp number' },
    { key: 'email', value: 'hello@gyrstudio.com', description: 'Primary studio email' },
    { key: 'google_calendar_sync_enabled', value: 'true', description: 'Google Calendar sync integration flag' },
    { key: 'google_calendar_id', value: 'primary', description: 'Target Google Calendar ID' },
    { key: 'site_title_en', value: 'GYR Studio | Creative Production, Branding & Growth', description: 'Site Title EN' },
    { key: 'site_title_ar', value: 'GYR Studio | استوديو الإنتاج الإبداعي والهوية وصناعة المحتوى', description: 'Site Title AR' },
    { key: 'site_desc_en', value: 'From concept to market success. Integrated creative strategy, branding, AI/3D video production, paid ads, and web design for ambitious brands.', description: 'Site Description EN' },
    { key: 'site_desc_ar', value: 'بنربط الفكرة بالمحتوى والتصميم والتنفيذ حتى النجاح. استوديو متكامل يخدم البراندات في الهوية البصرية، إنتاج الفيديو، الإعلانات الممولة، وتصميم المواقع.', description: 'Site Description AR' },
    { key: 'hero_video_url', value: 'https://assets.mixkit.co/videos/preview/mixkit-fashion-model-in-neon-light-39875-large.mp4', description: 'Hero Showreel Video URL' },
    { key: 'hero_poster_url', value: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80', description: 'Hero Showreel Poster URL' },
    { key: 'telegram_enabled', value: 'true', description: 'Enable Telegram lead notifications' },
    { key: 'telegram_bot_token', value: '', description: 'Telegram Bot Token from @BotFather' },
    { key: 'telegram_chat_id', value: '', description: 'Telegram destination Chat or Channel ID' },
  ];

  for (const s of settings) {
    await prisma.siteSetting.create({ data: s });
  }

  // 7. Seed Available Slots (Sunday to Thursday & Saturday, skipping Friday)
  await prisma.availableSlot.deleteMany();
  for (const day of [0, 1, 2, 3, 4, 6]) {
    await prisma.availableSlot.create({
      data: {
        dayOfWeek: day,
        startTime: '10:00',
        endTime: '18:00',
        slotDuration: 60,
        isActive: true,
      },
    });
  }

  console.log('GYR Studio database successfully seeded!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
