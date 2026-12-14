/* --------------------------------------------------------------------------
   Founder 409A articles (published December 14, 2026)
   Content for the five /insights pages written for early-stage founders.
   Rendered by components/insights/FounderArticle.tsx.
   -------------------------------------------------------------------------- */

export type Segment = { t: string; b?: boolean; h?: string };
export type Rich = Segment[];

export type Block =
  | { k: 'h'; c: string }
  | { k: 'p'; c: Rich }
  | { k: 'ul'; c: Rich[] }
  | { k: 'ol'; c: Rich[] }
  | { k: 'table'; c: string[][] };

export interface FounderArticle {
  slug: string;
  title: string;
  short: string;
  description: string;
  readTime: string;
  lead: Rich;
  body: Block[];
  cta: { heading: string; text: Rich };
  sources: Rich[];
}

export const FOUNDER_ARTICLES_DATE = 'December 14, 2026';
export const FOUNDER_ARTICLES_ISO_DATE = '2026-12-14';

export const founderArticles: FounderArticle[] = [
  {
    "slug": "409a-after-safe",
    "title": "Do You Need a 409A Valuation After Raising a SAFE?",
    "short": "409A After a SAFE",
    "description": "Raised on a SAFE and planning option grants? When you need a 409A, why your SAFE cap isn't your strike price, and what to send your appraiser.",
    "readTime": "3 min read",
    "lead": [
      {
        "t": "Raising a SAFE doesn't, on its own, require a 409A valuation. Granting stock options does. If you already have a 409A from before the SAFE, the new money is usually a material event, so plan on an updated valuation before your next grant."
      }
    ],
    "body": [
      {
        "k": "h",
        "c": "Why founders ask this"
      },
      {
        "k": "p",
        "c": [
          {
            "t": "A SAFE sets a valuation cap, not a price per share. There's no priced preferred round, so many founders assume nothing needs valuing yet. Then the first engineer joins, the option plan gets approved, and someone asks what the strike price should be."
          }
        ]
      },
      {
        "k": "h",
        "c": "Your SAFE cap is not your strike price"
      },
      {
        "k": "p",
        "c": [
          {
            "t": "The cap tells SAFE holders the most they'll pay per share when their money converts into preferred stock in a future round. Options are for common stock. Common sits behind preferred in a sale, has no special rights and can't easily be sold. That's why a 409A typically values common well below the price investors pay, and well below what your cap implies."
          }
        ]
      },
      {
        "k": "p",
        "c": [
          {
            "t": "Using the cap as the strike price overpays your team. Guessing a lower number without support creates tax risk for them. A 409A gives you a defensible number in between."
          }
        ]
      },
      {
        "k": "h",
        "c": "Three common situations"
      },
      {
        "k": "ol",
        "c": [
          [
            {
              "t": "You raised a SAFE and haven't granted options.",
              "b": true
            },
            {
              "t": " You don't need a 409A yet. Get one before the board approves the first grant."
            }
          ],
          [
            {
              "t": "You had a 409A, then raised a SAFE.",
              "b": true
            },
            {
              "t": " Treat the old valuation as stale for new grants. The cash and the investors' view of value are new information an appraiser has to reflect."
            }
          ],
          [
            {
              "t": "You're about to raise and grant at the same time.",
              "b": true
            },
            {
              "t": " Close the SAFE first, then value. One valuation after the close can cover grants for up to 12 months, unless something else material happens."
            }
          ]
        ]
      },
      {
        "k": "h",
        "c": "How an appraiser treats your SAFEs"
      },
      {
        "k": "p",
        "c": [
          {
            "t": "Outstanding SAFEs are claims on future equity. A good 409A models how they convert at the next round and how much of the company they take. The SAFE terms can also serve as one market data point, since an investor just put cash in on those terms. What matters is the full picture: cash on hand, runway, traction and the rights of each class."
          }
        ]
      },
      {
        "k": "h",
        "c": "What to send your appraiser"
      },
      {
        "k": "ul",
        "c": [
          [
            {
              "t": "Cap table, with every SAFE listed: amount, cap, discount, MFN and whether it's pre- or post-money"
            }
          ],
          [
            {
              "t": "Latest financial statements and a 12 to 24 month forecast"
            }
          ],
          [
            {
              "t": "Your pitch deck and any term sheet in progress"
            }
          ],
          [
            {
              "t": "Planned grants: roughly how many options and to whom"
            }
          ]
        ]
      },
      {
        "k": "p",
        "c": [
          {
            "t": "Want to see how your SAFEs convert before we talk? Set up the free Value8 cap table ("
          },
          {
            "t": "value8.ai",
            "h": "https://value8.ai"
          },
          {
            "t": ") and model the next round."
          }
        ]
      }
    ],
    "cta": {
      "heading": "Get a 409A that accounts for your SAFEs",
      "text": [
        {
          "t": "Bridgeland Advisors prices early-stage 409As from $1,750, with audit defense included and a draft within 14 business days."
        }
      ]
    },
    "sources": []
  },
  {
    "slug": "pre-seed-409a-first-option-grant",
    "title": "Does a Pre-Seed Startup Need a 409A? Timing Your First Option Grant",
    "short": "409A Before Your First Grant",
    "description": "You don't need a 409A to incorporate or raise a SAFE. You do before your first option grant. What triggers it, the options, and a pre-grant checklist.",
    "readTime": "3 min read",
    "lead": [
      {
        "t": "You need a 409A valuation before you grant your first stock option to anyone: an employee, a contractor or an advisor. You don't need one to incorporate, to issue founder shares at formation or to raise a SAFE."
      }
    ],
    "body": [
      {
        "k": "h",
        "c": "What actually triggers a 409A"
      },
      {
        "k": "p",
        "c": [
          {
            "t": "Section 409A of the US tax code covers deferred compensation. A stock option avoids being treated as deferred compensation only if its exercise price is at least the fair market value of the common stock on the grant date. So the trigger is the grant, not the company's age, revenue or funding."
          }
        ]
      },
      {
        "k": "p",
        "c": [
          {
            "t": "Founders who buy their shares at formation, usually for a fraction of a cent each, are buying stock rather than receiving options. That purchase doesn't need a 409A, though it usually needs an 83(b) election filed within 30 days."
          }
        ]
      },
      {
        "k": "h",
        "c": "Three ways to support the price"
      },
      {
        "k": "p",
        "c": [
          {
            "t": "IRS rules give a \"presumption of reasonableness\" to a few methods. The two that matter for startups:"
          }
        ]
      },
      {
        "k": "ol",
        "c": [
          [
            {
              "t": "An independent appraisal",
              "b": true
            },
            {
              "t": " dated within 12 months of the grant, with no material change since. This is the standard route and the one auditors and acquirers expect."
            }
          ],
          [
            {
              "t": "The illiquid-startup method.",
              "b": true
            },
            {
              "t": " A company under 10 years old, with no sale expected within 90 days or IPO within 180 days, can rely on a written valuation by someone with significant relevant experience, generally at least five years. It's cheaper, but whether your valuer meets the experience test is a judgment call that can be questioned later."
            }
          ]
        ]
      },
      {
        "k": "p",
        "c": [
          {
            "t": "A board can also set a price with no supporting method. That's legal, but the burden of proving it was reasonable then sits with the company if the IRS asks."
          }
        ]
      },
      {
        "k": "h",
        "c": "Why not just pick a low number?"
      },
      {
        "k": "p",
        "c": [
          {
            "t": "If the exercise price turns out to be below fair value, the tax cost lands on your employees, not the company. They can owe income tax as the options vest, plus an extra 20% federal tax and interest. It also comes up in diligence at your next round or sale. A few thousand dollars on a valuation is cheap insurance for the people you just hired."
          }
        ]
      },
      {
        "k": "h",
        "c": "Checklist before your first grant"
      },
      {
        "k": "ul",
        "c": [
          [
            {
              "t": "Board has approved the equity plan and the size of the option pool"
            }
          ],
          [
            {
              "t": "Option pool is reflected in your cap table"
            }
          ],
          [
            {
              "t": "A 409A is dated within 12 months of the grant date"
            }
          ],
          [
            {
              "t": "Nothing material has happened since the valuation date: no new round, SAFE, acquisition offer or big contract"
            }
          ],
          [
            {
              "t": "Grant date is on or after the valuation date, and the strike is at least the 409A value"
            }
          ]
        ]
      },
      {
        "k": "p",
        "c": [
          {
            "t": "The free Value8 cap table ("
          },
          {
            "t": "value8.ai",
            "h": "https://value8.ai"
          },
          {
            "t": ") keeps your pool and grants in one place from day one. For a rough sense of what the company is worth, try the "
          },
          {
            "t": "Bridgeland valuation calculators",
            "h": "/calculators"
          },
          {
            "t": "."
          }
        ]
      }
    ],
    "cta": {
      "heading": "Price your first grants with confidence",
      "text": [
        {
          "t": "Bridgeland Advisors values pre-seed and seed companies from $1,750, with audit defense included and a draft within 14 business days."
        }
      ]
    },
    "sources": []
  },
  {
    "slug": "409a-israeli-startups",
    "title": "409A for Israeli Startups: What Changes When You Hire Your First US Employee",
    "short": "409A for Israeli Startups",
    "description": "Section 102 covers your Israeli team, not US hires. When an Israeli startup needs a 409A, why two strike prices can be normal, and how to set it up.",
    "readTime": "3 min read",
    "lead": [
      {
        "t": "Section 102 governs options for your Israeli employees. It does nothing for a US taxpayer. The day an Israeli startup grants options to its first US employee or contractor, that grant falls under US Section 409A, and the exercise price needs to be at least fair market value."
      }
    ],
    "body": [
      {
        "k": "h",
        "c": "The two common structures"
      },
      {
        "k": "ul",
        "c": [
          [
            {
              "t": "Delaware parent, Israeli subsidiary.",
              "b": true
            },
            {
              "t": " Common after a \"flip\" before a US round. One equity plan, usually with an Israeli appendix for Section 102 grants and a US section for ISOs and NSOs."
            }
          ],
          [
            {
              "t": "Israeli parent, US subsidiary.",
              "b": true
            },
            {
              "t": " Common earlier on. The Israeli plan gets a US sub-plan for American hires."
            }
          ]
        ]
      },
      {
        "k": "p",
        "c": [
          {
            "t": "Either way, the US grants need a 409A-compliant price, wherever the company is incorporated."
          }
        ]
      },
      {
        "k": "h",
        "c": "Why your Israeli and US strike prices can differ"
      },
      {
        "k": "p",
        "c": [
          {
            "t": "Under the Section 102 capital gains track, a private company's options are held by a trustee for 24 months from grant, and the plan has to be filed with the Israel Tax Authority at least 30 days before the first grant. For private companies there's no minimum exercise price, so Israeli employees often receive options with a low strike."
          }
        ]
      },
      {
        "k": "p",
        "c": [
          {
            "t": "US rules don't allow that. A US employee's option priced below fair market value can leave them owing income tax as it vests, plus an extra 20% federal tax. So on the same day, an Israeli engineer may get a low strike and a US salesperson a 409A strike. That's normal, but the board should approve it knowingly and your team should hear the reason from you."
          }
        ]
      },
      {
        "k": "h",
        "c": "One valuation, several uses"
      },
      {
        "k": "p",
        "c": [
          {
            "t": "A well-built 409A report can do more than set the US strike price:"
          }
        ]
      },
      {
        "k": "ul",
        "c": [
          [
            {
              "t": "Support fair value for Israeli grants if the Tax Authority or an acquirer asks"
            }
          ],
          [
            {
              "t": "Give your auditor the grant-date fair values needed for stock-comp expense under ASC 718 or IFRS 2"
            }
          ],
          [
            {
              "t": "Give US investors a familiar document in diligence"
            }
          ]
        ]
      },
      {
        "k": "p",
        "c": [
          {
            "t": "If your auditor wants the stock-comp expense calculated and disclosed, "
          },
          {
            "t": "asc718.ai",
            "h": "https://asc718.ai"
          },
          {
            "t": " turns your cap table and grants into journal entries and footnotes."
          }
        ]
      },
      {
        "k": "h",
        "c": "When to get it"
      },
      {
        "k": "ul",
        "c": [
          [
            {
              "t": "Before your first grant to anyone who pays US tax, including US-based contractors and advisors"
            }
          ],
          [
            {
              "t": "Again within 12 months, or sooner after a round, a SAFE, an acquisition offer or a big change in the business"
            }
          ],
          [
            {
              "t": "Before a flip closes, if you plan to grant soon after it"
            }
          ]
        ]
      }
    ],
    "cta": {
      "heading": "A valuation firm that knows both sides",
      "text": [
        {
          "t": "Bridgeland Advisors is based in Israel and values Israeli and US startups. 409As start at $1,750, with audit defense included and a draft within 14 business days."
        }
      ]
    },
    "sources": [
      [
        {
          "t": "Sources for the Section 102 rules: "
        },
        {
          "t": "NASPP, March 2026",
          "h": "https://www.naspp.com/blog/israel-section-102--equity-plan-pitfalls-to-avoid"
        },
        {
          "t": "."
        }
      ]
    ]
  },
  {
    "slug": "409a-valuation-cost",
    "title": "How Much Does a 409A Valuation Cost in 2026? Prices by Stage, and What Drives Them",
    "short": "409A Cost in 2026",
    "description": "409A prices in 2026 by stage, what pushes a quote up, why \"free\" 409As aren't free, and six questions to ask before you pick a valuation provider.",
    "readTime": "3 min read",
    "lead": [
      {
        "t": "An early-stage 409A from an independent firm usually costs between about $1,500 and $5,000. Kruze Consulting puts most venture-backed startups at $2,000 to $5,000 in 2026. Where you land depends on your stage, how many share classes you have and how fast you need it."
      }
    ],
    "body": [
      {
        "k": "h",
        "c": "Bridgeland's 2026 prices"
      },
      {
        "k": "table",
        "c": [
          [
            "Stage",
            "Typical company",
            "Price"
          ],
          [
            "Early stage",
            "Pre-revenue to $2M ARR, simple cap table",
            "$1,750 to $2,750"
          ],
          [
            "Growth stage",
            "$2M to $10M ARR, several rounds, layered preferences",
            "$3,250 to $4,750"
          ],
          [
            "Enterprise",
            "$10M+ ARR, complex structure, several entities",
            "$5,250 to $6,750"
          ]
        ]
      },
      {
        "k": "p",
        "c": [
          {
            "t": "Every tier includes audit defense and a draft within 14 business days. A refresh within 12 months is 25% off."
          }
        ]
      },
      {
        "k": "h",
        "c": "What pushes a quote up"
      },
      {
        "k": "ul",
        "c": [
          [
            {
              "t": "More share classes and rounds.",
              "b": true
            },
            {
              "t": " Each class of preferred has its own rights, and each one has to be modeled."
            }
          ],
          [
            {
              "t": "Convertibles outstanding.",
              "b": true
            },
            {
              "t": " SAFEs and notes need conversion modeling."
            }
          ],
          [
            {
              "t": "Secondary sales.",
              "b": true
            },
            {
              "t": " A recent sale of common at a set price has to be weighed and explained."
            }
          ],
          [
            {
              "t": "Several entities or countries.",
              "b": true
            },
            {
              "t": " A parent and subsidiaries in different countries add work."
            }
          ],
          [
            {
              "t": "A tight deadline.",
              "b": true
            },
            {
              "t": " Rush delivery costs more almost everywhere."
            }
          ]
        ]
      },
      {
        "k": "h",
        "c": "Is a \"free\" 409A really free?"
      },
      {
        "k": "p",
        "c": [
          {
            "t": "Some cap table platforms include a 409A with a paid subscription. The valuation isn't free; it's part of what you pay every year. That can be a fine deal. Just compare the whole annual cost, and check whether you can keep the report and switch providers later."
          }
        ]
      },
      {
        "k": "h",
        "c": "The cost of a cheap 409A"
      },
      {
        "k": "p",
        "c": [
          {
            "t": "The expensive outcome isn't the fee. It's a valuation your auditor or an acquirer's lawyer won't accept. That can mean paying for a second valuation, delaying grants, or worse, employees facing tax on options priced below fair value."
          }
        ]
      },
      {
        "k": "h",
        "c": "Six questions to ask any provider"
      },
      {
        "k": "ol",
        "c": [
          [
            {
              "t": "Who signs the report, and what's their valuation experience?"
            }
          ],
          [
            {
              "t": "Which methods will you use at my stage, and why?"
            }
          ],
          [
            {
              "t": "Is audit or IRS support included, or billed separately?"
            }
          ],
          [
            {
              "t": "What's the turnaround from when you get my data, and is it guaranteed?"
            }
          ],
          [
            {
              "t": "What does a refresh cost, and what counts as a material event?"
            }
          ],
          [
            {
              "t": "Can I see a sample report?"
            }
          ]
        ]
      },
      {
        "k": "p",
        "c": [
          {
            "t": "A clean cap table makes the quote faster and more accurate. The free Value8 cap table ("
          },
          {
            "t": "value8.ai",
            "h": "https://value8.ai"
          },
          {
            "t": ") is an easy way to get there."
          }
        ]
      }
    ],
    "cta": {
      "heading": "Get a fixed quote in one call",
      "text": [
        {
          "t": "Tell us your stage and cap table, and you'll have a fixed price before you commit."
        }
      ]
    },
    "sources": [
      [
        {
          "t": "Source for the market range: "
        },
        {
          "t": "Kruze Consulting, September 2026",
          "h": "https://kruzeconsulting.com/409a-valuation-cost"
        },
        {
          "t": "."
        }
      ]
    ]
  },
  {
    "slug": "options-without-valid-409a",
    "title": "Granted Options Without a Valid 409A? What It Means for Your Team and How to Fix It",
    "short": "Options Without a Valid 409A",
    "description": "No 409A, an expired one, or a round since your last valuation? What it means for employees' taxes, how founders fix it, and what resets the 12 months.",
    "readTime": "3 min read",
    "lead": [
      {
        "t": "If you granted options without a current 409A, act before the options vest further. The risk falls mainly on your employees, and the fixes get harder with time."
      }
    ],
    "body": [
      {
        "k": "h",
        "c": "What \"without a valid 409A\" means"
      },
      {
        "k": "ul",
        "c": [
          [
            {
              "t": "No independent valuation at all, just a number the board chose"
            }
          ],
          [
            {
              "t": "A valuation more than 12 months older than the grant date"
            }
          ],
          [
            {
              "t": "A valuation done before something material changed, such as a new round, a SAFE or an acquisition offer"
            }
          ]
        ]
      },
      {
        "k": "h",
        "c": "What can happen if the strike was too low"
      },
      {
        "k": "p",
        "c": [
          {
            "t": "An option priced below fair market value on the grant date counts as deferred compensation that doesn't meet Section 409A. The holder can owe:"
          }
        ]
      },
      {
        "k": "ul",
        "c": [
          [
            {
              "t": "Ordinary income tax on the spread as the option vests, not when they exercise or sell"
            }
          ],
          [
            {
              "t": "An extra 20% federal tax on that amount"
            }
          ],
          [
            {
              "t": "Interest, and in some states an extra state tax (California adds 5%)"
            }
          ]
        ]
      },
      {
        "k": "p",
        "c": [
          {
            "t": "The company has reporting and withholding duties, and the issue tends to surface at the worst time: in diligence for your next round or a sale."
          }
        ]
      },
      {
        "k": "h",
        "c": "How founders fix it"
      },
      {
        "k": "ol",
        "c": [
          [
            {
              "t": "Stop granting",
              "b": true
            },
            {
              "t": " until you have a current valuation."
            }
          ],
          [
            {
              "t": "List every grant",
              "b": true
            },
            {
              "t": " since the last valid 409A: date, holder, number of options and strike price."
            }
          ],
          [
            {
              "t": "Get a valuation now",
              "b": true
            },
            {
              "t": ", and ask whether a retrospective valuation as of each past grant date makes sense. It shows whether those grants were at or above fair value. It's useful evidence, though weaker than a valuation done before the grant."
            }
          ],
          [
            {
              "t": "If a strike was too low",
              "b": true
            },
            {
              "t": ", talk to your lawyer quickly. IRS correction rules can allow the exercise price to be raised within a limited window, usually tied to the year of grant. Cancelling and regranting is another route."
            }
          ]
        ]
      },
      {
        "k": "h",
        "c": "What resets the 12 months"
      },
      {
        "k": "p",
        "c": [
          {
            "t": "A 409A can support grants for up to 12 months, but only while it still reflects the company. Common triggers for an earlier update:"
          }
        ]
      },
      {
        "k": "ul",
        "c": [
          [
            {
              "t": "A priced round, or a SAFE or note that meaningfully changes the cap table"
            }
          ],
          [
            {
              "t": "A signed term sheet or a credible acquisition offer"
            }
          ],
          [
            {
              "t": "A secondary sale of common at a price that sets a new data point"
            }
          ],
          [
            {
              "t": "A big change in revenue or outlook, such as a contract worth more than 25% of annual revenue"
            }
          ],
          [
            {
              "t": "A pivot or a major product breakthrough"
            }
          ]
        ]
      },
      {
        "k": "p",
        "c": [
          {
            "t": "Before any grant, ask: has anything on this list happened since our valuation date?"
          }
        ]
      }
    ],
    "cta": {
      "heading": "Get current, quickly",
      "text": [
        {
          "t": "Bridgeland Advisors can value your company now and, where it helps, as of past grant dates. Refreshes within 12 months are 25% off, audit defense is included and drafts arrive within 14 business days."
        }
      ]
    },
    "sources": [
      [
        {
          "t": "Sources: "
        },
        {
          "t": "Orrick on the risks",
          "h": "https://www.orrick.com/en/tech-studio/resources/faq/what-are-the-risks-of-not-obtaining-a-409A-valuation"
        },
        {
          "t": ", "
        },
        {
          "t": "BPM on refresh triggers, October 2026",
          "h": "https://www.bpm.com/insights/what-triggers-new-409a-valuation/"
        },
        {
          "t": "."
        }
      ]
    ]
  }
];

export function getFounderArticle(slug: string): FounderArticle {
  const article = founderArticles.find((a) => a.slug === slug);
  if (!article) throw new Error(`Unknown founder article: ${slug}`);
  return article;
}
