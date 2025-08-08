import { useState } from 'react';
import { useAppContext } from '../contexts/AppContext';
import { ChatMessage } from '../types';

export const useAIChat = () => {
  const { state, dispatch } = useAppContext();
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = async (message: string) => {
    if (!message.trim()) return;

    // Add user message immediately
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: message,
      timestamp: new Date().toISOString(),
      articleContext: state.selectedArticle?.id
    };
    
    dispatch({ type: 'ADD_CHAT_MESSAGE', payload: userMessage });
    setIsTyping(true);

    try {
      const openaiApiKey = import.meta.env.VITE_OPENAI_API_KEY;
      let aiResponse: string;

      if (openaiApiKey && openaiApiKey !== 'your_openai_api_key_here') {
        // Use OpenAI API
        aiResponse = await callOpenAI(message, state.selectedArticle, openaiApiKey);
      } else {
        // Use enhanced fallback AI
        aiResponse = await generateEnhancedAIResponse(message, state.selectedArticle);
      }
      
      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: aiResponse,
        timestamp: new Date().toISOString(),
        articleContext: state.selectedArticle?.id
      };
      
      // Simulate typing delay
      setTimeout(() => {
        dispatch({ type: 'ADD_CHAT_MESSAGE', payload: aiMessage });
        setIsTyping(false);
      }, 1000 + Math.random() * 1000);
    } catch (error) {
      console.error('AI Chat Error:', error);
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: 'I apologize, but I encountered an error while processing your request. Please try again or rephrase your question.',
        timestamp: new Date().toISOString(),
        articleContext: state.selectedArticle?.id
      };
      
      setTimeout(() => {
        dispatch({ type: 'ADD_CHAT_MESSAGE', payload: errorMessage });
        setIsTyping(false);
      }, 1000);
    }
  };

  const clearChat = () => {
    dispatch({ type: 'CLEAR_CHAT' });
  };

  return {
    messages: state.chatMessages,
    isTyping,
    sendMessage,
    clearChat
  };
};

// OpenAI API integration
const callOpenAI = async (message: string, article: any, apiKey: string): Promise<string> => {
  const systemPrompt = `You are an expert AI assistant specializing in technology news analysis. You help users understand and discuss tech articles by providing insightful analysis, context, and answers.

When discussing articles, you should:
- Provide clear, concise explanations
- Offer relevant context and background information
- Compare with similar developments when appropriate
- Analyze implications and potential impacts
- Be conversational but informative

Always base your responses on the article content provided and your knowledge of the tech industry.`;

  const userPrompt = article 
    ? `Here's the article we're discussing:

Title: ${article.title}
Category: ${article.category}
Summary: ${article.summary}
Content: ${article.content}
Tags: ${article.tags.join(', ')}
Sentiment: ${article.sentiment}

User question: ${message}`
    : `User question: ${message}

Note: No specific article is selected. Please ask the user to select an article for more contextual discussion.`;

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      max_tokens: 500,
      temperature: 0.7
    })
  });

  if (!response.ok) {
    throw new Error(`OpenAI API error: ${response.status}`);
  }

  const data = await response.json();
  return data.choices[0]?.message?.content || 'I apologize, but I couldn\'t generate a response. Please try again.';
};

// Enhanced fallback AI response generator
const generateEnhancedAIResponse = async (message: string, article: any): Promise<string> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const lowerMessage = message.toLowerCase();
  
  if (!article) {
    return "I'd be happy to help you discuss tech news! Please select an article first so I can provide context-aware responses about the specific story you're interested in. Once you've selected an article, I can help you understand its implications, compare it with similar developments, or answer any questions you have about the technology involved.";
  }

  // Enhanced response patterns based on message analysis
  if (lowerMessage.includes('summarize') || lowerMessage.includes('summary') || lowerMessage.includes('tldr')) {
    return `## Summary of "${article.title}"

**Key Points:**
${article.summary}

**Category:** ${article.category}
**Sentiment:** ${article.sentiment}
**Read Time:** ${article.readTime} minutes

**Main Topics:** ${article.tags.slice(0, 3).join(', ')}

This ${article.category.toLowerCase()} story appears to have ${article.sentiment} implications for the industry. The article covers important developments that could impact ${article.tags[0].toLowerCase()} and related technologies.

Would you like me to dive deeper into any specific aspect of this story?`;
  }
  
  if (lowerMessage.includes('explain') || lowerMessage.includes('what does this mean') || lowerMessage.includes('help me understand')) {
    const categoryContext = {
      'AI/ML': 'artificial intelligence and machine learning ecosystem',
      'Startups': 'startup funding landscape and entrepreneurial ecosystem',
      'Cybersecurity': 'cybersecurity landscape and digital security practices',
      'Mobile': 'mobile technology and app development industry',
      'Web3': 'blockchain and decentralized technology space',
      'Cloud': 'cloud computing and infrastructure services',
      'DevTools': 'software development tools and developer experience',
      'Hardware': 'hardware innovation and semiconductor industry'
    };

    return `## Understanding "${article.title}"

This ${article.category} development is significant because it represents a key shift in the ${categoryContext[article.category] || 'technology industry'}.

**Why This Matters:**
- **Industry Impact:** This ${article.sentiment} development could influence how companies approach ${article.tags[0].toLowerCase()}
- **Technical Significance:** The story highlights important trends in ${article.category.toLowerCase()}
- **Market Implications:** Given the ${article.sentiment} sentiment, this could ${article.sentiment === 'positive' ? 'drive growth and innovation' : article.sentiment === 'negative' ? 'create challenges and require strategic responses' : 'lead to cautious but steady progress'}

**Key Technologies Involved:** ${article.tags.join(', ')}

The timing and context suggest this development will likely influence related areas and potentially spark similar moves from competitors or partners in the space.

What specific aspect would you like me to elaborate on?`;
  }
  
  if (lowerMessage.includes('competitive') || lowerMessage.includes('competition') || lowerMessage.includes('competitors') || lowerMessage.includes('market')) {
    return `## Competitive Analysis: "${article.title}"

**Market Position:**
This ${article.category} development positions the involved parties in an interesting competitive landscape.

**Competitive Implications:**
- **Direct Impact:** Companies working in ${article.tags[0].toLowerCase()} will need to assess their strategies
- **Market Response:** The ${article.sentiment} nature suggests competitors may ${article.sentiment === 'positive' ? 'accelerate their own initiatives to keep pace' : 'see opportunities to differentiate or capture market share'}
- **Industry Dynamics:** This could reshape how ${article.category.toLowerCase()} companies approach ${article.tags.slice(0, 2).join(' and ').toLowerCase()}

**Strategic Considerations:**
Given the ${article.readTime}-minute depth of coverage, this appears to be a substantial development that industry players will need to factor into their planning.

**Related Technologies:** ${article.tags.join(', ')}

The competitive landscape in ${article.category.toLowerCase()} is evolving rapidly, and this development adds another important data point for strategic decision-making.

Would you like me to explore specific competitive scenarios or compare this to similar recent developments?`;
  }
  
  if (lowerMessage.includes('future') || lowerMessage.includes('prediction') || lowerMessage.includes('what happens next') || lowerMessage.includes('implications')) {
    return `## Future Implications: "${article.title}"

**Short-term Outlook (3-6 months):**
- Industry analysis and strategic responses from key players
- Potential regulatory or policy discussions if applicable
- Market adjustment to this ${article.sentiment} development

**Medium-term Impact (6-18 months):**
- Implementation of related initiatives by competitors
- Evolution of ${article.tags[0].toLowerCase()} practices and standards
- Potential partnerships or acquisitions in the ${article.category.toLowerCase()} space

**Long-term Trajectory (18+ months):**
- Fundamental shifts in how ${article.category.toLowerCase()} operates
- New standards or best practices emerging
- Broader ecosystem effects on ${article.tags.slice(1, 3).join(' and ').toLowerCase()}

**Key Factors to Watch:**
- Adoption rates and user feedback
- Competitive responses and market dynamics
- Regulatory developments and industry standards
- Technology maturation and scalability

The ${article.sentiment} sentiment suggests the trajectory will likely be ${article.sentiment === 'positive' ? 'growth-oriented with strong industry support' : article.sentiment === 'negative' ? 'challenging, requiring careful navigation' : 'steady but cautious, with mixed industry reception'}.

What specific future scenario interests you most?`;
  }
  
  if (lowerMessage.includes('technical') || lowerMessage.includes('how does') || lowerMessage.includes('technology') || lowerMessage.includes('implementation')) {
    return `## Technical Analysis: "${article.title}"

**Core Technology:**
This ${article.category} story involves several key technical components related to ${article.tags[0].toLowerCase()}.

**Technical Architecture:**
- **Primary Focus:** ${article.tags[0]}
- **Supporting Technologies:** ${article.tags.slice(1, 3).join(', ')}
- **Implementation Complexity:** ${article.readTime > 4 ? 'High - requires significant technical expertise and resources' : 'Moderate - manageable with proper planning and execution'}

**Development Considerations:**
- **Scalability:** ${article.category} solutions need to handle enterprise-scale requirements
- **Integration:** Must work seamlessly with existing ${article.tags[1]?.toLowerCase() || 'technology'} infrastructure
- **Performance:** Critical for adoption in production environments

**Technical Challenges:**
- Standards compliance and interoperability
- Security and reliability requirements
- Performance optimization and resource management

**Industry Standards:**
The ${article.sentiment} reception suggests the technical approach ${article.sentiment === 'positive' ? 'aligns well with industry best practices' : article.sentiment === 'negative' ? 'may face technical or adoption challenges' : 'represents a balanced approach with trade-offs'}.

Would you like me to dive deeper into any specific technical aspect or implementation detail?`;
  }

  if (lowerMessage.includes('compare') || lowerMessage.includes('similar') || lowerMessage.includes('like this') || lowerMessage.includes('related')) {
    return `## Comparison Analysis: "${article.title}"

**Similar Developments:**
This ${article.category} story shares characteristics with other recent developments in the ${article.tags[0].toLowerCase()} space.

**Key Similarities:**
- **Technology Focus:** Like other ${article.category.toLowerCase()} initiatives, this involves ${article.tags[0].toLowerCase()}
- **Market Timing:** Aligns with broader industry trends toward ${article.tags[1]?.toLowerCase() || 'innovation'}
- **Sentiment Pattern:** The ${article.sentiment} reception is consistent with similar announcements

**Distinguishing Factors:**
- **Scope:** This development appears to have ${article.readTime > 4 ? 'comprehensive' : 'focused'} implications
- **Approach:** The strategy differs in its emphasis on ${article.tags.slice(0, 2).join(' and ').toLowerCase()}
- **Market Position:** Unique positioning within the ${article.category.toLowerCase()} landscape

**Historical Context:**
Recent ${article.category.toLowerCase()} developments have shown similar patterns, with ${article.sentiment} outcomes typically leading to ${article.sentiment === 'positive' ? 'increased investment and adoption' : article.sentiment === 'negative' ? 'market caution and strategic pivots' : 'measured progress and careful evaluation'}.

**Related Stories:**
You might find it interesting to look at other ${article.category} articles in the feed that cover ${article.tags[0].toLowerCase()} or ${article.tags[1]?.toLowerCase() || 'related technologies'}.

Would you like me to explore specific comparisons or highlight unique aspects of this development?`;
  }
  
  // Default comprehensive response
  return `## Analysis: "${article.title}"

Thanks for your question about this ${article.category} story. Here's my analysis:

**Article Overview:**
- **Category:** ${article.category}
- **Sentiment:** ${article.sentiment}
- **Key Topics:** ${article.tags.join(', ')}
- **Source:** ${article.source}

**Key Insights:**
This development in the ${article.category.toLowerCase()} space touches on several important themes. The ${article.sentiment} sentiment suggests this could have ${article.sentiment === 'positive' ? 'beneficial' : article.sentiment === 'negative' ? 'challenging' : 'mixed'} implications for the industry.

**Context & Significance:**
The story involves ${article.tags[0].toLowerCase()} and related technologies, which are increasingly important in today's tech landscape. Given the ${article.readTime}-minute read depth, this appears to be a ${article.readTime > 4 ? 'comprehensive and detailed' : 'focused and accessible'} coverage of the topic.

**Industry Impact:**
This development could influence how companies approach ${article.tags.slice(0, 2).join(' and ').toLowerCase()}, potentially affecting the broader ${article.category.toLowerCase()} ecosystem.

**Questions I can help with:**
- Detailed explanations of technical aspects
- Competitive landscape analysis
- Future implications and predictions
- Comparisons with similar developments
- Industry context and background

What specific aspect of this story would you like to explore further?`;
};