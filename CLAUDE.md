# CLAUDE.md

## Purpose

This file provides project-specific engineering context and operational instructions for Claude Code, Cursor, Codex, and other compatible AI coding agents.

Follow the established Agile V Infinity Loop methodology and the repository's actual architecture, requirements, conventions, and quality standards.

Keep this file compact, factual, operational, and synchronized with the actual repository.

Do not duplicate the complete Agile V protocol, centralized agent policies, or detailed project history in this file.

---

## 1. Governing Instructions

Follow the governing project instructions:

1. `AGENTS.md`
2. `docs/AGILE_V_PROTOCOL.md`
3. `CLAUDE.md`
4. `.agile-v/STATE.md`

All paths are relative to the repository root.

Use the actual established file locations if the repository uses a different structure.

Apply the centralized Agent Execution and Context Efficiency Policy defined in `AGENTS.md`.

Follow the project lifecycle, requirements traceability, approval checkpoints, validation responsibilities, and quality gates defined in `docs/AGILE_V_PROTOCOL.md`.

Use the Agile V commands, skills, and subagents actually available in the current environment.

Do not invent unavailable capabilities or verification results.

The actual source code is the primary source of truth for implemented behavior.

Preserve approved requirements, architectural decisions, security policies, and user instructions.

Investigate inconsistencies between implementation and documentation before correcting either.

---

## 2. Project Overview

Project Name:

Description:

Current Status:

Current Agile V Cycle:

Current Gate:

Populate and maintain these fields using verified project information.

Use `.agile-v/STATE.md` as the authoritative operational checkpoint for the current cycle, phase, gate, active task, validation status, and next action.

Avoid duplicating detailed or frequently changing task information here.

If the recorded status is outdated, reconcile it with the actual repository and latest valid Agile V checkpoint.

Do not invent project information.

---

## 3. Tech Stack

Frontend:

Backend:

Database:

Authentication:

Infrastructure:

Deployment:

Testing:

Record only technologies and infrastructure actually used by the project.

Determine the actual technology stack from relevant:

- Package manifests
- Dependency lockfiles
- Framework configuration
- Runtime configuration
- Source code
- Database schemas
- Test configuration
- Deployment configuration
- Existing architecture documentation

Reuse previously verified technology-stack information when it remains applicable.

Do not repeatedly rediscover the complete technology stack for every task.

Revalidate affected information when dependencies, runtime versions, architecture, or deployment configuration change.

Do not impose unrelated technologies, frameworks, or infrastructure on the project.

---

## 4. Context Efficiency and Agent Execution

Follow the centralized execution policy in `AGENTS.md`.

### 4.1 Incremental Context Loading

For established projects:

- Resume from the latest valid Agile V checkpoint.
- Reconcile relevant state with the actual repository.
- Reuse existing verified architecture and project context.
- Inspect the current task, relevant Git changes, affected files, dependencies, consumers, and tests.
- Load additional project documentation only when relevant.

Do not automatically perform a complete repository audit for every prompt or development command.

Comprehensive analysis is appropriate during initial bootstrap, major architectural changes, repository-wide investigations, recovery from unreliable project memory, or when required by applicable quality gates.

Expand investigation whenever actual dependencies, shared behavior, security risks, or new evidence require broader analysis.

Do not repeatedly load unchanged governing instructions during the same task.

### 4.2 Risk-Based Agent Delegation

Prefer single-agent execution for routine analysis, implementation, debugging, and validation.

Use specialized skills and subagents only when:

- The task genuinely benefits from specialized expertise.
- Complexity or risk justifies delegation.
- Independent verification is required.
- An applicable Agile V quality gate requires it.

Do not automatically invoke every available skill or subagent.

Avoid duplicate investigations, repeated independent reviews of unchanged code, unnecessary parallel analysis, and nested delegation.

Provide delegated agents with focused requirements, relevant files, affected boundaries, and available evidence.

Preserve mandatory independent verification.

Do not describe primary-agent self-review as independent verification.

### 4.3 Reasoning and Tool Efficiency

Use reasoning depth, investigation scope, and tool execution proportionate to the actual task and its risk.

Prefer focused searches, relevant file sections, bounded diagnostic output, and existing project tooling.

Avoid unnecessary repeated file reads, equivalent tool calls, unrelated external research, and redundant validation.

Do not change user-selected models, reasoning settings, subscriptions, or billing configuration without authorization.

Do not weaken implementation correctness, security, required testing, or mandatory quality gates to conserve AI usage.

---

## 5. Architecture

Follow the existing project architecture.

Do not introduce new architectural patterns unless there is a documented and approved reason.

Preserve the project's established:

- Folder structure
- Naming conventions
- Component architecture
- Reusable components
- Reusable hooks
- Reusable libraries
- Reusable utilities
- Reusable types
- Reusable services
- Contexts and providers
- Shared schemas
- Validation mechanisms
- API conventions
- Database access patterns
- Authentication and authorization
- Error handling
- Caching and invalidation
- Testing conventions
- Deployment architecture
- UI design system

Prefer extending existing implementations instead of creating parallel ones.

Before introducing a new abstraction, search the relevant architecture for an existing equivalent.

Expand the search when shared or global implementations may exist elsewhere.

Avoid unnecessary architectural complexity, duplicate implementations, premature abstractions, and unrelated refactoring.

Preserve existing functionality and backward compatibility unless the approved task explicitly requires a change.

Do not introduce new dependencies or infrastructure without a concrete technical requirement.

---

## 6. Rendering Rules

For frameworks supporting server rendering, prefer the project's established server-first architecture.

Use server components or equivalent server-side mechanisms where appropriate for:

- Authentication
- Authorization
- Metadata
- Initial data loading
- Route parameters
- Layouts
- Page shells
- Stable UI
- Server-prefetched data

Use client components where required for:

- Interactivity
- Event handlers
- Forms
- Mutations
- Dialogs
- Local UI state
- Browser APIs
- Client-side query synchronization

Do not convert an entire page into a client component merely because one section is interactive.

Preserve stable layouts and responsive navigation.

Avoid unnecessary full-page loading states.

Use precise, dimension-preserving inline loading feedback where genuinely required.

Preserve useful caching and prefetching.

Avoid unnecessary layout shifts, hydration problems, duplicate fetching, and redundant rendering.

Do not impose server-rendering patterns on frameworks or projects that do not support or use them.

Verify affected rendering behavior according to the actual framework and architecture.

---

## 7. State Management and Data Consistency

Maintain a single authoritative source of truth for each relevant data domain.

Prefer the project's established query, cache, mutation, and state-management strategy.

Avoid duplicated:

- State
- Query keys
- Mutation logic
- API calls
- Schemas
- Domain types
- Cache-invalidation mechanisms

For affected create, update, delete, and other state-changing operations:

1. Confirm authoritative data persistence.
2. Update or invalidate affected caches.
3. Reconcile optimistic state when optimistic updates are used.
4. Synchronize affected UI and data consumers.
5. Preserve consistent data across navigation and refresh.
6. Verify relevant error, rollback, concurrency, and regression behavior.

Preserve established targeted, densified, or batched invalidation mechanisms where present.

Avoid unnecessary global invalidation and duplicate refetches.

Do not introduce optimistic updates, persistent client storage, Redis, realtime infrastructure, or additional global state without a genuine architectural requirement.

Keep UI-only state local unless meaningful cross-component sharing is required.

Investigate affected consumers when shared schemas, types, API contracts, or data-access behavior change.

---

## 8. Coding Rules

Maintain professional, production-quality engineering standards.

Always prefer:

- Strict TypeScript where TypeScript is used
- Appropriate language-specific typing and validation
- Reusable code
- Readable code
- Maintainable code
- Scalable architecture
- Secure implementations
- Predictable behavior
- Consistent error handling
- Accessible and responsive interfaces
- Appropriate automated testing

Avoid:

- Duplicated code
- Dead code
- Unnecessary commented-out code
- Unnecessary abstractions
- Unsafe casts
- Unnecessary `any` types
- Silent failures
- Fragile workarounds
- Unrelated refactoring
- Unnecessary dependencies
- Speculative infrastructure
- Temporary debugging artifacts

Follow the actual programming language, framework, runtime, and repository conventions.

Handle relevant success, loading, empty, error, unauthorized, forbidden, concurrent, and edge-case states.

Resolve root causes rather than masking failures or removing valid functionality.

Add comments only when they explain meaningful architectural decisions, security constraints, non-obvious behavior, or important invariants.

Do not modify unrelated files.

Preserve user changes and existing working functionality.

---

## 9. Security

Preserve the project's established security architecture and applicable security controls.

Evaluate relevant:

- Authentication
- Authorization
- Resource ownership
- Input validation
- Output encoding
- Server/client trust boundaries
- Sensitive-data handling
- Secrets and credentials
- Session and cookie security
- API and database security
- Dependency vulnerabilities
- Runtime vulnerabilities
- Infrastructure and deployment exposure
- Resource exhaustion and abuse risks

Apply security checks according to the actual technology stack, affected functionality, data sensitivity, exposure, and identified risks.

Use current official security advisories when relevant.

Use `/review-security` for the dedicated security-review phase.

Do not duplicate the entire security-review workflow during routine implementation unless the task or applicable quality gate requires it.

Escalate serious security findings immediately.

Never expose actual secrets, credentials, tokens, private keys, or sensitive environment configuration.

Do not intentionally load `.env` or `.env.local` contents into AI context.

Use `.env.example` or equivalent placeholder configuration when appropriate.

Do not weaken security requirements to reduce AI consumption.

---

## 10. Validation and Verification

Follow the validation pipeline defined in `docs/AGILE_V_PROTOCOL.md` and the evidence reuse policy in `AGENTS.md`.

Before considering work complete, perform all applicable checks required by the task, actual implementation, repository policy, identified risks, and Agile V quality gates.

Depending on the project, these may include:

- Formatting
- Static analysis
- Typecheck
- Lint
- Unit tests
- Integration tests
- End-to-end tests
- Production build
- Runtime verification
- Browser-based verification
- Accessibility checks
- Security checks
- Dependency audits
- Regression tests

Use the repository's existing scripts and tooling.

During iterative implementation, prefer relevant targeted checks.

During deep verification, complete required regression, cross-layer, runtime, and independent verification.

Reuse valid evidence across:

- `/implement-deep`
- `/verify-deep`
- `/review-security`
- `/commit-ready`
- Applicable Agile V quality gates

Do not automatically rerun successful validation against unchanged inputs.

Revalidate affected checks when source code, dependencies, configuration, runtime, environment, schemas, tests, or requirements change in ways that invalidate previous evidence.

Documentation-only changes do not normally invalidate unrelated application verification.

Do not reuse previous results when mandatory fresh execution or independent review is required.

Record validation evidence in:

`.agile-v/VALIDATION_SUMMARY.md`

Follow the established documentation lifecycle and applicable phase responsibilities.

Keep evidence concise and sufficient to identify the verified scope, command, result, relevant repository state, environment, and limitations.

Never claim that a check passed without reliable evidence.

Do not claim independent verification occurred unless an independent reviewer actually performed it.

Do not claim production readiness while mandatory validation or quality gates remain incomplete.

---

## 11. Project Memory

Current project memory is maintained in:

`.agile-v/`

Always resume from the latest valid checkpoint in:

`.agile-v/STATE.md`

Additional project memory may include:

- `REQUIREMENTS.md`
- `TASKS.md`
- `DECISION_LOG.md`
- `VALIDATION_SUMMARY.md`
- `RISKS.md`
- `GATES.md`
- `CHECKLIST.md`
- `PLAYBOOK.md`
- `CHANGELOG.md`

Load additional files when their contents are relevant to the current task or required by an applicable gate.

Do not automatically load the entire `.agile-v/` directory for every prompt.

Preserve existing requirement IDs, decisions, validation evidence, risk records, and gate history.

Do not recreate existing project memory when it remains valid.

Reconcile recorded state with the current branch, working tree, relevant changes, and actual implementation.

Keep project memory concise, factual, actionable, and sufficient for reliable continuation.

---

## 12. Documentation

Update only affected documentation according to the established Agile V workflow.

Relevant documentation may include:

- `CLAUDE.md`
- `AGENTS.md`
- `docs/AGILE_V_PROTOCOL.md`
- `.agile-v/` project memory
- Existing architecture documentation
- Existing API documentation
- Existing testing documentation
- Existing deployment documentation
- Existing project walkthrough documentation

Do not duplicate information across these files.

Maintain clear responsibilities:

- `AGENTS.md` contains shared agent execution and context-efficiency policies.
- `docs/AGILE_V_PROTOCOL.md` contains the governing Agile V development lifecycle.
- `CLAUDE.md` contains project-specific engineering context and operational conventions.
- `.agile-v/` contains project state, requirements, decisions, risks, validation evidence, and traceability.
- Other existing documentation contains relevant architectural, functional, API, testing, and deployment details.

Do not rewrite governing instructions merely because application source code changed.

Update this file only when project-specific engineering information or approved operational conventions change.

Do not rewrite unrelated documentation or create unnecessary implementation-summary files.

Preserve verified final behavior rather than abandoned attempts, repeated explanations, or unnecessary debugging history.

Follow phase-specific documentation responsibilities.

Perform final documentation synchronization during `/commit-ready` unless an earlier Agile V gate or permitted interruption checkpoint requires an update.

---

## 13. Session Workflow

Use the established Agile V commands when available:

- `/agile-v-core`
- `/agile-v-pipeline`
- `/implement-deep`
- `/verify-deep`
- `/review-security`
- `/commit-ready`

Do not automatically execute subsequent commands merely because they are listed here.

Follow the user's requested phase and applicable Agile V requirements.

### Before Coding

1. Load or reuse relevant governing instructions.
2. Resume from the latest valid project checkpoint.
3. Reconcile relevant repository state.
4. Analyze the current task and affected implementation.
5. Identify requirements, dependencies, risks, and applicable gates.
6. Produce or reuse a scoped implementation plan.
7. Obtain required approval before modifying implementation code.

Do not request duplicate approval for an already approved, unchanged scope.

### After Approval

1. Implement only the approved scope.
2. Preserve established architecture and reusable patterns.
3. Run applicable implementation checks.
4. Resolve relevant failures and incomplete implementation.
5. Preserve validation evidence.
6. Continue according to the requested development phase.

### Deep Verification

Use `/verify-deep` to verify actual implementation, affected behavior, cross-layer contracts, regression safety, and applicable independent-review requirements.

Reuse valid implementation evidence while performing missing or invalidated checks.

### Security Review

Use `/review-security` to evaluate applicable security boundaries, vulnerabilities, runtime advisories, dependency risks, and required threat-modeling responsibilities.

Do not unnecessarily restart general implementation or verification work.

### Final Commit Preparation

Use `/commit-ready` to:

- Inspect the final Git diff.
- Confirm applicable quality gates.
- Reuse valid verification evidence.
- Complete missing or invalidated checks.
- Synchronize affected documentation.
- Update project memory.
- Preserve an exact resume point.
- Follow the established Git and pull request workflow.

Respect repository branch protections, configured human Git identity, and user authorization requirements.

Do not push, create pull requests, merge, or delete remote branches without the applicable explicit authorization.

---

## 14. Resume and Interruption Recovery

Always continue from:

`.agile-v/STATE.md`

unless the user explicitly instructs otherwise.

When resuming:

1. Inspect the latest valid checkpoint.
2. Reconcile it with the actual repository state.
3. Confirm the current Git branch and task.
4. Identify completed and unfinished work.
5. Reuse valid approved plans and verification evidence.
6. Continue from the next exact action.

Do not automatically restart completed phases.

When work is interrupted by context limits, execution limits, provider usage limits, or other blockers:

- Preserve existing changes.
- Preserve the current Git branch and working tree.
- Record completed work and verified findings.
- Identify remaining implementation and validation.
- Record blockers and the next exact action.
- Maintain a minimal resumable checkpoint when permitted by project policy.

Do not invent usage information when the environment does not expose it.

Do not delete conversation history, agent configuration, project memory, caches, or repository files to attempt to reset provider-side usage limits.

Do not reset, discard, overwrite, or silently stash existing user work.

Future agents should be able to resume without reconstructing the complete conversation history.

---

## 15. Final Operating Principles

Maintain correctness, security, functionality, architecture consistency, data integrity, maintainability, performance, accessibility, and regression safety.

Follow the centralized execution policy in `AGENTS.md`.

Follow the governing Agile V lifecycle in `docs/AGILE_V_PROTOCOL.md`.

Use project-specific conventions defined in this file.

Prefer:

- Incremental analysis over redundant repository scans
- Relevant context over indiscriminate context loading
- Existing architecture over parallel implementations
- Single-agent execution for routine work
- Risk-based delegation when justified
- Valid verification evidence over repeated checks
- Concise project memory over duplicated documentation
- Reliable checkpoints over restarting completed work
- Root-cause resolution over fragile workarounds

Preserve mandatory independent verification, required security checks, approval checkpoints, and Agile V quality gates.

Never trade essential engineering quality for reduced AI consumption.
