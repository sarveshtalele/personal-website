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
tagline: AI Engineer at Tata Consultancy Services. I design and deploy production-grade agentic AI systems, from multi-agent orchestration and retrieval-augmented generation to secure LLM infrastructure for enterprise workloads.
summary: Sarvesh Talele, AI engineer at TCS and Claude Certified Architect. I build AI agents and MCP systems for enterprise teams, and write Sarvesh's AI Newsletter.
location: Thane, India
employer: Tata Consultancy Services
photo: /images/sarvesh-talele.jpg

# Shown under the headline on the landing page (the first one is used).
quotes:
  - text: The mystery of human existence lies not in just staying alive, but in finding something to live for.
    author: Fyodor Dostoevsky
    source: The Brothers Karamazov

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
    # featured: shown as the large card at the top of the homepage credentials.
    featured: true
    detail: I was one of 112,314 people who took the same online programming lesson within 24 hours, setting the Guinness World Records title for the most users taking an online programming lesson.
    facts: ['112,314 participants', '24 hours', '24–25 April 2021']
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
    - Architected a secure LLM gateway on Azure that gives enterprise teams centrally managed access to large language models in daily production use.
    - Re-engineered manual, high-effort business processes as multi-agent workflows on Microsoft Foundry and the Model Context Protocol (MCP).
    - Designed a Graph-RAG retrieval architecture combining graph-based and hybrid retrieval, recognised among the Top 15 internal research papers in a division of 10,000+ engineers.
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
  # Drawn as a machine on the homepage, About and Dashboard: the first group is the top layer, the last is the base.
  # `role` is the short line under each layer's name.
  - group: Developer Tools
    role: Interface · the tools I build with
    items: [Claude Code, GitHub Copilot, Copilot Studio, Codex, Antigravity, Spec-kit (SDD)]
  - group: AI & Agents
    role: Intelligence core · models, agents and retrieval
    items: [Agentic AI, Generative AI, MCP, Graph-RAG, Prompt Engineering, Claude, OpenAI, Gemini, Ollama]
  - group: Languages & Frameworks
    role: Runtime · the code that runs it
    items: [Python, TypeScript, FastAPI, LangChain, LangGraph, LlamaIndex, Pandas, Scikit-learn]
  - group: Cloud & Platform
    role: Foundation · where it runs
    items: [Azure, Microsoft Foundry, LiteLLM Proxy, MS SQL Server, Git & GitHub, CI/CD]
---

My background is in mechanical engineering, where I programmed 8-axis KUKA industrial robots for welding and cutting.
Industrial robotics demands deterministic behaviour: a system does exactly what it is specified to do, and nothing
more. That discipline still shapes how I engineer AI systems: **precision has to be designed in, not hoped for.**

Today I am an AI Engineer at Tata Consultancy Services, working with the leadership team to re-engineer manual,
high-effort business processes as agentic workflows. My work spans multi-agent orchestration on Microsoft Foundry and
the Model Context Protocol (MCP), a Graph-RAG retrieval system recognised among the Top 15 internal research papers in
a division of 10,000+ engineers, and a secure LLM gateway on Azure that enterprise teams use in daily production.

I hold both Anthropic certifications, **Claude Certified Architect: Foundations and Professional**, and publish my
preparation material as an open-source [exam guide](https://github.com/sarveshtalele/claude-architect-exam-guide).

Beyond engineering, I study philosophy and write about where AI meets everyday decision-making. The principle behind my
work: **model the user's intent first, then let deterministic, well-tested systems handle the execution.**
