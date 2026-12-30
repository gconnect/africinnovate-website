export type Course = {
  id: string
  title: string
  aliases?: string[]
  price: number
  summary: string
  topics: string[]
  outcome: string
  project: string
  pathways: string
}
export const typicalDuration = '3 months'
export const courses: Course[] = [
  {
    id: 'ai-automation', title: 'AI & Automation', aliases: ['artificial intelligence', 'agents'], price: 350000,
    summary: 'Learn to use AI tools and build practical automation workflows that solve everyday and business problems.',
    topics: ['Prompting and model selection', 'Workflow automation and integrations', 'Responsible AI and output evaluation'],
    outcome: 'Design, test and improve useful AI-assisted workflows.',
    project: 'A working automation that handles a repeatable business task.',
    pathways: 'AI workflow development, automation consulting, applied AI roles',
  },
  {
    id: 'blockchain', title: 'Blockchain', aliases: ['web3', 'solidity'], price: 350000,
    summary: 'Learn how decentralized systems work and develop applications using blockchain technology.',
    topics: ['Wallets and blockchain fundamentals', 'Solidity and smart contracts', 'Testnets, dApps and security basics'],
    outcome: 'Write and test a simple smart contract and connect it to an application.',
    project: 'A tested decentralized application using a test network.',
    pathways: 'Web3 development, smart-contract development, blockchain integration',
  },
  {
    id: 'web-development', title: 'Web Development', aliases: ['frontend', 'backend', 'full stack'], price: 300000,
    summary: 'Create accessible, responsive websites and learn how frontend and backend systems connect.',
    topics: ['HTML, CSS and JavaScript', 'Responsive interfaces', 'APIs and web application workflows'],
    outcome: 'Build, test and publish a responsive web application.',
    project: 'A real-world website or web app demonstrating your skills.',
    pathways: 'Frontend development, web development, junior full-stack roles',
  },
  {
    id: 'data-analysis', title: 'Data Analytics', aliases: ['data analysis', 'business intelligence', 'analytics'], price: 300000,
    summary: 'Turn raw data into useful insights using spreadsheets, queries and clear visualizations.',
    topics: ['Data cleaning and spreadsheets', 'SQL and exploratory analysis', 'Charts, dashboards and reporting'],
    outcome: 'Analyze a dataset and communicate evidence-based findings.',
    project: 'An interactive dashboard with a clear analytical story.',
    pathways: 'Data analysis, business intelligence, reporting and research support',
  },
  {
    id: 'cyber-security', title: 'Cyber Security', aliases: ['cybersecurity', 'information security'], price: 350000,
    summary: 'Understand digital risks and build foundational skills for defending systems and protecting information.',
    topics: ['Networks and security fundamentals', 'Identity, access and safe practices', 'Defensive analysis in controlled labs'],
    outcome: 'Recognize common risks, practice defensive controls and document findings responsibly.',
    project: 'A supervised risk assessment and security improvement report.',
    pathways: 'Security support, SOC analyst entry routes, governance and risk support',
  },
  {
    id: 'digital-marketing', title: 'Digital Marketing', aliases: ['social media', 'seo', 'content'], price: 250000,
    summary: 'Plan, create and measure digital campaigns that help organizations reach their target audiences.',
    topics: ['Audience research and content strategy', 'SEO, social channels and campaign planning', 'Performance measurement and reporting'],
    outcome: 'Create and evaluate a campaign using clear goals and metrics.',
    project: 'A campaign plan, creative samples and performance report.',
    pathways: 'Digital marketing, social media management, content and SEO support',
  },
  {
    id: 'mobile-development', title: 'Mobile Development', aliases: ['app development', 'mobile apps'], price: 300000,
    summary: 'Create mobile app experiences and learn how apps handle data, screens and service integrations.',
    topics: ['App interfaces and navigation', 'State, data and APIs', 'Testing and deployment fundamentals'],
    outcome: 'Develop and test a functional mobile app prototype.',
    project: 'A working multi-screen mobile application.',
    pathways: 'Mobile app development, application support, junior software roles',
  },
  {
    id: 'product-design', title: 'Product Design (UI/UX)', aliases: ['product design', 'ui ux', 'ui/ux design', 'figma'], price: 250000,
    summary: 'Design digital products around real user needs, from research to a polished interactive prototype.',
    topics: ['User research and problem definition', 'Wireframes and visual design', 'Prototyping and usability testing'],
    outcome: 'Translate a user problem into a usable, testable digital product design.',
    project: 'An end-to-end UX case study with interactive prototype.',
    pathways: 'UI/UX design, product design, UX research support',
  },
  {
    id: 'devops', title: 'DevOps', aliases: ['cloud', 'ci cd', 'deployment'], price: 350000,
    summary: 'Understand how software moves reliably from development to deployment through repeatable workflows.',
    topics: ['Git, Linux and deployment basics', 'Continuous integration and containers', 'Monitoring and release practices'],
    outcome: 'Build and document an automated workflow for a small application.',
    project: 'A reproducible development and deployment pipeline.',
    pathways: 'DevOps support, cloud operations, junior infrastructure roles',
  },
  {
    id: 'product-management', title: 'Product Management', aliases: ['product manager', 'roadmap', 'discovery'], price: 250000,
    summary: 'Learn to understand customer problems, prioritize the right features and guide product decisions.',
    topics: ['Discovery and user interviews', 'Requirements, roadmaps and prioritization', 'Metrics and product delivery'],
    outcome: 'Plan a product from problem definition through measurable goals.',
    project: 'A product brief, prioritized roadmap and success metrics.',
    pathways: 'Associate product management, product operations, business analysis',
  },
]
export function formatCourseFee(price: number) {
  return '₦' + price.toLocaleString('en-NG')
}
export function filterCourses(query: string) {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  return courses.filter(course => {
    const haystack = [course.title, ...(course.aliases || []), course.summary, ...course.topics, course.outcome, course.pathways].join(' ').toLowerCase()
    return words.every(word => haystack.includes(word))
  })
}
