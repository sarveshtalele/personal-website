---
# ─────────────────────────────────────────────────────────────────────────────
# NOTES: my reading list. Articles, posts, papers and videos I found useful,
# shown on /newsletter/notes. Add a new item at the top of `items:`. Fields:
#   title   what it's called
#   url     link to the original (https://...)
#   source  where it lives: Medium, arXiv, Anthropic, YouTube, a blog name...
#   author  who wrote it (optional)
#   added   the date you added it, YYYY-MM-DD
#   note    one line on why it's worth reading
#   topics  [Claude, Agents, ...] (optional)
#   image   thumbnail in public/, e.g. /images/notes/my-article.webp (optional, 16:9)
#   imageAlt  what the thumbnail shows (optional)
# The newest note (by `added`) is also shown on the homepage, under the latest articles.
# ─────────────────────────────────────────────────────────────────────────────
title: Notes
intro: My reading list. Articles, papers and talks I keep coming back to, each with a line on why it's worth your time.
items:
  - title: Learn the AI SDLC – The Complete Guide to Building Agent Skills
    url: https://www.freecodecamp.org/news/learn-the-ai-sdlc-the-complete-guide-to-building-agent-skills/
    source: freeCodeCamp
    author: Sarvesh Talele
    added: 2026-12-01
    note: My complete guide to building Agent Skills, from a single SKILL.md to tested, secure skills your whole team can reuse.
    topics: [Agent Skills, AI SDLC, Claude]
    image: /images/notes/learn-the-ai-sdlc-agent-skills.webp
    imageAlt: 'Cover of the freeCodeCamp article "Learn the AI SDLC – The Complete Guide to Building Agent Skills" by Sarvesh Talele'
  - title: Effective harnesses for long-running agents
    url: https://www.anthropic.com/research/effective-harnesses-for-long-running-agents
    source: Anthropic Engineering
    added: 2026-11-29
    note: How to keep an agent productive across many context windows. The clearest write-up on harness engineering I've read.
    topics: [Agents, Harness Engineering]
  - title: Demystifying evals for AI agents
    url: https://www.anthropic.com/research/demystifying-evals-for-ai-agents
    source: Anthropic Engineering
    added: 2026-11-29
    note: A practical way to test agents that take many turns, which is the part most teams skip.
    topics: [Agents, Evals]
  - title: Effective context engineering for AI agents
    url: https://www.anthropic.com/research/effective-context-engineering-for-ai-agents
    source: Anthropic Engineering
    added: 2026-11-29
    note: Why what you put in the context window matters more than how you word the prompt.
    topics: [Agents, Claude]
  - title: Writing effective tools for AI agents
    url: https://www.anthropic.com/research/writing-tools-for-agents
    source: Anthropic Engineering
    added: 2026-11-29
    note: Fewer, well-described tools beat many small ones. Matches everything I learned building MCP servers.
    topics: [MCP, Agents]
  - title: How we built our multi-agent research system
    url: https://www.anthropic.com/research/multi-agent-research-system
    source: Anthropic Engineering
    added: 2026-11-29
    note: A lead agent plus focused subagents, with honest notes on what broke. The same shape I use at work.
    topics: [Agents, Multi-agent]
  - title: Building effective AI agents
    url: https://www.anthropic.com/research/building-effective-agents
    source: Anthropic Engineering
    added: 2026-11-29
    note: The best starting point. When you need an agent, when a simple workflow is enough, and the patterns in between.
    topics: [Agents, Claude]
  - title: I Built a Financial AI That Refuses to Guess
    url: https://medium.com/datadriveninvestor/i-built-a-financial-ai-that-refuses-to-guess-dd4d26e0f578
    source: Medium
    author: Sarvesh Talele
    added: 2026-06-12
    note: Why I gave an LLM deterministic calculators instead of letting it do maths.
    topics: [MCP, Agents, Fintech]
  - title: A Modular Zero-Shot Pipeline for Accident Detection in Traffic Video
    url: https://arxiv.org/abs/2604.09685
    source: arXiv
    author: Sarvesh Talele, Amey Thakur
    added: 2026-04-14
    note: Our ACCIDENT @ CVPR 2026 paper. Detection, localisation and classification with no fine-tuning.
    topics: [Computer Vision, Research]
---

Notes live in the frontmatter above. This body is not rendered.
