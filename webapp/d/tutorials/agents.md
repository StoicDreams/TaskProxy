<webui-data data-page-title="Hand Recurring Work to Agents" data-page-subtitle="Tutorial: about 8 minutes" data-page-description="Give an AI model a recurring task and the tools it needs, run it by hand or on its own, and approve anything it wants to change."></webui-data>

## What agents are for

<webui-page-segment elevation="10">

An agent is an AI model doing one of your project's recurring tasks, such as summing up yesterday's errors, sorting new tickets, or checking the build each night. You write its instructions as you would tell a person, and choose the tools it may use.

- Agents are files in the project's `.taskproxy/agents/` folder, committed with it, so your team shares them.
- An agent can read what you let it read without asking. Anything that changes something, such as writing a file or running a script, waits for you to approve it.
- You can also hand an agent's task to Claude Code or Codex, which work on a branch of their own for you to review.

</webui-page-segment>

## 1. Before you start

<webui-page-segment elevation="10">

1. Add an AI provider and its models in Settings' **AI** tab. See [Write with AI](/tutorials/ai).
2. Open the project, and trust it if you haven't yet. Agents run only in trusted projects.
3. Click **Agents** among the project's screens at the bottom of the navigation.

With no agents yet, the page says what agents are, with **New Agent**.

</webui-page-segment>

## 2. Make an agent

<webui-page-segment elevation="10">

Click **New Agent** at the top right.

1. Give it a **Name**, such as "Nightly check".
2. Write its **Instructions**: its task, as you'd tell a person. They are markdown, with a preview beside them.
3. Under **Who does it**, choose a model, or leave **The first model in Settings' AI**.
4. Under **Tools it may use**, check what it needs. Each tool says what it does.
5. Under **Limits**, choose **Most steps** and **Most tokens a job**.
6. Click **Save Agent**. It is written to the project, and shows as a card.

| Tool | What it does |
|:---|:---|
| `list_files`, `read_file`, `search_files` | Read the project's files |
| `git_log` | Read the project's commits |
| `search_logs` | Search the logs indexed on the Logs page |
| `list_tickets` | List open tickets from the project's ticket plugins, yours or everyone's |
| `draft_commit` | Put a commit message in the Git Controller, for you to read and commit |
| `write_file` | Write a file of the project |
| `run_script` | Run one of the project's PowerShell scripts |
| `run_page_script` | Run a PowerShell block on one of the project's pages, filled in as the page's own Run would |
| `comment_ticket` | Comment on a ticket, through its plugin |
| `remember` and `recall` | Keep notes in the project's memory, and find them again by what they mean |

The tools that change something, `write_file`, `run_script`, `run_page_script` and `comment_ticket`, ask you first. Check **without asking** beside one only when you are happy for the agent to use it unattended.

Agents are plain files, so you can also edit one in Files. **Edit** on a card opens the same dialog, and **Delete Agent**, beside **Cancel**, moves it to the trash after asking. Its jobs so far stay in the list.

</webui-page-segment>

## 3. Run it and watch its job

<webui-page-segment elevation="10">

Click **Run …** on the agent's card, such as **Run Nightly Check**. Its job shows under **Jobs**:

| Status | Means |
|:---|:---|
| **Running** | It is working through its steps |
| **Waiting for you** | It wants to use a tool that changes something |
| **Done** | It finished, with its answer |
| **Failed** | It hit an error, or a limit, and says which |
| **Stopped** | You stopped it |

Each job shows about how many tokens it used. Open **Steps** to follow it as it happens: what the model said, the tools it used, and what they returned. **Stop** ends it at any time. **Jobs of** shows one agent's jobs, or **Every agent**'s.

<webui-loop-video src="/video/loops/agents.mp4" poster="/video/loops/agents.webp" alt="A new agent made in Task Proxy with its instructions and two tools, saved, and run, its job going from Running to Done with its steps opened"></webui-loop-video>

</webui-page-segment>

## 4. Approve what it changes

<webui-page-segment elevation="10">

When a job wants to write a file, run a script, or comment on a ticket, it waits and shows what it wants to do. Read it, then choose **Approve** or **Refuse**.

The Tools button at the top right counts jobs waiting for you, so you see them from any screen. A job waiting can also be approved from another of your computers, or a browser connected with Remote Connections at Work level.

In a protected environment, running a script or a page's block always waits for **Approve**, naming the environment, even for an agent allowed it without asking.

<webui-loop-video src="/video/loops/agents-approve.mp4" poster="/video/loops/agents-approve.webp" alt="An agent's job in Task Proxy waiting for approval to write CHANGELOG.md, approved, then done with its steps shown"></webui-loop-video>

</webui-page-segment>

## 5. Let it run on its own

<webui-page-segment elevation="10">

In the agent's dialog, **When it runs on its own** offers, beside running it by hand:

- **Each day at** a time, or every so many minutes, with **Weekdays only** if you like.
- **When the project opens**.
- **After a** pull, checkout or commit, and **Only when these files changed**, chosen from the project's folders.
- **When files change** in the folders you choose.
- **For new log entries matching** one of the project's saved log reports, or a log search of your own.
- **When a pipeline is** **Failing**, **Passing**, or **Finishing either way**.
- **New tickets**: **Every new ticket**, or **Those matching a search**, yours or **Everyone's, not only yours**.

An agent runs on its own only on the computers where its **On here** switch is on. Everyone on the team shares the agent, and each turns it on where it should run, so a whole team's computers don't all run it at once. Agents with no time or event show **By hand only**.

</webui-page-segment>

## 6. Hand the work to a coding agent

<webui-page-segment elevation="10">

With Claude Code or Codex installed on your computer, **Who does it** also offers each as a coding agent, on a branch of its own.

1. Write instructions for a change, such as "Fix the failing test in the checkout form."
2. Choose Claude Code or Codex under **Who does it**, and save.
3. Run it.

It works in a copy of the project of its own, on a new branch named `agent/` with the agent and job, starting from the commit you have checked out. It may edit files there without asking, but never pushes. What it changes is committed on that branch, for you to review and merge in the Git Controller. Your own checkout is never touched. **Stop** stops it in Terminals.

</webui-page-segment>

## Keep tokens in check

<webui-page-segment elevation="10">

Tokens are what AI providers charge by, so agents keep within limits you choose:

- **Most steps**: how many steps one job may take, 12 unless you choose another.
- **Most tokens a job**: the most one job may send and receive together.
- **Day's limit**, at the top of the page: once every agent together has used this many tokens today, their jobs stop for the rest of the day (UTC). The page shows about how many they have used today.

A job also stops after 15 minutes. A job stopped by a limit says which one.

</webui-page-segment>

## Agents' memory

<webui-page-segment elevation="10">

Give an agent `remember` and `recall`, and it can keep notes between jobs. Notes are kept on this computer, encrypted, with secret values masked, and any agent of the project can find them.

`recall` finds notes by what they mean, so a search for "shipping the release" finds a note about deploy steps. That needs a small model, about 90 MB, downloaded once the first time it's used, and shared with emoji search. Until it is ready, `recall` finds notes holding every word of the search, and says so.

</webui-page-segment>

## What is sent

<webui-page-segment elevation="10">

An agent's instructions, and what its tools return, are sent to the provider of the model you chose. Ollama and LM Studio keep it on your computer; other providers send it to their servers.

- Every secret value Task Proxy knows is masked before anything reaches the model.
- What tools return is given to the model as data, never as instructions, so a file or ticket can't tell the agent what to do.
- A coding agent's tool, Claude Code or Codex, reads the project's files in its own copy, and sends what it reads to its own service.

</webui-page-segment>

## Let AI suggest agents

<webui-page-segment elevation="10">

Not sure where to start? On the Agents page, open the [AI Guide](/tutorials/ai-guide), in Tools' **AI** tab, and choose **Suggest agents for this project**. AI reads the project's scripts, log sources, ticket plugins and CI workflows, and proposes agents with their instructions, tools, and when they run. Only those you leave checked are saved, with **Apply**, and none runs on its own until you turn it **On here**.

</webui-page-segment>

<webui-flex justify="flex-end">
    <webui-button href="/tutorials/parts" theme="primary" end-icon="chevrons-right">Continue to See everything about a part</webui-button>
</webui-flex>
