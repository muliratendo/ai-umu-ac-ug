# Retiring a gate task (status FORGONE)

Use when a real-world change makes a pre-established task obsolete (for example, the
publishing platform moved to another team). It is **not** a pass and never counts as
evidence of the original requirement.

## Rules

- Append-only: `retire` and `reinstate` add events; nothing is edited or deleted.
- Never hand-edit `docs/gates/state.json`, `STATUS.md` or `RESPONSE_STATUS.md`; saved-view hashes
  make any manual edit fail with `GATE_DOCUMENT_DRIFT`. The supported override is `--break-glass`.
- Tasks in Gates 1, 2, 3 and 8 (security-critical) need `--break-glass` plus a different
  `--second-approver`, who must also be named in the evidence JSON.
- A gate whose tasks are all FORGONE shows FORGONE and no longer blocks later gates; a mix of
  COMPLETE and FORGONE shows COMPLETE_WITH_FORGONE.
- Editing the evidence file later turns the task REVALIDATION_REQUIRED. `record` is refused
  while a task is FORGONE; run `reinstate` first.

## Evidence file (docs/evidence/<name>.json)

```json
{
  "task": "g4-ghost-local",
  "scope": "Ghost local stack under /news/",
  "cause": "Publishing moved to the university platform (Dec 2026)",
  "decision": "Forgo Gate 4; no Ghost in this repository",
  "result": "forgone",
  "limitations": "Reinstate if UMU-AI is asked to self-host publishing",
  "rule_contradicted": "Gate 4 assumes Ghost is served under /news/",
  "approved_by": "President",
  "review_by": "2027-03-01",
  "reinstate_when": "Platform owner asks UMU-AI to run Ghost"
}
```

For `reinstate` use `"result": "reinstated"` and only task, scope, cause, decision, result, limitations.
Break-glass additionally needs `"second_approver": "<name>"`.

## Commands

```bash
python3 scripts/maintenance/gates_v2.py retire --task g4-ghost-local --by <you> --evidence docs/evidence/<name>.json
python3 scripts/maintenance/gates_v2.py retire --task g1-ci --by <you> --evidence docs/evidence/<name>.json --break-glass --second-approver <name>
python3 scripts/maintenance/gates_v2.py reinstate --task g4-ghost-local --by <you> --evidence docs/evidence/<name>.json
python3 scripts/maintenance/gates_v2.py check
```
