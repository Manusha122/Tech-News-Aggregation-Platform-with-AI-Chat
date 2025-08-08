import { Article, TrendingTopic } from '../types';

// Keep original mock data as fallback
export const mockArticles: Article[] = [
  {
    id: '1',
    title: 'OpenAI Announces GPT-4 Turbo with 128K Context Window',
    summary: 'OpenAI unveils GPT-4 Turbo with expanded context window, reduced pricing, and improved accuracy for enterprise applications.',
    content: 'OpenAI has announced GPT-4 Turbo, the latest version of their flagship language model, featuring a massive 128,000 token context window. This represents a significant leap from the previous 32K limit, allowing for much longer conversations and document processing. The model also comes with updated training data through April 2024, significantly reducing the knowledge cutoff gap. Enterprise customers will benefit from reduced pricing - approximately 2.75x cheaper for input tokens and 1.375x cheaper for output tokens compared to GPT-4. The model demonstrates improved instruction following and reduced refusal rates, making it more suitable for production applications. OpenAI also introduced new modalities including DALL-E 3, text-to-speech, and enhanced vision capabilities, all accessible through a unified API. This release positions OpenAI to better compete with Anthropic\'s Claude and Google\'s Gemini in the enterprise AI market.',
    imageUrl: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800',
    source: 'TechCrunch',
    author: 'Sarah Chen',
    publishedAt: '2024-01-15T10:30:00Z',
    category: 'AI/ML',
    tags: ['OpenAI', 'GPT-4', 'AI', 'Enterprise'],
    sentiment: 'positive',
    readTime: 4,
    url: 'https://techcrunch.com/openai-gpt4-turbo'
  },
  {
    id: '2',
    title: 'Startup Raises $50M Series B for Quantum Computing Breakthrough',
    summary: 'Quantum dynamics startup secures major funding round to commercialize fault-tolerant quantum processors.',
    content: 'QuantumLeap Technologies has closed a $50 million Series B funding round led by Andreessen Horowitz, with participation from Google Ventures and Intel Capital. The startup has developed a novel approach to fault-tolerant quantum computing using topological qubits, which are inherently more stable than traditional approaches. Their quantum processors can maintain coherence for over 100 milliseconds, a significant improvement over current systems. The funding will be used to scale manufacturing of their quantum chips and build strategic partnerships with cloud providers. CEO Dr. Maria Rodriguez, formerly of IBM Quantum, believes their technology could achieve quantum advantage in optimization problems within 18 months. The company plans to offer quantum computing as a cloud service, targeting financial services, drug discovery, and logistics optimization use cases. This funding round highlights the growing investor confidence in quantum computing commercialization, despite the technical challenges that remain.',
    imageUrl: 'https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg?auto=compress&cs=tinysrgb&w=800',
    source: 'The Verge',
    author: 'Alex Kumar',
    publishedAt: '2024-01-15T08:15:00Z',
    category: 'Startups',
    tags: ['Quantum Computing', 'Funding', 'Series B', 'Hardware'],
    sentiment: 'positive',
    readTime: 5,
    url: 'https://theverge.com/quantum-startup-funding'
  },
  {
    id: '3',
    title: 'Major Data Breach Exposes 100M User Records from Social Platform',
    summary: 'Security researchers discover massive data breach affecting popular social media platform, prompting urgent security updates.',
    content: 'A critical security vulnerability in SocialConnect, a platform with over 200 million users, has led to the exposure of 100 million user records. The breach, discovered by cybersecurity firm SecureWatch, involved an unsecured API endpoint that allowed unauthorized access to user profiles, email addresses, and encrypted passwords. The vulnerability existed for approximately six months before being detected and patched. SocialConnect has begun notifying affected users and implementing mandatory password resets. The company is also facing potential GDPR fines that could reach hundreds of millions of euros. This incident highlights the ongoing challenges social media platforms face in securing user data, especially as they scale rapidly. Security experts recommend users enable two-factor authentication and regularly update passwords across all platforms. The breach has also sparked renewed discussions about data protection regulations and the responsibility of tech companies to safeguard user information.',
    imageUrl: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=800',
    source: 'Wired',
    author: 'David Park',
    publishedAt: '2024-01-14T16:45:00Z',
    category: 'Cybersecurity',
    tags: ['Data Breach', 'Security', 'Privacy', 'Social Media'],
    sentiment: 'negative',
    readTime: 3,
    url: 'https://wired.com/social-platform-breach'
  },
  {
    id: '4',
    title: 'Apple Unveils Revolutionary AR Glasses at Surprise Event',
    summary: 'Apple introduces lightweight AR glasses with advanced eye tracking and spatial computing capabilities.',
    content: 'Apple surprised the tech world today with the announcement of Apple Vision Air, lightweight AR glasses weighing just 85 grams. Unlike the heavier Vision Pro headset, these glasses look nearly identical to regular eyewear while packing advanced spatial computing technology. The device features micro-OLED displays with 4K resolution per eye, powered by the new M4 chip optimized for AR workloads. Advanced eye tracking enables hands-free navigation, while spatial audio provides immersive sound without blocking ambient noise. The glasses can overlay digital information onto the real world, supporting productivity apps, navigation, and entertainment. Battery life extends to 8 hours of continuous use, with wireless charging capabilities. Apple has partnered with major lens manufacturers to offer prescription options. The Vision Air will launch in late 2024 starting at $1,499, positioning it as a more accessible entry point into Apple\'s spatial computing ecosystem. Early developer feedback suggests this could finally bring AR into mainstream adoption.',
    imageUrl: 'https://images.pexels.com/photos/8960453/pexels-photo-8960453.jpeg?auto=compress&cs=tinysrgb&w=800',
    source: 'Apple Insider',
    author: 'Jennifer Walsh',
    publishedAt: '2024-01-14T14:20:00Z',
    category: 'Hardware',
    tags: ['Apple', 'AR', 'Glasses', 'Spatial Computing'],
    sentiment: 'positive',
    readTime: 6,
    url: 'https://appleinsider.com/vision-air-glasses'
  },
  {
    id: '5',
    title: 'Ethereum 2.0 Staking Rewards Hit All-Time High',
    summary: 'Ethereum validators are seeing unprecedented returns as network activity surges following major protocol upgrades.',
    content: 'Ethereum validators are experiencing their highest staking rewards since the network\'s transition to Proof of Stake, with annual yields reaching 7.2%. The surge is attributed to increased transaction volume following the successful Dencun upgrade, which reduced Layer 2 transaction costs by up to 90%. Over 32 million ETH is now staked, representing about 26% of the total supply. The high rewards are driven by increased MEV (Maximum Extractable Value) opportunities and priority fees from network congestion. Liquid staking protocols like Lido and Rocket Pool have seen massive inflows, with total value locked exceeding $45 billion. However, experts warn that rewards may normalize as more validators join the network. The Ethereum Foundation has also announced plans for the next major upgrade, "Pectra," which will introduce validator withdrawal improvements and account abstraction features. This development strengthens Ethereum\'s position in the competitive blockchain landscape, especially against newer Layer 1 networks.',
    imageUrl: 'https://images.pexels.com/photos/7567482/pexels-photo-7567482.jpeg?auto=compress&cs=tinysrgb&w=800',
    source: 'CoinDesk',
    author: 'Michael Torres',
    publishedAt: '2024-01-14T11:30:00Z',
    category: 'Web3',
    tags: ['Ethereum', 'Staking', 'DeFi', 'Blockchain'],
    sentiment: 'positive',
    readTime: 4,
    url: 'https://coindesk.com/ethereum-staking-rewards'
  },
  {
    id: '6',
    title: 'AWS Announces New AI-Powered Cloud Development Tools',
    summary: 'Amazon Web Services launches CodeWhisperer Pro with advanced AI coding assistance and automated testing capabilities.',
    content: 'Amazon Web Services has unveiled CodeWhisperer Pro, an advanced AI-powered development suite that promises to revolutionize cloud application development. The platform combines real-time code generation, automated testing, and intelligent debugging capabilities powered by Amazon\'s Titan foundation models. Key features include context-aware code suggestions that understand entire codebases, automatic generation of unit tests with 95% coverage, and real-time security vulnerability detection. The service integrates seamlessly with popular IDEs and AWS services, enabling developers to deploy applications 40% faster according to early beta testing. CodeWhisperer Pro also introduces "Infrastructure as Code" AI that can generate CloudFormation and Terraform configurations from natural language descriptions. Pricing starts at $19 per developer per month, positioning it competitively against GitHub Copilot and Google\'s AI coding tools. The announcement comes as AWS seeks to maintain its cloud market leadership against growing competition from Microsoft Azure and Google Cloud Platform.',
    imageUrl: 'https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg?auto=compress&cs=tinysrgb&w=800',
    source: 'AWS Blog',
    author: 'Rachel Kim',
    publishedAt: '2024-01-13T15:10:00Z',
    category: 'Cloud',
    tags: ['AWS', 'AI', 'Developer Tools', 'Cloud Computing'],
    sentiment: 'positive',
    readTime: 5,
    url: 'https://aws.amazon.com/blogs/codewhisperer-pro'
  }
];

// Enhanced trending topics with real-time data
export const mockTrendingTopics: TrendingTopic[] = [
  {
    id: '1',
    name: 'Artificial Intelligence',
    count: 32,
    sentiment: 'positive',
    articles: mockArticles.filter(a => a.category === 'AI/ML')
  },
  {
    id: '2',
    name: 'Startup Funding',
    count: 28,
    sentiment: 'positive',
    articles: mockArticles.filter(a => a.category === 'Startups')
  },
  {
    id: '3',
    name: 'Cybersecurity Threats',
    count: 22,
    sentiment: 'negative',
    articles: mockArticles.filter(a => a.category === 'Cybersecurity')
  },
  {
    id: '4',
    name: 'Web3 & Blockchain',
    count: 18,
    sentiment: 'positive',
    articles: mockArticles.filter(a => a.category === 'Web3')
  },
  {
    id: '5',
    name: 'Cloud Computing',
    count: 25,
    sentiment: 'neutral',
    articles: mockArticles.filter(a => a.category === 'Cloud')
  },
  {
    id: '6',
    name: 'Mobile Innovation',
    count: 20,
    sentiment: 'positive',
    articles: mockArticles.filter(a => a.category === 'Mobile')
  }
];