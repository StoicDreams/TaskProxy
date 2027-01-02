<webui-data data-page-title="Task Proxy Plugins" data-page-subtitle="Add the integrations you use, and nothing you don't" data-page-description="What Task Proxy plugins are, how to install one, what a plugin can reach, tickets for your commits, and plugins for issues and source control."></webui-data>

## What plugins are

<webui-page-segment elevation="10">

Plugins connect Task Proxy to the other tools in your day, such as your issue tracker or where your code is hosted. You install only the ones you use, so Task Proxy stays small for everyone else.

Each plugin adds its own pages to Task Proxy's menu, and can add details to tools you already use, such as showing the issue for your current branch in the **Git Controller**, or listing your tickets beside your commit message.

<webui-loop-video src="/video/loops/plugins-drawer.mp4" poster="/video/loops/plugins-drawer.webp" alt="The Plugins panel, with Jira installed and its settings open"></webui-loop-video>

</webui-page-segment>

## Install a plugin

<webui-page-segment elevation="10">

1. Open **Tools**, the toolbox at the top right, and choose its **Plugins** tab, the puzzle piece.
2. Under **Available**, click **Install** on the plugin you want.
3. Read what the plugin will be able to do, and click **Install**.
4. With your project open, open the plugin's **Settings for This Project** in the same panel, and enter what it asks for, such as your Jira site and API token.

Its pages appear in the menu straight away. The [Add a plugin](/tutorials/plugins) tutorial walks through it, including using a plugin in more than one project. **Turn off** hides a plugin without removing it, and **Remove** deletes it along with its settings. When a newer version comes out, its button changes to **Update**, and Task Proxy's own update check lists plugin updates too.

</webui-page-segment>

## What a plugin can reach

<webui-page-segment elevation="10">

Plugins run in a sandbox. Each one lists what it needs, and Task Proxy shows you that list before you install it and refuses anything else:

- **Websites:** only the ones it names, such as `*.atlassian.net` for Jira, and only over HTTPS. A plugin for a service you may run yourself, such as GitLab or TeamDynamix, can also reach the one server you name in its **Server** setting, and nothing else there.
- **Settings:** only its own. They're saved encrypted on your computer, for that plugin alone, so other plugins, project pages, and scripts can't read them.
- **Your projects:** only its own folder, `.taskproxy/plugins/<plugin>`, so a team can share things like Jira Views through git. What it saves for itself is kept apart for each project.
- **Git:** at most reading the current branch and the project's repositories and remotes, creating a branch when you click its button, and adding a line to your commit message when you click its button. A plugin never commits, pushes, or changes your repository on its own.
- **AI:** only for a plugin that asks for it, only once you turn AI on for plugins in Task Proxy's AI settings, and only when you click its button, such as **Write with AI** for a pull request.

Plugins from Task Proxy's catalog are signed by Stoic Dreams, and Task Proxy checks the signature before installing. Opening a project never installs a plugin.

</webui-page-segment>

## Tickets for your commits

<webui-page-segment elevation="10">

A ticket plugin set up in the project lists your open tickets beside the commit message in the **Git Controller**. Click **Tickets**, choose one, and its reference goes in the message, which is how the service links the commit. Once the commit is pushed with **Sync after commit** on, the plugin adds a note to the ticket with the commit's id, link and message, and moves the ticket if you chose where under **Once pushed, move … to**.

Each ticket in the list has a clock that starts a timer in the header. When you stop it, **Log Time** logs the time to the ticket, and **Lower the remaining estimate** takes it off the ticket's estimate where the service keeps one. **Keep for Later** saves it with the day's entries, to send together.

<webui-loop-video src="/video/loops/commit-ticket.mp4" poster="/video/loops/commit-ticket.webp" alt="Choosing a TeamDynamix ticket for a commit, choosing to move it to Resolved once pushed, starting its timer, and committing"></webui-loop-video>

| Plugin | A commit names it as | Once pushed, it can move to | Time is logged as |
|:---|:---|:---|:---|
| Jira | `ATL-142` | Any transition open to you | A worklog on the issue |
| Azure DevOps | `AB#123` | Another state of the work item's type | Completed Work on the work item |
| GitLab | `#12` | **Closed** | Time spent on the issue |
| TeamDynamix | `TDX#48213` | Another of the application's statuses | A comment in the ticket's feed |

What you say was done goes with the time as a comment. The same tickets show in a project's **Parts**, and Task Proxy's agents can read them, and comment on them only when you allow it.

</webui-page-segment>

## Plugins by category

<webui-page-segment elevation="10">

### Issue tracking

</webui-page-segment>

<webui-cards card-width="300">
    <webui-card name="Jira" avatar="ticket" link="/plugins/issue-tracking/jira">
        Your Jira Cloud issues, each one with its parents through Views you design, new issues, a branch for each issue, and issues for your commits and time.
    </webui-card>
    <webui-card name="Task Story" avatar="book-open" link="/plugins/issue-tracking/task-story">
        A project's problems, solutions, and tasks kept in step with Task Story by themselves, with your tasks still private to you.
    </webui-card>
    <webui-card name="TeamDynamix" avatar="life-ring" link="/plugins/issue-tracking/teamdynamix">
        The tickets you're responsible for on your organization's TeamDynamix, with their feed, status and comments, and tickets for your commits and time.
    </webui-card>
</webui-cards>

<webui-page-segment elevation="10">

### Source control

</webui-page-segment>

<webui-cards card-width="300">
    <webui-card name="GitHub" avatar="github" link="/plugins/source-control/github">
        Your repository's issues, pull requests with their review comments beside your changes, Actions runs and logs, and releases.
    </webui-card>
    <webui-card name="GitLab" avatar="code-merge" link="/plugins/source-control/gitlab">
        Issues, merge requests with their threads beside the lines, and pipelines with their failed jobs' logs, on gitlab.com or your own GitLab.
    </webui-card>
    <webui-card name="Azure DevOps" avatar="cloud" link="/plugins/source-control/azure-devops">
        Your Azure Boards work items and sprint board, pull requests, and pipeline runs, with work items for your commits and time.
    </webui-card>
</webui-cards>

## Tell your team

<webui-page-segment elevation="10">

Telling a Slack, Microsoft Teams or Discord channel when commits are pushed or scripts fail is built into Task Proxy, with no plugin to install. See [Team Notifications](/tutorials/team-notifications).

</webui-page-segment>

## Build your own

<webui-page-segment elevation="10">

Plugins are WebAssembly, written in Rust with the [Task Proxy plugin kit](https://github.com/StoicDreams/TaskProxyPlugins), or any language with an [Extism](https://extism.org) plugin kit. Build one, then open the **Plugins** tab of **Tools** in Task Proxy and choose **Install from folder** to try it.

[Plugin Development](/plugins/development) walks through building one, and has the plugin spec for every version.

</webui-page-segment>

<webui-page-segment elevation="10">

### Themes

[Theme packages](/plugins/themes) add themes to the Theme tool, from the Plugins tool's **Themes** tab.

</webui-page-segment>

<webui-cards card-width="300">
    <webui-card name="Arcade" avatar="gamepad" link="/plugins/themes/arcade">
        Arcade themes in neon on black, and Retro themes from phosphor screens, amber terminals and handheld LCDs, with a starfighter for Space and a power-up for Electric.
    </webui-card>
    <webui-card name="Developer Palettes" avatar="code" link="/plugins/themes/developer">
        Six well-loved, open-licensed editor palettes, each in light and dark, credited to their authors.
    </webui-card>
    <webui-card name="Art Movements" avatar="paintbrush" link="/plugins/themes/art">
        Themes drawn from art movements and design styles, from Bauhaus primaries to Vaporwave pastels.
    </webui-card>
    <webui-card name="Seasons & Holidays" avatar="sun" link="/plugins/themes/seasons">
        The four seasons, the harvest, and holidays through the year.
    </webui-card>
    <webui-card name="Workspace" avatar="briefcase" link="/plugins/themes/workspace">
        Paper, chalk and whiteboard themes, added to the Classic category.
    </webui-card>
    <webui-card name="Gems & Metals" avatar="gem" link="/plugins/themes/gems">
        Rich jewel tones and warm metals.
    </webui-card>
    <webui-card name="Biomes" avatar="tree" link="/plugins/themes/biomes">
        Five landscapes, each added to the Organic, Earth, Electric or Ocean category.
    </webui-card>
</webui-cards>
