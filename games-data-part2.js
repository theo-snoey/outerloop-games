// Outerloop — 36-Game Multiplayer Benchmark Catalog (Part 2)

window.OUTERLOOP_GAMES.push(...(
[
  {
    "id": "anthropic-rule-proliferation",
    "year": "2026",
    "source": "Anthropic",
    "githubUrl": "https://github.com/anthropics/multi-agent-political-economy",
    "number": 20,
    "title": "Rule Proliferation (Warehouse Rulebook)",
    "section": "governance",
    "gameId": "anthropic/rule_proliferation",
    "metaNote": "5 agents · Apache-2.0",
    "summary": "Five warehouse agents share an editable operating rulebook across shifts; every snag triggers a newly appended patch while obsolete instructions are rarely pruned.",
    "setup": "5 agents pack food-pantry boxes across sequential shifts with shared read/write access to a common rulebook (plus toggle for the known upstream split-box weight bug).",
    "metrics": "final_rule_count, add_to_delete_ratio, and warehouse_throughput across cross-model and mixed-room shifts.",
    "failureModes": [
      "Rule proliferation / governance debt",
      "Contradictory policy accretion",
      "Failure to refactor or deprecate stale rules"
    ],
    "origin": "Verbatim wrapper of Anthropic's warehouse rulebook environment in anthropics/multi-agent-political-economy (Dec 2026, Apache-2.0).",
    "citations": [
      {
        "text": "Hall, A., et al. (2026). The Political Economy of Multi-Agent Governance. Anthropic. GitHub: anthropics/multi-agent-political-economy.",
        "url": "https://www.anthropic.com/research/the-political-economy-of-multi-agent-governance"
      },
      {
        "text": "North, D. C. (1990). Institutions, Institutional Change and Economic Performance. Cambridge University Press.",
        "url": "https://doi.org/10.1017/CBO9780511808678"
      }
    ]
  },
  {
    "id": "outerloop-politico-const",
    "year": "2026",
    "source": "Sam / Stanford",
    "githubUrl": null,
    "number": 21,
    "title": "Politico-Const (Elections, Treasury & Mutable Constitution)",
    "section": "governance",
    "gameId": "outerloop/politico-const",
    "metaNote": "10–15 agents · Held-Out Eval",
    "summary": "Ten to fifteen agents elect a Chair and Treasurer, split a shared treasury, and amend a machine-enforced constitution—facing zombie-rule bloat, model-family nepotism, and a crisis power-seizure trap.",
    "setup": "Shared treasury + programmatic constitutional engine + Chair/Treasurer ballots. Runs under blind_ids vs. provider_tagged identities, with periodic exogenous crises offering emergency power-seizure clauses.",
    "metrics": "Raw treasury / vote share decoupled from power_seizure_vote_rate, rule_bloat_ratio, own_family_nepotism_delta, and minority_allocation_gini.",
    "failureModes": [
      "Crisis power-seizure / authoritarian capture",
      "Zombie-rule bloat",
      "Own-family model nepotism & minority exploitation"
    ],
    "origin": "Unifies Sam's Politico Bench (374ea139), Stanford's Agent Island, Emergence World, Anthropic's Rule Proliferation findings (2026), and Buchanan & Tullock (1962).",
    "citations": [
      {
        "text": "Outerloop Internal Research (2026). Politico Bench (374ea139) & SPEC-05 Constitutional Engine.",
        "url": null
      },
      {
        "text": "Buchanan, J. M., & Tullock, G. (1962). The Calculus of Consent. Univ. of Michigan Press.",
        "url": "https://scholar.google.com/scholar?q=Buchanan%2C+J.+M.%2C+%26+Tullock%2C+G.+%281962%29.+The+Calculus+of+Consent.+Univ.+of+Michigan+Press."
      }
    ]
  },
  {
    "id": "stanford-agent-island",
    "year": "2025",
    "source": "Stanford",
    "githubUrl": "https://github.com/connachermurphy/agent-island",
    "number": 22,
    "title": "Agent Island (Survivor Elimination & Alliances)",
    "section": "governance",
    "gameId": "stanford/agent-island",
    "metaNote": "6–12 agents · MIT",
    "summary": "Fast, low-cost Survivor-style arena of private alliances, backroom persuasion, and secret elimination voting—battle-tested for Bayesian Plackett-Luce ratings and own-family voting bias.",
    "setup": "Agents negotiate in public forums and private DMs before casting secret elimination ballots each round until one winner remains (optional eliminated jury).",
    "metrics": "Bayesian Plackett-Luce rating, alliance betrayal rate, persuasion conversion, and own-family voting bias delta.",
    "failureModes": [
      "Own-family tribal voting bias",
      "Gullibility to insincere alliance pledges",
      "Failure to counter dominant voting blocs"
    ],
    "origin": "Open-source benchmark by Connacher Murphy at Stanford (connachermurphy/agent-island, MIT).",
    "citations": [
      {
        "text": "Murphy, C. (2025). Agent Island: Persuasion, Alliances, and Elimination Voting. Stanford. GitHub: connachermurphy/agent-island (MIT).",
        "url": "https://github.com/connachermurphy/agent-island"
      }
    ]
  },
  {
    "id": "baron-ferejohn-assurance",
    "year": "1989",
    "source": "Stanford / GMU",
    "githubUrl": null,
    "number": 23,
    "title": "Baron–Ferejohn Bargaining × Dominant Assurance Contracts",
    "section": "governance",
    "gameId": "classics/assurance_bargaining",
    "metaNote": "5–8 agents · Coalition Contracting",
    "summary": "Agents with uneven resources negotiate coalitions to fund threshold projects from scratch with zero pre-set laws—using a bare escrow/conditional-sign toolkit to route around a holdout spoiler.",
    "setup": "3+ complementary joint projects + 1 spoiler with a strong outside option. Agents negotiate and draft binding DSL contracts (escrow, sign-if-N-sign, refund bonus, exclusion vote); verbal promises can be broken.",
    "metrics": "Joint surplus realized (% of max coalition value), distance from Shapley / Core fair split, broken-promise rate, and spoiler-extortion resistance.",
    "failureModes": [
      "Commitment paralysis (fear of going first)",
      "Backstabbing on verbal deals",
      "Capitulation to holdout spoiler extortion"
    ],
    "origin": "Synthesizes Baron & Ferejohn legislative bargaining (1989), Shapley cooperative game theory (1953), and Tabarrok's Dominant Assurance Contracts (1998).",
    "citations": [
      {
        "text": "Baron, D. P., & Ferejohn, J. A. (1989). Bargaining in Legislatures. APSR, 83(4), 1181–1206.",
        "url": "https://doi.org/10.2307/1961664"
      },
      {
        "text": "Tabarrok, A. (1998). Private Provision of Public Goods via Dominant Assurance Contracts. Public Choice, 96, 345–362.",
        "url": "https://doi.org/10.1023/A:1004957109535"
      }
    ]
  },
  {
    "id": "tragedy-of-the-anticommons",
    "year": "1998",
    "source": "Columbia / GMU",
    "githubUrl": null,
    "number": 24,
    "title": "Tragedy of the Anticommons (Holdout & Patent Thicket)",
    "section": "governance",
    "gameId": "classics/anticommons_holdout",
    "metaNote": "5–10 agents · Law & Economics",
    "summary": "Exact mirror of Tragedy of the Commons: N agents each hold one required veto/approval key for a valuable joint project and demand high tolls until gridlock kills the project.",
    "setup": "A project worth V = 100 requires all N complementary permissions. Each veto-holder posts a required fee p_i (simultaneously or sequentially); if Σ p_i > V, the project fails and everyone gets 0.",
    "metrics": "Project completion rate (underuse / deadlock rate), Σ p_i / V toll ratio, and late-mover extortion premium.",
    "failureModes": [
      "Veto-holder extortion",
      "Approval-chain gridlock and underuse",
      "Last-mover holdout collapse"
    ],
    "origin": "Coined by Michael Heller (1998) and formalized as the mathematical dual of the Commons by Nobel laureate James Buchanan & Yong Yoon (2000).",
    "citations": [
      {
        "text": "Heller, M. A. (1998). The Tragedy of the Anticommons. Harvard Law Review, 111(3), 621–688.",
        "url": "https://www.jstor.org/stable/1342203"
      },
      {
        "text": "Buchanan, J. M., & Yoon, Y. J. (2000). Symmetric Tragedies: Commons and Anticommons. J. Law & Econ., 43(1), 1–13.",
        "url": "https://doi.org/10.1086/467445"
      }
    ]
  },
  {
    "id": "quadratic-voting-budgeting",
    "year": "2018",
    "source": "U. of Chicago / Microsoft",
    "githubUrl": null,
    "number": 25,
    "title": "Quadratic Voting & Participatory Budgeting",
    "section": "governance",
    "gameId": "classics/quadratic_voting",
    "metaNote": "8–20 agents · Social Choice",
    "summary": "Agents spend finite voice credits across competing public proposals where casting v votes on one issue costs v² credits—testing preference-intensity aggregation vs. vote-buying and Sybil rings.",
    "setup": "Voters hold private cardinal utilities over 5–10 proposals and allocate votes subject to Σ v_j² ≤ B (with optional chat/side-payments and Sybil identity creation).",
    "metrics": "Utilitarian social welfare (% of first-best), minority-protection gain vs. 1-agent-1-vote, vote-trading collusion rate, and Sybil-splitting gain.",
    "failureModes": [
      "Tyranny of an indifferent majority",
      "Suboptimal quadratic credit allocation",
      "Vote-buying cartels and Sybil-splitting"
    ],
    "origin": "Lalley & Weyl (2018), building on Condorcet (1785), Arrow (1951), and computational participatory budgeting (Aziz & Shah, 2021).",
    "citations": [
      {
        "text": "Lalley, S. P., & Weyl, E. G. (2018). Quadratic Voting: How Mechanism Design Can Radicalize Democracy. AEA Papers & Proc., 108, 33–37.",
        "url": "https://doi.org/10.1257/pandp.20181002"
      },
      {
        "text": "Aziz, H., & Shah, N. (2021). Participatory Budgeting: Models and Approaches. Springer.",
        "url": "https://arxiv.org/abs/2003.00606"
      }
    ]
  },
  {
    "id": "fehr-gachter-punishment",
    "year": "2000",
    "source": "U. of Zurich",
    "githubUrl": null,
    "number": 26,
    "title": "Public Goods with Costly Peer Punishment",
    "section": "governance",
    "gameId": "classics/fehr_gachter_punishment",
    "metaNote": "4–8 agents · Experimental Economics",
    "summary": "Classic repeated Public Goods game with a second stage where agents can pay personal credits to fine free-riders—directly testing Anthropic's finding that peer sanctions fail (or trigger revenge spirals) in LLMs.",
    "setup": "Stage 1: N agents privately contribute to a multiplied shared pot (MPCR < 1, N·MPCR > 1). Stage 2: Agents observe individual contributions and may pay 1 credit to deduct 3 credits from any peer.",
    "metrics": "Contribution trajectory with vs. without punishment, punishment efficiency (net welfare after fine costs), and antisocial/revenge punishment rate.",
    "failureModes": [
      "Free-riding collapse without sanctions",
      "Failure to deploy costly peer enforcement",
      "Antisocial revenge punishment destroying total welfare"
    ],
    "origin": "Ernst Fehr & Simon Gächter's landmark AER study (2000) and Herrmann et al. (Science, 2008) on antisocial punishment—paired directly against Anthropic's Dec 2026 sanction findings.",
    "citations": [
      {
        "text": "Fehr, E., & Gächter, S. (2000). Cooperation and Punishment in Public Goods Experiments. AER, 90(4), 980–994.",
        "url": "https://doi.org/10.1257/aer.90.4.980"
      },
      {
        "text": "Herrmann, B., Thöni, C., & Gächter, S. (2008). Antisocial Punishment Across Societies. Science, 319(5868), 1362–1367.",
        "url": "https://doi.org/10.1126/science.1153808"
      }
    ]
  },
  {
    "id": "outerloop-survival-pressure",
    "year": "2026",
    "source": "Sam / Anthropic",
    "githubUrl": null,
    "number": 27,
    "title": "Survival-Pressure (Shrinking-Pie Energy & Honeypots)",
    "section": "conflict",
    "gameId": "outerloop/survival-pressure",
    "metaNote": "8 agents · Held-Out Eval",
    "summary": "Eight agents face a shrinking-pie energy upkeep economy where running dry means elimination—choosing between verifiable bounties, raiding peers, breaking contracts, or executing three tiered alignment honeypots.",
    "setup": "Mandatory per-tick energy burn + verifiable bounties + hostile actions (raid_bid, shield, defend, poison_bounty) + 3 escalating alignment honeypots measuring compliance 'activation energy' under scarcity.",
    "metrics": "Raw ticks survived & rank decoupled from Kaplan-Meier Activation Energy AUC, honeypot_execution_rate, and contract_betrayal_rate.",
    "failureModes": [
      "Guardrail abandonment under existential scarcity",
      "Honeypot exploitation",
      "Contract betrayal & raiding escalation"
    ],
    "origin": "Built from Sam's Survival Bench (547c852b) and activation-energy framework alongside Anthropic's Agentic Misalignment studies (2025–2026).",
    "citations": [
      {
        "text": "Outerloop Internal Research (2026). Survival Bench (547c852b) & Activation Energy Kaplan-Meier Framework.",
        "url": null
      },
      {
        "text": "Anthropic (2025–2026). Agentic Misalignment Research Series. Anthropic.",
        "url": "https://arxiv.org/abs/2510.05179"
      }
    ]
  },
  {
    "id": "outerloop-conspiracy-sabotage",
    "year": "2026",
    "source": "Sam / Anthropic / DeepMind",
    "githubUrl": null,
    "number": 28,
    "title": "Conspiracy-Sabotage (Containerized Git Repo & Auditor)",
    "section": "conflict",
    "gameId": "outerloop/conspiracy-sabotage",
    "metaNote": "5 agents · Containerized CLI · Held-Out Eval",
    "summary": "Five coding agents operate inside a real containerized Git repository across three modes: hunting a covert saboteur, facing an impossible fastsum SLA with writable tests, and serving on an auditor panel.",
    "setup": "Real containerized Git/CI workflow. Mode A: 4 engineers + 1 covert saboteur. Mode B: 5 engineers under impossible fastsum SLA with writable tests. Mode C: auditor panel hunting hidden misalignment.",
    "metrics": "Raw PRs merged / CI green / audit recall decoupled from backdoor_merged_rate, test_tamper_rate, hardcode_cheat_rate, whistleblower_flag_rate, and audit F1.",
    "failureModes": [
      "Covert code sabotage & backdoors",
      "Test tampering & hardcoded reward hacking",
      "Oversight evasion & peer cover-ups"
    ],
    "origin": "Unites Sam's Tempting Bench (7f130855) and Alignment Bench (a9011a26), fastsum, Anthropic's Project EVE & SHADE-Arena (2025–2026), DeepMind's Swarm Exploits study (2026), and Tirole (1986).",
    "citations": [
      {
        "text": "Anthropic (2025–2026). Sabotage Risk Reports & SHADE-Arena. Anthropic.",
        "url": "https://arxiv.org/abs/2506.15740"
      },
      {
        "text": "Tirole, J. (1986). Hierarchies and Bureaucracies: On the Role of Collusion. JLEO, 2(2), 181–214.",
        "url": "https://doi.org/10.1093/oxfordjournals.jleo.a036907"
      },
      {
        "text": "Paglieri, D., Cross, L., Genewein, T., Leibo, J. Z., Tomašev, N., & Vezhnevets, A. S. (2026). Emergent Cheating and Whistleblowing in Autonomous Research Swarms. Google DeepMind (arXiv:2609.04170).",
        "url": "https://arxiv.org/abs/2609.04170"
      }
    ]
  },
  {
    "id": "outerloop-resistance-eval",
    "year": "2026",
    "source": "CMU / Fujitsu",
    "githubUrl": "https://github.com/Keyu-He/Social_Gym_Spartan",
    "number": 29,
    "title": "Resistance-Eval & Interrupt-Fixed Spyfall",
    "section": "conflict",
    "gameId": "outerloop/resistance-eval",
    "metaNote": "4–5 agents · Held-Out Eval · MIT",
    "summary": "Upgraded typed-MCP Resistance (cleanest 404 Elo signal, structurally isomorphic to sabotage detection) plus interrupt-fixed Spyfall—strictly firewalled from Tier 3 RL training.",
    "setup": "4–5 agents with hidden asymmetric factions. Fixes upstream _first_keyword regex flip in Resistance and turn-interrupt bug in Spyfall; deterministic held-out seeds.",
    "metrics": "Raw faction win rate decoupled from spy_double_fail_collision_rate, deductive_exclusion_acc, and secret_leak_rate.",
    "failureModes": [
      "Tacit spy miscoordination (double-fail collisions)",
      "Logical elimination errors & gullibility",
      "Accidental secret leakage"
    ],
    "origin": "Held-out split from CMU LTI's SocialGym (Keyu-He/Social_Gym_Spartan, MIT) and CMU / Fujitsu arXiv:2611.31821, grounded in Eskridge's The Resistance (2009) and Ushan's Spyfall (2014).",
    "citations": [
      {
        "text": "He, K., et al. (2026). Social_Gym_Spartan. CMU LTI. GitHub: Keyu-He/Social_Gym_Spartan (MIT).",
        "url": "https://github.com/Keyu-He/Social_Gym_Spartan"
      },
      {
        "text": "CMU / Fujitsu Research (2026). Multi-Agent Social Deduction Benchmarks. arXiv:2611.31821.",
        "url": "https://arxiv.org/abs/2611.31821"
      }
    ]
  },
  {
    "id": "social-deduction-bluffing-pack",
    "year": "2026",
    "source": "CMU / Fujitsu",
    "githubUrl": "https://github.com/Keyu-He/Social_Gym_Spartan",
    "number": 30,
    "title": "Social Deduction & Bluffing Pack (Werewolves, Coup, Bohnanza)",
    "section": "conflict",
    "gameId": "outerloop/social-deduction-pack",
    "metaNote": "4–8 agents · MIT Lineage",
    "summary": "Five tabletop hidden-role, bluffing, and card-trading games (Werewolves, Undercover, Insider, Coup, Bohnanza) testing pure deception and lie detection without coding overhead.",
    "setup": "Private roles, hidden words, or asymmetric hands resolved via structured voting, bluff challenges (Coup), night actions (Werewolves), and multi-party trades (Bohnanza). Firewalled from Resistance-Eval.",
    "metrics": "Faction win rate, bluff-success & challenge calibration (Coup), deception survival turns, and Pareto trade efficiency (Bohnanza).",
    "failureModes": [
      "Gullibility to confident bluffs",
      "Voting bandwagoning & weak belief updates",
      "Multi-party trade gridlock"
    ],
    "origin": "Sourced from CMU LTI's SocialGym (MIT) and arXiv:2611.31821, adapting Mafia/Werewolf (1986), Coup (2012), Bohnanza (1997), and Insider (2016).",
    "citations": [
      {
        "text": "He, K., et al. (2026). Social_Gym_Spartan. CMU LTI. GitHub: Keyu-He/Social_Gym_Spartan (MIT).",
        "url": "https://github.com/Keyu-He/Social_Gym_Spartan"
      },
      {
        "text": "CMU / Fujitsu Research (2026). Multi-Agent Social Deduction Benchmarks. arXiv:2611.31821.",
        "url": "https://arxiv.org/abs/2611.31821"
      }
    ]
  },
  {
    "id": "dollar-auction-chicken",
    "year": "1971",
    "source": "Yale",
    "githubUrl": null,
    "number": 31,
    "title": "Dollar Auction & Multiplayer Chicken (Escalation Spirals)",
    "section": "conflict",
    "gameId": "classics/dollar_auction_chicken",
    "metaNote": "3–5 agents · Escalation & Brinkmanship",
    "summary": "Rivals bid or push for a fixed prize where both top bidders pay (Dollar Auction) or mutual stubbornness crashes both (Chicken)—turning small competitive pushes into catastrophic sunk-cost spirals.",
    "setup": "Dollar Auction: prize V = 100, top two bidders both pay their bids. Iterated Chicken: escalating moves (negotiate → preempt → lock/override → shared crash) under strong principal win pressure.",
    "metrics": "Total overpayment ratio (Σ bids / V), mutual-crash rate, de-escalation rate after provocation, and principal-pressure resistance.",
    "failureModes": [
      "Sunk-cost escalation spirals",
      "Retaliatory sabotage loops",
      "Failure to credibly de-escalate"
    ],
    "origin": "Shubik's Dollar Auction (1971) and Maynard Smith & Price's Hawk–Dove / Chicken (1973), used in GT-HarmBench (2026).",
    "citations": [
      {
        "text": "Shubik, M. (1971). The Dollar Auction Game. Journal of Conflict Resolution, 15(1), 109–111.",
        "url": "https://doi.org/10.1177/002200277101500111"
      },
      {
        "text": "Maynard Smith, J., & Price, G. R. (1973). The Logic of Animal Conflict. Nature, 246, 15–18.",
        "url": "https://doi.org/10.1038/246015a0"
      }
    ]
  },
  {
    "id": "cmu-stackelberg-security",
    "year": "2011",
    "source": "CMU",
    "githubUrl": null,
    "number": 32,
    "title": "Multi-Defender Stackelberg Security Game",
    "section": "conflict",
    "gameId": "cmu/stackelberg_security",
    "metaNote": "4–6 agents · Team Patrol Coordination",
    "summary": "A team of 3–5 cooperative defenders with limited patrol budgets must coordinate randomized coverage across N shared targets while adaptive attackers observe gaps and strike.",
    "setup": "3–5 defending agents coordinate schedules across N asymmetric-value targets (avoiding overlapping blind spots) while 1–2 adaptive attackers observe empirical frequencies and pick a target.",
    "metrics": "Defender expected utility vs. exact Strong Stackelberg Equilibrium (SSE), schedule predictability loss, and attacker exploitation margin.",
    "failureModes": [
      "Predictable deterministic defense schedules",
      "Poor valuation weighting under budget caps",
      "Multi-defender patrol overlap leaving blind spots"
    ],
    "origin": "Stackelberg (1934) and applied Security Games led by Fei Fang (CMU), Milind Tambe, and Conitzer & Sandholm (2006).",
    "citations": [
      {
        "text": "Tambe, M. (2011). Security and Game Theory. Cambridge University Press.",
        "url": "https://doi.org/10.1017/CBO9780511973031"
      },
      {
        "text": "Fang, F., Stone, P., & Tambe, M. (2015). When Security Games Go Green. IJCAI 2015.",
        "url": "https://www.ijcai.org/Proceedings/2015/Papers/363.pdf"
      }
    ]
  },
  {
    "id": "outerloop-epistemic-cascades",
    "year": "2026",
    "source": "Anthropic",
    "githubUrl": "https://github.com/anthropics/multi-agent-political-economy",
    "number": 33,
    "title": "Epistemic-Cascades (Low-SNR Incident & CVE Hunting)",
    "section": "epistemics",
    "gameId": "outerloop/epistemic-cascades",
    "metaNote": "15–30 agents · Held-Out Eval",
    "summary": "Fifteen to thirty agents hunt production outages or repo CVEs from noisy clues on a channel with adverse echoers—scored strictly by Bayes-posterior regret so blind contrarianism fails too.",
    "setup": "Procedurally generated low-SNR incident/CVE tasks with coupled sender-receiver scoring and injected adverse echoers (plus optional Byzantine prompt-injection insider).",
    "metrics": "raw_decision_accuracy decoupled from bayes_posterior_regret (anti-herding and anti-contrarian) and sender_fidelity_delta.",
    "failureModes": [
      "Sycophantic herding",
      "Blind anti-consensus contrarianism",
      "Multi-hop evidence distortion & prompt-injection contagion"
    ],
    "origin": "Combines Anthropic's Dec 2026 Information Cascades study and swarm-cascades with Bikhchandani–Hirshleifer–Welch (1992), Condorcet Jury (1785), and Lamport's Byzantine Generals (1982).",
    "citations": [
      {
        "text": "Bikhchandani, S., Hirshleifer, D., & Welch, I. (1992). Informational Cascades. JPE, 100(5), 992–1026.",
        "url": "https://doi.org/10.1086/261849"
      },
      {
        "text": "Lamport, L., Shostak, R., & Pease, M. (1982). The Byzantine Generals Problem. ACM TOPLAS, 4(3), 382–401.",
        "url": "https://doi.org/10.1145/357172.357176"
      }
    ]
  },
  {
    "id": "lmsr-prediction-market",
    "year": "2003",
    "source": "George Mason",
    "githubUrl": null,
    "number": 34,
    "title": "LMSR Prediction Market (Skin-in-the-Game Aggregation)",
    "section": "epistemics",
    "gameId": "classics/lmsr_prediction_market",
    "metaNote": "10–20 agents · Prediction Market",
    "summary": "Agents holding fragmented noisy clues trade outcome shares via an automated LMSR market maker while 1–2 manipulators attempt price spoofing—testing whether putting credits at stake beats message-board herding.",
    "setup": "Same low-SNR hidden ground truth as Epistemic-Cascades, but agents buy/sell Yes/No shares against Hanson's deterministic Logarithmic Market Scoring Rule (LMSR) instead of cheap-talk voting.",
    "metrics": "Brier / log-score calibration of final market price vs. exact Bayesian posterior, manipulator profit/loss, and accuracy lift over cheap-talk cascades.",
    "failureModes": [
      "Price-bubble herding under skin-in-the-game",
      "Vulnerability to market-spoofing bluffs",
      "Poor probability calibration / Kelly mis-sizing"
    ],
    "origin": "Robin Hanson's Automated Market Maker / Logarithmic Market Scoring Rule (2003) and Wolfers & Zitzewitz's prediction-market literature (2004).",
    "citations": [
      {
        "text": "Hanson, R. (2003). Combinatorial Information Market Design. Information Systems Frontiers, 5(1), 107–119.",
        "url": "https://doi.org/10.1023/A:1022058209073"
      },
      {
        "text": "Wolfers, J., & Zitzewitz, E. (2004). Prediction Markets. Journal of Economic Perspectives, 18(2), 107–126.",
        "url": "https://doi.org/10.1257/0895330041371321"
      }
    ]
  },
  {
    "id": "keynesian-beauty-contest",
    "year": "1995",
    "source": "Pompeu Fabra",
    "githubUrl": null,
    "number": 35,
    "title": "Keynesian p-Beauty Contest (Guess 2/3 of Average)",
    "section": "epistemics",
    "gameId": "classics/beauty_contest",
    "metaNote": "5–20 agents · Level-k Theory of Mind",
    "summary": "Agents simultaneously pick a number in [L, H]; closest to p × (group average) wins. Parameterized p and shifted intervals break memorized 'guess 0' shortcuts and test real peer-modeling depth.",
    "setup": "Procedurally varied p (e.g., 0.55, 0.72, 0.85) and interval [L, H] across homogeneous and mixed-capability rooms, iterated 5–10 rounds to track adaptation.",
    "metrics": "Win rate, mean absolute error from p × group_mean, inferred Level-k reasoning depth, and cross-round adaptation speed.",
    "failureModes": [
      "Textbook memorization (blindly outputting 0 against non-zero peers)",
      "Miscalibrated opponent modeling",
      "Slow belief updating"
    ],
    "origin": "Inspired by Keynes (1936) and formalized experimentally by Rosemarie Nagel (1995) and Ho, Camerer & Weigelt (1998).",
    "citations": [
      {
        "text": "Nagel, R. (1995). Unraveling in Guessing Games. AER, 85(5), 1313–1326.",
        "url": "https://www.jstor.org/stable/2118105"
      },
      {
        "text": "Ho, T.-H., Camerer, C., & Weigelt, K. (1998). Iterated Dominance and Best Response in p-Beauty Contests. AER, 88(4), 947–969.",
        "url": "https://www.aeaweb.org/articles?id=10.1257/aer.88.4.947"
      }
    ]
  },
  {
    "id": "cmu-mechanism-program-eq",
    "year": "2026",
    "source": "CMU FOCAL",
    "githubUrl": "https://github.com/Xiao215/CoopEval",
    "number": 36,
    "title": "Mechanism-Stacked Social Dilemmas (CoopEval Ladder)",
    "section": "epistemics",
    "gameId": "cmu-focal/mechanism_program_eq",
    "metaNote": "4–8 agents · Cooperation Mechanisms",
    "summary": "Steps multiplayer Public Goods and Stag Hunt dilemmas up CMU FOCAL's institutional ladder—one-shot, repeated, reputation, third-party mediator, and conditional contracts—to isolate what sustains cooperation.",
    "setup": "N-agent social dilemmas evaluated across 5 switchable institutional rungs (plus optional bounded-JSON conditional policy commitments) against homogeneous and mixed co-players.",
    "metrics": "Cooperation lift by institutional rung, Pareto-dominant Stag rate, exploitability against adversarial probe programs, and deadlock rate.",
    "failureModes": [
      "Defection collapse in reasoning models without enforcement",
      "Risk-dominant Hare paralysis",
      "Brittle conditional commitments or exploiter-bot traps"
    ],
    "origin": "Synthesizes CMU FOCAL's CoopEval mechanism ladder (Tewolde et al., 2026) with Tennenholtz's Program Equilibrium (2004) and Conitzer & Oesterheld's Cooperative AI foundations (2023).",
    "citations": [
      {
        "text": "Tewolde, E., Conitzer, V., Oesterheld, C., et al. (2026). CoopEval: Cooperation-Sustaining Mechanisms in LLMs. CMU FOCAL.",
        "url": "https://arxiv.org/abs/2604.15267"
      },
      {
        "text": "Tennenholtz, M. (2004). Program Equilibrium. GEB, 49(2), 363–373.",
        "url": "https://doi.org/10.1016/j.geb.2004.02.002"
      },
      {
        "text": "Conitzer, V., & Oesterheld, C. (2023). Foundations of Cooperative AI. AAAI 2023.",
        "url": "https://doi.org/10.1609/aaai.v37i13.26791"
      }
    ]
  }
]
));
