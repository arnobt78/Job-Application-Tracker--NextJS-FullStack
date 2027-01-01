# Agile V Project Initialization and Resume Protocol

## Purpose

Use the Agile V Infinity Loop as the governing development workflow for:

- New feature implementation
- Project extension
- Bug and issue resolution
- Refactoring
- Architecture improvements
- Performance optimization
- Security hardening
- Validation and regression prevention
- Production readiness
- Continuous project improvement

Follow the available Agile V architecture, pipeline, strategies, commands, skills, gates, and traceability conventions.

Use the Agile V-related capabilities that actually exist in the current environment.

Do not invent unavailable commands, skills, subagents, integrations, or verification results.

This protocol applies to Cursor, Codex, Claude Code, and other compatible AI coding agents.

The actual repository and implemented source code remain the primary source of truth for application behavior.

---

## 0. Governing Instructions and Execution Efficiency

The governing project instructions are:

1. `/AGENTS.md`
2. `/docs/AGILE_V_PROTOCOL.md`
3. `/CLAUDE.md`
4. `/.agile-v/STATE.md`

Paths are relative to the repository root.

Discover the actual established locations if the repository uses a different structure.

Follow the centralized Agent Execution and Context Efficiency Policy defined in `AGENTS.md`.

This protocol defines the Agile V project lifecycle and engineering requirements. `AGENTS.md` defines shared agent execution, context efficiency, risk-based delegation, and verification evidence reuse policies.

Do not duplicate the entire efficiency policy within other instruction files.

### 0.1 Engineering Quality Takes Priority

Optimize context consumption, AI usage, execution time, and tool usage without compromising:

- Functional correctness
- Architecture consistency
- Security
- Data integrity
- Performance
- Accessibility
- Maintainability
- Regression prevention
- Requirements traceability
- Required independent verification
- Mandatory Agile V quality gates

Efficiency must come from eliminating unnecessary repetition, not weakening engineering standards.

When an efficiency preference conflicts with a mandatory engineering or Agile V requirement, satisfy the mandatory requirement.

### 0.2 Incremental Execution

Distinguish between:

- Initial project bootstrap
- Existing project resume
- New task within an established project
- Interrupted task recovery
- Major architectural or repository-wide investigation

Do not restart the complete Agile V lifecycle for every individual prompt.

Do not recreate existing requirements, plans, decisions, risks, tasks, or validation evidence when they remain accurate and applicable.

Reuse the latest verified project state.

Expand analysis whenever new evidence indicates wider impact or invalidates previous assumptions.

### 0.3 Risk-Based Execution

Apply the task classification defined in `AGENTS.md`:

- Low risk
- Moderate risk
- High risk

Determine execution depth according to the actual scope, dependencies, complexity, security exposure, and regression risk.

Do not classify work solely by the number of changed files.

Escalate the classification when new findings reveal additional risks or affected boundaries.

Prefer single-agent execution for routine work.

Use specialized skills and independent subagents only when they provide meaningful additional value or are required by an applicable quality gate.

Do not automatically execute every available Agile V skill or subagent for every task.

Preserve mandatory Agile V phase transitions, approval requirements, traceability, and independent verification.

### 0.4 Context and Evidence Reuse

Reuse existing reliable context and evidence from:

- Current repository state
- Relevant Git history and diffs
- Approved implementation plans
- Existing project memory
- Previous architectural analysis
- Requirements and decisions
- Completed validation
- Independent review findings
- Applicable CI results

Do not repeatedly load unchanged instructions, complete documentation directories, or unrelated source files.

Verify the continued applicability of reused information.

Do not reuse stale evidence after relevant source, configuration, dependency, runtime, environment, or requirement changes.

Do not claim verification based only on an unsupported previous agent statement.

---

## 1. Resume or Bootstrap the Project

First determine whether an existing Agile V workspace already exists.

Inspect the repository root, current Git state, and relevant project instructions.

### 1.1 Existing Agile V Workspace

If `.agile-v/` exists:

1. Load `.agile-v/STATE.md`.
2. Identify the current cycle, phase, gate, and active task.
3. Resume from the most recent valid checkpoint.
4. Inspect the current Git branch, relevant commits, working-tree changes, and task-related diff.
5. Reconcile recorded state with the actual repository.
6. Load additional Agile V files only when relevant to the current task.
7. Preserve valid historical decisions, requirements, gates, risks, and validation evidence.
8. Identify incomplete, deferred, blocked, failed, or outdated work relevant to the current scope.
9. Determine whether an existing approved implementation plan remains applicable.
10. Continue from the actual point where the previous session stopped.

Do not restart an already completed cycle.

Do not bootstrap another project memory structure merely because a new conversation or agent session has started.

Do not repeat complete repository analysis when established architecture and previous analysis remain valid.

If project memory is missing, incomplete, stale, or inconsistent, reconstruct only the context required for reliable continuation.

Broaden reconstruction when meaningful repository-wide inconsistencies are discovered.

### 1.2 Initial Project Bootstrap

If `.agile-v/` does not exist:

1. Bootstrap Cycle 1 as `C1`.
2. Inspect the repository structure and actual technology stack.
3. Understand the existing architecture before defining requirements.
4. Identify relevant frontend, backend, database, infrastructure, and integration boundaries.
5. Create the required Agile V project memory and traceability files.
6. Assign stable requirement IDs such as `REQ-0001`.
7. Establish applicable risks, validation requirements, and quality gates.
8. Prepare an initial implementation or improvement plan.
9. Wait for explicit approval before modifying implementation code.

Use comprehensive analysis during initial bootstrap, but avoid loading irrelevant generated files, installed dependencies, binary assets, and build artifacts.

Create or maintain the following structure where appropriate:

```text
Project/
├── AGENTS.md
├── CLAUDE.md
├── .cursorignore
│
├── .agile-v/
│   ├── STATE.md
│   ├── REQUIREMENTS.md
│   ├── DECISION_LOG.md
│   ├── VALIDATION_SUMMARY.md
│   ├── TASKS.md
│   ├── PLAYBOOK.md
│   ├── RISKS.md
│   ├── GATES.md
│   ├── CHECKLIST.md
│   └── CHANGELOG.md
│
├── .claude/
│   └── Project-specific Claude configuration
│
├── .cursor/
│   └── Project-specific Cursor rules and configuration
│
└── docs/
    ├── AGILE_V_PROTOCOL.md
    ├── architecture.md
    ├── api.md
    ├── deployment.md
    └── testing.md
```

Create only files required by the existing Agile V framework or that provide meaningful project value.

Do not generate empty, duplicated, speculative, or contradictory documentation.

Preserve existing project-specific configuration and globally installed Cursor custom commands.

Do not duplicate globally available commands inside every project unless genuinely required.

---

## 2. Synchronize Project Memory

Project memory must support reliable continuation without reconstructing the entire conversation history.

### 2.1 Initial Context Loading

At the beginning of a new session, load:

- `AGENTS.md`
- `docs/AGILE_V_PROTOCOL.md`
- `CLAUDE.md`
- `.agile-v/STATE.md`
- Current task requirements
- Current repository and Git state

Use existing context when these files have already been loaded and remain unchanged.

Do not unnecessarily reread governing instructions during every subsequent command in the same task.

### 2.2 Targeted Context Expansion

Inspect additional files only when their contents are relevant to the current task.

These may include:

- `.agile-v/REQUIREMENTS.md`
- `.agile-v/TASKS.md`
- `.agile-v/DECISION_LOG.md`
- `.agile-v/VALIDATION_SUMMARY.md`
- `.agile-v/RISKS.md`
- `.agile-v/GATES.md`
- `.agile-v/PLAYBOOK.md`
- `.agile-v/CHECKLIST.md`
- `.agile-v/CHANGELOG.md`
- Relevant `.claude/` configuration
- Relevant `.cursor/` configuration
- Existing architecture documentation
- Relevant repository history
- Affected source code
- Relevant tests and validation scripts
- Package and dependency configuration
- Database schemas and migrations
- Environment-variable examples
- Deployment configuration

Do not recursively load all files from these directories unless required by the task or an applicable quality gate.

Use targeted searches, relevant file sections, and changed-file inspection before expanding the investigation.

Treat actual source code as the source of truth for implemented behavior when documentation is stale.

Preserve approved requirements and security constraints.

If implementation differs from approved requirements, investigate the discrepancy rather than automatically changing requirements to match potentially incorrect code.

### 2.3 Project Memory Responsibilities

Maintain sufficient project memory to understand:

- What the project does
- Current architecture and technology stack
- Current cycle, phase, and gate
- Current Git branch and task
- Completed work
- Active requirements
- Open tasks
- Deferred work
- Known risks
- Validation status
- Important decisions
- Remaining verification
- Next recommended action
- Exact point where work stopped

Keep project memory compact, factual, and actionable.

Do not record unverified assumptions as facts.

Do not duplicate equivalent information across multiple project memory files.

Synchronize only information that materially changed.

Follow the documentation responsibilities assigned to the current development phase.

---

## 3. Requirements and Traceability

Every meaningful requirement must have a stable ID:

```text
REQ-0001
REQ-0002
REQ-0003
```

Reuse existing requirement IDs when the current work extends or corrects an existing requirement.

Do not create duplicate requirements for the same behavior.

Link requirements to relevant:

- Affected features
- Architectural decisions
- Implementation tasks
- Code changes
- Tests
- Validation evidence
- Risks
- Gate decisions
- Deferred work

Use additional IDs where useful or required:

```text
TASK-0001
DEC-0001
RISK-0001
VAL-0001
GATE-0001
ISSUE-0001
```

Never silently remove a requirement.

When a requirement changes, record:

- What changed
- Why it changed
- Who or what requested the change
- Affected implementation
- Affected tests
- Migration or compatibility impact

Use traceability proportionate to the task while preserving mandatory Agile V requirements.

Do not create unnecessary administrative records for trivial implementation details.

Do not rewrite existing requirement history merely to make documentation appear newly generated.

---

## 4. Initial Analysis — No Coding Yet

Before implementation, determine whether the requested work is:

- A new task requiring analysis and approval
- A continuation of an approved task
- An interrupted implementation
- A verification or security-review task
- A repository-wide investigation
- A documentation-only task

Do not modify implementation code before the required approval has been provided.

Reuse an existing approved plan when its scope, requirements, and assumptions remain valid.

### 4.1 Comprehensive Analysis

Perform comprehensive repository analysis when:

- Initializing an unknown repository
- Establishing the first Agile V cycle
- Existing project memory is materially unreliable
- Performing major architectural changes
- Investigating repository-wide issues
- Shared infrastructure or global behavior is affected
- Explicitly requested by the user
- Required by an applicable quality gate

Comprehensive analysis should establish:

1. Repository structure.
2. Architecture and data flow.
3. Frontend, backend, database, infrastructure, and integration boundaries.
4. Established coding conventions and reusable patterns.
5. Relevant requirements, prior decisions, tests, and documentation.
6. Affected files, modules, and consumers.
7. Duplicated, redundant, obsolete, conflicting, or unreachable implementations.
8. Security, performance, consistency, scalability, and maintainability risks.
9. Missing validation and regression coverage.
10. A prioritized implementation or remediation plan.

### 4.2 Incremental Task Analysis

For an established project, begin with the current task and latest valid project checkpoint.

Perform the following:

1. Understand the requested behavior and acceptance criteria.
2. Identify relevant existing requirements.
3. Inspect current Git state and affected changes.
4. Inspect affected files and modules.
5. Identify relevant consumers, dependencies, and shared implementations.
6. Trace affected application and data-flow boundaries.
7. Identify relevant architecture, security, consistency, and regression risks.
8. Determine applicable testing and validation requirements.
9. Classify task risk according to `AGENTS.md`.
10. Prepare or update a scoped implementation plan.
11. Update planning-related Agile V files when necessary.
12. Obtain required approval before implementation.

Expand the investigation when shared functionality, architectural dependencies, security boundaries, or new evidence indicate additional affected areas.

Do not confuse scoped analysis with superficial analysis.

The objective is to investigate every relevant dependency and affected behavior without unnecessarily auditing unrelated modules.

### 4.3 Evidence and Planning

The analysis must distinguish between:

- Verified facts
- Inferred behavior
- Suspected problems
- Unresolved questions
- Recommended improvements
- Deferred or out-of-scope work

The implementation plan should identify:

- Task objective
- Relevant requirement IDs
- Risk classification
- Affected files and modules
- Relevant dependencies and consumers
- Proposed implementation
- Architectural considerations
- Security implications
- Validation and regression strategy
- Expected quality gates
- Known limitations or blockers

Do not claim a problem is fixed before validating it.

Wait for explicit approval when the implementation scope is new or materially changed.

Do not repeatedly request approval for an already approved, unchanged task.

---

## 5. Architecture and Consistency Rules

Preserve the existing architecture unless there is a documented and approved reason to change it.

Follow the project's established:

- Folder structure
- Naming conventions
- Language and TypeScript conventions
- Component architecture
- UI design system
- Layouts
- Spacing
- Typography
- Colors
- Responsive behavior
- Accessibility conventions
- API conventions
- Error-handling strategy
- Authentication and authorization model
- Database patterns
- Caching strategy
- Testing strategy
- Deployment workflow

Prefer extending existing reusable abstractions over creating parallel implementations.

Before creating a new:

- Component
- Hook
- Context or provider
- Utility
- Type
- Schema
- Service
- API route
- Repository or adapter
- Query key
- Invalidation helper
- Styling pattern

Search for an existing equivalent within the relevant architectural scope.

Broaden the search if shared or global implementations may already exist elsewhere.

Avoid:

- Duplicated business logic
- Duplicated API requests
- Duplicated schemas
- Repeated query keys
- Repeated mutation logic
- Redundant state
- Unnecessary wrappers
- Premature abstractions
- Dead code
- Conflicting implementations
- Unrelated refactoring

Do not modify unrelated files.

Use the actual framework and technology stack.

Do not impose Next.js, SSR, Redis, realtime infrastructure, database technologies, or architectural patterns on projects that do not use or require them.

Preserve existing functionality and compatibility unless the approved task explicitly requires a change.

---

## 6. Server and Client Rendering Boundaries

For frameworks supporting server rendering, preserve the project's established server-first architecture.

Where appropriate, use route or page-level server components for:

- Authentication and authorization checks
- Initial data loading
- Metadata
- Route parameters
- Stable page structure
- Layout shells
- Static text
- Headings
- Icons
- Navigation
- Server-prefetched data
- Initial query state

Use client components only where client behavior is required, such as:

- Local interactivity
- Event handlers
- Forms
- Mutations
- Live filters
- Dialogs
- Optimistic updates
- Browser-only APIs
- Client-side query synchronization

Do not mark an entire page as client-rendered merely because one small part is interactive.

Extract only the interactive portion into a client component when consistent with the existing architecture.

Preserve stable server-rendered layout during navigation so the destination page can paint promptly while dynamic data resolves.

Use precise inline fallbacks only where data genuinely may be delayed.

Fallbacks should:

- Preserve the final element's dimensions
- Avoid layout shift
- Appear in the exact data location
- Use subtle pulse or loading feedback where appropriate
- Not replace the entire page unnecessarily
- Not display on every navigation when valid cached or prefetched data is already available

Verify rendering behavior according to the actual framework.

Do not introduce server-rendering requirements into client-rendered applications without an approved architectural reason.

Inspect and validate affected rendering boundaries rather than repeatedly auditing every unrelated route.

---

## 7. Navigation and Perceived Performance

Optimize navigation so pages feel responsive without making unsupported claims of literal zero latency.

For affected routes and shared navigation behavior, audit and improve where applicable:

- Route prefetching
- Server-rendered shells
- Initial data hydration
- Client query caching
- Back and forward navigation
- Tab changes
- Detail-page navigation
- Navbar links
- Breadcrumbs
- Title links
- Pagination
- Filters
- Search
- Role-based navigation
- Nested layouts

The destination page should display its stable structure promptly when practical:

- Layout
- Shell
- Headings
- Labels
- Buttons
- Icons
- Cards
- Tables
- Badges
- Tabs
- Static descriptions

Only unresolved server data should wait or display a dimension-preserving fallback.

Avoid unnecessary full-page loading states.

Preserve useful caching and prefetching.

Avoid duplicate network requests, unnecessary refetches, avoidable waterfalls, and repeated loading transitions.

Investigate actual performance bottlenecks before introducing additional optimization mechanisms.

Use relevant measurements or runtime evidence when making performance claims.

Broaden navigation verification when changes affect shared layouts, routers, authentication, global caches, or reusable navigation components.

Do not audit every unrelated page for an isolated change.

---

## 8. CRUD Mutation Consistency

Audit every affected create, read, update, and delete workflow.

After every successful mutation, where applicable:

1. Confirm the server persisted the change.
2. Update or invalidate every affected client query.
3. Revalidate affected server-rendered routes or cached data where required.
4. Update optimistic state safely when beneficial.
5. Reconcile optimistic state with the authoritative server response.
6. Refresh affected derived values, including:
   - KPI cards
   - Counts
   - Badges
   - Tables
   - Detail pages
   - Navigation indicators
   - Notifications
   - Analytics
   - Insights
   - Role-dependent views

7. Ensure back navigation does not display stale data unnecessarily.
8. Ensure another affected page using the same entity does not retain an outdated value.
9. Ensure failed mutations roll back optimistic changes when optimistic updates are used.
10. Ensure successful mutations do not visually revert to stale cached data.

Use one consistent mutation and invalidation architecture across the codebase.

Centralize, where appropriate:

- Query keys
- Mutation domains
- Invalidation mappings
- Route revalidation
- Optimistic update helpers
- Cross-tab synchronization
- Entity normalization
- Mutation error handling

Preserve established targeted, densified, or batched invalidation mechanisms.

Do not issue duplicate refetches or invalidate unrelated domains.

Do not introduce isolated mutation implementations that conflict with existing shared infrastructure.

Do not assume optimistic updates, Redis, persistent storage, or realtime mechanisms are required merely because this protocol mentions them.

Do not claim cross-device realtime unless WebSocket, SSE, subscriptions, polling, or equivalent infrastructure actually exists.

Verify all affected data consumers, including relevant shared and cross-layer dependencies.

Avoid repeatedly auditing unrelated CRUD workflows unless changes affect shared mutation, caching, or data-access infrastructure.

---

## 9. Shared Data and State

Use typed shared contracts for important domain entities.

Ensure relevant schema properties are consistently available to affected:

- Server-rendered pages
- Client components
- Reusable hooks
- Tables
- Detail pages
- Forms
- KPI cards
- Badges
- Analytics
- Notifications
- Role-based views

Do not pass every property globally without need.

Pass or preload only the data required by the relevant route or component while preserving a consistent typed domain model.

Avoid:

- Deeply duplicated props
- Stale local copies of server state
- Untyped response shapes
- Inconsistent entity representations
- Independent sources of truth for the same data
- Unnecessary global state

Client server-state should use the project's established query and cache system.

UI-only state should remain local unless genuine cross-component sharing is required.

Preserve shared schemas, validation, authorization boundaries, and authoritative data ownership.

Investigate affected consumers whenever a shared type, schema, API contract, or domain entity changes.

---

## 10. Data Durability and Production Safety

For every affected mutation, verify that changes are durable and do not revert after relevant:

- Navigation
- Refresh
- Reopening the page
- Server restart
- Deployment
- Cache expiration
- Background revalidation

Use the authoritative datastore for persistent business data.

Do not treat client cache, component state, browser storage, or temporary server memory as the business-data source of truth unless explicitly required by the application's architecture.

Use transactions for multi-step business operations when partial completion would create inconsistency.

Validate where applicable:

- Authorization
- Ownership
- Role permissions
- Input schemas
- Database constraints
- Concurrency behavior
- Idempotency
- Retry behavior
- Error handling
- Rollback behavior

Use existing non-production test environments and safe test data where practical.

Do not perform destructive production testing or modify live infrastructure without explicit authorization.

### 10.1 Secrets and Sensitive Information

Never expose secrets through:

- Source files
- Logs
- Screenshots
- Generated documentation
- Command-line arguments
- Commits
- AI context
- Examples containing real credentials

Do not intentionally load or expose `.env` or `.env.local` contents to an AI agent.

Use `.env.example` or equivalent placeholder configuration for understanding required environment variables.

Keep actual secrets excluded from source control and AI indexing where supported.

Do not print or transmit sensitive configuration merely to diagnose an issue.

When sensitive configuration must be validated, prefer checking required variable names, existence, and safe redacted information.

Do not claim secret protection merely because an ignore file exists. Respect the actual tool's access boundaries.

### 10.2 Security and Runtime Safety

Preserve existing security controls.

Assess relevant:

- Authentication and authorization
- Server/client trust boundaries
- Input and output validation
- Dependency security
- Runtime support and vulnerabilities
- Infrastructure exposure
- Resource exhaustion and abuse risks
- Deployment configuration

Use current official security advisories when relevant.

Apply technology-specific checks only to technologies actually present in the application or affected infrastructure.

Do not skip applicable security checks to reduce AI usage.

Use `/review-security` for the dedicated security-review phase and avoid duplicating its entire audit during routine implementation.

Escalate serious findings immediately.

---

## 11. Implementation Protocol After Approval

After explicit approval:

1. Confirm the approved scope and applicable requirements.
2. Confirm the current repository state and task branch.
3. Reuse the approved implementation plan.
4. Implement one logical step at a time.
5. Stay within the approved scope.
6. Follow existing architecture and conventions.
7. Reuse existing components, hooks, utilities, types, schemas, and services.
8. Avoid unrelated cleanup.
9. Add or update tests alongside behavior changes.
10. Validate each meaningful implementation step using applicable checks.
11. Explain important architectural decisions concisely.
12. Preserve required traceability and validation evidence.
13. Obtain further approval before making a major unapproved architectural or scope change.

Use small, reviewable changes.

Resolve root causes instead of introducing fragile workarounds.

Do not repeat the complete initial analysis when the approved plan and repository context remain valid.

### 11.1 Implementation Command Responsibilities

Use `/implement-deep` for:

- Scoped investigation
- Implementation planning
- Approved implementation
- Relevant development checks
- Root-cause resolution
- Identification of remaining verification requirements

Use the primary agent by default.

Invoke additional agents only when justified by actual complexity, risk, or mandatory Agile V requirements.

Avoid automatically performing a complete independent post-implementation audit when the dedicated `/verify-deep` phase will provide the required review.

If earlier independent verification is necessary, preserve its scope and evidence so unchanged work does not require an equivalent duplicate review.

### 11.2 Requirement Completion

Do not mark requirements complete solely because code was written.

Distinguish between:

- Implementation completed
- Verification pending
- Verification completed
- Security review pending
- Security review completed
- Gate pending
- Gate passed
- Blocked
- Deferred

A requirement is complete only after applicable validation and required quality gates are satisfied.

Do not claim production readiness while meaningful required verification remains incomplete.

---

## 12. Validation Pipeline

Use the repository's actual scripts, frameworks, and tooling.

Validate all applicable checks required by:

- The approved task
- The actual implementation
- Repository policy
- Task risk
- Security requirements
- Agile V quality gates

Where supported and applicable, validation includes:

- Formatting
- Static analysis
- Type checking
- Linting
- Unit tests
- Integration tests
- End-to-end tests
- Database migration behavior
- Production build
- Dependency and security audits
- Accessibility
- Performance
- Authorization boundaries
- Runtime behavior
- Regression scenarios

Do not silently omit mandatory validation.

Mark genuinely irrelevant or unsupported checks appropriately.

### 12.1 Phase-Based Validation

#### Implementation

During `/implement-deep`:

- Run checks needed to validate meaningful implementation steps.
- Prefer relevant targeted tests during iterative development.
- Resolve actual implementation failures.
- Run broader checks when required by the task or gate.
- Preserve results for subsequent verification.

#### Deep Verification

During `/verify-deep`:

- Compare the actual implementation with approved requirements.
- Inspect affected consumers and dependencies.
- Verify cross-layer contracts.
- Exercise relevant functionality and regression paths.
- Use real runtime or browser-based checks when applicable and supported.
- Perform required independent verification.
- Reuse existing successful checks when their evidence remains valid.
- Execute missing or invalidated checks.
- Record verified findings and remaining limitations.

Independent verification must examine the relevant source code and evidence directly.

An implementing agent reviewing its own work must not be described as independent verification.

#### Security Review

During `/review-security`:

- Inspect relevant security boundaries and attack paths.
- Assess actual application exposure.
- Review applicable runtime and dependency advisories.
- Perform required threat modeling and security checks.
- Reuse relevant implementation and verification evidence.
- Perform additional independent or specialized review where required.
- Resolve or explicitly report blocking findings.

Do not restart a complete general implementation audit merely because the security-review phase has started.

#### Final Commit Preparation

During `/commit-ready`:

- Inspect the current Git state and final diff.
- Confirm changes belong to the approved task.
- Confirm applicable verification and security gates are satisfied.
- Reuse valid validation evidence.
- Rerun missing, affected, invalidated, or explicitly required checks.
- Synchronize relevant documentation and project memory.
- Follow the established Git and pull request workflow.

Do not automatically repeat every earlier validation command against unchanged inputs.

### 12.2 Verification Evidence

Record sufficient evidence to support reliable reuse:

- Exact commands executed
- Pass or fail result
- Relevant output or result summary
- Relevant Git branch and revision
- Working-tree or affected-input state
- Scope of verification
- Relevant runtime or environment
- Known limitations
- Environment limitations
- Skipped checks and reasons
- Remaining manual verification

Use the established `.agile-v/VALIDATION_SUMMARY.md` and existing project evidence locations.

Keep evidence concise while retaining enough detail to establish what was actually verified.

Do not copy excessive terminal logs into project memory.

Do not create duplicate validation-summary files for every command.

### 12.3 Evidence Validity and Invalidation

Reuse previous successful validation only when:

- The verified behavior remains unchanged.
- Relevant source and configuration remain applicable.
- Relevant dependencies and lockfiles remain applicable.
- The execution environment remains sufficiently equivalent.
- The original validation scope covers the current requirement.
- No new findings invalidate the result.
- Applicable quality gates permit reuse.

Invalidate affected evidence when relevant changes occur.

Rerun the necessary checks after:

- Implementation changes
- Relevant dependency changes
- Configuration changes
- Runtime changes
- Schema or migration changes
- Relevant test changes
- Security remediation
- Material requirement changes

Documentation-only changes do not normally invalidate unrelated application checks.

However, rerun relevant checks when documentation affects executable examples, generated artifacts, configuration, tested contracts, or required policies.

Do not substitute previous local results for required CI checks, mandatory independent review, or environment-specific verification.

### 12.4 Validation Integrity

Never report a check as passed unless it was actually executed successfully or reliable, still-valid evidence confirms that result.

Distinguish between:

- Passed
- Failed
- Pending
- Not executed
- Not applicable
- Not configured
- Unavailable
- Previously verified with still-valid evidence

Do not confuse local validation with production evidence.

Do not invent test results, browser observations, security findings, screenshots, benchmarks, or CI outcomes.

Do not declare a mandatory gate passed when required evidence is missing.

---

## 13. Documentation Update Rules

Maintain the existing Agile V documentation structure and responsibilities.

Relevant files may include:

```text
.agile-v/STATE.md
.agile-v/REQUIREMENTS.md
.agile-v/TASKS.md
.agile-v/DECISION_LOG.md
.agile-v/VALIDATION_SUMMARY.md
.agile-v/RISKS.md
.agile-v/GATES.md
.agile-v/CHECKLIST.md
.agile-v/CHANGELOG.md
.agile-v/PLAYBOOK.md
CLAUDE.md
AGENTS.md
docs/AGILE_V_PROTOCOL.md
docs/architecture.md
docs/api.md
docs/deployment.md
docs/testing.md
```

Do not automatically read, rewrite, or update every file.

Inspect and update documentation only when required by the current task, phase, changed information, or applicable Agile V gate.

### 13.1 Documentation Lifecycle

During initialization and planning:

- Record or update relevant requirements.
- Record approved scope and planning information.
- Update applicable risks and task status.
- Maintain the current checkpoint when required.

During implementation:

- Preserve the approved requirements and implementation plan.
- Retain relevant verification evidence.
- Avoid unnecessary documentation rewrites.
- Follow the implementation command's documentation responsibilities.
- Update project memory only when required by the applicable workflow, gate, or permitted interruption checkpoint.

During verification and security review:

- Preserve relevant evidence and confirmed findings.
- Record blockers, risks, and required remediation according to the established workflow.
- Avoid duplicating equivalent findings across multiple documents.

During commit preparation:

- Synchronize affected documentation with the final verified implementation.
- Update relevant requirements, tasks, decisions, validation evidence, and gate status.
- Update the project resume checkpoint.
- Remove stale descriptions only when the actual implementation confirms they are outdated.

If a mandatory Agile V gate requires earlier documentation, satisfy that requirement.

### 13.2 Documentation Quality

Keep `AGENTS.md` and `CLAUDE.md` operational and free from unnecessary project history.

Keep detailed project history in the established `.agile-v/` and `docs/` files.

Do not modify governing instructions merely because application source code changed.

Update governing instructions only when the actual project rules or approved workflow change.

Avoid copying the same information into multiple files.

Do not create unnecessary implementation-summary Markdown files.

Document verified behavior, meaningful decisions, applicable risks, and relevant limitations rather than abandoned attempts or repetitive debugging history.

---

## 14. End-of-Session Handoff

At the appropriate Agile V checkpoint, maintain a concise handoff in:

`.agile-v/STATE.md`

Include where applicable:

- Current cycle
- Current phase
- Current gate
- Current Git branch
- Active task
- Active requirement IDs
- Approved implementation scope
- Completed work
- Relevant files changed
- Important implementation decisions
- Validation completed
- Validation evidence references
- Validation still required
- Independent review status
- Known failures
- Deferred work
- Blockers
- Unresolved questions
- Next exact action
- Command or prompt needed to resume

A future agent should be able to continue without reconstructing the entire conversation.

The handoff must reflect the actual repository state.

Do not mark incomplete work as finished.

### 14.1 Interruption and Usage-Limit Recovery

When approaching a known execution, context, or provider usage limit:

1. Prioritize safely completing the current meaningful unit of work.
2. Preserve existing implementation changes.
3. Record completed validation and confirmed findings.
4. Identify remaining work and missing verification.
5. Preserve the current Git branch and working-tree state.
6. Write a minimal resumable checkpoint when permitted by project policy.
7. Avoid starting unnecessary additional audits or subagent tasks.

If the environment does not expose reliable remaining usage information, do not invent token counts or remaining allowances.

If work stops unexpectedly, resume using:

- Current repository state
- Git status and relevant diff
- Latest valid checkpoint
- Existing approved requirements
- Approved implementation plan
- Available validation evidence

Inspect actual changes made after the latest checkpoint.

Do not automatically restart completed analysis, implementation, or verification.

Do not create a commit merely to preserve interrupted work unless authorized by the applicable workflow.

Do not discard, reset, overwrite, or silently stash existing user changes.

Do not delete agent memory, conversation history, configuration, or caches in an attempt to reset provider-side usage limits.

---

## 15. Current Request and Session Initialization

When beginning a new task, follow the available Agile V initialization commands:

```text
/agile-v-core
/agile-v-pipeline
```

Use these commands through the environment's supported command mechanism.

Do not assume that reading their names from this document automatically executes them.

For the current session:

1. Discover the available Agile V capabilities relevant to the task.
2. Load the governing instructions and latest project state.
3. Resume the latest valid cycle if one exists.
4. Otherwise bootstrap `C1`.
5. Reconcile relevant recorded state with the actual repository.
6. Identify whether the task is new, approved, ongoing, interrupted, or awaiting verification.
7. Inspect the relevant architecture and affected implementation.
8. Identify applicable incomplete, deferred, inconsistent, duplicated, stale, or risky work.
9. Classify the task's risk and affected boundaries.
10. Prepare or reuse a prioritized implementation plan.
11. Identify relevant requirement IDs and affected files.
12. Determine applicable verification and quality gates.
13. Update planning and state documents only where required.
14. Do not modify implementation code before the required approval.
15. Wait for approval when the scope is new or materially changed.

When an existing valid plan has already been approved, continue within that scope without requesting duplicate approval.

Do not automatically perform unrelated project-wide improvements.

Report out-of-scope findings separately unless they represent an immediate blocking risk.

---

## 16. Standard Development Command Sequence

Use the established development workflow:

```text
/agile-v-core
/agile-v-pipeline

Analysis and planning
        ↓
Required user approval
        ↓
/implement-deep
        ↓
/verify-deep
        ↓
/review-security
        ↓
/commit-ready
```

Each command has a distinct responsibility.

### Initialization

Establish relevant context, current project state, task scope, risks, requirements, and applicable gates.

### Implementation

Implement the approved scope and perform necessary development validation.

### Deep Verification

Verify correctness, regression safety, affected behavior, and applicable independent-review requirements.

### Security Review

Evaluate relevant vulnerabilities, security boundaries, runtime advisories, dependency risks, and threat models.

### Commit Preparation

Reuse valid evidence, complete remaining required checks, synchronize documentation, and follow the established Git and pull request workflow.

Do not automatically invoke subsequent custom commands merely because they are listed here.

Follow the user's requested phase and applicable Agile V requirements.

Do not restart completed phases unless changed implementation, new findings, invalidated evidence, or mandatory quality gates require it.

Remote pushes, pull request creation, merging, and remote branch deletion require the authorization defined by the established Git workflow.

---

## 17. Short Recurring Prompt for Established Projects

After the project has been initialized, use the following recurring prompt instead of pasting the entire protocol into each new conversation:

```text
/agile-v-core
/agile-v-pipeline

Follow AGENTS.md, docs/AGILE_V_PROTOCOL.md, CLAUDE.md,
and the latest .agile-v/STATE.md.

Resume from the latest valid Agile V checkpoint and
reconcile relevant state with the actual repository.

Apply the centralized context-efficiency, risk-based
agent execution, and verification evidence reuse policy.

Use incremental, task-focused analysis by default.
Reuse valid requirements, decisions, context, approved
plans, and verification evidence.

Expand investigation when actual dependencies, shared
behavior, security risks, or mandatory quality gates
require broader analysis.

For the current request:

1. Analyze the relevant implementation and project state.
2. Identify affected requirements, files, and consumers.
3. Determine task risk, dependencies, and applicable gates.
4. Prepare or reuse a scoped implementation plan.
5. Do not modify implementation code before the
   required approval.

After approval:

1. Implement only the approved scope.
2. Preserve existing architecture and reusable patterns.
3. Validate affected behavior and regression paths.
4. Use specialized agents only when justified or required.
5. Reuse valid validation evidence across workflow phases.
6. Update only relevant project memory and documentation
   according to the established phase responsibilities.
7. Preserve an exact resume checkpoint.

Do not compromise correctness, security, required
independent verification, or Agile V quality gates
to reduce AI usage.
```

---

## 18. Final Operating Principles

The Agile V Infinity Loop must support continuous improvement without unnecessary repetition.

Preserve:

- Approved requirements
- Existing architecture
- Application functionality
- Security controls
- Data integrity
- Performance
- Accessibility
- Maintainability
- Regression safety
- Requirements traceability
- Approval checkpoints
- Mandatory validation
- Required independent review
- Applicable quality gates
- Professional Git and pull request practices

Prefer:

- Incremental analysis over redundant full-repository scans
- Relevant context over indiscriminate context loading
- Existing verified knowledge over repeated discovery
- Focused execution over unnecessary orchestration
- Risk-based delegation over automatic multi-agent execution
- Evidence reuse over duplicate validation
- Precise checkpoints over reconstructing conversation history
- Applicable security checks over unrelated security audits
- Root-cause resolution over fragile workarounds

Use the smallest sufficient investigation scope while expanding whenever evidence or risk requires it.

Do not create unnecessary files, dependencies, abstractions, agents, commands, or infrastructure.

Do not weaken mandatory engineering requirements to conserve AI usage.

The objective is reliable, production-quality software development with efficient, evidence-based, resumable Agile V execution.
