<webui-data data-page-title="Plugin Development" data-page-subtitle="Build plugins for Task Proxy, and the spec they follow" data-page-description="Build a Task Proxy plugin: how one runs, what you write, how to set up and try it, and how the spec is versioned and matched."></webui-data>

## Build a plugin

<webui-page-segment elevation="10">

A Task Proxy plugin is a small WebAssembly program with a manifest. It describes its screens as data, which Task Proxy draws with its own components, and it reaches nothing outside its sandbox except through Task Proxy, which checks every request against what the manifest declared.

The plugins Stoic Dreams publishes, and the Rust kit for writing them, are open source in [TaskProxyPlugins](https://github.com/StoicDreams/TaskProxyPlugins). Its `spec` folder holds the same spec as this page.

</webui-page-segment>

<webui-tabs theme="secondary" transition-timing="200" pad="0">
<webui-button slot="tabs" hash="overview">Overview</webui-button>
<webui-page-segment slot="content" style="--theme-color: var(--color-background); --theme-color-offset: var(--color-background-offset);">

### How a plugin runs

- **WebAssembly in a sandbox.** Task Proxy runs plugins with [Extism](https://extism.org), with no WASI and no network or file access of their own. Each call gets a fresh instance, 30 seconds of WebAssembly time, and 64 MB of memory.
- **One way out.** A plugin's only import is `taskproxy_host`, which takes one JSON request, such as reading a variable or sending an HTTPS request, and answers with `{"ok": ...}` or `{"error": "..."}`. Task Proxy refuses anything the manifest doesn't allow.
- **Screens as data.** A plugin returns stacks, tables, forms, sections, and dialogs as JSON. It never sends HTML or script, and markdown is sanitized.
- **Clicks for anything outside.** Creating a branch, opening a website, or copying text are host actions: Task Proxy does them itself, only when the user clicks a button that says so.
- **Set up per project.** A plugin shows only in projects set up for it, with its settings or, for a plugin with none, turned on there. Nothing appears in a project that was not given access, and what a plugin saves in one project is never seen in another.

### What you write

| Piece | What it is |
|:---|:---|
| `plugin.json` | The manifest: the plugin's id, name, version, the spec versions it supports, its permissions, and its pages. |
| `render` | Draws one of the plugin's pages. |
| `action` | Answers a button, link, or form the plugin drew, and returns what happens next. |
| `branch_info` | Optional. A card for the Git Controller about the current branch. |
| `notifications` | Optional. Notifications for Task Proxy's Alerts panel. |
| `file_notes` | Optional, 0.1.4. Notes beside a file's diff in the Git Controller, such as review comments. |
| `open_pull` | Optional, 0.1.5. Opens a pull request from Git Across Repos. |
| `tickets` and the exports beside it | Optional, 0.1.6. Your tickets for the Git Controller's ticket picker, a note on a ticket once its commit is pushed, moving it, and time logged from the header's timer. |

</webui-page-segment>
<webui-button slot="tabs" hash="first-plugin">Your First Plugin</webui-button>
<webui-page-segment slot="content" style="--theme-color: var(--color-background); --theme-color-offset: var(--color-background-offset);">

### Set up

You need Rust with the WebAssembly target, and PowerShell for the build script.

<webui-code language="terminal">
rustup target add wasm32-unknown-unknown
git clone https://github.com/StoicDreams/TaskProxyPlugins
</webui-code>

### Write it

1. Copy `plugins/jira` as a starting point: a `cdylib` crate that depends on `taskproxy-plugin-sdk`, with a `plugin.json`.
2. Give it a new `id` and `name`, and list only the permissions it needs.
3. List the spec versions it supports as `"spec": ["0.1.0"]`, naming the lowest patch it needs, and keep `"apiVersion": 1` beside it for older Task Proxy releases.
4. Implement the SDK's `Plugin` trait, with `render` and `action`, and export it with `export_plugin!(MyPlugin)`.

A minimal manifest:

<webui-code language="json">
{
    "id": "hello",
    "name": "Hello",
    "version": "0.1.0",
    "spec": ["0.1.0"],
    "apiVersion": 1,
    "description": "Says hello from a plugin.",
    "icon": "code",
    "pages": [{ "id": "home", "name": "Hello", "icon": "code" }]
}
</webui-code>

### Try it

1. Build every plugin into `dist/<id>` with `pwsh ./scripts/build.ps1`.
2. In Task Proxy, open **Tools**, choose its **Plugins** tab, then **Install from folder**, and pick `dist/<id>`. A plugin from a folder is marked unsigned.
3. Turn it on for the open project, or enter its settings, and its pages appear in the menu.

</webui-page-segment>
<webui-button slot="tabs" hash="versions">Spec Versions</webui-button>
<webui-page-segment slot="content" style="--theme-color: var(--color-background); --theme-color-offset: var(--color-background-offset);">

### How the spec is versioned

The plugin spec is versioned on its own, apart from Task Proxy and from each plugin, so each can update without waiting on the others. A version is `major.minor.patch`, and each `major.minor`, such as 0.1, is a **line**.

- **Patch (0.1.0 to 0.1.1):** only adds, such as a new host call, node, or optional field. Everything valid before stays valid.
- **Minor (0.1 to 0.2):** a breaking change, such as removing or renaming anything, or changing what something means. The patch resets to 0, and the lines never mix.

### How Task Proxy and a plugin match

- **Task Proxy** lists, for each line it supports, the newest patch it implements.
- **A plugin** lists in its manifest's `spec`, for each line it supports, the lowest patch it needs.
- **They match** on a line both list when Task Proxy's patch is at least the plugin's. Otherwise Task Proxy refuses the plugin and says whether to update Task Proxy or the plugin.
- **The catalog keeps older versions** of a plugin for spec lines its newest version dropped, and Task Proxy installs the newest version it can run.

### Task Proxy releases

| Task Proxy | Spec versions |
|:---|:---|
| Later releases of the native app | 0.1.9 |
| The native app's first release | 0.1.4 |
| 0.1.123 to the last release before the native app | 0.1.3 |
| 0.1.122 | 0.1.2. Checks `spec`, and offers the newest catalog version it can run. |
| 0.1.118 to 0.1.121 | 0.1.0, as `apiVersion: 1`. `spec` is not read. |
| 0.1.115 to 0.1.117 | An early form of 0.1.0, as `apiVersion: 1` |

### Plugins

| Plugin | Versions | Spec versions |
|:---|:---|:---|
| Jira | 0.1.18 and later | As 0.1.3 and later, with issues for commits and time (`tickets`) where Task Proxy supports 0.1.6, and **Start Timer** (`timer.start`) where it supports 0.1.7 |
| Jira | 0.1.3 and later | 0.1.0, with drag and drop in its column editor where Task Proxy supports 0.1.2, and description images, editable View fields, and editable branch names where it supports 0.1.3 |
| Jira | 0.1.0 to 0.1.2 | 0.1.0, as `apiVersion: 1` |
| GitHub | 0.1.0 and later | 0.1.4, with pull requests from Git Across Repos where Task Proxy supports 0.1.5 |
| Azure DevOps | 0.1.0 and later | 0.1.4, with pull requests from Git Across Repos where Task Proxy supports 0.1.5, and work items for commits and time (`tickets`) where it supports 0.1.6 |
| GitLab | 0.1.0 and later | 0.1.7: its **Server** setting, for your own GitLab, is a server variable |
| Task Story | 0.1.0 and later | 0.1.9: the project's items, the user's account, and syncing in the background |
| TeamDynamix | 0.1.0 and later | 0.1.7: its **Server** setting, the organization's own TeamDynamix, is a server variable, with **Start Timer**, tickets for commits and time, and comments for agents |

</webui-page-segment>
<webui-button slot="tabs" hash="guidelines">Guidelines</webui-button>
<webui-page-segment slot="content" style="--theme-color: var(--color-background); --theme-color-offset: var(--color-background-offset);">

### Permissions and settings

- **Ask for the least you need.** Users see every permission before installing. Name exact hosts, and use `*.example.com` only when each user has their own subdomain.
- **Let users name their own server** with a `server` variable (0.1.7), such as a company's own GitLab, rather than asking for a wide host pattern.
- **Prefer a host action to a permission** for anything that changes the user's work, so they see and click it.
- **Declare settings as variables,** and mark credentials `secret`, with `help` that says where to get them. Never ask for a token in a page's own form.
- **Share team data in project files,** under `.taskproxy/plugins/<id>/`, and keep personal data in the plugin's storage.

### Screens

- **Keep section and panel keys stable,** since Task Proxy remembers whether each is open by its key.
- **Confirm what can't be undone,** with a question that names what will happen.
- **Say what happened** with a short message, or redraw the page.
- **Show an empty state** that says why a list is empty and what to do.
- **Write plain text** in a person's words, and errors as sentences, since Task Proxy shows them as they are.
- **Check icon names** against [the icon list](https://cdn.myfi.ws/icons/all.json). An unknown one draws a placeholder.

### Speed and compatibility

- **Each call starts fresh,** so cache what is slow to fetch in storage, with the time from `now`.
- **Page through long lists,** and ask a service only for what the page shows.
- **List the lowest spec patch you need,** so the plugin runs in as many Task Proxy releases as it can.
- **Handle errors from newer host calls,** since releases before 0.1.122 run plugins without checking `spec`.
- **Ignore fields you don't know,** so newer Task Proxy releases can add them.

### Security

- **Treat service data as untrusted.** Don't pass it into markdown or `openUrl` unless that is what it is.
- **Keep secrets out of URLs, messages, notifications, and project files.**
- **Check a page's params,** since anyone can link to a page's address.

</webui-page-segment>
<webui-button slot="tabs" hash="publishing">Testing and Publishing</webui-button>
<webui-page-segment slot="content" style="--theme-color: var(--color-background); --theme-color-offset: var(--color-background-offset);">

### Testing

- **Test natively.** Plugin logic takes a `&dyn Host`, so unit tests pass a fake host with recorded responses, and need no WebAssembly.
- **Test the manifest against the code:** its version, `spec`, and the variables it reads.
- **Try it in Task Proxy** in a project that is not set up, one that is, and one with a wrong or expired credential.
- **Build to WebAssembly in CI,** so a dependency that doesn't build for `wasm32-unknown-unknown` is caught before a release.

### Publishing

- **Plugins in Stoic Dreams' catalog** are built, signed with the Task Proxy update key, and uploaded by TaskProxyPlugins' CI, from source in that repo.
- **Task Proxy checks the signatures** before installing, and that the signed manifest asks for exactly the permissions the catalog shows.
- **Every release raises the plugin's version.** Published versions are never changed or removed.
- **Plugin releases never need a Task Proxy release.**

</webui-page-segment>
</webui-tabs>

## Plugin spec

<webui-page-segment elevation="10">

Each tab is one version of the spec, newest first. A released version's tab is the whole spec as of that version, and a draft's tab lists what it adds to the one before it. Rules marked **MUST** are enforced: Task Proxy refuses a plugin that breaks one. JSON names are camelCase, and both sides ignore fields they don't know.

</webui-page-segment>

<webui-tabs vertical theme="info" transition-timing="200" pad="0">
<webui-button slot="tabs" hash="spec-0-1-9">0.1.9 (Draft)</webui-button>
<webui-page-segment slot="content" style="--theme-color: var(--color-background); --theme-color-offset: var(--color-background-offset);">

### Spec 0.1.9 (Draft)

This patch lets a plugin sync the open project's problems, solutions and tasks with a service, as Task Story's does. It may still change before it is marked released.

### New permissions

| Key | Value | Allows |
|:---|:---|:---|
| `tasks` | `read`, `write`, or both | The `tasksRead` and `tasksWrite` host calls. |
| `account` | Service names, such as `task-story` | The `accountRequest` host call to those services. |

### The project's items: `tasksRead` and `tasksWrite`

**`tasksRead`** answers with the open project's items as they are now:

- **`items`:** each `{"id", "kind", "name", "tags", "fields", "created", "updated", "version", "problem"}`. `kind` is `problem`, `solution`, `task`, or `story`. `tags` holds its status (`status:planned`) and what it belongs to (`problem:slow-start`, made from that problem's name) with the rest. `fields` is its markdown by field name, those with any. `problem` is only a story's: the id of the problem it tells of.
- **`gone`:** the items the user deleted or published in Task Proxy since the plugin last took them in, each `{"id", "kind", "name", "how", "tags", "fields"}`, `how` being `deleted` or `published`. `tags` and `fields` are those a published one had then. They are kept for a plugin from its first `tasksRead` in the project.
- **`unreadable`:** the ids of items whose files can't be read now, as in the middle of a merge.

An item that is in none of the three is only missing: another branch may be checked out. A plugin **MUST NOT** delete anything of the user's for that without asking.

**`tasksWrite`** makes `changes`, in order. Each has an `op`:

| `op` | Fields | Does |
|:---|:---|:---|
| `save` | `id`, `kind`, `name`, `tags`, `fields`, `version?`, `created?`, `updated?` | Saves a problem, solution or task: a new one without `version`. `tags` replaces its tags; `fields` not given stay as they are. A new name moves the tag of the items that belong to it. |
| `delete` | `id`, `version` | Deletes it. What belongs to it goes first. |
| `story` | `problem`, `name`, `tags`, `fields`, `updated?`, `versions` | Keeps a story published elsewhere, in place of the problem with that id, its solutions and their tasks. `versions` has the version read of each. Nothing when the problem's story is here already. |
| `taken` | `ids` | The plugin has taken in that these are gone, so `gone` lists them no longer. |

- **Answer:** a list with one entry for each change: `{"id", "version"}` (`null` once it's gone), `{"id", "changed": true}` when the item isn't the version given any more, or `{"id", "error"}` with why it's refused. One refused doesn't stop the others.
- **Never over a change:** a version that isn't the item's any more is never written over. Read again, and decide again.
- **Links:** every solution belongs to a problem and every task to a solution. A change that would leave one without is refused.
- **Tasks are private:** a task is kept on the user's computer, not in the project's folder. A plugin **MUST NOT** show or send one to anyone but the user.
- **Its project:** both answer for the project the call began in, and are refused once another is open.

### The user's account: `accountRequest`

Sends a request to a service as the user, signed in by Task Proxy. The plugin never sees the sign-in.

- **`service`:** one the manifest's `permissions.account` lists. There is one: `task-story`, for Task Story's sync addresses.
- **`method`, `path`:** one of the service's own addresses, such as `GET` and `sync`. Any other is refused.
- **`query`:** an object of strings. **`body`:** any JSON.
- **Answer:** `{"status", "body"}`, as `http` answers. A response with any status is answered with `ok`, except when the user isn't signed in: that is an error saying where to sign in.

### The `sync` contribution

Task Proxy calls the `sync` export, with `{"asked": boolean}`, in a project set up for the plugin:

- when the project opens
- a few seconds after its items change, but for changes the plugin made itself
- every two minutes while it stays open
- when the user clicks **Sync Now**, or an action of the plugin answers with `"sync": true` (`asked` is true then, so the plugin tries again what was refused before)

It is never called twice at once for a project.

**Result:** how it went, shown at the top of the Tasks page.

| Field | Type | Meaning |
|:---|:---|:---|
| `state` | string | `synced`, `paused` (it will be tried again), `attention` (something needs the user), or `setup` (the user hasn't said yet what to sync with). |
| `text` | string | A short sentence about it. |
| `page`, `params` | string, object | One of the plugin's pages to open about it. Optional. |
| `more` | boolean | There's more to do than one call takes: Task Proxy calls again at once. |

While a plugin's page is shown, it is drawn again after each sync.

An error is shown as `paused`, with its message.

- **Nothing before the user agrees:** a plugin **MUST** answer `setup`, changing nothing on either side, until the user chose what to sync with and saw what it would change.
- **Little when nothing changed:** it is called often, so a plugin **SHOULD** find out with one small request that nothing did.

</webui-page-segment>
<webui-button slot="tabs" hash="spec-0-1-7">0.1.7 (Draft)</webui-button>
<webui-page-segment slot="content" style="--theme-color: var(--color-background); --theme-color-offset: var(--color-background-offset);">

### Spec 0.1.7 (Draft)

Task Proxy's native app supports it, and it may still change before it is marked released. It is everything in 0.1.6, plus a server of the user's own, the header's timer started from a plugin's page, comments on tickets, and logs read from a service.

### Server variables

A variable in `permissions.variables` may say `"server": true`. Its value is the address of a server of the user's own that the plugin may reach as well as its `hosts`, such as a company's own GitLab: a host name (`git.example.com`), or an https address (`https://git.example.com:8443/`).

- **Reached:** `http` to that host, over HTTPS, on the port the value names (443 when none), only while the value is set, in the project the call runs in.
- **Never:** another host, another port, plain HTTP, or an address with a user name or password in it.
- **Optional:** a project is set up for the plugin without it. Left empty, the plugin uses its own `hosts`.
- **Not a secret:** Task Proxy refuses a manifest whose variable is both `server` and `secret`.
- **Earlier releases** ignore `server`, so a plugin that relies on it lists `0.1.7` in `spec`, and handles a refused request on releases that don't support it.

### Time on tickets

| Addition | What it does |
|:---|:---|
| `timer.start` host action | Fields `key` and `title`. Starts the timer in Task Proxy's header on one of the plugin's tickets, as the Git Controller's ticket picker does. Once stopped, its time is logged through `ticket_time`. A timer already going on another ticket keeps its time with the day's entries. Needs the `tickets` contribution. |
| `ticket_time`'s `lowerRemaining` | A boolean, true unless the user turned it off. The plugin **SHOULD** lower the ticket's remaining estimate by the time logged when it's true, and leave it when false. Releases before 0.1.7 don't send it, which a plugin reads as true. |

### Comments on tickets

**`ticket_comment`**, for a plugin contributing `tickets`, adds a comment to a ticket.

- **Input:** `{"key", "text"}`: the ticket's key, and the comment as markdown.
- **When:** only when the user allowed it: one of Task Proxy's agents asking, with the user's approval, or the user letting the agent comment on its own.
- **Text:** the plugin **MUST** add it as text the service shows, never as commands the service acts on, such as GitLab's quick actions.

### Logs from a service

The **`logSources`** contribution lets the Logs page follow and index logs the plugin reads from its service, such as a cloud's log streams, as it does files and servers.

| Export | Input | Result |
|:---|:---|:---|
| `log_sources` | `{}` | A list of `{"id", "name"}`: the logs the signed-in account can read, for the user to choose from. |
| `log_lines` | `{"source", "cursor"}` | `{"lines": [string], "cursor": string}`: the log's new lines since `cursor`, oldest first, and the cursor to ask from next. The first call sends `""`, for the log's recent lines, a few hundred at most. Task Proxy asks every few seconds while the log is followed or indexed. |

A project's sources are read only once the project is trusted.

</webui-page-segment>
<webui-button slot="tabs" hash="spec-0-1-6">0.1.6 (Draft)</webui-button>
<webui-page-segment slot="content" style="--theme-color: var(--color-background); --theme-color-offset: var(--color-background-offset);">

### Spec 0.1.6 (Draft)

Task Proxy's native app supports it, and it may still change before it is marked released. It is everything in 0.1.5, plus commits and time linked to a ticketing plugin's tickets: picked beside the Git Controller's commit message, named in the message the way the service links them, and noted on each ticket once the commit is pushed.

### The `tickets` contribution

`"contributes": ["tickets"]` adds these exports.

| Export | Input | Result |
|:---|:---|:---|
| `tickets` | `{"search", "everyone"}` | Up to 50 `{"key", "title", "url", "reference"}`. |
| `ticket_commit` | `{"key", "repo", "branch", "commit", "message", "url", "moveTo"}` | Anything. It is ignored. |
| `ticket_moves` | `{"key"}` | A list of `{"id", "name"}`. |
| `ticket_time` | `{"key", "seconds", "started", "comment"}` | Anything. It is ignored. |

**`tickets`** lists tickets for the Git Controller's picker:

- **Which:** the user's own open tickets, newest first. `search` is `""` for all of them, and **SHOULD** match a ticket's text and a key typed. With `everyone`, it lists everyone's open tickets matching the search, as a part of a project does.
- **`reference`:** how a commit message names the ticket so the service links the commit, such as `PROJ-12` for Jira or `AB#12` for Azure Boards. Empty means the key. Task Proxy puts it in the commit message where the project's format says, at the start unless the team chose otherwise.

**`ticket_commit`** notes a pushed commit on a ticket:

- **Input:** the ticket's key, the repo's folder relative to the project (`""` for its own), the branch, the commit's id and message, its web address when Task Proxy knows it from the repo's remote (else `null`), and `moveTo`, one of `ticket_moves`' ids, or `null` to leave the ticket where it is.
- **Moving:** with `moveTo`, the plugin **SHOULD** move the ticket after noting the commit, and fail with a sentence when it can't.
- **When:** only after a commit the user made for the ticket was committed and synced, from the open project. A failure is shown beside the commit's result, and the commit stays as it is.

**`ticket_moves`** says where a ticket can be moved now, such as a Jira issue's transitions, named by the status each goes to, or an Azure Boards work item type's other states. Task Proxy asks once the user chose the ticket for a commit. An empty list offers no choice.

**`ticket_time`** logs time spent on a ticket from the timer in Task Proxy's header: the ticket's key, how long in seconds (at least 60), when the work started in milliseconds since the Unix epoch, and what was done, or `""`. Task Proxy sends it only after the user stopped the timer and chose to log it, with the time they confirmed.

</webui-page-segment>
<webui-button slot="tabs" hash="spec-0-1-5">0.1.5 (Draft)</webui-button>
<webui-page-segment slot="content" style="--theme-color: var(--color-background); --theme-color-offset: var(--color-background-offset);">

### Spec 0.1.5 (Draft)

Task Proxy's native app supports it, and it may still change before it is marked released. It is everything in 0.1.4, plus pull requests opened in many projects at once from Git Across Repos, through a git hosting plugin.

### The `pullRequests` contribution

`"contributes": ["pullRequests"]` adds the `open_pull` export, which opens a pull request from a repo's checked-out branch.

| Input field | Type | Meaning |
|:---|:---|:---|
| `repo` | string | The repo's folder relative to the project, `""` for the project's own, as `gitRemotes` names it. |
| `branch` | string | Its checked-out branch: the pull request's head. |
| `base` | string or `null` | The branch to merge into, or `null` for the repository's default. |
| `title` | string | The title, or `""` for the plugin to choose one, such as a single commit's message. |
| `body` | string | The description, in markdown, or `""`. |
| `draft` | boolean | Open it as a draft, where the service has drafts. |

| Result field | Type | Meaning |
|:---|:---|:---|
| `number` | string | Its number, such as `"12"`, or the id the service shows. |
| `title` | string | Its title. |
| `url` | string | Its web address, which Task Proxy offers to open in the browser. |
| `existing` | boolean | One was already open for the branch, and is answered rather than opening another. |

- **Its project:** Task Proxy calls it in the project the repo belongs to, which need not be the one open. For that call, `gitRemotes`, `currentBranch`, `var`, and project files all answer for that project. A project not set up for the plugin is never sent one.
- **Only from a click:** Task Proxy sends it only after the user chose the projects and confirmed.
- **Failures:** an error **SHOULD** be a sentence the user can act on, such as that the branch isn't pushed yet. Task Proxy shows it in that project's row.

</webui-page-segment>
<webui-button slot="tabs" hash="spec-0-1-4">0.1.4 (Draft)</webui-button>
<webui-page-segment slot="content" style="--theme-color: var(--color-background); --theme-color-offset: var(--color-background-offset);">

### Spec 0.1.4 (Draft)

Task Proxy's native app supports it, and it may still change before it is marked released. It is everything in 0.1.3, plus what the GitHub plugin needs, and a few additions to screens that older releases safely ignore.

An earlier draft of 0.1.4 had a `processes` permission for a Task Manager plugin. The Task Manager is now built into Task Proxy, so that was dropped.

### More `git` permissions

| Value | Allows |
|:---|:---|
| `remotes` | The `gitRemotes` host call. |
| `commitMessage` | The `git.commitMessage` host action. |

### The `gitRemotes` host call

`{"op": "gitRemotes"}` needs `git: remotes` and an open project. It answers with the open project's repos, the project's own first, each:

| Field | Type | Meaning |
|:---|:---|:---|
| `repo` | string | The repo's folder relative to the project, `""` for the project's own. |
| `selected` | boolean | It is the repo selected in the Git Controller, the one `currentBranch` and the `git` host actions use. |
| `branch` | string or `null` | Its checked-out branch. |
| `remotes` | `{"name", "url"}[]` | Its remotes, such as `origin`. Task Proxy removes any user name or password from a URL. |

It tells a plugin which of a service's repositories the project is, without reading the project's files or asking the user.

### The `git.commitMessage` host action

Fields `{"text"}`, needing `git: commitMessage`. Adds `text` as a line at the end of the commit message being written for the selected repo in the Git Controller, unless the message already has that line, such as `Fixes #12`. It never commits.

### The `ai` permission and the `aiWrite` host call

`"ai": ["write"]` allows `{"op": "aiWrite", "instructions", "text"}`, which answers with the text the model wrote. Task Proxy shows it before installing as sending text to the user's AI provider.

- **What it does:** asks the AI model the user chose for plugins to follow `instructions` with `text`, such as describing a pull request from its commits and diff. Task Proxy adds its own context and the user's instructions for plugins.
- **Only when the user turned AI on for plugins** in Task Proxy's AI settings. Otherwise it answers with an error that says where to turn it on.
- **Limits:** the model's own limits apply, and text past them is cut. Time waiting for the model does not count toward the call's 30 seconds.
- **A draft:** a plugin **SHOULD** show what it wrote for the user to change, and never send it on its own.

### HTTP redirects

`redirect: "follow"` on an `http` request follows the redirects of a `GET`, as when a service answers a download with the address it is stored at:

- at most 5, each to an HTTPS address
- the request's headers go only to the host the plugin named, never to the host it is sent on to
- the host it is sent on to need not be in `permissions.hosts`, since the plugin sends it nothing of its own
- the answer is the last response

Without `redirect`, a redirect is answered as it is. Older hosts ignore the field.

### Notes beside a file in the Git Controller

The `gitFileNotes` contribution adds the `file_notes` export, which draws notes about a file beside its diff in the Git Controller, such as a pull request's review comments on it.

| Export | Input | Result |
|:---|:---|:---|
| `file_notes` | `{"repo", "branch", "path"}` | A node, or `null` for nothing to say about the file. |

Task Proxy asks when a file's diff is shown, and again after an action from the notes asks for `refresh`. An action from the notes is sent to `action` with `page` set to `gitFileNotes`, and `pageParams` to the export's input.

### Pages opened from selected text

A page with **`fromText: true`** is offered where the user selects text in Task Proxy, such as a script's output in Terminals, named by the plugin and the page, such as "GitHub: New issue". Choosing it opens the page with the selection as the `text` param, up to 64 KB. Pages are offered only in projects set up for the plugin.

### Screens

| Addition | What it does |
|:---|:---|
| `navigate`'s `side` | Opens the page beside the one the action came from, in a split the user resizes, such as an issue beside the list it was picked from. In a narrow window the side page covers the other, with a button to switch. Task Proxy remembers the side page per project, and marks the table rows that open it. Older hosts open the page in place. |
| `navigate`'s `cover`, and results' `cover` | With `side`, the side page covers the page it came from at any width. A result's own `cover` changes it for the page already beside this one, such as turning a split view off. Send it only to hosts that support 0.1.4. |
| Table rows' `theme` | Tints a row, as for a bug. |
| Tables' `angled` | Leans column titles at 45 degrees, so long titles don't widen a column. |
| `clip`'s `theme` | Colors its text, as for an issue's type. |
| Buttons' `on` | Draws the button as a switch, on or off. Clicking it runs its action, which **SHOULD** switch the state and draw the page again. Give it a `theme` too, for older hosts. |
| Forms' `changed` | Once a field differs from the value it was drawn with, the submit button runs `changed` instead of `submit`, such as Search in place of Refresh. Older hosts always show `submit`. |

</webui-page-segment>
<webui-button slot="tabs" hash="spec-0-1-3">0.1.3</webui-button>
<webui-page-segment slot="content" style="--theme-color: var(--color-background); --theme-color-offset: var(--color-background-offset);">

### Spec 0.1.3

Supported by Task Proxy 0.1.123 and later.

**New in 0.1.3:**

- images in markdown, from data URIs, and HTTP answers as base64 to download them
- markdown's `toggle`, a switch between rendered and raw
- properties' `edit`, an editor shown when the label is clicked
- forms that fill a host action's fields, such as a branch's name

Everything else is as in 0.1.2.

### Package

- **`plugin.json`:** the manifest.
- **`plugin.wasm`:** a WebAssembly module for `wasm32-unknown-unknown`, at most 20 MB, run with Extism with no WASI.
- **Its only import** is `taskproxy_host` in the `extism:host/user` module.

### Manifest

| Field | Type | Rules |
|:---|:---|:---|
| `id` | string | Required. Lowercase letters, digits, and dashes, starting with a letter, at most 64 characters. Never changes. |
| `name` | string | Required. Not blank. |
| `version` | string | Required. The plugin's own version, three numbers. |
| `spec` | string[] | Required. The spec versions it supports, one per line, each the lowest patch it needs, such as `["0.1.0"]`. |
| `apiVersion` | number | `1` while it supports line 0.1, for Task Proxy 0.1.121 and earlier. Without `spec`, it means spec 0.1.0. |
| `description` | string | A sentence or two, shown before installing. |
| `category` | string | A slug, such as `issue-tracking`. |
| `icon` | string | An icon name from [the icon list](https://cdn.myfi.ws/icons/all.json). |
| `permissions` | object | `hosts`, `variables`, and `git`, below. |
| `pages` | object[] | Each `{"id", "name", "icon", "hidden"}`, at `/plugin/<id>/<page>`. A `hidden` page is left out of the menu. |
| `contributes` | string[] | `gitBranchInfo` for a Git Controller card, and `notifications` for the Alerts panel. Unknown values are ignored. |

### Permissions

| Permission | Rules |
|:---|:---|
| `hosts` | Domains for HTTPS requests: `api.example.com` exactly, or `*.example.com` for its subdomains only. A pattern needs at least two labels, so `*` and `*.com` are refused. |
| `variables` | Each `{"key", "label", "secret", "help"}`. Keys are letters, digits, `_`, and `-`, and **MUST NOT** start with `app-` or `session-`. Users enter them per project, and `secret` ones are masked and never shown again. |
| `git` | `currentBranch` to read the current branch, and `createBranch` for the branch host action. |

### Exports

Each takes one JSON value and returns `{"ok": ...}` or `{"error": "..."}`. Errors are shown to the user.

| Export | Input | Result |
|:---|:---|:---|
| `render` | `{"page", "params"}` | A node: the page's content. `params` is the address's query. |
| `action` | `{"page", "pageParams", "action", "params", "form"}` | An action result. |
| `branch_info` | `{"branch"}` | A node, or `null`. With `gitBranchInfo`. |
| `notifications` | `{}` | A list of `{"id", "title", "text", "theme", "time", "links"}`. With `notifications`. Polled every two minutes. |
| `notification_read` | `{"id"}` | Ignored. Called when the user closes a notification. |

### Host calls

A request names its `op`. A request Task Proxy does not understand is answered with an error.

| `op` | Request | Answer |
|:---|:---|:---|
| `var` | `{"key"}` | A declared variable from the project's own variables, then its settings, or `null`. |
| `storeGet` | `{"key"}` | The plugin's saved value, or `null`. |
| `storeSet` | `{"key", "value"}` | Saves it, encrypted. `null` removes it. |
| `projectFileRead` | `{"path"}` | Text under `.taskproxy/plugins/<id>/` in the open project, or `null`. |
| `projectFileWrite` | `{"path", "text"}` | Writes there, at most 1 MB. Paths can't leave that folder. |
| `currentBranch` | `{}` | The branch's name, or `null`. Needs `git: currentBranch`. |
| `now` | `{}` | Milliseconds since the Unix epoch. |
| `http` | `{"request": {"method", "url", "headers", "body", "encoding"}}` | `{"status", "body"}`. HTTPS to declared hosts only, no redirects, at most 10 MB back, and no credentials in the URL. With `encoding: "base64"`, the body is the bytes as base64, for images and other files. New in 0.1.3. |
| `hostInfo` | `{}` | `{"app", "spec", "platform"}`: Task Proxy's version, the spec version it runs the plugin with, and `linux`, `macos`, or `windows`. |

### Action results

Every field is optional, and `{}` changes nothing.

| Field | Effect |
|:---|:---|
| `message` | `{"text", "theme"}`: a short alert. |
| `closeDialog` | Closes the dialog the action came from. |
| `navigate` | `{"page", "params"}`: opens one of the plugin's pages. |
| `dialog` | `{"title", "ui"}`: opens a dialog. |
| `ui` | Replaces the page's content, or the dialog's. |
| `refresh` | Draws the page again. |
| `options` | `[{"value", "label"}]`: choices for a `select` node or a field's `suggest`. |

### Nodes

Every node has a `type`. An unknown type is drawn as a placeholder. Themes are `primary`, `secondary`, `tertiary`, `info`, `success`, `warning`, and `danger`.

| `type` | Fields |
|:---|:---|
| `stack`, `row`, `toolbar` | `children` |
| `heading` | `text`, `level` (1 to 4, default 2) |
| `text` | `text`, `muted`, `strong` |
| `markdown` | `text`, sanitized, `images` (names used as `![alt](name)`, each a `data:image/...;base64,` URI, and the only images shown), and `toggle` (a switch to the raw text). The last two are new in 0.1.3. |
| `badge` | `text`, `theme` |
| `link` | `text`, `action` |
| `button` | `action`, `theme` |
| `properties` | `items`, each `{"label", "value", "edit"}` with nodes as the value and editor. Clicking the label switches to `edit`, new in 0.1.3. |
| `table` | `columns`, titles or `{"label", "action", "sort"}`, and `rows`, each `{"cells", "action"}` |
| `select` | `text`, `theme`, `options` (an action that returns the choices when clicked), `action` (run with the choice as `form.value`) |
| `clip` | `text`, `max` (30), `tip` (100), `action`, `always`, `muted` |
| `section` | `key`, `title`, `subtitle`, `open`, `children`. Remembered open or closed by `key`. |
| `panel` | `key`, `open`, `children`. Shown and hidden by the `toggle` host action. |
| `form` | `fields`, `submit`, `cancel`, `buttons`, `children`, `inline` (new in 0.1.2: fields and buttons in one row) |
| `inputs` | `fields`, more of a form's fields among its `children` |
| `notice` | `text`, `theme` |
| `empty` | `text` |
| `reorder` | `items`, each `{"id", "children"}`, and `action`. New in 0.1.2. |

An **action** is `{"id", "label", "params", "confirm", "confirmForm", "icon", "host"}`. With `confirm`, the user is asked first. As a form's `submit`, a host action takes its fields of the same name from the form, new in 0.1.3, and `confirmForm` is asked in place of `confirm`, with each field's `{name}` replaced by its value as typed, such as `Start Release on {ref}?`, new in 0.1.8.

A **reorder** list shows each item with a drag handle. The user drags items, or moves them with Alt+Up and Alt+Down, and Task Proxy then runs `action` with `form.order`, the ids in their new order. Older hosts show a placeholder, so check `hostInfo` and draw something else for them.

A **field** is `{"name", "label", "kind", "value", "options", "required", "placeholder", "help", "suggest"}`:

- **Kinds:** `text`, `password`, `textarea`, `number`, `select`, `multiselect`, `checkbox`, and `hidden`.
- **Values sent:** checkboxes send booleans, multiselects send lists, and every other kind sends a string.
- **`suggest`:** runs when the user types `@` and a few letters, with them as `query`. The form also sends `<name>.mentions`.

### Host actions

Run by Task Proxy only when the user clicks the button that names them.

| `type` | Fields | Does |
|:---|:---|:---|
| `git.createBranch` | `name` | Creates a branch and switches to it. Needs `git: createBranch`. |
| `openUrl` | `url` | Opens an HTTPS address in the browser. |
| `copy` | `text` | Copies to the clipboard. |
| `openSettings` | | Opens the plugin's settings. |
| `toggle` | `key` | Shows or hides a `panel`. |

### Catalog

- **Each entry** holds the manifest's fields, including `spec`, and the URLs and signatures of both files.
- **`versions`** lists older versions for spec lines the newest one dropped, and Task Proxy installs the newest version it can run.
- **Signatures:** both files are signed with the Task Proxy update key.
- **Refused installs:** Task Proxy refuses a download whose signature, permissions, id, or version doesn't match its entry.

</webui-page-segment>
<webui-button slot="tabs" hash="spec-0-1-2">0.1.2</webui-button>
<webui-page-segment slot="content" style="--theme-color: var(--color-background); --theme-color-offset: var(--color-background-offset);">

### Spec 0.1.2

Supported by Task Proxy 0.1.122 and later.

**New in 0.1.2:**

- the `reorder` node, for items the user drags into order
- forms' `inline`, for fields and buttons in one row

Everything else is as in 0.1.1.

### Package

- **`plugin.json`:** the manifest.
- **`plugin.wasm`:** a WebAssembly module for `wasm32-unknown-unknown`, at most 20 MB, run with Extism with no WASI.
- **Its only import** is `taskproxy_host` in the `extism:host/user` module.

### Manifest

| Field | Type | Rules |
|:---|:---|:---|
| `id` | string | Required. Lowercase letters, digits, and dashes, starting with a letter, at most 64 characters. Never changes. |
| `name` | string | Required. Not blank. |
| `version` | string | Required. The plugin's own version, three numbers. |
| `spec` | string[] | Required. The spec versions it supports, one per line, each the lowest patch it needs, such as `["0.1.0"]`. |
| `apiVersion` | number | `1` while it supports line 0.1, for Task Proxy 0.1.121 and earlier. Without `spec`, it means spec 0.1.0. |
| `description` | string | A sentence or two, shown before installing. |
| `category` | string | A slug, such as `issue-tracking`. |
| `icon` | string | An icon name from [the icon list](https://cdn.myfi.ws/icons/all.json). |
| `permissions` | object | `hosts`, `variables`, and `git`, below. |
| `pages` | object[] | Each `{"id", "name", "icon", "hidden"}`, at `/plugin/<id>/<page>`. A `hidden` page is left out of the menu. |
| `contributes` | string[] | `gitBranchInfo` for a Git Controller card, and `notifications` for the Alerts panel. Unknown values are ignored. |

### Permissions

| Permission | Rules |
|:---|:---|
| `hosts` | Domains for HTTPS requests: `api.example.com` exactly, or `*.example.com` for its subdomains only. A pattern needs at least two labels, so `*` and `*.com` are refused. |
| `variables` | Each `{"key", "label", "secret", "help"}`. Keys are letters, digits, `_`, and `-`, and **MUST NOT** start with `app-` or `session-`. Users enter them per project, and `secret` ones are masked and never shown again. |
| `git` | `currentBranch` to read the current branch, and `createBranch` for the branch host action. |

### Exports

Each takes one JSON value and returns `{"ok": ...}` or `{"error": "..."}`. Errors are shown to the user.

| Export | Input | Result |
|:---|:---|:---|
| `render` | `{"page", "params"}` | A node: the page's content. `params` is the address's query. |
| `action` | `{"page", "pageParams", "action", "params", "form"}` | An action result. |
| `branch_info` | `{"branch"}` | A node, or `null`. With `gitBranchInfo`. |
| `notifications` | `{}` | A list of `{"id", "title", "text", "theme", "time", "links"}`. With `notifications`. Polled every two minutes. |
| `notification_read` | `{"id"}` | Ignored. Called when the user closes a notification. |

### Host calls

A request names its `op`. A request Task Proxy does not understand is answered with an error.

| `op` | Request | Answer |
|:---|:---|:---|
| `var` | `{"key"}` | A declared variable from the project's own variables, then its settings, or `null`. |
| `storeGet` | `{"key"}` | The plugin's saved value, or `null`. |
| `storeSet` | `{"key", "value"}` | Saves it, encrypted. `null` removes it. |
| `projectFileRead` | `{"path"}` | Text under `.taskproxy/plugins/<id>/` in the open project, or `null`. |
| `projectFileWrite` | `{"path", "text"}` | Writes there, at most 1 MB. Paths can't leave that folder. |
| `currentBranch` | `{}` | The branch's name, or `null`. Needs `git: currentBranch`. |
| `now` | `{}` | Milliseconds since the Unix epoch. |
| `http` | `{"request": {"method", "url", "headers", "body"}}` | `{"status", "body"}`. HTTPS to declared hosts only, no redirects, at most 10 MB back, and no credentials in the URL. |
| `hostInfo` | `{}` | `{"app", "spec", "platform"}`: Task Proxy's version, the spec version it runs the plugin with, and `linux`, `macos`, or `windows`. |

### Action results

Every field is optional, and `{}` changes nothing.

| Field | Effect |
|:---|:---|
| `message` | `{"text", "theme"}`: a short alert. |
| `closeDialog` | Closes the dialog the action came from. |
| `navigate` | `{"page", "params"}`: opens one of the plugin's pages. |
| `dialog` | `{"title", "ui"}`: opens a dialog. |
| `ui` | Replaces the page's content, or the dialog's. |
| `refresh` | Draws the page again. |
| `options` | `[{"value", "label"}]`: choices for a `select` node or a field's `suggest`. |

### Nodes

Every node has a `type`. An unknown type is drawn as a placeholder. Themes are `primary`, `secondary`, `tertiary`, `info`, `success`, `warning`, and `danger`.

| `type` | Fields |
|:---|:---|
| `stack`, `row`, `toolbar` | `children` |
| `heading` | `text`, `level` (1 to 4, default 2) |
| `text` | `text`, `muted`, `strong` |
| `markdown` | `text`, sanitized |
| `badge` | `text`, `theme` |
| `link` | `text`, `action` |
| `button` | `action`, `theme` |
| `properties` | `items`, each `{"label", "value"}` with a node as the value |
| `table` | `columns`, titles or `{"label", "action", "sort"}`, and `rows`, each `{"cells", "action"}` |
| `select` | `text`, `theme`, `options` (an action that returns the choices when clicked), `action` (run with the choice as `form.value`) |
| `clip` | `text`, `max` (30), `tip` (100), `action`, `always`, `muted` |
| `section` | `key`, `title`, `subtitle`, `open`, `children`. Remembered open or closed by `key`. |
| `panel` | `key`, `open`, `children`. Shown and hidden by the `toggle` host action. |
| `form` | `fields`, `submit`, `cancel`, `buttons`, `children`, `inline` (new in 0.1.2: fields and buttons in one row) |
| `inputs` | `fields`, more of a form's fields among its `children` |
| `notice` | `text`, `theme` |
| `empty` | `text` |
| `reorder` | `items`, each `{"id", "children"}`, and `action`. New in 0.1.2. |

An **action** is `{"id", "label", "params", "confirm", "icon", "host"}`. With `confirm`, the user is asked first.

A **reorder** list shows each item with a drag handle. The user drags items, or moves them with Alt+Up and Alt+Down, and Task Proxy then runs `action` with `form.order`, the ids in their new order. Older hosts show a placeholder, so check `hostInfo` and draw something else for them.

A **field** is `{"name", "label", "kind", "value", "options", "required", "placeholder", "help", "suggest"}`:

- **Kinds:** `text`, `password`, `textarea`, `number`, `select`, `multiselect`, `checkbox`, and `hidden`.
- **Values sent:** checkboxes send booleans, multiselects send lists, and every other kind sends a string.
- **`suggest`:** runs when the user types `@` and a few letters, with them as `query`. The form also sends `<name>.mentions`.

### Host actions

Run by Task Proxy only when the user clicks the button that names them.

| `type` | Fields | Does |
|:---|:---|:---|
| `git.createBranch` | `name` | Creates a branch and switches to it. Needs `git: createBranch`. |
| `openUrl` | `url` | Opens an HTTPS address in the browser. |
| `copy` | `text` | Copies to the clipboard. |
| `openSettings` | | Opens the plugin's settings. |
| `toggle` | `key` | Shows or hides a `panel`. |

### Catalog

- **Each entry** holds the manifest's fields, including `spec`, and the URLs and signatures of both files.
- **`versions`** lists older versions for spec lines the newest one dropped, and Task Proxy installs the newest version it can run.
- **Signatures:** both files are signed with the Task Proxy update key.
- **Refused installs:** Task Proxy refuses a download whose signature, permissions, id, or version doesn't match its entry.

</webui-page-segment>
<webui-button slot="tabs" hash="spec-0-1-1">0.1.1</webui-button>
<webui-page-segment slot="content" style="--theme-color: var(--color-background); --theme-color-offset: var(--color-background-offset);">

### Spec 0.1.1

Supported by Task Proxy 0.1.122 and later.

**New in 0.1.1:**

- the `hostInfo` host call
- the manifest's `spec` list
- the catalog's `spec` and `versions`

Everything else is as in 0.1.0.

### Package

- **`plugin.json`:** the manifest.
- **`plugin.wasm`:** a WebAssembly module for `wasm32-unknown-unknown`, at most 20 MB, run with Extism with no WASI.
- **Its only import** is `taskproxy_host` in the `extism:host/user` module.

### Manifest

| Field | Type | Rules |
|:---|:---|:---|
| `id` | string | Required. Lowercase letters, digits, and dashes, starting with a letter, at most 64 characters. Never changes. |
| `name` | string | Required. Not blank. |
| `version` | string | Required. The plugin's own version, three numbers. |
| `spec` | string[] | Required. The spec versions it supports, one per line, each the lowest patch it needs, such as `["0.1.0"]`. |
| `apiVersion` | number | `1` while it supports line 0.1, for Task Proxy 0.1.121 and earlier. Without `spec`, it means spec 0.1.0. |
| `description` | string | A sentence or two, shown before installing. |
| `category` | string | A slug, such as `issue-tracking`. |
| `icon` | string | An icon name from [the icon list](https://cdn.myfi.ws/icons/all.json). |
| `permissions` | object | `hosts`, `variables`, and `git`, below. |
| `pages` | object[] | Each `{"id", "name", "icon", "hidden"}`, at `/plugin/<id>/<page>`. A `hidden` page is left out of the menu. |
| `contributes` | string[] | `gitBranchInfo` for a Git Controller card, and `notifications` for the Alerts panel. Unknown values are ignored. |

### Permissions

| Permission | Rules |
|:---|:---|
| `hosts` | Domains for HTTPS requests: `api.example.com` exactly, or `*.example.com` for its subdomains only. A pattern needs at least two labels, so `*` and `*.com` are refused. |
| `variables` | Each `{"key", "label", "secret", "help"}`. Keys are letters, digits, `_`, and `-`, and **MUST NOT** start with `app-` or `session-`. Users enter them per project, and `secret` ones are masked and never shown again. |
| `git` | `currentBranch` to read the current branch, and `createBranch` for the branch host action. |

### Exports

Each takes one JSON value and returns `{"ok": ...}` or `{"error": "..."}`. Errors are shown to the user.

| Export | Input | Result |
|:---|:---|:---|
| `render` | `{"page", "params"}` | A node: the page's content. `params` is the address's query. |
| `action` | `{"page", "pageParams", "action", "params", "form"}` | An action result. |
| `branch_info` | `{"branch"}` | A node, or `null`. With `gitBranchInfo`. |
| `notifications` | `{}` | A list of `{"id", "title", "text", "theme", "time", "links"}`. With `notifications`. Polled every two minutes. |
| `notification_read` | `{"id"}` | Ignored. Called when the user closes a notification. |

### Host calls

A request names its `op`. A request Task Proxy does not understand is answered with an error.

| `op` | Request | Answer |
|:---|:---|:---|
| `var` | `{"key"}` | A declared variable from the project's own variables, then its settings, or `null`. |
| `storeGet` | `{"key"}` | The plugin's saved value, or `null`. |
| `storeSet` | `{"key", "value"}` | Saves it, encrypted. `null` removes it. |
| `projectFileRead` | `{"path"}` | Text under `.taskproxy/plugins/<id>/` in the open project, or `null`. |
| `projectFileWrite` | `{"path", "text"}` | Writes there, at most 1 MB. Paths can't leave that folder. |
| `currentBranch` | `{}` | The branch's name, or `null`. Needs `git: currentBranch`. |
| `now` | `{}` | Milliseconds since the Unix epoch. |
| `http` | `{"request": {"method", "url", "headers", "body"}}` | `{"status", "body"}`. HTTPS to declared hosts only, no redirects, at most 10 MB back, and no credentials in the URL. |
| `hostInfo` | `{}` | `{"app", "spec", "platform"}`: Task Proxy's version, the spec version it runs the plugin with, and `linux`, `macos`, or `windows`. New in 0.1.1. |

### Action results

Every field is optional, and `{}` changes nothing.

| Field | Effect |
|:---|:---|
| `message` | `{"text", "theme"}`: a short alert. |
| `closeDialog` | Closes the dialog the action came from. |
| `navigate` | `{"page", "params"}`: opens one of the plugin's pages. |
| `dialog` | `{"title", "ui"}`: opens a dialog. |
| `ui` | Replaces the page's content, or the dialog's. |
| `refresh` | Draws the page again. |
| `options` | `[{"value", "label"}]`: choices for a `select` node or a field's `suggest`. |

### Nodes

Every node has a `type`. An unknown type is drawn as a placeholder. Themes are `primary`, `secondary`, `tertiary`, `info`, `success`, `warning`, and `danger`.

| `type` | Fields |
|:---|:---|
| `stack`, `row`, `toolbar` | `children` |
| `heading` | `text`, `level` (1 to 4, default 2) |
| `text` | `text`, `muted`, `strong` |
| `markdown` | `text`, sanitized |
| `badge` | `text`, `theme` |
| `link` | `text`, `action` |
| `button` | `action`, `theme` |
| `properties` | `items`, each `{"label", "value"}` with a node as the value |
| `table` | `columns`, titles or `{"label", "action", "sort"}`, and `rows`, each `{"cells", "action"}` |
| `select` | `text`, `theme`, `options` (an action that returns the choices when clicked), `action` (run with the choice as `form.value`) |
| `clip` | `text`, `max` (30), `tip` (100), `action`, `always`, `muted` |
| `section` | `key`, `title`, `subtitle`, `open`, `children`. Remembered open or closed by `key`. |
| `panel` | `key`, `open`, `children`. Shown and hidden by the `toggle` host action. |
| `form` | `fields`, `submit`, `cancel`, `buttons`, `children` |
| `inputs` | `fields`, more of a form's fields among its `children` |
| `notice` | `text`, `theme` |
| `empty` | `text` |

An **action** is `{"id", "label", "params", "confirm", "icon", "host"}`. With `confirm`, the user is asked first.

A **field** is `{"name", "label", "kind", "value", "options", "required", "placeholder", "help", "suggest"}`:

- **Kinds:** `text`, `password`, `textarea`, `number`, `select`, `multiselect`, `checkbox`, and `hidden`.
- **Values sent:** checkboxes send booleans, multiselects send lists, and every other kind sends a string.
- **`suggest`:** runs when the user types `@` and a few letters, with them as `query`. The form also sends `<name>.mentions`.

### Host actions

Run by Task Proxy only when the user clicks the button that names them.

| `type` | Fields | Does |
|:---|:---|:---|
| `git.createBranch` | `name` | Creates a branch and switches to it. Needs `git: createBranch`. |
| `openUrl` | `url` | Opens an HTTPS address in the browser. |
| `copy` | `text` | Copies to the clipboard. |
| `openSettings` | | Opens the plugin's settings. |
| `toggle` | `key` | Shows or hides a `panel`. |

### Catalog

- **Each entry** holds the manifest's fields, including `spec`, and the URLs and signatures of both files.
- **`versions`** lists older versions for spec lines the newest one dropped, and Task Proxy installs the newest version it can run.
- **Signatures:** both files are signed with the Task Proxy update key.
- **Refused installs:** Task Proxy refuses a download whose signature, permissions, id, or version doesn't match its entry.

</webui-page-segment>
<webui-button slot="tabs" hash="spec-0-1-0">0.1.0</webui-button>
<webui-page-segment slot="content" style="--theme-color: var(--color-background); --theme-color-offset: var(--color-background-offset);">

### Spec 0.1.0

The first spec, run by Task Proxy 0.1.118 to 0.1.121 as `apiVersion: 1`, and by later releases.

### Package

- **`plugin.json`:** the manifest.
- **`plugin.wasm`:** a WebAssembly module for `wasm32-unknown-unknown`, at most 20 MB, run with Extism with no WASI.
- **Its only import** is `taskproxy_host` in the `extism:host/user` module.

### Manifest

| Field | Type | Rules |
|:---|:---|:---|
| `id` | string | Required. Lowercase letters, digits, and dashes, starting with a letter, at most 64 characters. Never changes. |
| `name` | string | Required. Not blank. |
| `version` | string | Required. The plugin's own version, three numbers. |
| `apiVersion` | number | Required, and `1`. |
| `description` | string | A sentence or two, shown before installing. |
| `category` | string | A slug, such as `issue-tracking`. |
| `icon` | string | An icon name from [the icon list](https://cdn.myfi.ws/icons/all.json). |
| `permissions` | object | `hosts`, `variables`, and `git`, below. |
| `pages` | object[] | Each `{"id", "name", "icon", "hidden"}`, at `/plugin/<id>/<page>`. A `hidden` page is left out of the menu. |
| `contributes` | string[] | `gitBranchInfo` for a Git Controller card, and `notifications` for the Alerts panel. Unknown values are ignored. |

### Permissions

| Permission | Rules |
|:---|:---|
| `hosts` | Domains for HTTPS requests: `api.example.com` exactly, or `*.example.com` for its subdomains only. A pattern needs at least two labels, so `*` and `*.com` are refused. |
| `variables` | Each `{"key", "label", "secret", "help"}`. Keys are letters, digits, `_`, and `-`, and **MUST NOT** start with `app-` or `session-`. Users enter them per project, and `secret` ones are masked and never shown again. |
| `git` | `currentBranch` to read the current branch, and `createBranch` for the branch host action. |

### Exports

Each takes one JSON value and returns `{"ok": ...}` or `{"error": "..."}`. Errors are shown to the user.

| Export | Input | Result |
|:---|:---|:---|
| `render` | `{"page", "params"}` | A node: the page's content. `params` is the address's query. |
| `action` | `{"page", "pageParams", "action", "params", "form"}` | An action result. |
| `branch_info` | `{"branch"}` | A node, or `null`. With `gitBranchInfo`. |
| `notifications` | `{}` | A list of `{"id", "title", "text", "theme", "time", "links"}`. With `notifications`. Polled every two minutes. |
| `notification_read` | `{"id"}` | Ignored. Called when the user closes a notification. |

### Host calls

A request names its `op`. A request Task Proxy does not understand is answered with an error.

| `op` | Request | Answer |
|:---|:---|:---|
| `var` | `{"key"}` | A declared variable from the project's own variables, then its settings, or `null`. |
| `storeGet` | `{"key"}` | The plugin's saved value, or `null`. |
| `storeSet` | `{"key", "value"}` | Saves it, encrypted. `null` removes it. |
| `projectFileRead` | `{"path"}` | Text under `.taskproxy/plugins/<id>/` in the open project, or `null`. |
| `projectFileWrite` | `{"path", "text"}` | Writes there, at most 1 MB. Paths can't leave that folder. |
| `currentBranch` | `{}` | The branch's name, or `null`. Needs `git: currentBranch`. |
| `now` | `{}` | Milliseconds since the Unix epoch. |
| `http` | `{"request": {"method", "url", "headers", "body"}}` | `{"status", "body"}`. HTTPS to declared hosts only, no redirects, at most 10 MB back, and no credentials in the URL. |

### Action results

Every field is optional, and `{}` changes nothing.

| Field | Effect |
|:---|:---|
| `message` | `{"text", "theme"}`: a short alert. |
| `closeDialog` | Closes the dialog the action came from. |
| `navigate` | `{"page", "params"}`: opens one of the plugin's pages. |
| `dialog` | `{"title", "ui"}`: opens a dialog. |
| `ui` | Replaces the page's content, or the dialog's. |
| `refresh` | Draws the page again. |
| `options` | `[{"value", "label"}]`: choices for a `select` node or a field's `suggest`. |

### Nodes

Every node has a `type`. An unknown type is drawn as a placeholder. Themes are `primary`, `secondary`, `tertiary`, `info`, `success`, `warning`, and `danger`.

| `type` | Fields |
|:---|:---|
| `stack`, `row`, `toolbar` | `children` |
| `heading` | `text`, `level` (1 to 4, default 2) |
| `text` | `text`, `muted`, `strong` |
| `markdown` | `text`, sanitized |
| `badge` | `text`, `theme` |
| `link` | `text`, `action` |
| `button` | `action`, `theme` |
| `properties` | `items`, each `{"label", "value"}` with a node as the value |
| `table` | `columns`, titles or `{"label", "action", "sort"}`, and `rows`, each `{"cells", "action"}` |
| `select` | `text`, `theme`, `options` (an action that returns the choices when clicked), `action` (run with the choice as `form.value`) |
| `clip` | `text`, `max` (30), `tip` (100), `action`, `always`, `muted` |
| `section` | `key`, `title`, `subtitle`, `open`, `children`. Remembered open or closed by `key`. |
| `panel` | `key`, `open`, `children`. Shown and hidden by the `toggle` host action. |
| `form` | `fields`, `submit`, `cancel`, `buttons`, `children` |
| `inputs` | `fields`, more of a form's fields among its `children` |
| `notice` | `text`, `theme` |
| `empty` | `text` |

An **action** is `{"id", "label", "params", "confirm", "icon", "host"}`. With `confirm`, the user is asked first.

A **field** is `{"name", "label", "kind", "value", "options", "required", "placeholder", "help", "suggest"}`:

- **Kinds:** `text`, `password`, `textarea`, `number`, `select`, `multiselect`, `checkbox`, and `hidden`.
- **Values sent:** checkboxes send booleans, multiselects send lists, and every other kind sends a string.
- **`suggest`:** runs when the user types `@` and a few letters, with them as `query`. The form also sends `<name>.mentions`.

### Host actions

Run by Task Proxy only when the user clicks the button that names them.

| `type` | Fields | Does |
|:---|:---|:---|
| `git.createBranch` | `name` | Creates a branch and switches to it. Needs `git: createBranch`. |
| `openUrl` | `url` | Opens an HTTPS address in the browser. |
| `copy` | `text` | Copies to the clipboard. |
| `openSettings` | | Opens the plugin's settings. |
| `toggle` | `key` | Shows or hides a `panel`. |

### Catalog

- **Each entry** holds the manifest's fields, and the URLs and signatures of both files.
- **Signatures:** both files are signed with the Task Proxy update key.
- **Refused installs:** Task Proxy refuses a download whose signature, permissions, id, or version doesn't match its entry.

</webui-page-segment>
</webui-tabs>
