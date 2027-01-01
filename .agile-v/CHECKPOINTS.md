# Checkpoints — Durable HITL Interrupts

| INT-ID | Cycle | Gate | Type | Status | resume_token | Created | Scope |
|---|---|---|---|---|---|---|---|
| INT-0001 | C1 | Gate 1 | Human-Verify | PENDING | `c1-gate1-baseline-20260611` | 2026-06-11 | Approve REQ-0001…0033 baseline |
| INT-0002 | C1 | — | Agent-Resume | RESOLVED | `ui-resume-20260612` | 2026-06-11 | BL-0006 UI polish — shipped |
| INT-0003 | C1 | — | Dev-Active | **ACTIVE** | `c1-dev-20260612` | 2026-06-12 | C1 synthesis; await next instruction |
| INT-0004 | C1 | — | Human-Decision | **PENDING** | `c1-bl0016-intake-20261014` | 2026-10-14 | BL-0016 intake; each item needs plan approval before code |

## Resume INT-0003 (active — every session)

1. READ `.agile-v/STATE.md` + `CLAUDE.md` + `PLAYBOOK.md` + `BACKLOG.md`
2. Git: `preview-branch` from `c8042da` with uncommitted ISSUE-0015; `main` still `c8042da`. Vercel Production + Coolify AI apps remain on `38c39f4` until this cycle ships.
3. Verify: last full local gate EVAL-0032 (lint/typecheck/vitest 107/pytest 26/Playwright 33/build). Re-run only when implementation changes invalidate that evidence.
4. MAP tasks → REQ-XXXX · SCOPE-V · log TRACE + DECISION
5. **Current focus:** BL-0016 ISSUE-0014 — wait for the user to name the first page. Gate 1 remains PENDING.
6. **Done:** BL-0009 VPS · BL-0011…0016 ISSUE-0001…0013 · production deploy `38c39f4`

## Resume INT-0001 (Gate 1)

Human approves `.agile-v/REQUIREMENTS.md` → reply **`Approve Gate 1`** → `APPROVALS.md` → Stage 2 Validation formal close
