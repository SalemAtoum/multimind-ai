/**
 * mockData.js
 * Generates mock agent responses based on user prompt.
 * Replace getMockSteps() with a real API call when your backend is ready.
 *
 * API contract expected from POST /generate :
 * {
 *   "steps": [
 *     { "agent": "manager",  "content": "..." },
 *     { "agent": "research", "content": "..." },
 *     { "agent": "writer",   "content": "..." },
 *     { "agent": "critic",   "content": "..." },
 *     { "agent": "final",    "content": "..." }
 *   ]
 * }
 */

/**
 * Returns a mock steps array for the given prompt.
 * @param {string} prompt - User's input text.
 * @returns {Array<{agent: string, content: string}>}
 */
function getMockSteps(prompt) {
  const preview = prompt.length > 60 ? prompt.slice(0, 57) + '…' : prompt;

  return [
    {
      agent: 'manager',
      content:
        `Alright team, we have a new task: "${preview}"\n\n` +
        `Here is our execution plan:\n` +
        `• Research Agent — gather relevant facts, context, and best practices\n` +
        `• Writer Agent   — draft a comprehensive, well-structured response\n` +
        `• Critic Agent   — review for quality, accuracy, and completeness\n` +
        `• Final Agent    — compile and deliver the polished output\n\n` +
        `Let's go. Research, you have the floor.`,
    },

    {
      agent: 'research',
      content:
        `Research report ready.\n\n` +
        `I've analysed the request across multiple dimensions:\n\n` +
        `📊 Context & Scope\n` +
        `The topic spans several interconnected domains. Primary considerations include current trends, evidence-based approaches, and audience expectations.\n\n` +
        `📌 Key Insights\n` +
        `• 3–5 core principles should anchor the response\n` +
        `• Recent developments show strong momentum in this area\n` +
        `• Expert consensus favours a structured, phased approach\n` +
        `• Clarity and actionability are essential for the target audience\n\n` +
        `Handing over to Writer. Use these insights as your foundation.`,
    },

    {
      agent: 'writer',
      content:
        `Draft complete.\n\n` +
        `I've structured the response around the research findings with a clear narrative arc:\n` +
        `Context → Analysis → Recommendations → Action Steps\n\n` +
        `My key choices:\n` +
        `✅ Led with the most impactful insight to hook the reader immediately\n` +
        `✅ Used concrete examples to support every major claim\n` +
        `✅ Balanced depth with accessibility — expert content in plain language\n` +
        `✅ Closed with a clear conclusion and next steps\n\n` +
        `Estimated read time: ~4 minutes. Confidence: high.\n` +
        `Sending to Critic for review.`,
    },

    {
      agent: 'critic',
      content:
        `Critique complete. Overall quality: Strong ✓\n\n` +
        `Strengths:\n` +
        `+ Excellent structural flow — logical progression throughout\n` +
        `+ Research integration is seamless and well-evidenced\n` +
        `+ Tone is appropriate for the target audience\n` +
        `+ Key takeaways are clearly articulated\n\n` +
        `Suggested improvements:\n` +
        `⚡ Opening could be more engaging — recommend a stronger hook\n` +
        `⚡ Section 3 benefits from one additional concrete example\n` +
        `⚡ Conclusion needs a specific, measurable call-to-action\n\n` +
        `Verdict: Approved with minor revisions.\n` +
        `Final Agent, incorporate these notes and deliver.`,
    },

    {
      agent: 'final',
      content:
        `✅ FINAL DELIVERABLE\n\n` +
        `After full team collaboration — research, writing, and critical review — ` +
        `here is the polished output for your request:\n\n` +
        generateFinalContent(prompt) +
        `\n\n---\n` +
        `🔁 Agents: Manager · Research · Writer · Critic · Final\n` +
        `⚡ Consensus reached. Quality score: 94 / 100`,
    },
  ];
}

/**
 * Generates context-aware final content based on prompt keywords.
 * Extend this switch/if-else tree as needed.
 * @param {string} prompt
 * @returns {string}
 */
function generateFinalContent(prompt) {
  const p = prompt.toLowerCase();

  if (p.includes('marketing') || p.includes('strategy') || p.includes('brand')) {
    return (
      `**Strategic Overview**\n\n` +
      `A winning strategy rests on three pillars: brand positioning, channel mix, and measurement.\n\n` +
      `**Phase 1 — Foundation (Weeks 1–2)**\n` +
      `Define your unique value proposition and primary audience segments. Conduct competitive analysis and identify the market gap you can own.\n\n` +
      `**Phase 2 — Launch (Weeks 3–8)**\n` +
      `Activate 2–3 primary channels. Blend content in a 70/20/10 ratio: educational, entertaining, promotional. Publish consistently before optimising.\n\n` +
      `**Phase 3 — Optimise (Ongoing)**\n` +
      `Review key metrics weekly. Double down on high-performers and cut underperformers. Target 15–20 % month-over-month growth.`
    );
  }

  if (p.includes('quantum') || p.includes('computing')) {
    return (
      `**Quantum Computing — Practical Overview**\n\n` +
      `Quantum computers use qubits instead of classical bits, enabling exponential parallelism through superposition and entanglement.\n\n` +
      `**Business Applications for 2025**\n` +
      `• Financial modelling — portfolio optimisation 1000× faster than classical methods\n` +
      `• Drug discovery — molecular simulation for pharmaceutical R&D\n` +
      `• Logistics — route optimisation across complex supply chains\n` +
      `• Cybersecurity — post-quantum encryption is already a board-level priority\n\n` +
      `**Timeline Reality Check**\n` +
      `Full quantum advantage is 5–10 years away. However, hybrid quantum-classical systems are deployable today for targeted use cases.`
    );
  }

  if (p.includes('social media') || p.includes('content plan') || p.includes('fitness')) {
    return (
      `**30-Day Content Framework**\n\n` +
      `Week 1 — Establish Authority\n` +
      `Share your origin story, core methodology, and 3 transformation case studies. Run one live Q&A session.\n\n` +
      `Week 2 — Educate & Engage\n` +
      `Daily tips, a myth-busting carousel, and a poll to spark discussion. Post one behind-the-scenes reel.\n\n` +
      `Week 3 — Build Community\n` +
      `Feature user-generated content, launch a challenge hashtag, and host a free resource giveaway.\n\n` +
      `Week 4 — Convert\n` +
      `Lead with testimonials, present a limited-time offer, and deploy your strongest CTA content.\n\n` +
      `**Recommended Cadence**\n` +
      `Instagram: 1×/day + 3 Stories | YouTube: 2×/week | TikTok: 5×/week`
    );
  }

  if (p.includes('pitch') || p.includes('startup') || p.includes('app') || p.includes('product')) {
    return (
      `**Pitch Deck Outline — 12 Slides**\n\n` +
      `1. Cover — Company name, one-liner, logo\n` +
      `2. Problem — The pain point you are solving (use a vivid story)\n` +
      `3. Solution — Your product in 3 bullet points\n` +
      `4. Market Size — TAM / SAM / SOM with credible sources\n` +
      `5. Product Demo — Screenshots or a 60-second walkthrough\n` +
      `6. Business Model — How you make money\n` +
      `7. Traction — Users, revenue, partnerships, press\n` +
      `8. Go-to-Market — Launch strategy and customer acquisition\n` +
      `9. Competition — 2×2 positioning matrix\n` +
      `10. Team — Key founders and relevant credentials\n` +
      `11. Financials — 3-year projections, burn rate, runway\n` +
      `12. Ask — Funding amount, use of funds, next milestone`
    );
  }

  if (p.includes('remote') || p.includes('work') || p.includes('team')) {
    return (
      `**Remote Work Analysis — Tech Companies**\n\n` +
      `**Pros**\n` +
      `• Access to a global talent pool without geographic constraints\n` +
      `• 20–35 % reduction in office operating costs on average\n` +
      `• Higher reported autonomy scores correlate with retention\n` +
      `• Async-first culture forces better written documentation\n\n` +
      `**Cons**\n` +
      `• Collaboration friction increases for creative or ambiguous problems\n` +
      `• Onboarding new hires takes 30–40 % longer without in-person context\n` +
      `• Informal knowledge transfer (watercooler effect) is hard to replicate\n` +
      `• Time-zone spread creates coordination overhead for distributed teams\n\n` +
      `**Recommendation**\n` +
      `A structured hybrid model (2 intentional in-office days per week for collaboration, remote for deep work) consistently outperforms fully-remote or fully-in-office policies in both output quality and employee satisfaction surveys.`
    );
  }

  // Default generic response
  return (
    `**Comprehensive Analysis & Recommendations**\n\n` +
    `**Executive Summary**\n` +
    `The request has been analysed from factual, strategic, and practical angles. Our consensus recommendation prioritises clarity, actionability, and long-term value.\n\n` +
    `**Key Findings**\n` +
    `1. The challenge has 3 distinct dimensions, each requiring a tailored approach\n` +
    `2. Best-practice solutions share common traits: clear goals, rapid iteration, measurable outcomes\n` +
    `3. Stakeholder alignment is the single greatest predictor of sustained success\n\n` +
    `**Recommended Action Plan**\n` +
    `• Immediate (Week 1)   — Define clear objectives and success metrics\n` +
    `• Short-term (Month 1) — Implement core strategy with feedback loops in place\n` +
    `• Long-term (Q1)       — Measure, learn, and scale what demonstrably works\n\n` +
    `**Bottom Line**\n` +
    `Consistent execution beats perfection. Start focused, iterate quickly, and compound results over time.`
  );
}
