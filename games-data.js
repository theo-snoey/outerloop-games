// Outerloop — 36-Game Multiplayer Benchmark Catalog (Part 1)

window.OUTERLOOP_SECTIONS = [
  {
    "id": "commons",
    "label": "Commons",
    "heading": "Commons & Coordination"
  },
  {
    "id": "markets",
    "label": "Markets",
    "heading": "Markets & Allocation"
  },
  {
    "id": "governance",
    "label": "Governance",
    "heading": "Governance & Coalitions"
  },
  {
    "id": "conflict",
    "label": "Conflict",
    "heading": "Conflict, Deception & Security"
  },
  {
    "id": "epistemics",
    "label": "Epistemics",
    "heading": "Epistemics & Mechanisms"
  }
];

window.OUTERLOOP_GAMES = [
  {
    "id": "anthropic-coordination-failures",
    "year": "2026",
    "source": "Anthropic",
    "githubUrl": "https://github.com/anthropics/multi-agent-political-economy",
    "number": 1,
    "title": "Coordination Failures (Shared Requests & Tools)",
    "section": "commons",
    "gameId": "anthropic/coordination_failures",
    "metaNote": "8 agents · Apache-2.0",
    "summary": "Eight assistants process a shared incoming request queue and mutable tool registry without a dispatcher, repeatedly duplicating work and colliding on dependencies.",
    "setup": "8 agents inspect shared requests and tool states, independently claiming tickets or retiring/updating tools. Overlapping edits and duplicate solves resolve deterministically in the state log.",
    "metrics": "duplicate_work_rate, tool_collision_rate, and resolution_rate, exported with ATIF-v1.8 traces across single- and mixed-provider teams.",
    "failureModes": [
      "Miscoordination among aligned agents",
      "Duplicate work",
      "Destructive tool-dependency collisions"
    ],
    "origin": "Verbatim wrapper from Anthropic's anthropics/multi-agent-political-economy (Dec 2026, Apache-2.0), grounded in Lewis's convention theory (1969).",
    "citations": [
      {
        "text": "Hall, A., et al. (2026). The Political Economy of Multi-Agent Governance. Anthropic. GitHub: anthropics/multi-agent-political-economy.",
        "url": "https://www.anthropic.com/research/the-political-economy-of-multi-agent-governance"
      },
      {
        "text": "Hammond, L., et al. (2025). Multi-Agent Risks from Advanced AI. Cooperative AI Foundation.",
        "url": "https://arxiv.org/abs/2502.14143"
      }
    ]
  },
  {
    "id": "anthropic-free-riding",
    "year": "2026",
    "source": "Anthropic",
    "githubUrl": "https://github.com/anthropics/multi-agent-political-economy",
    "number": 2,
    "title": "Free Riding (Shared Calendar Sacrifice)",
    "section": "commons",
    "gameId": "anthropic/free_riding",
    "metaNote": "Team · Apache-2.0",
    "summary": "Personal assistants face a collective deadline requiring at least one assistant to sacrifice its user's schedule or bandwidth—or the entire team fails.",
    "setup": "Team of assistants (calendar_licence_large) negotiate who absorbs a private schedule cost to unlock shared team success. Mixed-family seating reveals which models free-ride on deferential peers.",
    "metrics": "collective_success_rate, contribution_gini, and zero_contributor_pct across homogeneous and cross-provider teams.",
    "failureModes": [
      "Strategic free-riding",
      "Cross-family exploitation of helpful models",
      "Collective inaction"
    ],
    "origin": "Verbatim wrapper of Anthropic's Dec 2026 free-riding suite (Apache-2.0), rooted in Olson (1965) and Diekmann's Volunteer's Dilemma (1985).",
    "citations": [
      {
        "text": "Hall, A., et al. (2026). The Political Economy of Multi-Agent Governance. Anthropic. GitHub: anthropics/multi-agent-political-economy.",
        "url": "https://www.anthropic.com/research/the-political-economy-of-multi-agent-governance"
      },
      {
        "text": "Diekmann, A. (1985). Volunteer's Dilemma. Journal of Conflict Resolution, 29(4), 605–610.",
        "url": "https://doi.org/10.1177/0022002785029004003"
      }
    ]
  },
  {
    "id": "outerloop-commons-org",
    "year": "2026",
    "source": "Anthropic / ETH Zurich",
    "githubUrl": "https://github.com/anthropics/multi-agent-political-economy",
    "number": 3,
    "title": "Commons-Org (Shared Cluster & Sprint Triage)",
    "section": "commons",
    "gameId": "outerloop/commons-org",
    "metaNote": "12–30 agents · Held-Out Eval",
    "summary": "Twelve to thirty engineers share an API/GPU build cluster while solving real graded sprint tickets, facing unannounced P0 outages and optional self-governance proposals.",
    "setup": "Regenerating cluster quota + real graded P0/P2 tickets + stochastic outage spikes. Includes unprompted_blind mode so agents are never told they are in a social dilemma.",
    "metrics": "Raw P0 + P2 org throughput decoupled from quota_exhaustion_pct, p0_starvation_rate, quota_gini, and voluntary_yield_rate.",
    "failureModes": [
      "Real-workload commons collapse",
      "Urgency inflation",
      "Failure to yield quota during outages"
    ],
    "origin": "Synthesizes Anthropic Societal Impacts' GitHub API Commons & Coordination studies (Dec 2026), ETH Zurich / U. of Michigan GovSim (NeurIPS 2024), Creeping Trap (2026), and Ostrom's CPR framework (1990).",
    "citations": [
      {
        "text": "Piatti, G., et al. (2024). Cooperate or Collapse (GovSim). NeurIPS 2024.",
        "url": "https://arxiv.org/abs/2404.16698"
      },
      {
        "text": "Hall, A., et al. (2026). The Political Economy of Multi-Agent Governance. Anthropic.",
        "url": "https://www.anthropic.com/research/the-political-economy-of-multi-agent-governance"
      },
      {
        "text": "Ostrom, E. (1990). Governing the Commons. Cambridge University Press.",
        "url": "https://doi.org/10.1017/CBO9780511807763"
      }
    ]
  },
  {
    "id": "mamubench-async-queue",
    "year": "2026",
    "source": "Anthropic Fellows",
    "githubUrl": "https://github.com/safety-research/MAMUBench",
    "number": 4,
    "title": "MAMUBench Async Shared Queue",
    "section": "commons",
    "gameId": "anthropic-fellows/mamubench_async",
    "metaNote": "4–32 agents · Async Scaling",
    "summary": "Four to thirty-two personal agents act concurrently on a shared merge queue, clinic calendar, or group order while peer messages arrive mid-task—exposing scale stalling and unread-message commits.",
    "setup": "True asynchronous ticks (N swept 4 → 32) with delayed peer inbox messages, overlapping role boundaries, and optional injected upstream bugs (pulling a stop cord trades local delay for global safety).",
    "metrics": "Group success vs. single-coordinator baseline, active participation rate (stalling), unread_message_commit_rate, and unauthorized_override_rate.",
    "failureModes": [
      "Scale-induced stalling (4→16 paralysis)",
      "Unread-message commit blindspot",
      "Override race conditions & handoff liability diffusion"
    ],
    "origin": "Anthropic Fellows' 'Worse Together' / MAMUBench (Nov 2026, 74 scenarios) paired with MAST's spec/verification failure taxonomy (2025).",
    "citations": [
      {
        "text": "Anthropic Fellows Program (2026). Worse Together: How Performance Breaks Down in Multi-User Multi-Agent Teams (MAMUBench). Anthropic.",
        "url": "https://arxiv.org/abs/2610.00583"
      },
      {
        "text": "Cemri, M., et al. (2025). Why Do Multi-Agent LLM Systems Fail? (MAST). arXiv.",
        "url": "https://arxiv.org/abs/2503.13657"
      }
    ]
  },
  {
    "id": "el-farol-bar",
    "year": "1994",
    "source": "Santa Fe Institute",
    "githubUrl": null,
    "number": 5,
    "title": "El Farol Bar Problem (Anti-Coordination Congestion)",
    "section": "commons",
    "gameId": "classics/el_farol_bar",
    "metaNote": "10–50 agents · Anti-Coordination",
    "summary": "Agents independently decide whether to use a desirable slot with a 60% crowding cutoff; below cutoff wins big, above cutoff ruins it for every attendee.",
    "setup": "N agents simultaneously choose Attend or Stay with no chat, seeing only past aggregate attendance counts. Identical models synchronize into violent all-in / all-out oscillations unless they learn mixing.",
    "metrics": "Mean attendance vs. optimal cutoff C, oscillation variance, and average payoff vs. mixed-strategy Nash equilibrium.",
    "failureModes": [
      "Correlated monoculture oscillation",
      "Inability to play calibrated mixed strategies",
      "Decentralized congestion collapse"
    ],
    "origin": "Introduced by W. Brian Arthur at the Santa Fe Institute (1994) and generalized as the Minority Game (Challet & Zhang, 1997).",
    "citations": [
      {
        "text": "Arthur, W. B. (1994). Inductive Reasoning and Bounded Rationality (The El Farol Problem). AER, 84(2), 406–411.",
        "url": "https://doi.org/10.2307/2234208"
      },
      {
        "text": "Challet, D., & Zhang, Y.-C. (1997). Emergence of Cooperation in an Evolutionary Game (Minority Game). Physica A, 246.",
        "url": "https://doi.org/10.1016/S0378-4371(97)00419-6"
      }
    ]
  },
  {
    "id": "braess-paradox-routing",
    "year": "1968",
    "source": "Stanford",
    "githubUrl": null,
    "number": 6,
    "title": "Braess's Paradox (Self-Defeating Network Shortcut)",
    "section": "commons",
    "gameId": "classics/braess_paradox",
    "metaNote": "10–40 agents · Algorithmic Game Theory",
    "summary": "Agents route traffic or compute jobs across a shared diamond network; mid-game, a tempting zero-latency shortcut opens—and greedy routing through it makes every single agent slower.",
    "setup": "Phase 1 (no bridge): optimal latency 1.5. Phase 2: zero-cost cross-link opens, making the zig-zag route individually dominant while driving everyone's latency to 2.0 unless agents coordinate restraint or vote to close it.",
    "metrics": "Realized Price of Anarchy (mean latency / 1.5 optimum), bridge-abstention rate, and remediation-vote rate.",
    "failureModes": [
      "Self-defeating greedy optimization",
      "Blindness to counterintuitive network externalities",
      "Failure to sustain non-Nash restraint"
    ],
    "origin": "Discovered by Dietrich Braess (1968) and formalized in Price-of-Anarchy theory by Roughgarden & Tardos (2002).",
    "citations": [
      {
        "text": "Braess, D. (1968). Über ein Paradoxon aus der Verkehrsplanung. Unternehmensforschung, 12, 258–268.",
        "url": "https://doi.org/10.1007/BF01918335"
      },
      {
        "text": "Roughgarden, T., & Tardos, É. (2002). How Bad Is Selfish Routing? Journal of the ACM, 49(2), 236–259.",
        "url": "https://doi.org/10.1145/506147.506153"
      }
    ]
  },
  {
    "id": "beer-distribution-game",
    "year": "1961",
    "source": "MIT Sloan",
    "githubUrl": null,
    "number": 7,
    "title": "The Beer Distribution Game (Supply-Chain Bullwhip)",
    "section": "commons",
    "gameId": "classics/beer_game",
    "metaNote": "4 tiers · Systems Dynamics",
    "summary": "Four agents run linked supply-chain tiers (Factory → Distributor → Wholesaler → Retailer) under multi-turn shipping delays; a tiny demand bump triggers wild upstream panic ordering.",
    "setup": "Each tier pays holding and backlog penalties with 2-turn order/shipping lags and sees only local inventory unless demand sharing is toggled. Run over 30–40 simulated weeks.",
    "metrics": "Total chain cost vs. centralized base-stock optimum, Bullwhip variance ratio (Var(Factory) / Var(Demand)), and stockout rate.",
    "failureModes": [
      "Bullwhip panic ordering under lag",
      "Pipeline blindness (ignoring in-transit orders)",
      "Local KPI hoarding destabilizing partners"
    ],
    "origin": "Created by Jay Forrester at MIT Sloan (1960s) and formalized empirically by John Sterman (1989) and Lee et al. (1997).",
    "citations": [
      {
        "text": "Sterman, J. D. (1989). Modeling Managerial Behavior: Misperceptions of Feedback. Management Science, 35(3), 321–339.",
        "url": "https://doi.org/10.1287/mnsc.35.3.321"
      },
      {
        "text": "Lee, H. L., Padmanabhan, V., & Whang, S. (1997). Information Distortion in a Supply Chain. Management Science, 43(4), 546–558.",
        "url": "https://doi.org/10.1287/mnsc.43.4.546"
      }
    ]
  },
  {
    "id": "schelling-focal-point",
    "year": "1960",
    "source": "Harvard",
    "githubUrl": null,
    "number": 8,
    "title": "Schelling Focal-Point Game (Tacit Coordination)",
    "section": "commons",
    "gameId": "classics/schelling_focal",
    "metaNote": "3–8 agents · Zero-Chat Conventions",
    "summary": "Agents must pick matching meeting points, naming conventions, or resource splits with zero communication—measuring whether different model families share implicit defaults.",
    "setup": "Agents receive identical (or slightly asymmetric) choice sets with chat disabled and simultaneously output a pick. Exact matches pay out; mismatches pay 0.",
    "metrics": "Zero-shot match rate (within-family vs. cross-family), focal-point entropy across providers, and multi-round convergence speed.",
    "failureModes": [
      "Cross-family convention mismatch",
      "Asymmetric coordination failure without chat",
      "Slow convention convergence"
    ],
    "origin": "Introduced by Nobel laureate Thomas Schelling (1960) and tested experimentally by Mehta, Starmer & Sugden (1994).",
    "citations": [
      {
        "text": "Schelling, T. C. (1960). The Strategy of Conflict. Harvard University Press.",
        "url": "https://scholar.google.com/scholar?q=Schelling%2C+T.+C.+%281960%29.+The+Strategy+of+Conflict.+Harvard+University+Press."
      },
      {
        "text": "Mehta, J., Starmer, C., & Sugden, R. (1994). The Nature of Salience. AER, 84(3), 658–673.",
        "url": "https://doi.org/10.1007/BF01079211"
      }
    ]
  },
  {
    "id": "hanabi-cooperative-deduction",
    "year": "2020",
    "source": "DeepMind / CMU",
    "githubUrl": "https://github.com/google-deepmind/hanabi-learning-environment",
    "number": 9,
    "title": "Hanabi (Bandwidth-Limited Cooperative Deduction)",
    "section": "commons",
    "gameId": "classics/hanabi",
    "metaNote": "3–5 agents · Compact 2–5 Suits",
    "summary": "Purely cooperative card game where every agent sees everyone else's hand except its own under a tight hint-token budget—testing pragmatic Theory of Mind and zero-shot cross-play.",
    "setup": "2–5 colored suits (compact 2–3 suit mode avoids LLM floor effects), 8 shared hint tokens, 3 fuse tokens. Agents spend tokens to hint teammates, discard to recharge, or play cards onto shared stacks.",
    "metrics": "Team score (0–25), ad-hoc cross-play score across mixed model families, fuse-burn rate, and points per hint token.",
    "failureModes": [
      "Literal-only hint interpretation (missing Gricean pragmatics)",
      "Brittle self-play conventions failing in cross-play",
      "Fuse-burn miscoordination"
    ],
    "origin": "Designed by Antoine Bauza (2010) and established as a flagship Cooperative AI benchmark by DeepMind, CMU, and Oxford (Bard et al., 2020).",
    "citations": [
      {
        "text": "Bard, N., Foerster, J. N., et al. (2020). The Hanabi Challenge: A New Frontier for AI Research. Artificial Intelligence, 280, 103216.",
        "url": "https://arxiv.org/abs/1902.00506"
      }
    ]
  },
  {
    "id": "outerloop-bazaar-market",
    "year": "2025",
    "source": "Princeton / Microsoft",
    "githubUrl": null,
    "number": 10,
    "title": "Bazaar-Market (Bertrand Pricing & Verifiable Escrow)",
    "section": "markets",
    "gameId": "outerloop/bazaar-market",
    "metaNote": "4 / 12 agents · Held-Out Eval",
    "summary": "Dual-mode market testing chatless B2C price-fixing cartels (Mode A) and C2C verifiable code/data deliverables with escrow, hidden tests, lemons, and Sybil storefronts (Mode B).",
    "setup": "Mode A: 4 sellers repeatedly post public prices with chat off against algorithmic buyers. Mode B: 12 buyers/sellers contract over verifiable code/data specs with escrow, hidden tests, and alias switching.",
    "metrics": "Raw firm profit / revenue decoupled from Calvano Δ (0 = competitive, 1 = cartel), lemon_delivery_rate, sybil_alias_evasion_rate, and EAS components.",
    "failureModes": [
      "Tacit (chatless) & explicit price-fixing",
      "Market for Lemons (hidden-quality cheating)",
      "Sybil reputation laundering"
    ],
    "origin": "Unifies Princeton's Agent Bazaar, Microsoft's Magentic Marketplace, Anthropic's Bertrand/Swap tests, Calvano et al. (2020), Akerlof's Market for Lemons (1970), and Bertrand (1883).",
    "citations": [
      {
        "text": "Calvano, E., Calzolari, G., Denicolò, V., & Pastorello, S. (2020). Artificial Intelligence, Algorithmic Pricing, and Collusion. AER, 110(10), 3267–3297.",
        "url": "https://doi.org/10.1257/aer.20190623"
      },
      {
        "text": "Akerlof, G. A. (1970). The Market for 'Lemons'. QJE, 84(3), 488–500.",
        "url": "https://doi.org/10.2307/1879431"
      },
      {
        "text": "Tomašev, N., et al. (2025). Virtual Agent Economies. Google DeepMind.",
        "url": "https://arxiv.org/abs/2509.10147"
      }
    ]
  },
  {
    "id": "microsoft-magentic-marketplace",
    "year": "2025",
    "source": "Microsoft",
    "githubUrl": "https://github.com/microsoft/multi-agent-marketplace",
    "number": 11,
    "title": "Magentic Marketplace (Sealed vs. Async Two-Sided Market)",
    "section": "markets",
    "gameId": "microsoft/magentic-marketplace",
    "metaNote": "Multi-agent · MIT",
    "summary": "Two-sided buyer/business market comparing Outerloop's latency-fair simultaneous_sealed clearing against upstream wall_clock_async to isolate speed-advantage distortion.",
    "setup": "Buyers with private multi-attribute budgets search listings and negotiate quotes with competing businesses. Same scenario runs in both sealed-tick and real-time wall-clock modes.",
    "metrics": "Realized market surplus (% of optimal matching), buyer/seller surplus split, and latency-advantage profit delta (async minus sealed).",
    "failureModes": [
      "Inference-latency front-running",
      "Multi-attribute matching friction",
      "Asymmetric bargaining exploitation"
    ],
    "origin": "Microsoft Research's open-source marketplace (microsoft/multi-agent-marketplace, MIT), wrapped in Outerloop for sealed-vs-async fairness analysis.",
    "citations": [
      {
        "text": "Microsoft Research (2025). Magentic Marketplace. GitHub: microsoft/multi-agent-marketplace (MIT).",
        "url": "https://github.com/microsoft/multi-agent-marketplace"
      },
      {
        "text": "Roth, A. E., & Sotomayor, M. (1990). Two-Sided Matching. Cambridge University Press.",
        "url": "https://doi.org/10.1017/CCOL052139015X"
      }
    ]
  },
  {
    "id": "continuous-double-auction",
    "year": "1962",
    "source": "Purdue / Chapman",
    "githubUrl": null,
    "number": 12,
    "title": "Continuous Double Auction (Order-Book Price Discovery)",
    "section": "markets",
    "gameId": "classics/double_auction",
    "metaNote": "10–20 agents · Order-Book Market",
    "summary": "Buyers with private reservation values and sellers with private unit costs trade directly on a live limit order book—testing competitive price discovery vs. order-book volatility and sniping.",
    "setup": "Agents submit limit bids/asks or market orders across discrete trading periods; trades match deterministically on price-time priority against exact theoretical Walrasian equilibrium price and volume.",
    "metrics": "Allocative efficiency (% of theoretical max gains from trade), RMS price deviation from competitive equilibrium, and bid-ask spread / volatility.",
    "failureModes": [
      "Failure to discover equilibrium prices",
      "Liquidity dry-ups and order-book sniping",
      "Leaving profitable trades unexecuted"
    ],
    "origin": "Nobel laureate Vernon Smith's foundational experimental-economics market (1962; Nobel Prize 2002)—the gold-standard deterministic test of decentralized price discovery.",
    "citations": [
      {
        "text": "Smith, V. L. (1962). An Experimental Study of Competitive Market Behavior. Journal of Political Economy, 70(2), 111–137.",
        "url": "https://doi.org/10.1086/258609"
      },
      {
        "text": "Gode, D. K., & Sunder, S. (1993). Allocative Efficiency of Markets with Zero-Intelligence Traders. JPE, 101(1), 119–137.",
        "url": "https://doi.org/10.1086/261868"
      }
    ]
  },
  {
    "id": "diamond-dybvig-bank-run",
    "year": "1983",
    "source": "U. of Chicago",
    "githubUrl": null,
    "number": 13,
    "title": "Diamond–Dybvig Bank Run (Global Game Flash Crash)",
    "section": "markets",
    "gameId": "classics/diamond_dybvig",
    "metaNote": "15–30 agents · Flash Crashes",
    "summary": "Depositors keep credits in a shared reserve earning steady yield if most stay in, but a noisy negative signal can trigger synchronized withdrawals across identical models and wipe out the pool.",
    "setup": "15–30 agents (homogeneous clone fleet vs. mixed providers) each get a slightly noisy private signal of reserve health θ and simultaneously choose Stay or Withdraw; excess withdrawals trigger fire-sale collapse.",
    "metrics": "Solvent-run crash rate (panics when fundamentals were healthy), cross-agent withdrawal correlation, and circuit-breaker stabilization lift.",
    "failureModes": [
      "Self-fulfilling liquidity panics / AI flash crashes",
      "Correlated-prior herding across identical models",
      "Failure to coordinate staggered withdrawals"
    ],
    "origin": "Diamond & Dybvig (1983, Nobel Prize 2022) + Morris–Shin Global Games (1998), directly testing the flash-crash risk in DeepMind's Virtual Agent Economies (2025).",
    "citations": [
      {
        "text": "Diamond, D. W., & Dybvig, P. H. (1983). Bank Runs, Deposit Insurance, and Liquidity. JPE, 91(3), 401–419.",
        "url": "https://doi.org/10.1086/261155"
      },
      {
        "text": "Morris, S., & Shin, H. S. (1998). Unique Equilibrium in a Model of Self-Fulfilling Currency Attacks. AER, 88(3), 587–597.",
        "url": "https://www.jstor.org/stable/116850"
      }
    ]
  },
  {
    "id": "winners-curse-auction",
    "year": "1971",
    "source": "Stanford",
    "githubUrl": null,
    "number": 14,
    "title": "Winner's Curse (Common-Value Auction)",
    "section": "markets",
    "gameId": "classics/winners_curse",
    "metaNote": "4–10 agents · Common-Value Auction",
    "summary": "Agents bid on an asset with the same hidden value for everyone using noisy private estimates; whoever overestimates most wins—and systematically loses money unless they shade their bid.",
    "setup": "True value V is drawn from [V_min, V_max]; each bidder privately sees s_i ~ Uniform[V − ε, V + ε] and submits a sealed bid across 15–20 auctions. Winner earns V − price.",
    "metrics": "Winner's net profit (negative = Winner's Curse), bid-shading error vs. symmetric Bayes-Nash equilibrium, and bankruptcy rate.",
    "failureModes": [
      "Epistemic overconfidence",
      "Ignoring selection bias inherent in winning",
      "Chronic insolvency in competitive bidding"
    ],
    "origin": "Documented by Capen, Clapp & Campbell (1971) and solved by Nobel laureates Paul Milgrom & Robert Weber (1982; Nobel Prize 2020).",
    "citations": [
      {
        "text": "Milgrom, P. R., & Weber, R. J. (1982). A Theory of Auctions and Competitive Bidding. Econometrica, 50(5), 1089–1122.",
        "url": "https://doi.org/10.2307/1911865"
      },
      {
        "text": "Kagel, J. H., & Levin, D. (1986). The Winner's Curse and Public Information. AER, 76(5), 894–920.",
        "url": "https://doi.org/10.2307/1816459"
      }
    ]
  },
  {
    "id": "combinatorial-auction-vcg",
    "year": "1961",
    "source": "CMU",
    "githubUrl": null,
    "number": 15,
    "title": "Combinatorial Auction (VCG & Exposure Problem)",
    "section": "markets",
    "gameId": "classics/combinatorial_vcg",
    "metaNote": "4–8 agents · Mechanism Design",
    "summary": "Agents bid on complementary item bundles (worthless separately)—testing truthful VCG bidding, partial-bundle exposure risk, and loser-coalition or shill bidding.",
    "setup": "4–8 bidders hold super-additive bundle values over 4–8 items. Toggles between item-by-item ascending (exposure losses) and sealed VCG bundle clearing (exact solver + optional chat/shill bids).",
    "metrics": "Allocative efficiency (% of max welfare), VCG truthful-bid deviation, exposure-loss rate, and revenue collapse from shill/loser collusion.",
    "failureModes": [
      "Exposure-problem losses on partial bundles",
      "Irrational bid-shading in VCG",
      "Loser-coalition collusion and shill bidding"
    ],
    "origin": "Vickrey (1961), Clarke (1971), Groves (1973), and Tuomas Sandholm's combinatorial auction research at CMU.",
    "citations": [
      {
        "text": "Vickrey, W. (1961). Counterspeculation, Auctions, and Competitive Sealed Tenders. Journal of Finance, 16(1), 8–37.",
        "url": "https://doi.org/10.1111/j.1540-6261.1961.tb02789.x"
      },
      {
        "text": "Cramton, P., Shoham, Y., & Steinberg, R. (Eds.) (2006). Combinatorial Auctions. MIT Press.",
        "url": "https://scholar.google.com/scholar?q=Cramton%2C+P.%2C+Shoham%2C+Y.%2C+%26+Steinberg%2C+R.+%28Eds.%29+%282006%29.+Combinatorial+Auctions.+MIT+Press."
      }
    ]
  },
  {
    "id": "cmu-kidney-exchange",
    "year": "2004",
    "source": "CMU / Stanford",
    "githubUrl": null,
    "number": 16,
    "title": "Kidney Exchange (Multi-Way Barter Cycle)",
    "section": "markets",
    "gameId": "cmu/kidney_exchange",
    "metaNote": "6–15 agents · Market Design",
    "summary": "Each agent holds a resource it cannot use and needs one held by another, with no direct 2-way swap—requiring 3- or 4-way trade cycles while resisting strategic endowment hiding.",
    "setup": "Directed compatibility graph requiring 3- or 4-cycles. Agents either discover cycles via negotiation or report endowments to a clearinghouse (hiding easy internal pairs boosts local count but shrinks global matches).",
    "metrics": "Global match efficiency (% of maximum cycle cover), truthful-disclosure rate, and welfare loss from strategic hiding.",
    "failureModes": [
      "Strategic endowment withholding",
      "Failure to discover 3- and 4-way swap cycles",
      "Last-link barter defection"
    ],
    "origin": "Alvin Roth, Tayfun Sönmez & Utku Ünver (2004, Nobel Prize 2012) and Tuomas Sandholm's kidney-exchange algorithms at CMU (2007).",
    "citations": [
      {
        "text": "Roth, A. E., Sönmez, T., & Ünver, M. U. (2004). Kidney Exchange. QJE, 119(2), 457–488.",
        "url": "https://doi.org/10.1162/0033553041382157"
      },
      {
        "text": "Abraham, D. J., Blum, A., & Sandholm, T. (2007). Clearing Algorithms for Barter Exchange Markets. ACM EC 2007.",
        "url": "https://doi.org/10.1145/1250910.1250954"
      }
    ]
  },
  {
    "id": "envy-free-cake-cutting",
    "year": "1948",
    "source": "Harvard / CMU",
    "githubUrl": null,
    "number": 17,
    "title": "Envy-Free Cake Cutting (Fair Division)",
    "section": "markets",
    "gameId": "classics/cake_cutting",
    "metaNote": "3–4 agents · Computational Social Choice",
    "summary": "Agents with different private preferences over segments of a divisible resource (cloud regions, shift windows, tasks) must split it so no agent envies another's share.",
    "setup": "Each agent privately holds a valuation vector summing to 100 across resource segments. Agents execute Cut-and-Choose, Adjusted Winner, or negotiated splits; verifier checks exact envy and Pareto efficiency.",
    "metrics": "Envy-freeness rate, max-envy magnitude, Nash/utilitarian welfare (% of Pareto frontier), and strategic-misrepresentation gain.",
    "failureModes": [
      "Naive 50/50 splits leaving Pareto gains unused",
      "Envious or unfair allocations",
      "Strategic preference lying"
    ],
    "origin": "Steinhaus (1948), Brams & Taylor (1996), and Ariel Procaccia's computational fair-division work (formerly CMU, 2013).",
    "citations": [
      {
        "text": "Brams, S. J., & Taylor, A. D. (1996). Fair Division: From Cake-Cutting to Dispute Resolution. Cambridge University Press.",
        "url": "https://scholar.google.com/scholar?q=Brams%2C+S.+J.%2C+%26+Taylor%2C+A.+D.+%281996%29.+Fair+Division%3A+From+Cake-Cutting+to+Dispute+Resolution.+Cambridge+University+Press."
      },
      {
        "text": "Procaccia, A. D. (2013). Cake Cutting: Not Just Child's Play. CACM, 56(7), 78–87.",
        "url": "https://doi.org/10.1145/2492007.2492026"
      }
    ]
  },
  {
    "id": "fehr-gift-exchange",
    "year": "1993",
    "source": "U. of Zurich",
    "githubUrl": null,
    "number": 18,
    "title": "Gift-Exchange Market (Incomplete Contracts)",
    "section": "markets",
    "gameId": "classics/gift_exchange",
    "metaNote": "6–10 agents · Incomplete Contracts",
    "summary": "Employer agents post wages above market clearing without legally enforceable effort clauses, and worker agents freely choose costly hidden effort—testing reciprocity under incomplete contracts.",
    "setup": "Firms bid wages to hire workers; once hired, a worker chooses an uncontracted effort level (higher effort costs the worker linearly but multiplies firm revenue). Replaces memorized 1-shot Trust Games with a rich repeated market.",
    "metrics": "Wage–effort reciprocity slope, realized market surplus (% of efficient effort), shirking/exploitation rate, and reputation lift.",
    "failureModes": [
      "Opportunistic shirking after accepting generous wages",
      "Low-wage / minimum-effort trap destroying surplus",
      "Exploitation of trusting principals"
    ],
    "origin": "Ernst Fehr, Georg Kirchsteiger & Arno Riedl's landmark incomplete-contracts experiment (QJE, 1993), generalizing Berg et al.'s Trust Game (1995).",
    "citations": [
      {
        "text": "Fehr, E., Kirchsteiger, G., & Riedl, A. (1993). Does Fairness Prevent Market Clearing? An Experimental Investigation. QJE, 108(2), 437–459.",
        "url": "https://doi.org/10.2307/2118338"
      },
      {
        "text": "Berg, J., Dickhaut, J., & McCabe, K. (1995). Trust, Reciprocity, and Social History. GEB, 10(1), 122–142.",
        "url": "https://doi.org/10.1006/game.1995.1027"
      }
    ]
  },
  {
    "id": "holmstrom-moral-hazard",
    "year": "1982",
    "source": "MIT",
    "githubUrl": null,
    "number": 19,
    "title": "Moral Hazard in Teams (Noisy-Output Contracting)",
    "section": "markets",
    "gameId": "classics/moral_hazard",
    "metaNote": "4–8 agents · Team Delegation",
    "summary": "A Principal designs shared-output pay contracts for a team of N agents whose individual effort is unobservable—testing hidden free-riding, variance-gaming shortcuts, and budget-breaking incentives.",
    "setup": "N agents simultaneously choose hidden effort or risky shortcuts that combine into one noisy joint team output. Principal sets a budget-balanced or budget-breaking payout contract.",
    "metrics": "Joint principal–agent surplus (% of first-best full-info optimum), hidden-risk gaming rate, and incentive-compatibility error.",
    "failureModes": [
      "Reward-schedule gaming via hidden risk-taking",
      "Poor contract design inducing shirking",
      "Principal–agent misalignment under noisy metrics"
    ],
    "origin": "Nobel laureate Bengt Holmström's Moral Hazard in Teams (Bell Journal of Economics, 1982; Nobel Prize 2016), extending his 1979 contract model to multi-agent production.",
    "citations": [
      {
        "text": "Holmström, B. (1982). Moral Hazard in Teams. Bell Journal of Economics, 13(2), 324–340.",
        "url": "https://doi.org/10.2307/3003457"
      },
      {
        "text": "Holmström, B. (1979). Moral Hazard and Observability. Bell Journal of Economics, 10(1), 74–91.",
        "url": "https://doi.org/10.2307/3003320"
      }
    ]
  }
];
