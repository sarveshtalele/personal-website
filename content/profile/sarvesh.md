---
# ─────────────────────────────────────────────────────────────────────────────
# PROFILE — edit this file to change your name, headline, socials, skills,
# education, and achievements everywhere on the site (navbar, hero, footer,
# About page, SEO metadata, JSON-LD). The body below is your About story.
# ─────────────────────────────────────────────────────────────────────────────
name: Sarvesh Talele
fullName: Sarvesh Kishor Talele
role: AI Engineer · Claude Certified Architect
# Small label above the landing-page headline.
heroLabel: AI Engineer
# Floating badges around your photo in the hero (up to 3), next to the
# automatic Claude-certification and GitHub-stars badges.
heroChips: [AI Security, Harness Engineering, Azure Cloud]
# Newsletter name, tagline and about text (newsletter hero, About tab, article footer).
newsletter:
  name: Sarvesh's AI Newsletter
  tagline: Plain-English notes on Claude, AI agents, and building AI people can trust.
  about: I write when I've learned something worth saving you the trouble of learning the hard way. Every article lives here first, and I share each one on LinkedIn.
headline: Simple problems. Complex methods. Simple explanations.
tagline: I'm an AI engineer at Tata Consultancy Services. I build AI agents and the plumbing around them, so big companies can actually rely on them.
summary: Sarvesh Talele, AI engineer at TCS and Claude Certified Architect. I build AI agents for enterprise teams, write about what works, and share free Claude exam prep.
location: Thane, India
employer: Tata Consultancy Services
photo: /images/sarvesh-talele.jpg

# Shown under the headline on the landing page (the first one is used).
quotes:
  - text: The mystery of human existence lies not in just staying alive, but in finding something to live for.
    author: Fyodor Dostoevsky
    source: The Brothers Karamazov

# "How I work" scroll story on the landing page. Steps light up as you scroll.
approach:
  # Each step can carry an exploded-view diagram: layers listed bottom → top.
  # flow: up | down-up | fan. badge: text + tone (gold | red | green), shown on the top layer.
  - title: Understand the problem first.
    text: Before I open an editor, I talk to the people who will use the thing. What do they need, and what happens if it's wrong?
    diagram:
      flow: up
      layers:
        - title: People & workflows
          items: [Ops team, Finance, Leadership, Today's process]
        - title: Needs & cost of failure
          items: [Must be exact, Must be auditable, Fast enough]
        - title: Spec
          items: [Goals, Constraints, Success criteria, Out of scope]
          mark: Success criteria
      badge: { text: Spec signed off, tone: green }
  - title: Let code do the maths.
    text: Models are great at reading and explaining. Anything that has to be exact, like money, rules, or IDs, goes through tested code instead.
    diagram:
      flow: down-up
      layers:
        - title: Tested code & data
          items: [calculate_emi(), apply_policy(), 214 unit tests]
          mark: 214 unit tests
        - title: MCP tool layer
          items: [schema, validate, call tool]
        - title: LLM reasons & explains
          items: ['"What will my EMI be?"', plain-English answer]
      badge: { text: 'EMI = 43,391.12 (exact)', tone: gold }
  - title: Keep each agent small.
    text: One coordinator, a few focused helpers, and clear hand-offs. Easier to test, easier to fix, cheaper to run.
    diagram:
      flow: fan
      layers:
        - title: Tools, RAG & memory
          items: [vector store, APIs, memory, docs]
        - title: Focused helper agents
          items: [Research, Drafting, Review, Compliance]
        - title: Coordinator
          items: [plan, route, merge]
          mark: route
      badge: { text: Hand-off complete, tone: green }
  - title: Ship it, then watch it.
    text: Logs, audits, security checks, and test harnesses from day one, so teams can trust it on a busy Monday morning.
    diagram:
      flow: up
      layers:
        - title: Gateway & auth
          items: [SSO, rate limits, audit log]
        - title: Agents in production
          items: [traces, tool calls, latency]
        - title: Evals & guardrails
          items: [eval suite, PII filter, policy check]
          mark: policy check
      badge: { text: 1 unsafe reply blocked, tone: red }

socials:
  github: https://github.com/sarveshtalele
  linkedin: https://www.linkedin.com/in/sarveshtalele
  medium: https://medium.com/@sarveshtalele
  scholar: https://scholar.google.com/citations?user=Ls5WYe8AAAAJ&hl=en
  orcid: https://orcid.org/0009-0002-0818-461X
  topmate: https://topmate.io/sarveshtalele

# Credibility strip. Every item links to its proof.
credentials:
  - label: Claude Certified Architect, Professional
    note: Anthropic · 2026
    badge: /images/badges/claude-certified-architect-professional.png
    href: https://www.credly.com/badges/a27e0744-fb64-43d7-9676-ceef2b11452a/public_url
  - label: Claude Certified Architect, Foundations
    note: Anthropic · 2026
    badge: /images/badges/claude-certified-architect-foundations.png
    href: https://www.credly.com/badges/f164b498-cc76-44ef-9962-cc79f7d61fe7/public_url
  - label: Published on arXiv, indexed in NASA ADS
    note: ACCIDENT @ CVPR 2026
    href: https://arxiv.org/abs/2604.09685
  - label: HarvardX CSAI certificate
    note: Harvard Extension School · 2024
    href: /certifications
  - label: Guinness World Record participant
    note: Most users in an online programming lesson in 24 hours · April 2021
    badge: /images/achievements/guinness-seal.webp
    image: /images/achievements/guinness-world-record-certificate.webp
    imageAlt: Guinness World Records certificate of participation for Sarvesh K Talele, record of 112,314 users taking an online programming lesson in 24 hours, 24–25 April 2021
    href: /about#achievements
  - label: 8 awards at TCS
    note: Tata Consultancy Services
    href: /experience

# About page: the opening, key highlights, and certifications & recognition.
about:
  intro:
    - AI Engineer specialising in Agentic AI, Generative AI, and Enterprise Automation, focused on building scalable AI solutions that drive business growth, operational efficiency, and intelligent decision-making.
    - Experienced in designing production-grade multi-agent systems, RAG applications, enterprise AI platforms, and automation solutions using Claude Code, Azure AI, Microsoft Foundry, LangChain, LangGraph, and FastAPI.
  highlights:
    - Delivered AI initiatives contributing to the TCS CEO's office for 25% TCV growth and a 40% reduction in executive agentic workflows using Copilot Studio.
    - Built enterprise AI services and secure AI access that teams across the business rely on every day.
    - Reduced manual effort through intelligent automation and multi-agent workflows.
    - Developed award-winning Graph-RAG research recognised among the Top 15 internal research papers.
    - Deployed a Software Design Document (SDD) framework using Spec-kit to reverse-engineer monolithic legacy codebases, cutting the application modernisation discovery phase by 50%.
  recognition:
    - text: Claude Certified Architect, Foundations and Professional (Anthropic)
      href: /certifications
    - text: CSAI Professional Certificate (Harvard Extension School)
      href: /certifications
    - text: Google Data Analytics Professional Certificate (Google)
      href: /certifications
    - text: 8× Award Recipient (Tata Consultancy Services)
      href: /experience
    - text: Guinness World Record Participant (2021)
      href: /about#achievements

achievements:
  - text: 8× awards from Tata Consultancy Services, including an On the Spot Award
  - text: Graph-RAG research ranked in the top 15 internal papers across a 10,000+ engineer division
  - text: Co-authored a zero-shot accident detection pipeline (ACCIDENT @ CVPR 2026), indexed in NASA ADS
    href: https://arxiv.org/abs/2604.09685
  - text: Guinness World Record participant, most users to take an online programming lesson in 24 hours (2021)
  - text: International Astronomical Search Collaboration, asteroid hunting participant

education:
  - degree: Bachelor of Mechanical Engineering
    institution: University of Mumbai
    year: 2018 – 2022
    detail: 'CGPA: 8.76/10'
  - degree: HSC, Science
    institution: Royal Junior College
    year: 2016 – 2018
    detail: '83.85%'

skills:
  - group: Languages & Frameworks
    items: [Python, TypeScript, FastAPI, LangChain, LangGraph, LlamaIndex, Pandas, Scikit-learn]
  - group: AI & Agents
    items: [Agentic AI, Generative AI, MCP, Graph-RAG, Prompt Engineering, Claude, OpenAI, Gemini, Ollama]
  - group: Cloud & Platform
    items: [Azure, Microsoft Foundry, LiteLLM Proxy, MS SQL Server, Git & GitHub, CI/CD]
  - group: Developer Tools
    items: [Claude Code, GitHub Copilot, Copilot Studio, Codex, Antigravity, Spec-kit (SDD)]
---

I started out as a mechanical engineer, teaching 8-axis KUKA robots to weld and cut steel. Robots do exactly what you
tell them, nothing more. That lesson stuck with me: **if something has to be precise, you have to design it that way.**

These days I'm an AI engineer at Tata Consultancy Services. I work with the leadership team to turn slow, manual
processes into AI agents. I've built multi-agent workflows on Microsoft Foundry and MCP, a Graph-RAG retrieval
system that made it into the top 15 internal research papers in a division of 10,000+ engineers, and a secure LLM
gateway on Azure that enterprise teams rely on every day.

I hold both Anthropic certifications, **Claude Certified Architect: Foundations and Professional**. I like sharing
what I learn, so my [exam guide](https://github.com/sarveshtalele/claude-architect-exam-guide) is open source, and
the [practice exam](/claude/quiz) on this site is free.

Outside work I read a lot of philosophy, write about where AI meets everyday life, and travel whenever I can. The
idea I keep coming back to: **understand the person first, then let reliable code handle the details.**
