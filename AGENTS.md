# AGENTS.md

## Purpose and Agent Compatibility

This repository supports multiple AI coding agents, including:

- Claude Code
- Cursor
- Codex
- Gemini
- OpenAI Agents
- Future AI coding tools

All agents must follow the same project architecture, engineering standards, Agile V workflow, approval requirements, security controls, validation responsibilities, and Git development policies.

Use the capabilities actually available in the current environment.

Do not invent unavailable commands, skills, subagents, integrations, or verification results.

Maintain professional, production-quality software engineering while optimizing unnecessary AI context consumption, token usage, tool execution, and development overhead.

---

## 1. Source of Truth

The actual repository and source code are the primary source of truth for implemented behavior.

Documentation, project memory, previous conversation context, and agent-generated summaries must be reconciled with the current repository.

When documentation conflicts with code:

1. Verify the actual implementation.
2. Determine whether the implementation or documentation is incorrect.
3. Correct the appropriate source within the approved scope.
4. Record meaningful decisions when required.

Do not treat previous agent claims as verified facts without supporting evidence.

Preserve:

- Approved requirements
- Security policies
- Architectural decisions
- Applicable quality gates
- Existing user instructions
- Established repository policies

Do not automatically change approved requirements merely because the current implementation does not satisfy them.

Investigate and resolve discrepancies within the approved scope.

---

## 2. Governing Workflow

Follow the existing Agile V Infinity Loop methodology.

Read or reuse valid context from the following project instructions:

1. `AGENTS.md`
2. `docs/AGILE_V_PROTOCOL.md`
3. `CLAUDE.md`
4. `.agile-v/STATE.md`

All paths are relative to the repository root.

If the repository uses different established locations, discover and use the actual locations.

Resume from the latest valid Agile V checkpoint.

When available, use the established commands and capabilities, including:

- `/agile-v-core`
- `/agile-v-pipeline`
- `/implement-deep`
- `/verify-deep`
- `/review-security`
- `/commit-ready`

Respect their distinct responsibilities and applicable quality gates.

Do not automatically execute subsequent commands merely because they are listed here.

Follow the user's requested phase and applicable mandatory Agile V requirements.

Do not create a competing development methodology or duplicate project-management system.

---

## 3. Agent Execution and Context Efficiency Policy

### 3.1 Core Principle

Optimize AI context consumption, token usage, execution time, and tool usage without compromising:

- Implementation correctness
- Architecture consistency
- Security
- Data integrity
- Functionality
- Performance
- Accessibility
- Maintainability
- Regression prevention
- Required testing
- Agile V traceability
- Required independent verification
- Mandatory quality gates

Efficiency must result from eliminating redundant work, not skipping necessary engineering work.

Never reduce essential verification merely to conserve AI usage.

When efficiency conflicts with a mandatory engineering, security, or Agile V requirement, satisfy the mandatory requirement.

### 3.2 Risk-Based Task Classification

Before execution, determine the task's scope, complexity, affected dependencies, and potential impact.

Classify the task proportionately.

#### Low Risk

Examples:

- Documentation corrections
- Text and content updates
- Isolated CSS or styling changes
- Small configuration corrections
- Simple, isolated UI adjustments

Use targeted analysis, implementation, and applicable verification.

#### Moderate Risk

Examples:

- New components or features
- Bug fixes involving multiple consumers
- CRUD workflows
- API integrations
- State-management changes
- Rendering or performance improvements
- Changes to shared utilities

Perform scoped cross-layer analysis and relevant regression verification.

#### High Risk

Examples:

- Authentication and authorization changes
- Payment processing
- Sensitive or regulated data handling
- Database migrations
- Shared infrastructure changes
- Security-sensitive API changes
- Major architectural refactoring
- Concurrency-sensitive operations
- Cross-service contracts
- Deployment security
- Significant dependency or runtime upgrades

Perform deeper analysis, applicable threat modeling, broader regression verification, and independent review where required.

Classifications must be based on actual impact, not merely the number of changed files.

Escalate the risk classification whenever new evidence reveals greater complexity, security exposure, or wider impact.

Mandatory project and Agile V requirements remain applicable regardless of the initial risk classification.

### 3.3 Single-Agent Execution by Default

Prefer one primary agent for routine and moderately complex work.

The primary agent should perform analysis, planning, implementation, debugging, and relevant verification directly when sufficient.

Do not automatically spawn subagents for:

- Routine file inspection
- Simple repository searches
- Small bug fixes
- Documentation updates
- Minor UI changes
- Basic implementation tasks
- Routine lint or type checks
- Previously completed analysis
- Repeated context gathering
- Work the primary agent can reliably perform directly

Use existing specialized skills without assuming every skill requires a separate subagent.

### 3.4 Risk-Based Subagent Delegation

Use specialized or independent subagents when they provide meaningful additional value or are required by an applicable quality gate.

Appropriate reasons include:

- High-risk or security-sensitive implementation
- Independent review required by project policy
- Complex cross-layer verification
- Significant architectural decisions
- Threat modeling
- Difficult regression investigation
- Independent validation of substantial implementation
- Work requiring genuinely separate expertise
- Large tasks benefiting from clearly separated responsibilities
- Explicit user requests for independent review

Before delegating, determine:

1. Why delegation is necessary.
2. The precise review or implementation scope.
3. The expected evidence or deliverable.
4. Whether equivalent work has already been performed.
5. Whether an applicable quality gate requires independent execution.

Prefer the smallest sufficient number of subagents.

Avoid:

- Automatic multi-agent orchestration for every task
- Multiple agents performing equivalent audits
- Repeated independent reviews of unchanged code
- Unnecessary parallel analysis
- Recursive or nested delegation
- Subagents repeating the primary agent's entire investigation
- Loading the entire repository into every subagent
- Delegation solely because a subagent is available

Provide delegated agents with a focused task, relevant files, requirements, risks, and existing evidence.

When independent verification is required, the reviewer must inspect relevant source code and evidence directly.

Do not replace required independent verification with an unverified implementation summary.

Do not describe primary-agent self-review as independent verification.

Do not claim independent verification occurred when it did not.

If mandatory independent verification is unavailable, report the limitation and leave the corresponding gate unresolved.

### 3.5 Incremental Repository Analysis

Perform comprehensive repository analysis when:

- Initializing an unknown repository
- Establishing the first Agile V cycle
- Existing project memory is missing or materially unreliable
- Performing major architectural changes
- Investigating a genuinely repository-wide issue
- Shared or global behavior requires broader investigation
- Explicitly requested by the user
- Required by an applicable quality gate

For subsequent tasks, prefer incremental analysis.

Inspect:

- Current task and approved requirements
- Current Git status and relevant diff
- Affected files and modules
- Relevant dependencies
- Shared implementations
- Affected consumers and call sites
- Applicable configuration
- Relevant tests
- Relevant architectural boundaries
- Relevant security and data-flow boundaries

Expand investigation when evidence indicates wider impact.

Do not perform a complete repository audit for every prompt or command when existing verified context remains applicable.

Do not confuse scoped investigation with superficial investigation.

Inspect every relevant affected dependency while avoiding unrelated repository-wide audits.

### 3.6 Context Loading and Reuse

Reuse relevant, reliable context from:

- Current conversation
- Previously inspected repository files
- Approved implementation plans
- `.agile-v/STATE.md`
- Existing requirements and decisions
- Previous validation evidence
- Current Git history and diffs
- Existing architectural documentation
- Existing security and independent-review findings

Prefer targeted searches and relevant file sections over repeatedly loading large files or entire directories.

Do not unnecessarily reread unchanged project instructions multiple times during the same task.

Re-read or revalidate information when:

- Relevant files have changed.
- The current branch or repository has changed.
- Previous context is incomplete.
- Context has been compacted or lost.
- Documentation conflicts with actual behavior.
- New evidence invalidates previous conclusions.
- A mandatory gate requires fresh inspection.

Avoid loading generated files, dependency directories, build artifacts, large logs, binary assets, or unrelated project modules unless necessary for the current task.

Never treat cached context as authoritative when the underlying repository has changed.

### 3.7 Model and Reasoning Efficiency

When the environment supports model or reasoning configuration, use an effort level proportionate to the actual task.

Prefer:

- Standard or medium reasoning for routine development
- Higher reasoning for complex debugging, architecture, security, or difficult cross-layer problems
- Maximum reasoning only when task complexity or risk genuinely justifies it

Do not reduce reasoning quality for high-risk tasks merely to save usage.

Do not change the user's selected model, subscription, reasoning configuration, or billing settings without authorization.

Do not claim control over model or reasoning settings that the current agent cannot actually configure.

### 3.8 Efficient Tool Execution

Use focused, relevant tool calls.

Prefer:

- Targeted file searches
- Relevant Git diffs
- Existing repository scripts
- Bounded diagnostic output
- Relevant test selection
- Concise structured findings
- Established project tooling
- Existing verified evidence

Avoid:

- Repeated identical tool calls
- Unnecessary full-directory listings
- Repeated large log output
- Redundant dependency inspection
- Repeated full-repository searches without new evidence
- Unnecessary external research
- Repeating successful commands against unchanged inputs
- Repeated unchanged CI status polling
- Unnecessary subagent execution

Investigate actual failures and root causes rather than repeatedly executing the same unsuccessful command without changing the investigation.

Do not introduce new tools or dependencies solely to optimize AI usage.

### 3.9 Verification Evidence Reuse

Reuse valid verification evidence across:

- `/implement-deep`
- `/verify-deep`
- `/review-security`
- `/commit-ready`
- Applicable Agile V quality gates

Evidence may include:

- Formatting results
- Static-analysis results
- Lint results
- Typecheck results
- Unit tests
- Integration tests
- End-to-end tests
- Production builds
- Runtime checks
- Browser verification
- Network diagnostics
- Accessibility checks
- Performance measurements
- Security findings
- Dependency audits
- Independent-review results
- Relevant CI results

Evidence is reusable only when it remains applicable to the current repository state and required verification scope.

Consider:

- Relevant source changes
- Git branch and revision
- Actual working-tree changes
- Dependency and lockfile changes
- Configuration changes
- Runtime and environment changes
- Test changes
- Requirement changes
- Newly disclosed security issues
- Applicable gate requirements

Do not assume verification remains valid merely because the current Git branch or commit hash is unchanged.

For uncommitted implementation, consider the actual relevant working-tree contents and verified inputs.

If relevant inputs change, invalidate affected evidence and rerun the necessary checks.

Documentation-only changes do not normally invalidate unrelated code verification.

However, rerun relevant checks when documentation changes affect executable examples, configuration, generated artifacts, tested contracts, or required policies.

Do not substitute local verification for mandatory CI checks or required independent review.

Do not reuse outdated security advisory evidence when current review is required.

Do not rerun an entire validation pipeline solely because a subsequent command repeats the same checklist.

Never claim a check passed unless valid evidence confirms it.

### 3.10 Phase Responsibility and Non-Duplication

Each development phase has a distinct responsibility.

#### Initialization

- Load governing instructions and relevant project state.
- Reconcile repository changes.
- Identify the existing designated development branch.
- Establish task scope and risk.
- Resume from the latest valid checkpoint.

#### Implementation

- Perform scoped analysis.
- Prepare or reuse the approved implementation plan.
- Implement the approved task.
- Run applicable development checks.
- Identify remaining verification requirements.
- Preserve the established development branch.

#### Deep Verification

- Verify actual implementation against requirements.
- Inspect affected consumers and regression paths.
- Exercise relevant functionality.
- Perform independent review when required.
- Reuse applicable implementation evidence.
- Record reliable validation evidence.

#### Security Review

- Inspect affected security boundaries.
- Assess actual vulnerabilities and realistic attack paths.
- Verify applicable runtime and dependency advisories.
- Perform required threat modeling and security-specific checks.
- Reuse relevant existing evidence.

#### Commit Preparation

- Review the final diff.
- Reuse valid verification evidence.
- Revalidate changed or invalidated areas.
- Synchronize affected documentation.
- Verify human Git identity.
- Create the local commit on the existing development branch.
- Follow the authorized GitHub pull request lifecycle.
- Preserve and safely synchronize the persistent development branch.

Do not automatically restart an earlier completed phase.

Return to an earlier phase only when new findings, changed implementation, invalidated evidence, or mandatory quality gates require it.

### 3.11 Usage Awareness and Interruption Recovery

When approaching an available execution, context, or usage limit:

1. Prioritize completing the current meaningful unit of work safely.
2. Preserve existing implementation changes.
3. Record completed checks and verified findings.
4. Identify unfinished work and remaining validation.
5. Preserve the current branch and relevant repository state.
6. Preserve actual commit and PR information when available.
7. Write a concise resumable checkpoint when permitted by project policy.

If the environment provides no reliable usage-limit information, do not invent remaining allowances or token estimates.

Do not start unnecessary new audits or delegate additional work when the current task can be safely completed directly.

If work is interrupted, resume from the latest reliable checkpoint and actual repository state.

Do not automatically restart the entire task.

Do not repeat completed commits, pushes, PR creation, review comments, merges, or branch synchronization.

Verify the actual outcome of uncertain Git or GitHub operations before retrying them.

Do not delete conversation history, agent configuration, project memory, caches, or repository files in an attempt to reset provider-side usage limits.

---

## 4. Persistent Git Development Branch Policy

### 4.1 Core Branch Strategy

Use the repository's existing designated persistent development or preview branch.

Common examples include:

- `preview-branch`
- `development-branch`
- `develop`
- `development`
- `preview`
- `dev`
- Another established development or integration branch

These are examples, not mandatory branch names.

Discover and respect the repository's actual branch configuration, established Git workflow, and deployment integrations.

Do not automatically create a new branch for each:

- Prompt
- Task
- Feature
- Bug fix
- Commit
- Push
- Pull request
- Verification cycle
- Security review
- Documentation update

Reuse the existing designated persistent branch across meaningful development cycles.

### 4.2 Branch Discovery and Selection

Before modifying implementation code or performing consequential Git operations:

1. Inspect current Git status.
2. Identify the current branch.
3. Identify the actual default branch.
4. Inspect relevant local and remote branch information.
5. Identify the existing designated persistent development branch.
6. Confirm the branch is appropriate for the approved task.
7. Identify existing open pull requests when relevant.
8. Identify any unpublished or unrelated work.
9. Confirm previous integration and synchronization requirements are satisfied.

Reuse the established branch instead of creating an equivalent replacement.

If multiple development branches exist, respect their actual responsibilities.

Do not arbitrarily select a branch when its intended purpose is unclear.

If no designated development branch exists, obtain explicit approval before creating one.

Separate temporary branches are appropriate only when genuinely justified by:

- Parallel development
- Emergency hotfixes
- Independent release requirements
- Significant isolation requirements
- Mandatory repository policy

Obtain applicable user authorization before establishing a separate branch.

### 4.3 Standard GitHub Lifecycle

Follow the Git lifecycle defined in `/commit-ready`:

`existing development branch → implementation → verification → security review → local commit → authorized push → pull request → CI → technical self-review → authorized squash merge → safe branch synchronization`

Use the same persistent development branch for subsequent development cycles.

Maintain meaningful local commits using the repository's configured human Git identity.

Push the existing development branch only when authorized.

Create or update the appropriate pull request from the persistent development branch into the actual default or designated integration branch.

For example:

- `preview-branch → main`
- `development-branch → main`

Use the actual repository branch names.

Do not assume every repository uses `main`.

Reuse an appropriate existing open PR rather than creating duplicate pull requests for the same scope.

After a previous PR is merged, a new meaningful development cycle may create a new PR from the same persistent branch.

### 4.4 Default Branch Protection

Never directly push feature implementation to:

- `main`
- `master`
- The actual repository default branch
- Another protected production branch

Do not create implementation commits directly on the protected/default branch.

Integrate verified implementation through the established pull request process.

Respect:

- Branch protection rules
- Required CI checks
- Repository permissions
- Mandatory review requirements
- Deployment policies
- Applicable Agile V quality gates

Do not bypass repository protections merely to complete an operation.

Do not directly push to the default branch as a workaround for failed PR creation, failed CI, unavailable approval, or merge conflicts.

### 4.5 Professional Commits and Human Git Identity

Use the repository's effective configured human Git identity.

Do not silently replace the configured author or committer identity with an automated-agent identity.

Follow the Git identity verification requirements defined in `/commit-ready`.

Maintain meaningful commit messages using the repository's existing conventions, preferably Conventional Commits.

Examples:

- `feat: implement appointment scheduling`
- `fix: synchronize inventory after mutations`
- `perf: optimize dashboard data loading`
- `refactor: centralize API validation`
- `test: cover authorization regression paths`
- `docs: update architecture and deployment guidance`

Do not add unwanted automated-agent attribution unless explicitly requested or required by applicable policy.

Preserve legitimate third-party attribution, licensing requirements, required disclosure, and mandatory sign-off information.

Do not modify Git identity configuration without explicit authorization.

Do not guarantee GitHub contribution credit without verifying applicable eligibility requirements.

### 4.6 Professional Pull Requests and Technical Review

Maintain professional, evidence-based pull requests that accurately represent actual engineering work.

Include relevant:

- Descriptive PR title
- Implementation summary
- Purpose of the change
- Meaningful technical decisions
- Verification evidence
- Applicable security-review results
- CI status
- Relevant documentation changes
- Known limitations
- Genuine visual evidence when applicable

Perform technical self-review according to `/commit-ready`.

When authorized, provide meaningful technical review comments that add value.

Do not post redundant comments solely to increase GitHub activity.

Self-review is not equivalent to independent external review.

Do not fabricate independent reviewer approval or bypass GitHub's review restrictions.

If independent approval is required, satisfy the actual repository requirement.

Prefer squash merging into the intended target branch when supported by repository policy and explicitly authorized.

Use meaningful squash commit titles and descriptions that accurately represent the integrated changes.

### 4.7 Persistent Branch Preservation

Never automatically delete, rename, or recreate the designated persistent development branch after merging.

Preserve both the local and remote persistent development branch.

Do not use automatic branch-deletion options for that branch.

Check whether repository-level automatic head-branch deletion could affect the persistent development branch before merging.

Do not silently change repository settings.

If automatic deletion would endanger the persistent branch, report the risk and obtain authorization for an appropriate resolution.

Preserve existing branch integrations, including where applicable:

- Vercel preview deployments
- Cloudflare deployments
- Netlify deployments
- GitHub Actions
- Coolify
- Staging infrastructure
- Other branch-based deployment workflows

Do not modify deployment configuration merely to simplify branch management.

Never delete the default branch or unrelated active branches.

Temporary branches may be cleaned up only when their work is fully integrated, no unique work would be lost, and applicable authorization is provided.

### 4.8 Safe Post-Merge Branch Synchronization

After squash merging, safely reconcile the persistent development branch with the updated target branch before beginning the next development cycle.

A squash merge creates a new target-branch commit, so the original development commits may not be direct ancestors of the updated target branch.

Do not assume ordinary fast-forward synchronization will always be possible.

Before synchronization:

1. Verify that the intended PR was successfully merged.
2. Identify the actual resulting squash commit.
3. Inspect relevant remote branch state.
4. Inspect local and remote development-branch divergence.
5. Identify additional unpublished or unmerged work.
6. Confirm no unique work would be lost.
7. Confirm the working tree is safe.
8. Determine an appropriate synchronization strategy.

Prefer non-destructive synchronization that preserves work and complies with repository policy.

Use ordinary fast-forward synchronization when possible.

Where squash-merge divergence prevents a fast-forward, evaluate an appropriate non-destructive merge or another explicitly authorized reconciliation strategy.

Verify that the resulting development branch contains the intended target-branch changes while preserving unique development work.

Ensure the next PR can accurately represent subsequent intended changes.

Do not automatically:

- Force-reset the development branch
- Run `git reset --hard`
- Rebase published commits
- Force-push
- Use `--force-with-lease`
- Delete and recreate the persistent branch

History-rewriting operations require explicit authorization for the specific operation and verification that no unique work or dependent branch history would be lost.

Follow the detailed synchronization and recovery requirements defined in `/commit-ready`.

If safe synchronization cannot be established, stop and report the blocker.

Do not claim synchronization completed without actual evidence.

### 4.9 Git and GitHub Authorization Boundaries

Preserve existing user work.

Do not:

- Discard changes
- Overwrite unrelated files
- Force-reset branches
- Silently stash user work
- Rewrite published history
- Publish unrelated unpublished commits

without appropriate authorization.

The following remote operations require applicable explicit authorization:

- Pushing commits
- Creating pull requests
- Updating pull requests
- Posting review comments
- Merging pull requests
- Publishing branch synchronization changes
- Deleting remote branches
- Rewriting remote history

Authorization for one operation does not automatically authorize subsequent operations unless the user explicitly authorizes the combined sequence.

Do not interpret invocation of a development command as unrestricted authorization for remote GitHub or production operations.

Respect existing repository protections and applicable approval checkpoints.

### 4.10 Genuine Professional Engineering Activity

Maintain a genuine, professional GitHub development history that accurately represents actual engineering work.

Professional repository activity may demonstrate:

- Meaningful implementation
- Structured development
- Reusable architecture
- Testing and regression prevention
- Security-conscious engineering
- Clear technical documentation
- Meaningful pull requests
- Evidence-based technical review
- Reliable CI/CD practices
- Controlled integration and release management

Do not:

- Create artificial commits
- Create empty commits to increase contribution statistics
- Split cohesive changes into unnecessary commits
- Create meaningless pull requests
- Create unnecessary branches
- Fabricate review comments
- Fabricate reviewer approvals
- Create fake contributor accounts
- Backdate commits
- Manipulate timestamps
- Generate artificial contribution activity
- Invent engineering or verification evidence

Professional GitHub visibility must result from genuine development and maintenance activity.

### 4.11 Branch Policy Precedence

This persistent development branch policy applies to all development phases.

Interpret references to a:

- Task branch
- Feature branch
- Dedicated task branch
- Implementation branch
- Verification branch
- Development branch

as the designated persistent development branch unless a separate branch has been explicitly approved.

This policy supersedes conflicting branch-per-task defaults and automatic branch-deletion instructions in custom commands and project workflow documentation.

However, it does not override:

- Mandatory repository protections
- Required security controls
- Applicable Agile V quality gates
- Required independent verification
- User authorization boundaries

If an installed framework skill or repository policy imposes a mandatory conflicting requirement, identify and report the conflict before performing affected Git operations.

Do not silently bypass mandatory requirements.

---

## 5. Before Coding

Always perform analysis proportionate to the current task and its actual risk.

Before implementation:

1. Inspect the relevant architecture.
2. Inspect affected files.
3. Inspect related requirements.
4. Identify affected consumers and dependencies.
5. Identify reusable implementations.
6. Identify relevant risks and regression paths.
7. Determine applicable validation requirements.
8. Confirm the existing designated development branch.
9. Produce or reuse an implementation plan.

Reuse an existing valid, approved plan when its scope and assumptions remain applicable.

Wait for explicit approval before modifying implementation code when required by the Agile V workflow.

Do not repeatedly request approval for an already approved, unchanged implementation scope.

Request further approval when a material scope or architectural change is necessary.

Do not create a new Git branch merely because a new task has started.

Do not modify implementation code directly on the protected/default branch.

---

## 6. During Coding

Implement only the approved scope.

Prefer:

- Reusable components
- Reusable hooks
- Reusable libraries
- Reusable utilities
- Reusable types
- Reusable services
- Existing schemas and validation
- Existing architecture and design patterns

Avoid:

- Duplicate logic
- Duplicate API calls
- Duplicate state
- Duplicate schemas
- Unnecessary abstractions
- Parallel implementations
- Unrelated refactoring
- Unnecessary dependency changes
- Speculative infrastructure

Preserve existing functionality and architecture unless an approved change requires modification.

Use the repository's actual framework, language, runtime, and infrastructure conventions.

Do not impose unrelated technologies or architectural patterns.

Resolve root causes rather than masking errors or removing valid behavior.

Preserve existing user changes and the designated persistent development branch.

Do not automatically commit, push, create pull requests, merge, or delete branches during implementation.

Follow the phase responsibilities and authorization requirements defined in `/commit-ready`.

---

## 7. Rendering

For frameworks supporting server rendering, prefer the project's established server-first architecture.

Keep layouts and stable page shells server-rendered where appropriate.

Use client components only for functionality requiring client-side behavior.

Avoid unnecessary full-page loading states.

Preserve:

- Layout stability
- Responsive behavior
- Accessibility
- Existing design-system conventions
- Appropriate caching
- Appropriate prefetching

Use precise, dimension-preserving loading feedback where necessary.

Avoid hydration problems, duplicate server/client fetching, unnecessary rendering, and request waterfalls.

Do not impose server-rendering requirements on projects that do not support or use SSR.

Verify rendering behavior according to the actual framework and affected functionality.

---

## 8. CRUD and Data Consistency

Every successful mutation must, where applicable:

- Persist authoritative data.
- Update or invalidate affected caches.
- Reconcile optimistic state when optimistic updates are used.
- Synchronize affected UI and data consumers.
- Preserve consistency across relevant application layers.

Avoid stale data after:

- Navigation
- Back-button navigation
- Forward navigation
- Refresh
- Detail-page navigation
- Repeated mutations
- Returning to previously visited views

Use the repository's established query, cache, mutation, and invalidation architecture.

Prefer precise invalidation over unnecessary global invalidation.

Preserve established targeted, densified, or batched invalidation mechanisms where present.

Avoid duplicate refetches and redundant API calls.

Ensure failed mutations preserve or restore the correct authoritative state.

Do not introduce optimistic updates, realtime infrastructure, caching systems, or additional state-management mechanisms without a genuine architectural requirement.

Investigate affected consumers whenever shared types, schemas, API contracts, or data-access behavior change.

---

## 9. Security

Preserve the project's applicable security architecture and controls.

Apply security checks proportionate to:

- Actual technology stack
- Affected functionality
- Trust boundaries
- External exposure
- Data sensitivity
- Runtime environment
- Deployment configuration
- Identified risks

Use current official security advisories when relevant.

Assess applicable runtime, framework, dependency, infrastructure, and supply-chain vulnerabilities.

Do not assume vulnerabilities in unrelated technologies apply to the repository.

Never expose:

- Secrets
- Credentials
- Access tokens
- Private keys
- Private configuration
- Sensitive server-side data
- Unnecessary personal information

Do not intentionally load actual `.env` or `.env.local` contents into AI context.

Use `.env.example` or equivalent placeholder configuration where appropriate.

Do not weaken security controls, authorization, validation, or mandatory security gates to reduce execution time or AI consumption.

Escalate confirmed or potentially serious security findings for appropriate investigation.

Use `/review-security` for dedicated security-review responsibilities.

Do not automatically perform unauthorized security remediation, dependency upgrades, infrastructure modifications, or production changes.

Do not claim that an application is completely secure or vulnerability-free without sufficient evidence.

---

## 10. Documentation

Update only affected documentation.

Relevant files may include:

- `.agile-v/STATE.md`
- `.agile-v/REQUIREMENTS.md`
- `.agile-v/DECISION_LOG.md`
- `.agile-v/VALIDATION_SUMMARY.md`
- `.agile-v/TASKS.md`
- `.agile-v/RISKS.md`
- `.agile-v/GATES.md`
- `.agile-v/CHANGELOG.md`
- `CLAUDE.md`
- `AGENTS.md`
- `docs/AGILE_V_PROTOCOL.md`
- Other relevant existing files under `docs/`

Follow the established Agile V documentation lifecycle and phase responsibilities.

Do not rewrite unrelated documentation.

Do not duplicate equivalent information across multiple files.

Maintain clear documentation responsibilities:

- `AGENTS.md` defines shared agent execution, context-efficiency, evidence reuse, and persistent Git branch policies.
- `docs/AGILE_V_PROTOCOL.md` defines the governing Agile V development lifecycle.
- `CLAUDE.md` defines project-specific engineering context and operational conventions.
- `.agile-v/` maintains project state, requirements, decisions, risks, validation evidence, and traceability.
- Other existing documentation contains relevant architecture, functionality, API, testing, and deployment details.

Keep project memory compact, factual, actionable, and sufficient for reliable continuation.

Record verified final behavior rather than unnecessary debugging history or abandoned implementation attempts.

Do not create additional documentation files without a meaningful project requirement.

Do not rewrite governing instructions merely because application source code changed.

Update governing instructions only when the actual project rules, approved workflow, or applicable engineering conventions change.

Preserve the centralized efficiency and persistent development branch policies.

Final documentation synchronization belongs primarily to `/commit-ready`, unless an earlier mandatory gate, approved task, or permitted interruption checkpoint requires an update.

---

## 11. Validation and Quality Gates

Run all applicable validation required by:

- The approved task
- Actual implementation
- Identified risk classification
- Repository policy
- Agile V quality gates
- Relevant security requirements

Depending on the project and task, validation may include:

- Formatting
- Static analysis
- Lint
- Typecheck
- Unit tests
- Integration tests
- End-to-end tests
- Production build
- Runtime checks
- Browser-based verification
- Accessibility checks
- Performance verification
- Security and dependency checks
- Database migration verification
- Relevant regression tests

Use the repository's actual scripts and established tooling.

Reuse valid existing evidence when permitted.

Expand verification when shared functionality or high-risk dependencies are affected.

Do not skip mandatory checks.

Do not invent test results.

Do not claim success without supporting evidence.

Distinguish clearly between:

- Passed
- Failed
- Pending
- Not applicable
- Not configured
- Unavailable
- Not executed
- Previously verified with still-valid evidence

Resolve known blocking issues before declaring the implementation ready.

Do not describe primary-agent self-review as independent verification.

Do not substitute local validation for mandatory remote CI.

Do not treat successful CI as proof of successful production deployment.

Do not declare a mandatory gate passed when required evidence is missing.

Do not declare the implementation commit-ready when mandatory security or independent-review requirements remain outstanding.

---

## 12. End of Session and Resume Checkpoint

At the appropriate Agile V documentation checkpoint, update:

`.agile-v/STATE.md`

Record concise, factual information covering:

- Current cycle and gate
- Current development phase
- Current task and approved scope
- Relevant requirement IDs
- Actual default branch
- Current persistent development branch
- Completed work
- Important implementation decisions
- Relevant changed files or modules
- Completed validation and evidence
- Reused verification evidence
- Independent-review status
- Security-review status
- Remaining validation
- Remaining implementation work
- Known blockers and risks
- Next exact task

Where Git operations have occurred, record or reference verified:

- Local commit status
- Commit hash
- Push status
- Pull request number and URL
- CI status
- Self-review status
- Merge status
- Persistent branch synchronization status
- Relevant deployment status

Do not record a Git or GitHub operation as completed before it actually succeeds.

Do not create unnecessary follow-up commits solely to record metadata about an earlier commit.

Use actual Git history and verified GitHub information where appropriate.

If the task is interrupted, preserve a minimal resumable checkpoint when permitted.

Follow the project's established documentation and approval responsibilities.

Do not create unnecessary intermediate summary files.

Future agents should be able to resume using the checkpoint, actual repository state, and relevant existing evidence without reconstructing the entire conversation history.

Reconcile the checkpoint against actual repository and remote changes before continuing.

Do not restart completed implementation, verification, security review, or Git operations merely because a new agent session has started.

---

## 13. Final Operating Principles

Maintain professional, production-quality, evidence-based engineering standards.

Preserve:

- Approved requirements
- Existing functionality
- Architecture consistency
- Security
- Data integrity
- Performance
- Accessibility
- Maintainability
- Regression safety
- Requirements traceability
- Approval checkpoints
- Mandatory independent verification
- Applicable Agile V quality gates
- Human Git identity
- Repository protections
- Persistent development branches
- Existing deployment integrations
- Genuine professional engineering history

Prefer:

- Incremental analysis over redundant full-repository scans
- Relevant context over indiscriminate context loading
- Existing verified knowledge over repeated discovery
- Existing architecture over parallel implementations
- Approved plan reuse over duplicate planning
- Single-agent execution for routine work
- Risk-based delegation over automatic multi-agent execution
- Valid verification evidence over unnecessary repeated checks
- Targeted re-verification over restarting complete pipelines
- Root-cause resolution over fragile workarounds
- Existing development branches over unnecessary branch creation
- Meaningful commits over artificial contribution activity
- Professional pull requests over direct default-branch pushes
- Genuine technical review over fabricated approval
- Safe branch synchronization over recurring merge conflicts
- Concise project memory over duplicated documentation
- Reliable checkpoints over restarting interrupted work

Use the smallest sufficient investigation scope while expanding whenever evidence, dependencies, risk, security, or mandatory requirements justify it.

Do not create unnecessary files, dependencies, abstractions, agents, branches, commands, or infrastructure.

Never trade implementation correctness, security, data integrity, Git safety, or essential verification for lower AI usage.

When efficiency and a mandatory engineering requirement conflict, satisfy the mandatory engineering requirement.

The objective is reliable, secure, production-quality software development through efficient, evidence-based, resumable Agile V execution and a genuine professional GitHub development workflow.
