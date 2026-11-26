import { getImgPath } from "@/utils/image";
import { Project } from "@/types/project";

export const menuItems = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Blog", href: "/#blog" },
];

export const count = [
    {
        icon: getImgPath("/images/counter/star.svg"),
        value: "3",
        description: "Years of backend and full-stack development experience",
    },
    {
        icon: getImgPath("/images/counter/admin.svg"),
        value: "50+",
        description: "Client companies served through multi-tenant SaaS platforms",
    },
    {
        icon: getImgPath("/images/counter/bag.svg"),
        value: "5",
        description: "Backend microservices designed, built, and maintained in Go",
    },
];

export const skillGroups = [
    { title: 'Backend', description: 'Go, Java (Spring Boot), Node.js, Laravel, REST APIs, and gRPC' },
    { title: 'Frontend', description: 'React, Next.js, JavaScript, TypeScript, Tailwind CSS, and Vue.js' },
    { title: 'Databases', description: 'PostgreSQL, MySQL, MongoDB, and Redis' },
    { title: 'Deployment', description: 'Linux, VPS management, Docker, and CI/CD' },
];

export const Servicebox = [
    {
        icon: getImgPath('/images/services/ux-design-product_1.svg'),
        title: 'Backend API Development',
        description: 'Building REST APIs and microservices with Go, Java (Spring Boot), and Node.js, with experience in gRPC, Docker, and CI/CD.',
    },
    {
        icon: getImgPath('/images/services/perfomance-optimization.svg'),
        title: 'Database & System Design',
        description: 'Designing relational schemas and workflows for multi-tenant applications, with hands-on experience in PostgreSQL, MySQL, MongoDB, and Redis.',
    },
    {
        icon: getImgPath('/images/services/ux-design-product_2.svg'),
        title: 'Frontend with React & Next.js',
        description: 'Building responsive React and Next.js interfaces that connect cleanly to the APIs behind them, delivering features end to end.',
    },
]

// Template for a new project card + detail page:
// 1. Copy one object below.
// 2. Change every field to describe the new project.
// 3. Add project images to public/images/portfolio and point `image` /
//    `gallery[].src` at them.
// Detail page sections: overview, techStack, challenges, contributions,
// results, gallery, links. Leave an array empty to hide that section.
// The `slug` becomes the URL: /portfolio/<slug>
export const portfolioinfo: Project[] = [
    {
        image: getImgPath('/images/portfolio/task-management/list-view.png'),
        alt: 'KantorKu HRIS Task Management list view',
        title: 'Task Management — KantorKu HRIS',
        slug: 'task-management',
        info: 'Backend Engineer · Golang, KantorKu HRIS',
        Class: 'md:mt-0',
        role: 'Main Backend Engineer (ms-task-management)',
        duration: 'Feb 2026 – Sep 2026 · 6 epics · v0.1.0–v0.1.1',
        overview: [
            'Task Management in KantorKu HRIS is designed as a single operational execution layer that turns HR work such as KPI/OKR, performance review, bonus, payroll, and compliance into trackable tasks. Each task has an owner, a priority (P0-P4), start and due dates, and a status (Not Started, In Progress, Blocked, Completed). Tasks are grouped under Projects (Epics) as parent containers and can be viewed in List or Kanban layouts. Supporting features include recurring rules for repetitive work, dependencies between tasks, and Excel import and export. This gives clear accountability, visible progress and blockers, and alignment between individual work and company-wide HR processes.',
            'Access is split by role and scope. Employees view and update their own tasks, managers monitor team tasks with limited bulk updates, and HR/Admin have full access. This is enforced through RBAC with 14 permission patterns (view, create, update, delete, export, import) at either ALL or UNIT scope, applied in both the UI and the API. The main business rules are that a task with unfinished blockers is automatically set to Blocked and can\'t be changed manually, and that certain status changes (Not Started → In Progress and In Progress → Completed) can require multi-layer approval. All actions, including bulk ones, are recorded in an activity log and trigger notifications to the people involved.',
        ],
        techStack: [
            { name: 'Go', icon: 'logos:go' },
            { name: 'PostgreSQL', icon: 'logos:postgresql' },
            { name: 'Kafka', icon: 'logos:kafka-icon' },
            { name: 'Google Cloud Scheduler', icon: 'logos:google-cloud' },
            { name: 'Unleash', icon: 'mdi:toggle-switch-outline' },
            { name: 'REST API', icon: 'mdi:api' },
            { name: 'Docker', icon: 'logos:docker-icon' },
            { name: 'Git', icon: 'logos:git-icon' },
        ],
        challenges: [
            'Layered RBAC with ALL vs UNIT scope. 14 permission patterns had to be enforced consistently across every endpoint, including list, Kanban, export, import, and bulk actions. UNIT scope meant every query had to be filtered by organizational structure so data never leaked between units.',
            'Dependency-driven auto-blocking. A task with unfinished blockers must automatically become Blocked and can\'t be changed manually. Status changes had to propagate through the dependency graph, so completing a blocker releases the tasks that depend on it. Circular dependencies had to be detected and rejected, and a blocked reason was required.',
            'Multi-layer approval on status transitions. Not Started → In Progress and In Progress → Completed can require approval from several layers of approvers. This called for a state machine that handles pending approval, approver order, rejection, and how approval interacts with automatic Blocked status.',
            'Recurring tasks. Recurring rules generate repeated tasks through scheduled jobs that must be idempotent, so retries never create duplicates. The jobs also had to handle timezones, month-end dates, and edits to a rule that already has upcoming occurrences.',
            'Excel import and export at scale. Every row had to be validated: dates, a valid assignee within the user\'s scope, priority P0-P4, and an existing project. Errors had to be reported per row, with a clear choice between partial success and a full rollback. Large files were processed asynchronously so requests wouldn\'t time out, and exports still had to respect RBAC scope.',
            'Bulk actions with audit and notifications. A single bulk update can touch hundreds of tasks. Each task still had to pass its own permission, blocker, and approval checks. Every action had to be written to the activity log and trigger notifications, while the operation stayed consistent and fast.',
            'Performance and real-time updates. The target was a page load under 5 seconds for 1,000 tasks, with filtering, grouping by project, assignee, or context, and both List and Kanban views. This drove the design of indexes, pagination, and aggregation queries. Status changes also had to reach every client in real time.',
            'Extensible data model. The data model covers the Project (Epic) → Task hierarchy and task context (Payroll, Performance, Compliance, etc.). As the execution layer for KPI/OKR, performance review, bonus, and payroll, the schema had to be ready for future task auto-generation from HR workflows and per-employee analytics.',
            'Cross-team delivery. As a backend engineer, I agreed API contracts with the Frontend and Mobile teams and aligned test scenarios with QA. The work spanned 6 epics and several releases, so the API had to evolve without breaking existing clients.',
        ],
        contributions: [
            'Core task and project APIs. I built the endpoints to create, update, archive, and unarchive tasks and projects. I also built the task list with filtering, sorting, and search, a Kanban view with cursor pagination, task detail, and field-count and stats endpoints whose filters match the task list. Later I merged status update and single-task update into one endpoint.',
            'Excel import and export. I built the XLSX template download, import with row-level validation (required fields, dates, priority, reminder, employee code), and bulk save after import. I also built asynchronous export generation. Later I added custom and preset recurring rules to import and enforced Access Management unit scope on templates, import, and export.',
            'Dependencies and blocked status. I implemented task dependencies with validation that stops a task from depending on itself. Circular dependencies are detected with a DFS-based check. Blocked status is computed from unfinished blockers across list, Kanban, detail, and bulk updates. I also added replace-mode dependency updates and reciprocal dependency activity logs across projects.',
            'Recurring tasks. I implemented recurring rule validation and logic, including custom rules, a two-week default, and automatic day-of-week matching. Recurring tasks are generated through an endpoint called by Google Cloud Scheduler, protected by dedicated scheduler auth middleware. I also added a clearRecurringRule flag and exposed originTaskId so generated tasks can be traced back to their source.',
            'Approval workflow integration with ms-approval. I integrated status transitions with multi-layer approval workflows. This covered the workflow list and detail, bulk approve and reject, approver checks (requester manager, manager\'s manager, and access-role approvers), and a need_my_approver filter. Proposals are cancelled when a task is archived, and editing or archiving is blocked while a task is in_review. If the approver of a layer is the task\'s own assignee, that layer is skipped automatically, with async retry. A Kafka listener keeps the current approver in sync after each approval or rejection. I also fixed race conditions around resolving the next approver.',
            'Activity logs. I added activity logging across project and task creation and updates, bulk updates, archiving (with transaction support), blocked transitions, approvals and rejections, and dependency changes. Logs record old and new values, the resolved actor (admin or employee), and project names.',
            'Notifications via ms-notification. I integrated notifications for assignment, status and priority changes, blocked tasks, dependencies, comments, mentions and replies, in-review requests, and approval outcomes. Every pending or role-based approver is notified. Multi-field and bulk changes are combined into a single notification. Payloads were standardized to a data-envelope format with a meta field, following PRD Release 4.',
            'Comments. I built comment create, update, delete, and list with nested parent and child replies. Mentions are resolved through integration with ms-employee.',
            'Access control. I added the accessguard package to enforce permissions on every action across task, project, comment, and activity-log routes. It fails closed when an enforcement decision is missing. It enforces Access Management unit scope, uses feature codes that match ms-access-management\'s naming, opens routes to employees on web and mobile, and was rolled out behind Unleash feature flags.',
            'Quality and delivery. I handled defect fixing across releases, pull request review feedback, deployments to dev and staging, the Kafka listener capacity fix, and removal of obsolete feature flags.',
        ],
        results: [
            'Shipped to production. ms-task-management went from its initial commit in February 2026 to tagged releases v0.1.0 (14 September 2026) and v0.1.1 (16 September 2026), delivering the Task Management feature for KantorKu HRIS on web and mobile.',
            'Main backend owner. I authored about 1,280 of the service\'s roughly 1,390 commits and nearly all of its more than 300 merged pull requests, across 6 product epics and several PRD releases.',
            'Complete API surface. The service exposes around 35 HTTP routes covering tasks, projects, Kanban, stats, import and export, comments, activity logs, approval workflows, and scheduler-triggered recurring generation, backed by 36 database migrations.',
            'Business rules enforced by the backend, not the client. Auto-blocking from dependencies, circular-dependency prevention, multi-layer approval on status transitions, and RBAC with unit scope are all enforced server-side. Web, mobile, bulk actions, and imports therefore follow the same rules.',
            'Integrated into the wider platform. The service connects to ms-approval, ms-notification, ms-employee, and ms-access-management, plus Kafka events, Google Cloud Scheduler, and Unleash feature flags. Task Management runs as part of the HRIS ecosystem rather than as a standalone tool.',
            'Full traceability. Every create, update, bulk action, archive, approval, and dependency change is written to the activity log with old and new values and the acting user, which gives HR an audit trail for sensitive work such as payroll and compliance.',
            'Less notification noise. Changes to several fields and bulk updates are sent as one combined notification instead of one per change, so assignees and approvers are told what they need to act on without being spammed.',
            'Safe rollout. Access enforcement and approval consumers were released behind Unleash feature flags and fail closed when a decision is missing, so new permission rules could be turned on gradually without exposing data.',
        ],
        gallery: [
            {
                src: getImgPath('/images/portfolio/task-management/list-view.png'),
                alt: 'Task list grouped by project with status summary cards',
                caption: 'List view: tasks grouped by project, with status counters, filters, and an approval-only toggle',
            },
            {
                src: getImgPath('/images/portfolio/task-management/kanban-view.png'),
                alt: 'Kanban board with Not Started, In Progress, Blocked, In Review, and Completed columns',
                caption: 'Kanban view: cursor-paginated columns per status, including Blocked and In Review',
            },
            {
                src: getImgPath('/images/portfolio/task-management/add-task.png'),
                alt: 'Add Task form with priority, reminders, dependency, and recurring rule fields',
                caption: 'Add Task: priority, reminders, dependencies, and recurring rules validated by the backend',
            },
            {
                src: getImgPath('/images/portfolio/task-management/task-detail.png'),
                alt: 'Task detail panel with comments, dependencies, and activity log',
                caption: 'Task detail: overdue tracking, dependencies, comments & mentions, and the activity log',
            },
            {
                src: getImgPath('/images/portfolio/task-management/github-contributors.png'),
                alt: 'GitHub contributors graph for ms-task-management',
                caption: 'ms-task-management contributors: top contributor over the last 3 months',
            },
        ],
        // Example: links: [{ label: 'Live Demo', href: 'https://example.com' }],
        links: [],
        demoAccess: {
            url: 'https://hris.kantorku.id/',
            email: 'risaanurhanipah@gmail.com',
            password: 'productiontest123!',
            note: 'Log in with this test account to try Task Management in KantorKu HRIS.',
        },
    },
    {
        image: getImgPath('/images/portfolio/exit-interview/employee-list.png'),
        alt: 'KantorKu HRIS Exit Interview employee list',
        title: 'Exit Interview — KantorKu HRIS',
        slug: 'exit-interview',
        info: 'Backend Engineer · Golang, KantorKu HRIS',
        Class: 'md:mt-24',
        role: 'Backend Engineer (ms-talent-management)',
        duration: 'Apr 2026 – Sep 2026 · 2 releases · v0.6.0–v0.8.0',
        overview: [
            'Exit Interview in KantorKu HRIS collects structured feedback from resigning employees as part of the offboarding process. Release 1 (Admin Web) gives HR and admins the setup side. Admins build reusable templates through a step-by-step flow, with general questions for every employee and specific questions targeted by employment status, branch, department, or position. Questions can be paragraph, checkbox, multiple choice, or rating, each with required-answer and required-comment settings, and a template can have up to three configurable reminders and an optional reviewer comment. A template is assigned when an employee is marked as resigned, or later from the employee detail page. Duplicate assignments are blocked, and a banner flags active employees who still have no template. Admins can edit, duplicate, and delete templates with safeguards, then track each employee\'s progress, review submitted answers, spot overdue interviews, and leave internal comments.',
            'Release 2 (Employee Web) adds a "My Exit Interview" page to Employee Self-Service. Interviews are split into Ongoing and Finished tabs, each showing the resign date, deadline, and current status. Employees answer all questions on a single page with a visible deadline indicator, inline validation, and a per-question reset. They can save a draft and return to it later, or submit a final response after a confirmation step, because a submitted response can\'t be edited. Submitted interviews move to the Finished tab in read-only mode and are marked Done or Late depending on whether they met the deadline. Together, the two releases give the company a complete, auditable flow for collecting exit feedback without blocking the rest of offboarding.',
        ],
        techStack: [
            { name: 'Go', icon: 'logos:go' },
            { name: 'PostgreSQL', icon: 'logos:postgresql' },
            { name: 'REST API', icon: 'mdi:api' },
            { name: 'Swagger', icon: 'logos:swagger' },
            { name: 'Docker', icon: 'logos:docker-icon' },
            { name: 'Git', icon: 'logos:git-icon' },
        ],
        challenges: [
            'Template snapshots and versioning. Each assigned template is snapshotted so later edits never affect an interview in progress, and editing a template that is in use creates a new version or applies only to future assignments. Four question types each have their own settings, and changing a question\'s type resets the settings that no longer apply.',
            'Targeting specific questions. Specific questions match on employment status, branch, department, and position, using AND logic across dimensions and OR logic within each one. Criteria are evaluated at a fixed point, so a change to an employee\'s data doesn\'t change their questions.',
            'Reminder and deadline scheduling. Up to three reminders are set relative to the last working day or the resignation date, recalculated if either date changes while the interview is In Progress, and frozen once it is Done. The scheduled jobs are idempotent, so no notification is sent twice.',
            'A single status state machine. The two releases described statuses differently, so they were unified into one model (To Do, In Progress, Done, Late) with a deadline-based Late rule.',
            'Integrity under concurrency. A database constraint plus an application check prevent duplicate exit interviews, even when two admins assign at the same moment. Submit is idempotent and locks the response as read-only on the server, and setting a new default template unsets the old one in the same transaction.',
            'Deletion safeguards and audit trail. A template in active use can\'t be deleted, one with submission history is soft-deleted, and every assignment or deletion is recorded in an activity log.',
            'RBAC and privacy. Unit-scoped permissions limit admins to employees in their own units. Reviewer comments are never returned by the employee API, because exit interview answers are sensitive.',
            'Performance and module integration. The Employee List banner count runs on every page load, so it needs indexing or caching. Exit interview data has to stay in sync with the Employee, Offboarding, and notification modules.',
        ],
        contributions: [
            'Employee list and tracking. I built the View per Employee list endpoint with search, filters, and pagination metadata. Status comes from the assessment data rather than hardcoded values, the Ongoing filter covers both To Do and In Progress, and the list can be filtered by template and shows when each interview was submitted. Later I fixed a bug that hid employees whose resignation record had not yet been synced from HRIS. The list, count, and stat queries now start from the assessment, fall back to the assessment\'s creation date when there is no resign date, and read from both the synced tables and their views so a partial sync never drops a row.',
            'Answering flow for employees. I built endpoints to answer a single question and to submit many answers in bulk. Each question type has its own validation: a rating needs exactly one value within its minimum and maximum, and a choice question needs a valid option. Answers are saved in one transaction that moves the interview to In Progress. The interview becomes Finished on final submit, and no answers can be changed after that. Saving a draft skips the required-comment check, which applies only on final submit.',
            'Question and answer detail. I built endpoints that return questions together with their answers, one for the employee and one for the admin. I added the is_answer_required and is_comment_required attributes to questions and question templates. I also removed duplicate question rows by replacing direct joins with DISTINCT ON subqueries.',
            'Reviewer comments. I built the comment endpoint and added comments to the question list response. Later I split comment submission into separate employee and admin routes. The server now decides whether the caller is a reviewer from the route called, not from an isAdmin flag sent by the client. It also enforces required comments per question and returns the saved comments in the response.',
            'Question ordering on assignment. When a template is assigned, its sections and questions are re-sequenced so general questions always come before specific ones while keeping their order within each type. Answers are returned in the template\'s order.',
            'Cancelling a resignation. I built the endpoint that removes an employee\'s exit interview when their resignation is cancelled. Every exit interview assigned to that employee is reset and soft-deleted in a single transaction, and the employee and company IDs are validated first.',
            'Access control. I added an access guard middleware so the exit interview list works for employees and for admins who also have an employee record, which let one endpoint serve both instead of two.',
            'Integration with other modules. I added the exit interview ID and template ID to the employee detail response so the Employee module can link to the assigned interview. I also added a template type filter to the template stats. For the grouped-by-label view, I put the filter in the join condition so labels with no matching templates still show up.',
            'Quality and delivery. I cleaned up legacy code, including some possible security issues, and wrote component tests and Swagger documentation for the new endpoints. I also fixed defects across releases and deployed to dev and staging.',
        ],
        results: [
            'Shipped to production. The Exit Interview backend went out in tagged release v0.6.0 of ms-talent-management (23 June 2026), after the Deploy Exit Interview release on 15 June 2026. Fixes and enhancements followed in v0.7.0 through v0.8.0 (July to September 2026), delivering both Release 1 (Admin Web) and Release 2 (Employee Web).',
            'Consistent contribution over five months. I authored about 130 commits between April and September 2026, across more than 30 merged pull requests. Around 80 of them were on the Exit Interview flow: the employee list, answers, questions, comments, and resignation handling.',
            'Complete employee journey on the backend. The endpoints I built cover the whole employee experience: the Ongoing and Finished lists, question detail with answers, answering one question or many at once, saving a draft, and final submit. Admins can track progress, read answers, and leave reviewer comments.',
            'Business rules enforced by the server. Validation for each question type, required answers and comments, the rule that a submitted interview is read-only, and the To Do → In Progress → Finished status flow are all enforced by the backend. The web app can\'t bypass them.',
            'Better security and privacy. Who counts as a reviewer is now decided by the route called, not by a flag sent from the client, so an employee can\'t submit comments as a reviewer. An access guard limits the list to the right employee or admin.',
            'No hidden employees. Employees whose resignation record hadn\'t synced from HRIS yet no longer disappear from the list, count, and stats. HR can therefore see every employee who has been assigned an exit interview.',
            'Correct and stable data. Duplicate question rows are gone, general and specific questions appear in a consistent order, and cancelling a resignation cleanly removes that employee\'s exit interviews in a single transaction.',
            'Tested and documented. I added component tests for assignment, the employee list, employee detail, stats, and comment submission, and documented every new endpoint in Swagger, so the Frontend and QA teams could integrate and test against a clear contract.',
        ],
        gallery: [
            {
                src: getImgPath('/images/portfolio/exit-interview/employee-list.png'),
                alt: 'Exit Interview View per Employee list with branch, resign date, template, and status',
                caption: 'View per Employee: search, filters, resign date, assigned template, and To Do / Done status',
            },
            {
                src: getImgPath('/images/portfolio/exit-interview/template-information.png'),
                alt: 'Create Exit Template step 1 with reminders, rating scale, and reviewer comment toggle',
                caption: 'Create template, step 1: up to 3 reminders, rating scale, reviewer comments, and default template',
            },
            {
                src: getImgPath('/images/portfolio/exit-interview/general-questions.png'),
                alt: 'Create Exit Template step 2 with sections and a paragraph question',
                caption: 'Step 2, general questions: sections, question types, and required answer / comment settings',
            },
            {
                src: getImgPath('/images/portfolio/exit-interview/specific-questions.png'),
                alt: 'Create Exit Template step 3 with employment status, branch, department, and position criteria',
                caption: 'Step 3, specific questions: targeted by employment status, branch, department, and position',
            },
            {
                src: getImgPath('/images/portfolio/exit-interview/github-contributors.png'),
                alt: 'GitHub contributors graph for ms-talent-management',
                caption: 'ms-talent-management contributors over the last 3 months (Jul – Sep 2026)',
            },
        ],
        links: [],
        demoAccess: {
            url: 'https://hris.kantorku.id/',
            email: 'risaanurhanipah@gmail.com',
            password: 'productiontest123!',
            note: 'Log in with this test account to try Exit Interview in KantorKu HRIS.',
        },
    },
    {
        image: getImgPath('/images/portfolio/personal-finance/main.png'),
        alt: 'MyArtoku personal finance dashboard',
        title: 'myartoku — Personal Finance Assistant',
        slug: 'myartoku-personal-finance',
        info: 'Personal finance app for tracking income, expenses, and everyday spending habits.',
        Class: 'md:mt-0',
        role: 'Founder & Software Engineer',
        duration: 'Personal project · Live',
        overview: [
            'MyArtoku helps people see where their money goes. Users create an account, record everyday income and expenses with categories and notes, and review those records to understand their spending habits.',
            'I built the product end to end, from the Java and Spring Boot API to the responsive Next.js dashboard. Users can search their transaction history, compare income and expenses over time, see spending by category, and import transactions using a template. The API scopes access to financial records to the signed-in account.',
        ],
        techStack: [
            { name: 'Java 21', icon: 'logos:java' },
            { name: 'Spring Boot', icon: 'logos:spring-icon' },
            { name: 'PostgreSQL', icon: 'logos:postgresql' },
            { name: 'Flyway', icon: 'simple-icons:flyway' },
            { name: 'Testcontainers', icon: 'mdi:test-tube' },
            { name: 'Next.js', icon: 'logos:nextjs-icon' },
            { name: 'React', icon: 'logos:react' },
            { name: 'TypeScript', icon: 'logos:typescript-icon' },
            { name: 'Tailwind CSS', icon: 'logos:tailwindcss-icon' },
            { name: 'shadcn/ui', icon: 'simple-icons:shadcnui' },
            { name: 'Recharts', icon: 'mdi:chart-bar' },
            { name: 'Docker', icon: 'logos:docker-icon' },
        ],
        challenges: [
            'Each user\'s data stays private. Every transaction and category belongs to one user, so every query had to be scoped to the logged-in user. A user must never see, edit, or delete someone else\'s data, even by guessing an ID or transaction code.',
            'Reliable financial statistics. The summary cards compare the chosen period with the previous month. The percentage change had to handle a previous month of zero without dividing by zero, round consistently, and never show a negative balance as a negative total. All money is stored and calculated as BigDecimal, never as floating point.',
            'Charts with no gaps. The database only returns days that have transactions, but the chart needs a continuous timeline. Days with no activity had to be filled with zero income and zero expense for both the Monthly and the Weekly view.',
            'Flexible search, filtering, and sorting. The transaction list combines keyword search on name and description, a date filter, a type filter, several sort options, and pagination. All of these had to work together in one query without a separate method for every combination.',
            'Readable, unique transaction codes. Each transaction gets a TRX-yyyyMMdd-NNN code whose number resets every day. The code had to stay unique and be used in URLs in place of the internal database ID.',
            'Tests that don\'t depend on the date. Statistics depend on "today" and "this month", so tests could pass one day and fail the next. The current date had to be controllable in tests, and the tests had to run against a real PostgreSQL database, not an in-memory substitute.',
            'A frontend that stays in sync with the backend. The dashboard makes several requests at once (summary, chart, transaction list). Typing in the search box must not trigger a request on every key press, and a slow earlier response must never overwrite the results of a newer search.',
            'One API contract for both sides. Backend and frontend had to agree on a single response format and query parameters, so the frontend can handle data, errors, and pagination the same way on every page.',
        ],
        contributions: [
            'Planning and design. I designed and built both repositories on my own. I wrote the requirements, the API contract, and the database design before writing code, and kept them in the repository so they guide the work as features are added.',
            'Authentication. I built sign-up and login with BCrypt password hashing and token-based sessions. A custom Spring argument resolver reads the Bearer token and injects the logged-in user into every protected endpoint, so every controller works with the right user without repeating authentication code.',
            'Categories and transactions. I built full CRUD for categories and transactions, with request validation and partial updates using PATCH. Transactions are soft-deleted so history isn\'t lost, and every lookup is scoped to the owner.',
            'Search, filtering, sorting, and pagination. I built the transaction list with JPA Specifications, so keyword search, the date filter, the type filter, sort options, and skip/limit pagination combine into a single query. The response includes pagination metadata for the frontend.',
            'Statistics endpoints. I built /api/transaction/stat for balance, income, expense, and saving totals with month-over-month percentage change, and /api/transaction/statistic for daily income vs expense data with missing days filled in. Sums are calculated in the database with aggregate queries rather than by loading every transaction into memory.',
            'Database and infrastructure. I designed the PostgreSQL schema with indexes on user and category foreign keys, and manage every schema change with versioned Flyway migrations, including seed data for development. PostgreSQL runs through Docker Compose, and there is a Dockerfile for the API. I also configured CORS so the Next.js app can call the API.',
            'Automated tests. I wrote 87 integration tests across authentication, categories, transactions, search, sorting, and statistics. They run against a real PostgreSQL database with Testcontainers, and an injectable Clock fixes "today" so statistics tests give the same result every day.',
            'Frontend dashboard. I built the Next.js dashboard with summary cards, an income vs expense bar chart in Recharts with Monthly and Weekly views, the latest-transactions table, and a paginated transaction page with sortable columns. The sidebar works on both desktop and mobile.',
            'Frontend data layer. I wrote a typed API client and custom hooks (useTransactions, useTransactionStat, useTransactionStatistic). Search input is debounced, and each request can be cancelled with AbortController, so an outdated response can\'t replace newer results. Loading, refetching, and error states are handled separately, so the UI shows skeletons on first load and keeps old data visible while refetching.',
        ],
        results: [
            'Published MyArtoku with a public product site and a web app where users can sign up, record transactions, and review their finances.',
            'A complete REST API. The API has endpoints for authentication, category CRUD, transaction CRUD with soft delete, search, filtering, sorting and pagination, a financial summary, and chart statistics, all using one response format: { data, message, errors, paging }.',
            'Well tested from the start. 87 integration tests run against a real PostgreSQL database with Testcontainers, and the date is fixed in tests, so the results don\'t change from day to day.',
            'Data isolated per user. Every read and write is scoped to the logged-in user on the server, so the frontend can\'t access another user\'s data.',
            'Accurate money figures. BigDecimal arithmetic, safe percentage calculation when the previous month is zero, and zero-filled chart days mean the dashboard numbers are correct and consistent.',
            'A responsive dashboard. Debounced search, cancellable requests, and separate loading states keep the dashboard fast and prevent it from showing outdated results.',
        ],
        gallery: [
            {
                src: getImgPath('/images/portfolio/personal-finance/fiture-detail-1-artoku.webp'),
                alt: 'Add Transaction form on mobile',
                caption: 'Add a transaction with a category, amount, and date.',
            },
            {
                src: getImgPath('/images/portfolio/personal-finance/fiture-detail-2.webp'),
                alt: 'Pie chart of spending by category on mobile',
                caption: 'See how spending is distributed across categories.',
            },
            {
                src: getImgPath('/images/portfolio/personal-finance/fiture-detail-3.webp'),
                alt: 'Monthly income and expense bar chart on mobile',
                caption: 'Compare income and expenses in the monthly summary.',
            },
            {
                src: getImgPath('/images/portfolio/personal-finance/fiture-detail-4.webp'),
                alt: 'Searchable transaction list on mobile',
                caption: 'Search and review recorded transactions.',
            },
            {
                src: getImgPath('/images/portfolio/personal-finance/fiture-detail-5.webp'),
                alt: 'Transaction import instructions on mobile',
                caption: 'Download the template and upload transactions in bulk.',
            },
        ],
        links: [
            { label: 'Visit Website', href: 'https://www.myartoku.com/' },
            { label: 'Backend Repo (API)', href: 'https://github.com/szuryanailham/Personal-Finance-API' },
            { label: 'Frontend Repo (App)', href: 'https://github.com/szuryanailham/Personal-Finance-app' },
        ],
    },
    {
        image: getImgPath('/images/portfolio/ruang-edit/ruang-edit.png'),
        alt: 'Halaman utama Ruang Edit pada perangkat seluler',
        title: 'Ruang Edit — Learning Management System',
        slug: 'ruang-edit',
        info: 'Platform belajar desain grafis serta editing foto dan video. Temukan kelas kreatif sesuai minat dan tingkat kemampuanmu.',
        Class: 'md:mt-0',
        role: 'Full-stack Developer',
        duration: 'Proyek e-learning',
        overview: [
            'Ruang Edit menghubungkan katalog kelas dengan ruang belajar dalam satu aplikasi web. Pengguna dapat mencari kelas berdasarkan judul atau deskripsi, lalu meninjau silabus, persyaratan, tingkat kesulitan, video pratinjau, dan profil mentor sebelum mendaftar.',
            'Setelah mendaftar kelas gratis, peserta dapat membuka kembali kelas melalui Kelas Saya dan mengakses materi video serta PDF. Admin mengelola kelas, kategori, materi, mentor, dan pengguna melalui dashboard.',
        ],
        techStack: [
            { name: 'Laravel 12', icon: 'logos:laravel' },
            { name: 'PHP', icon: 'logos:php' },
            { name: 'Inertia.js', icon: 'simple-icons:inertia' },
            { name: 'React', icon: 'logos:react' },
            { name: 'TypeScript', icon: 'logos:typescript-icon' },
            { name: 'Tailwind CSS', icon: 'logos:tailwindcss-icon' },
            { name: 'MySQL', icon: 'logos:mysql-icon' },
            { name: 'Vite', icon: 'logos:vitejs' },
            { name: 'Docker Compose', icon: 'logos:docker-icon' },
        ],
        challenges: [
            'Menyediakan informasi yang dibutuhkan calon peserta untuk menilai isi kelas, mengenal mentor, dan memilih tingkat kesulitan yang sesuai sebelum mendaftar.',
            'Menghubungkan pendaftaran dengan akses materi agar peserta dapat kembali ke kelas yang sudah diambil dan membuka video atau PDF dari satu tempat.',
        ],
        contributions: [
            'Mengembangkan katalog, detail kelas, pendaftaran kelas gratis, serta halaman Kelas Saya dan halaman belajar dengan Laravel, Inertia.js, React, dan TypeScript. Laravel menangani routing, autentikasi, dan logika aplikasi, sementara Inertia.js meneruskan data halaman ke React.',
            'Menggunakan MySQL untuk menyimpan data kelas, kategori, materi, mentor, pengguna, dan pendaftaran kelas.',
            'Mengimplementasikan dashboard untuk mengelola kelas, kategori, materi, mentor, dan pengguna. Middleware Laravel membatasi akses dashboard berdasarkan peran pengguna.',
        ],
        results: [
            'Peserta dapat menemukan kelas, meninjau detail, mendaftar gratis, dan mengakses materi video serta PDF dalam satu alur.',
            'Admin dapat memperbarui katalog dan materi pembelajaran dari satu dashboard.',
        ],
        links: [
            { label: 'Repositori GitHub', href: 'https://github.com/szuryanailham/BISMILLAH-RUANG_EDIT' },
        ],
    },
]
