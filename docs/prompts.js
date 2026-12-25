window.promptVault = {
  categories: {
    systems: { name: "System Design", icon: "systems" },
    ai: { name: "Applied AI", icon: "ai" },
    product: { name: "Product", icon: "product" },
    leadership: { name: "Leadership", icon: "leadership" },
  },
  prompts: [
    {
      id: "system-design-review",
      title: "System design review",
      category: "systems",
      format: "Template",
      description: "Review a distributed system against its workload, failure modes, and service targets.",
      tags: ["Architecture", "Reliability"],
      text: `Review this architecture as a staff engineer preparing for a design review.

System and design under review
[Describe the problem, users, components, and data flows]

Workload and targets
[Peak traffic, data size, growth assumptions, latency and availability targets]

Constraints
[Team size, budget, migration window, data residency, or other limits]

1. Summarize the critical request and data paths. Flag the assumptions that change the design.
2. Check likely bottlenecks and failure modes. Cover retries, duplicate processing, overload, dependency outages, and recovery where relevant.
3. Compare two viable options against the targets. Identify the trade-off that drives the recommendation.
4. Propose a rollout with observable milestones, rollback conditions, and three metrics to watch.

End with the decision you would take to the review and the evidence that could change it. Clearly label estimates.`,
    },
    {
      id: "rag-vs-long-context",
      title: "RAG vs. long context",
      category: "ai",
      format: "Template",
      description: "Decide how to give a model the right evidence within your latency and cost constraints.",
      tags: ["RAG", "Evaluation"],
      text: `Compare retrieval-augmented generation, full-context prompting, and a hybrid approach for this workflow.

User task and answer requirements
[What must the response answer, cite, or abstain from answering?]

Corpus and traffic
[Document count, typical length, update frequency, access rules, query volume, and peak rate]

Targets
[Tail latency, answer quality, cost per successful answer, and freshness]

Give a decision matrix covering retrieval misses, long-context distraction, grounding, access enforcement, maintenance, latency, and cost. Include indexing and refresh costs where they apply. Identify which assumptions drive the result.

Design a small comparison using the same representative queries across all approaches. Include questions with multiple sources, missing evidence, stale documents, and conflicting evidence. Propose a scoring rubric, the baseline to beat, and a threshold for moving from prototype to pilot.`,
    },
    {
      id: "product-opportunity-brief",
      title: "Product opportunity brief",
      category: "product",
      format: "Template",
      description: "Turn a customer problem into an opportunity the team can evaluate and test.",
      tags: ["Discovery", "Strategy"],
      text: `Write an opportunity brief for a product team deciding whether to invest in this problem.

Target segment and buyer
[Who feels the problem, who pays, and when the problem occurs]

Customer evidence
[Interview notes, behavior, support requests, research, or usage data]

Business goals and constraints
[Target outcome, budget, timeframe, and existing commitments]

Describe the job the customer is trying to do, what they do today, and what the workaround costs them. Label claims as observed, inferred, or unknown.

Compare one product intervention and one lower-cost alternative. For each, state the smallest test, the target outcome, a guardrail, and a stop condition. Recommend the next decision and explain what additional evidence would reverse it.`,
    },
    {
      id: "engineering-decision-memo",
      title: "Engineering decision memo",
      category: "leadership",
      format: "Template",
      description: "Make a technical recommendation legible to engineering, product, and business stakeholders.",
      tags: ["Decisions", "Strategy"],
      text: `Draft a one-page engineering decision memo for [decision-makers and their concerns].

Decision needed
[State the decision, owner, and deadline]

Context and options
[Proposed approach, credible alternatives, and the outcome of waiting]

Evidence
[Constraints, measurements, commitments, and known risks]

Lead with the recommendation and the decision you need approved. Compare the options on delivery time, operating cost, customer impact, reversibility, and long-term ownership. State the strongest reason to choose each credible alternative.

Finish with an implementation checkpoint, the owner of each follow-up, and the conditions that would reopen the decision. Label claims with weak evidence and avoid inventing cost or schedule estimates.`,
    },
    {
      id: "event-driven-migration",
      title: "Event-driven migration plan",
      category: "systems",
      format: "Template",
      description: "Sequence a move to asynchronous events around correctness, observability, and rollback.",
      tags: ["Migration", "Reliability"],
      text: `Plan an incremental move from [current synchronous workflow] to [proposed event-driven workflow].

Current behavior and constraints
[Critical callers, source of truth, ordering needs, availability requirements, and deadlines]

Event platform and teams
[Broker or platform, producers, consumers, schema ownership, and on-call boundaries]

Map the current and proposed write paths. Explain how you would preserve delivery and consistency semantics, including transaction boundaries, duplicates, idempotency, out-of-order events, schema changes, and replay.

Sequence the migration into reversible steps. For each step, provide the entry criteria, validation signals, failure action, and rollback path. Include how to reconcile discrepancies during parallel operation and when it is safe to remove the old path.`,
    },
    {
      id: "llm-evaluation-plan",
      title: "LLM evaluation plan",
      category: "ai",
      format: "Template",
      description: "Build a test set, scoring rubric, and release gate for an AI feature.",
      tags: ["Evaluation", "Reliability"],
      text: `Design an evaluation plan for [AI feature and user task].

Inputs and expected outputs
[Examples, acceptable variation, and available source material]

Baseline and failure costs
[Current solution, common errors, and high-impact failure modes]

Define how to sample representative requests and edge cases. Include cases where the model should ask a question or abstain. Write an anchored scoring rubric with examples of passing and failing responses.

Choose metrics for task success, answer grounding where applicable, latency, and cost per successful task. Explain when human review is needed and how to check agreement between reviewers. Separate examples used for tuning from the test set.

Set release gates against the baseline for critical cases and overall quality. Propose canary monitoring and a rollback criterion. Mark thresholds you cannot justify from the information supplied.`,
    },
    {
      id: "customer-evidence-synthesis",
      title: "Customer evidence synthesis",
      category: "product",
      format: "Template",
      description: "Synthesize interviews and usage data while keeping gaps and disagreements visible.",
      tags: ["Discovery", "Research"],
      text: `Synthesize the customer evidence for [product decision].

Inputs
[De-identified interview notes, survey results, support themes, and usage metrics]

For each recurring theme, give the affected segment, specific supporting observations, counterexamples, and confidence. Distinguish frequency in the supplied sample from prevalence in the wider market. Group customers by behavior or needs only when the evidence supports it.

Show where qualitative and quantitative evidence agree and where they point in different directions. Note likely sampling and measurement biases. Finish with two decisions the team can make now and the smallest next study that would reduce the most consequential uncertainty.`,
    },
    {
      id: "leadership-interview",
      title: "Technical leadership interview",
      category: "leadership",
      format: "Guided",
      description: "Practice explaining the scope, decisions, and outcomes of a project you led.",
      tags: ["Career", "Communication"],
      text: `Run a mock technical leadership interview for [role and expected scope].

Project I will discuss
[Project name or general description, my role, and the outcome]

Ask one question at a time and wait for my answer. Start with the problem, constraints, and scope of my responsibility. Then ask about a decision I helped make, a disagreement I handled, and what changed after delivery. Ask follow-ups when my contribution, evidence, or trade-offs are unclear.

After six answers or when I say stop, score the story on scope, technical judgment, influence, and impact. Point to one answer that demonstrated each strength. Identify missing evidence and give me a tighter outline using the facts I shared. Flag metrics and claims that need verification.`,
    },
    {
      id: "search-relevance-audit",
      title: "Search relevance audit",
      category: "systems",
      format: "Template",
      description: "Diagnose bad search results from representative queries before changing the ranking stack.",
      tags: ["Search", "Evaluation"],
      text: `Audit relevance for [search product, user groups, and common search tasks].

What we know
[Query samples, ranking and retrieval methods, judged results, click data, and latency targets]

Group queries by intent and diagnose representative failures. Distinguish coverage or indexing gaps, query interpretation, candidate recall, ranking, filters, and presentation. For each suspected cause, specify the observation that would confirm or disprove it.

Pick offline metrics for each important query class, such as recall at a cutoff or ranking quality near the top. Explain where click data is biased. Propose the first two experiments, the test collection, and a guardrail for tail latency or regressions in critical query classes.`,
    },
    {
      id: "agent-harness-review",
      title: "Agent harness review",
      category: "ai",
      format: "Template",
      description: "Review the tools, state, permissions, and checks around an agent workflow.",
      tags: ["Agents", "Architecture"],
      text: `Review the harness for [agent workflow and expected user outcome].

Current setup
[Available tools, tool permissions, state storage, inputs, human checkpoints, and failure handling]

Trace the workflow from request through tool use and completion. Identify places where the agent could use stale state, exceed its assigned permissions, repeat a side effect, or claim completion without evidence.

For each issue, recommend an enforceable boundary or a verification step. Include tool input validation, approval for consequential writes, retries with idempotency, logging, and a reliable way to stop or resume. Show what behavior belongs in application code and what can reasonably live in model instructions.

Propose a small set of behavior tests with clear pass conditions and a minimum checklist for an internal pilot.`,
    },
    {
      id: "go-to-market-experiment",
      title: "Go-to-market experiment",
      category: "product",
      format: "Template",
      description: "Test a specific segment, message, and acquisition channel with a measurable outcome.",
      tags: ["Go-to-market", "Strategy"],
      text: `Design a short go-to-market experiment for [product and offer].

Initial audience and budget
[Ideal customer, buying trigger, channel access, budget, and time available]

Evidence so far
[Baseline traffic or conversion, past launches, interviews, and known alternatives]

Write one audience and message hypothesis and choose a channel that can reach the segment. Specify the offer, landing-page action, and a qualification rule. Define the denominator and success metric at each funnel step.

Propose a practical sample target, tracking plan, budget, and decision date. Explain how the team should interpret success, failure, or an inconclusive result. Label any assumed conversion rates and show how they affect the expected outcome.`,
    },
    {
      id: "architecture-investment-case",
      title: "Architecture investment case",
      category: "leadership",
      format: "Template",
      description: "Connect a platform investment to business outcomes, cost, and milestones.",
      tags: ["Business case", "Strategy"],
      text: `Write an investment case for [platform initiative and audience].

Current state
[Operating cost, user pain, delivery delays, incidents, or capacity limits]

Proposed investment
[Scope, staffing, delivery phases, and known costs]

Show the baseline and the business outcomes the initiative could change. Compare the proposal with a smaller intervention and continuing the current approach. Separate operating savings, risk reduction, and revenue opportunities to avoid double-counting.

State the cost range and the assumptions that drive it. Recommend staged funding with measurable milestones, named owners, and a stop-or-continue decision at each phase. End with the approval you need and the missing facts that materially affect the case.`,
    },
    {
      id: "capacity-and-cost-model",
      title: "Capacity and cost model",
      category: "systems",
      format: "Template",
      description: "Estimate compute, storage, and headroom using clear assumptions and workload scenarios.",
      tags: ["Architecture", "Cost"],
      text: `Build a rough capacity and operating cost model for [system or service].

Workload and scaling inputs
[Average and peak traffic, request size, read/write mix, retention, growth, and replication]

Observed capacity and prices
[Benchmark results, current utilization, and unit prices]

Estimate compute, storage, and network needs for baseline, peak, and projected workloads. Show formulas and units so I can replace assumptions. Include likely bottlenecks, required headroom, and the effect of a zone or node failure where relevant.

Break cost into the largest drivers and show how a change in the top two assumptions affects the estimate. Mark any missing prices or benchmarks and propose the smallest measurements that would improve confidence.`,
    },
    {
      id: "llm-token-and-cost-audit",
      title: "LLM token and cost audit",
      category: "ai",
      format: "Template",
      description: "Find where tokens are spent and test ways to lower cost while preserving quality.",
      tags: ["Cost", "Evaluation"],
      text: `Audit token use in [LLM workflow], given [sample calls, model rates, and traffic].

Break down consumption by instruction prefix, conversation history, retrieved text, tool outputs, completions, and retries. Show cost per request and per successful task. Label estimates where usage records are incomplete.

Compare applicable options such as prompt caching, tighter retrieval, summarized history, smaller-model routing, and output limits. For each option, state the expected savings, implementation effort, likely failure mode, and where that failure would be costly.

Suggest the first experiment, with representative requests, a quality floor, a latency guardrail, and the metric that determines whether to keep the change.`,
    },
    {
      id: "segment-positioning",
      title: "Positioning for a narrow segment",
      category: "product",
      format: "Guided",
      description: "Choose an initial customer segment and turn your strongest evidence into positioning.",
      tags: ["Go-to-market", "Discovery"],
      text: `Help me choose an initial segment and write positioning for [product].

Candidate customers
[List possible segments and the evidence you have for each]

Ask one question at a time about the buying trigger, cost of the current workaround, alternatives, and access to customers. Ask me to distinguish actual evidence from expectations where it matters.

When we have enough detail or I say stop, compare up to three segments by urgency, reachability, willingness to pay, and strength of evidence. Recommend an initial segment. Draft a positioning statement and a message in the customer's language, with one proof point to validate. Suggest a small test that could disprove the positioning.`,
    },
    {
      id: "incident-retrospective",
      title: "Incident retrospective facilitator",
      category: "leadership",
      format: "Guided",
      description: "Turn a service incident into a shared timeline and concrete follow-up work.",
      tags: ["Reliability", "Communication"],
      text: `Facilitate a blameless retrospective for [service incident], using [timeline, impact, and observations].

Ask one question at a time. Establish what users experienced, when the team detected it, which signals responders had, and how service recovered. Separate observations from hypotheses and ask which conditions made the failure possible or harder to diagnose.

When I say summarize, draft a timeline with clear unknowns, a description of customer impact, contributing factors, and what helped the recovery. Propose up to three prioritized actions with an owner role, an outcome, and a way to verify completion. Flag any claim that still needs evidence.`,
    },
  ],
};
