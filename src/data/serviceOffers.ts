/** Commercial scope approved by Nadia; no inferred rates or delivery estimates. */
export const serviceOffers = [
  {
    id: 'websites', number: '01',
    title: 'Websites & web apps', titleAr: 'المواقع وتطبيقات الويب',
    audience: 'For businesses and teams that need a clear, useful experience online.',
    audienceAr: 'للأنشطة التجارية والفرق التي تحتاج تجربة رقمية واضحة ومفيدة.',
    summary: 'From one-page introductions and business websites to store and app experiences.',
    summaryAr: 'من الصفحات التعريفية ومواقع الأعمال إلى تجارب المتاجر والتطبيقات.',
    includes: ['Discovery and content structure', 'User flows and responsive interface design', 'Organized design files and developer handoff'],
    includesAr: ['فهم الاحتياج وتنظيم المحتوى', 'مسارات المستخدم وتصميم واجهات متجاوبة', 'ملفات تصميم منظمة وتسليم للمطورين'],
    scope: 'Implementation and integrations are quoted separately and agreed in the proposal.',
    scopeAr: 'يُسعّر التنفيذ وخدمات الربط بشكل منفصل ويُحددان في العرض.',
    proofUrl: '/work',
  },
  {
    id: 'brand-presence', number: '02',
    title: 'Social media design', titleAr: 'تصميم منصات التواصل الاجتماعي',
    audience: 'For businesses that want their website and social channels to feel connected.',
    audienceAr: 'للأنشطة التجارية التي تريد هوية بصرية متناسقة بين الموقع وقنوات التواصل.',
    summary: 'A reusable visual system for social content that feels like part of your website.',
    summaryAr: 'نظام بصري قابل لإعادة الاستخدام لمحتوى التواصل ومتناسق مع موقعك.',
    includes: ['Reusable social media templates', 'Visual content aligned with your website', 'Editable files and usage guidance'],
    includesAr: ['قوالب قابلة لإعادة الاستخدام لمنصات التواصل', 'محتوى بصري متناسق مع موقعك', 'ملفات قابلة للتعديل وإرشادات للاستخدام'],
    scope: 'Deliverable quantities are agreed in the proposal. This offer is priced separately from website work.',
    scopeAr: 'تُحدد كميات المخرجات في العرض. تُسعّر هذه الخدمة بشكل منفصل عن أعمال المواقع.',
    proofUrl: '/visuals',
  },
] as const;

export const serviceProcess = [
  ['Discovery call', 'مكالمة أولية', 'We talk through what you need, who it is for, and your timeline.', 'نناقش ما تحتاجه، والجمهور المستهدف، والجدول الزمني.'],
  ['Proposal', 'العرض', 'Scope, deliverables, price, and timeline are agreed together.', 'نتفق على نطاق العمل والمخرجات والسعر والجدول الزمني.'],
  ['50% deposit', 'دفعة مقدمة ٥٠٪', 'The agreed deposit reserves your slot and starts the project.', 'الدفعة المتفق عليها تحجز الموعد وتبدأ المشروع.'],
  ['Design & delivery', 'التصميم والتسليم', 'Interfaces or templates, one revision round, and final handoff files.', 'تصميم الواجهات أو القوالب، وجولة تعديلات واحدة، وتسليم الملفات النهائية.'],
] as const;
