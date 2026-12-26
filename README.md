# Odin
A synthetic order-processing service for testing Contexa across Jira and GitHub.
Run `npm test` with Node 22 or newer. No install, credentials, external payments or mail required.

Each change starts with its Jira key. Inspect the branch commits and PR body for the decision, then compare with the linked Jira bug. A passing unit test here only covers the in-memory reference model. It says nothing about live payment retries, persisted events or delivery.

## Try these lookups
- Why does ODIN-4 reject timestamps? Is ODIN-5 fixed?
- Trace W-8 through ODIN-7 and ODIN-10. Why does ODIN-9 still have two blockers?
- Does ODIN-13 have an independent fix? Check the triage record.
- Which PR fixed ODIN-9999? Report missing evidence.
