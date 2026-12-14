# Fictional example — a small bakery's FAQ
This is invented solely to illustrate the folder architecture; it is not the user's business.

Goal: draft a customer-friendly answer based on approved bakery policies. No sending.

    bakery-faq/
      README.md       # for humans
      AGENTS.md       # route and safety rules
      policies/       # approved current business facts, one topic per file
      requests/       # incoming questions, no sensitive customer data
      drafts/         # answers awaiting human review
      STATUS.md       # state, missing policies and next step

A new agent reads AGENTS.md → only the relevant policy → drafts an answer in drafts/ and cites the policy file → flags missing information → asks a person to approve before sending. The bakery owner maintains the policies and dates updates. One short example; real work may need a different structure.
