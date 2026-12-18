// Periodic Table of Gemini - benchmark data. Real, sourced numbers only; null = not available (see models[x].why and SOURCES.md).
// Bar fill = clamp((value - floor) / (top - floor), 0, 1); works for inverted stats too (val: top = cheapest, floor = priciest).
window.BENCH = {
  "retrieved": "2026-12-17",
  "stats": [
    {
      "key": "int",
      "label": "INTELLIGENCE",
      "source": "Artificial Analysis",
      "metric": "Intelligence Index v5.0.2",
      "unit": "pts",
      "invert": false,
      "top": {
        "value": 64.8,
        "model": "top-ranked model"
      },
      "floor": 20,
      "min": {
        "value": 1.7,
        "model": "LFM3-VL-2B"
      },
      "url": "https://artificialanalysis.ai/leaderboards/models",
      "asOf": "2026-12-17",
      "note": "Composite of 9 evals. AA no longer publishes a separate Coding Index or Math Index. Each Gemini model uses its highest listed reasoning-effort variant, matching the variant arena.ai ranks.",
      "floorNote": "floor is a design choice (empty-bar anchor), not a measured value; min shows the real leaderboard minimum"
    },
    {
      "key": "code",
      "label": "CODING",
      "source": "Artificial Analysis",
      "metric": "Terminal-Bench 4.1 (agentic coding, % solved)",
      "unit": "%",
      "invert": false,
      "top": {
        "value": 68.2,
        "model": "Kimi K3.1 Pro"
      },
      "floor": 20,
      "min": {
        "value": 0,
        "model": "A.X-K2"
      },
      "url": "https://artificialanalysis.ai/leaderboards/models",
      "asOf": "2026-12-17",
      "note": "SWAP for AA Coding Index (retired: evaluations/artificial-analysis-coding-index returns 404; v5 Intelligence Index absorbed it). Terminal-Bench 4.1 is the AA-run coding component with full coverage of all 4 released models.",
      "floorNote": "floor is a design choice (empty-bar anchor), not a measured value; min shows the real leaderboard minimum"
    },
    {
      "key": "rsn",
      "label": "REASONING",
      "source": "Artificial Analysis",
      "metric": "HLE-Diamond (Humanity's Last Exam, % correct)",
      "unit": "%",
      "invert": false,
      "top": {
        "value": 80.2,
        "model": "top-ranked model"
      },
      "floor": 20,
      "min": {
        "value": 2.8,
        "model": "NVIDIA Nemotron 3 Nano 4B"
      },
      "url": "https://artificialanalysis.ai/leaderboards/models",
      "asOf": "2026-12-17",
      "note": "SWAP for AA Math Index (retired; AIME 2025 and MATH-500 are flagged legacy/deprecated and AA has no values for Gemini 4 on them). HLE-Diamond is a current AA-run expert-level reasoning benchmark (part of Intelligence Index), covered for all 4 released models. If a literal MATH bar is wanted, see alts.arenaMath.",
      "floorNote": "floor is a design choice (empty-bar anchor), not a measured value; min shows the real leaderboard minimum"
    },
    {
      "key": "spd",
      "label": "SPEED",
      "source": "Artificial Analysis",
      "metric": "Output speed",
      "unit": "tok/s",
      "invert": false,
      "top": {
        "value": 795.9,
        "model": "Celeris-1"
      },
      "topFrontier": {
        "value": 196.1,
        "model": "Gemini 4 Hydrogen (Xhigh)",
        "rule": "fastest model with Intelligence Index >= 50"
      },
      "floor": 0,
      "min": {
        "value": 4.8,
        "model": "Phi-4 Mini Instruct"
      },
      "url": "https://artificialanalysis.ai/leaderboards/models",
      "asOf": "2026-12-17",
      "note": "Median output tokens/s at the model's own endpoint (Google), AA 5-day rolling average. top is the whole-leaderboard maximum (a small speed-tuned model); topFrontier is the fairer anchor for a frontier-class dex.",
      "floorNote": "floor is a design choice (empty-bar anchor), not a measured value; min shows the real leaderboard minimum"
    },
    {
      "key": "val",
      "label": "VALUE",
      "source": "Artificial Analysis",
      "metric": "Blended price (3:1 input:output)",
      "unit": "USD per 1M tokens",
      "invert": true,
      "top": {
        "value": 0,
        "model": "Command A+ (7 open-weights models tied at $0.00)"
      },
      "topFrontier": {
        "value": 2,
        "model": "GPT-6.1 Terra (Max)",
        "rule": "cheapest model with Intelligence Index >= 50"
      },
      "floor": 16,
      "floorModel": "GPT-6.3 Astra and another top model (tied; $8 in / $40 out per 1M tokens)",
      "url": "https://artificialanalysis.ai/leaderboards/models",
      "asOf": "2026-12-17",
      "note": "INVERTED: cheaper = fuller bar. top = best (cheapest), floor = worst (priciest) so fill = (value-floor)/(top-floor) works for every stat. Blend = (3*input + output)/4, the 3:1 ratio AA states on its model pages; AA also exposes a 7:2:1 cache blend (Neon would be 2.205) but 3:1 is the documented headline ratio.",
      "floorNote": "floor = priciest blended price on the leaderboard (measured)"
    },
    {
      "key": "arena",
      "label": "ARENA",
      "source": "arena.ai",
      "metric": "Text Arena Overall rating",
      "unit": "Elo",
      "invert": false,
      "top": {
        "value": 1549,
        "model": "GPT-6.3 Astra (Max)"
      },
      "floor": 1300,
      "min": {
        "value": 953,
        "model": "StableLM Tuned Alpha 7B"
      },
      "url": "https://arena.ai/leaderboard/chat/text",
      "asOf": "2026-12-15",
      "note": "Text Arena default view (Overall, 430 models, leaderboard dated Dec 15, 2026). Arena lists a single variant per Gemini 4 model: Carbon High, Argon High, Neon xHigh, Hydrogen xHigh.",
      "floorNote": "floor is a design choice (empty-bar anchor), not a measured value; min shows the real leaderboard minimum"
    }
  ],
  "models": {
    "H": {
      "name": "Gemini 4 Hydrogen",
      "released": "2026-11-12",
      "announced": "2026-11-12",
      "status": "available",
      "summary": "Gemini 4's fast, low-cost tier for everyday coding and agentic workflows (1M-token context; $1.50 in / $7.50 out per 1M tokens, free tier available).",
      "summaryUrl": "https://ai.google.dev/gemini-api/docs/models/gemini-4-hydrogen",
      "releasedUrl": "https://ai.google.dev/gemini-api/docs/changelog",
      "id": "gemini-4-hydrogen",
      "variant": {
        "aa": "Gemini 4 Hydrogen (Xhigh)",
        "arena": "Gemini 4 Hydrogen (xHigh)"
      },
      "scores": {
        "int": {
          "value": 54.1,
          "url": "https://artificialanalysis.ai/models/gemini-4-hydrogen"
        },
        "code": {
          "value": 55.1,
          "url": "https://artificialanalysis.ai/models/gemini-4-hydrogen"
        },
        "rsn": {
          "value": 58.8,
          "url": "https://artificialanalysis.ai/models/gemini-4-hydrogen"
        },
        "spd": {
          "value": 196.1,
          "url": "https://artificialanalysis.ai/models/gemini-4-hydrogen"
        },
        "val": {
          "value": 3,
          "url": "https://artificialanalysis.ai/models/gemini-4-hydrogen",
          "inputPrice": 1.5,
          "outputPrice": 7.5
        },
        "arena": {
          "value": 1495,
          "url": "https://arena.ai/leaderboard/chat/text",
          "rank": 15,
          "votes": 12415
        }
      }
    },
    "He": {
      "name": "Gemini Helium",
      "released": "2026-12-18",
      "announced": "2026-12-18",
      "status": "available",
      "summary": "Google's fast, efficient tier for high-volume workloads, parallel agents and complex everyday tasks, succeeding Gemini 4 Hydrogen (1M-token context; $1.50 in / $7.50 out per 1M tokens, free tier available).",
      "summaryUrl": "https://ai.google.dev/gemini-api/docs/models/gemini-helium",
      "releasedUrl": "https://ai.google.dev/gemini-api/docs/changelog",
      "id": "gemini-helium",
      "retrieved": "2026-12-18",
      "via": {
        "label": "Google launch post",
        "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/"
      },
      "note": "* Intelligence uses the newer v5.1 index, so it does not compare with the other cards (v5.0.2). On v5.1 Hydrogen scores 50, not 54.1. Coding, speed and arena have no comparable public score yet.",
      "variant": {
        "aa": "Gemini Helium (xhigh), as quoted by Google",
        "arena": null
      },
      "scores": {
        "int": {
          "value": 55,
          "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/",
          "flag": "*",
          "asOf": "2026-12-18",
          "metric": "Intelligence Index v5.1",
          "note": "This value is on Intelligence Index v5.1 (xhigh), quoted by Google from Artificial Analysis as a whole number on 2026-12-18. The other cards use v5.0.2; Hydrogen is 50 on v5.1."
        },
        "code": null,
        "rsn": {
          "value": 64.7,
          "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/",
          "asOf": "2026-12-18",
          "note": "Xhigh, quoted by Google from the Artificial Analysis leaderboard on 2026-12-18. The same table gives Hydrogen 58.8, matching its card."
        },
        "spd": null,
        "val": {
          "value": 3,
          "url": "https://ai.google.dev/gemini-api/docs/pricing#gemini-helium",
          "derived": true,
          "asOf": "2026-12-18",
          "inputPrice": 1.5,
          "outputPrice": 7.5,
          "note": "Computed (3*1.5+7.5)/4 from Google's published $1.50/$7.50 price using AA's 3:1 blend. AA does not list Helium yet."
        },
        "arena": null
      },
      "why": {
        "code": "Artificial Analysis has not listed a Terminal-Bench 4.1 score for Helium (checked 2026-12-18). Google reports 60.0%, but it ran that itself with another harness and a cheating adjustment: it gives Hydrogen 59.7% where this table shows 55.1%, so the two do not compare.",
        "spd": "Artificial Analysis has not listed an output speed for Helium yet (checked 2026-12-18), and Google published no tokens-per-second figure.",
        "arena": "No Text Arena rating found for Helium: it is not in Arena's public leaderboard dataset (latest board dated 2026-12-15, before the release)."
      }
    },
    "C": {
      "name": "Gemini 4 Carbon",
      "released": "2026-11-10",
      "announced": "2026-10-28",
      "status": "available",
      "summary": "Gemini 4's strongest reasoning tier, built for complex software engineering, math and science, and long multi-step agents (1M-token context; $4 in / $20 out per 1M tokens).",
      "summaryUrl": "https://ai.google.dev/gemini-api/docs/models/gemini-4-carbon",
      "releasedUrl": "https://ai.google.dev/gemini-api/docs/changelog",
      "id": "gemini-4-carbon",
      "variant": {
        "aa": "Gemini 4 Carbon (High)",
        "arena": "Gemini 4 Carbon (High)"
      },
      "scores": {
        "int": {
          "value": 60.1,
          "url": "https://artificialanalysis.ai/models/gemini-4-carbon"
        },
        "code": {
          "value": 66.2,
          "url": "https://artificialanalysis.ai/models/gemini-4-carbon"
        },
        "rsn": {
          "value": 69.1,
          "url": "https://artificialanalysis.ai/models/gemini-4-carbon"
        },
        "spd": {
          "value": 83.6,
          "url": "https://artificialanalysis.ai/models/gemini-4-carbon"
        },
        "val": {
          "value": 8,
          "url": "https://artificialanalysis.ai/models/gemini-4-carbon",
          "inputPrice": 4,
          "outputPrice": 20
        },
        "arena": {
          "value": 1528,
          "url": "https://arena.ai/leaderboard/chat/text",
          "rank": 2,
          "votes": 11605
        }
      }
    },
    "Ne": {
      "name": "Gemini 4 Neon",
      "released": "2026-11-18",
      "announced": "2026-11-18",
      "status": "available",
      "summary": "Gemini 4's balanced tier: frontier-level intelligence with fast end-to-end task completion for software engineering, knowledge work and science (1M-token context; $3 in / $15 out per 1M tokens).",
      "summaryUrl": "https://ai.google.dev/gemini-api/docs/models/gemini-4-neon",
      "releasedUrl": "https://ai.google.dev/gemini-api/docs/changelog",
      "id": "gemini-4-neon",
      "variant": {
        "aa": "Gemini 4 Neon (Xhigh)",
        "arena": "Gemini 4 Neon (xHigh)"
      },
      "scores": {
        "int": {
          "value": 61.5,
          "url": "https://artificialanalysis.ai/models/gemini-4-neon"
        },
        "code": {
          "value": 65.2,
          "url": "https://artificialanalysis.ai/models/gemini-4-neon"
        },
        "rsn": {
          "value": 71.3,
          "url": "https://artificialanalysis.ai/models/gemini-4-neon"
        },
        "spd": {
          "value": 120.4,
          "url": "https://artificialanalysis.ai/models/gemini-4-neon"
        },
        "val": {
          "value": 6,
          "url": "https://artificialanalysis.ai/models/gemini-4-neon",
          "inputPrice": 3,
          "outputPrice": 15
        },
        "arena": {
          "value": 1511,
          "url": "https://arena.ai/leaderboard/chat/text",
          "rank": 5,
          "votes": 13288
        }
      }
    },
    "Ar": {
      "name": "Gemini 4 Argon",
      "released": "2026-10-13",
      "announced": "2026-09-30",
      "status": "deprecated",
      "statusDate": "2026-12-15",
      "summary": "The original Gemini 4 frontier model, now deprecated: since 2026-12-15 API requests to it route to Gemini 4 Carbon at Carbon rates.",
      "summaryUrl": "https://ai.google.dev/gemini-api/docs/models/gemini-4-argon",
      "releasedUrl": "https://ai.google.dev/gemini-api/docs/changelog",
      "id": "gemini-4-argon",
      "variant": {
        "aa": "Gemini 4 Argon (High)",
        "arena": "Gemini 4 Argon (High)"
      },
      "scores": {
        "int": {
          "value": 50.5,
          "url": "https://artificialanalysis.ai/models/gemini-4-argon"
        },
        "code": {
          "value": 58.1,
          "url": "https://artificialanalysis.ai/models/gemini-4-argon"
        },
        "rsn": {
          "value": 56.7,
          "url": "https://artificialanalysis.ai/models/gemini-4-argon"
        },
        "spd": {
          "value": 79.9,
          "url": "https://artificialanalysis.ai/models/gemini-4-argon"
        },
        "val": {
          "value": 8,
          "url": "https://artificialanalysis.ai/models/gemini-4-argon",
          "inputPrice": 4,
          "outputPrice": 20
        },
        "arena": {
          "value": 1523,
          "url": "https://arena.ai/leaderboard/chat/text",
          "rank": 3,
          "votes": 44618
        }
      }
    },
    "Ti": {
      "name": "Gemini Titanium",
      "released": "2026-12-16",
      "announced": "2026-12-16",
      "status": "restricted",
      "summary": "Google DeepMind's frontier cybersecurity model for vetted defenders, available only to approved partners through the Fairwind Beacon tier ($6 in / $30 out per 1M tokens).",
      "summaryUrl": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/",
      "releasedUrl": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/",
      "id": null,
      "variant": null,
      "scores": {
        "int": null,
        "code": null,
        "rsn": null,
        "spd": null,
        "val": {
          "value": 12,
          "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/",
          "derived": true,
          "inputPrice": 6,
          "outputPrice": 30,
          "note": "Computed (3*6+30)/4 from Google's published $6/$30 price using AA's 3:1 blend. AA does not list Titanium. Set to null if strict AA-only values are required."
        },
        "arena": null
      },
      "why": {
        "int": "Not on artificialanalysis.ai: restricted Fairwind Beacon access, no public API, AA has no Titanium page (models/gemini-titanium returns 404) and no leaderboard entry (checked 2026-12-17).",
        "code": "Not on artificialanalysis.ai: restricted Fairwind Beacon access, no public API, AA has no Titanium page (models/gemini-titanium returns 404) and no leaderboard entry (checked 2026-12-17).",
        "rsn": "Not on artificialanalysis.ai: restricted Fairwind Beacon access, no public API, AA has no Titanium page (models/gemini-titanium returns 404) and no leaderboard entry (checked 2026-12-17).",
        "spd": "Not on artificialanalysis.ai: restricted Fairwind Beacon access, no public API, AA has no Titanium page (models/gemini-titanium returns 404) and no leaderboard entry (checked 2026-12-17). Speed also needs a public endpoint to measure.",
        "arena": "Not on arena.ai Text leaderboard (430 models, Dec 15, 2026): no public access to battle against."
      }
    }
  },
  "alts": {
    "arenaMath": {
      "key": "math",
      "label": "MATH",
      "source": "arena.ai",
      "metric": "Text Arena Math category rating",
      "unit": "Elo",
      "invert": false,
      "top": {
        "value": 1532,
        "model": "Gemini 4 Argon (High)"
      },
      "floor": 1300,
      "url": "https://arena.ai/leaderboard/chat/text/math",
      "asOf": "2026-12-15",
      "scores": {
        "H": {
          "value": 1517,
          "url": "https://arena.ai/leaderboard/chat/text/math",
          "rank": 8
        },
        "C": {
          "value": 1525,
          "url": "https://arena.ai/leaderboard/chat/text/math",
          "rank": 4
        },
        "Ne": {
          "value": 1526,
          "url": "https://arena.ai/leaderboard/chat/text/math",
          "rank": 3
        },
        "Ar": {
          "value": 1532,
          "url": "https://arena.ai/leaderboard/chat/text/math",
          "rank": 1
        }
      }
    },
    "arenaCoding": {
      "key": "code2",
      "label": "CODING",
      "source": "arena.ai",
      "metric": "Text Arena Coding category rating",
      "unit": "Elo",
      "invert": false,
      "top": {
        "value": 1581,
        "model": "GPT-6.3 Astra (Max)"
      },
      "floor": 1300,
      "url": "https://arena.ai/leaderboard/chat/text/coding",
      "asOf": "2026-12-15",
      "scores": {
        "H": {
          "value": 1516,
          "url": "https://arena.ai/leaderboard/chat/text/coding",
          "rank": 53
        },
        "C": {
          "value": 1557,
          "url": "https://arena.ai/leaderboard/chat/text/coding",
          "rank": 3
        },
        "Ne": {
          "value": 1553,
          "url": "https://arena.ai/leaderboard/chat/text/coding",
          "rank": 4
        },
        "Ar": {
          "value": 1557,
          "url": "https://arena.ai/leaderboard/chat/text/coding",
          "rank": 2
        }
      }
    },
    "aaHighVariant": {
      "note": "AA Intelligence Index for the High-effort variants, in case High-for-all is preferred over each model's top effort level.",
      "scores": {
        "H": 51,
        "C": 60.1,
        "Ne": 59.8,
        "Ar": 50.5
      },
      "url": "https://artificialanalysis.ai/leaderboards/models"
    }
  }
};
