<webui-data data-page-title="Review, Commit, and Sync Your Changes" data-page-subtitle="Tutorial: about 5 minutes" data-page-description="See what changed, choose what goes into a commit, link a ticket, write the message, and sync with your team, including adding an access token."></webui-data>

## Watch it first

<webui-page-segment elevation="10">

<webui-flex align="center" justify="center">
<video controls playsinline preload="none" poster="/video/git-commit-sync.webp">
    <source src="/video/git-commit-sync.mp4" type="video/mp4">
    Your browser can't play this video. The steps below cover the same thing.
</video>
</webui-flex>

</webui-page-segment>

## Before you start

<webui-page-segment elevation="10">

- Add your project to Task Proxy. See [Set up Task Proxy and your first project](/tutorials/first-project).
- To pull and push, Task Proxy needs a personal access token from your git host, such as GitHub. See step 6.

Open the **Git Controller** from its icon, the git logo, at the bottom of the left navigation.

</webui-page-segment>

## 1. See what changed

<webui-page-segment elevation="10">

The top of the Git Controller shows where you are: the remote, the branch you're tracking, and how many commits you are ahead of or behind it. Below that, **Files to Commit** and **Lines Changed** add up what your next commit holds.

Every changed file is listed on the left, marked **Add**, **Modify**, or **Delete**, with its size after its folder, and how much it grew or shrank since the last commit, so a file that suddenly got large stands out. Click a file to see its changes on the right, with the old version beside the new one. Use the up and down arrow keys to move through the list. Check **Show Full File** to see the whole file rather than only the changed parts, and click **Open in Files** to edit it in [Files](/tutorials/files).

To see what a pull would bring in before you pull, open the **History** tab. **Incoming** lists those commits, and **History** the ones already on your branch. Choose a commit, then a file, to compare it before and after that commit.

Lots of files? Type part of a path in **Filter files** to narrow the list.

A project with more than one repository has a **Repo** dropdown to choose between them. Each repo in it shows its changed files, the commits it is behind and ahead, and the result of CI for its last push, which keeps updating while a run is going. CI results come from GitHub Actions, GitLab CI/CD, and Azure Pipelines. **Refresh**, at the right of that row, reads the changes again.

<webui-loop-video src="/video/loops/git-repos.mp4" poster="/video/loops/git-repos.webp" alt="The Git Controller's Repo dropdown, with each repo's CI result, changed files, and commits behind and ahead"></webui-loop-video>

For markdown, HTML, SVG, and Web UI icon files, **Raw** and **Preview** above the changes switch between the changes as written and the file drawn as it will look. The preview runs nothing from the file.

<webui-loop-video src="/video/loops/git-changes.mp4" poster="/video/loops/git-changes.webp" alt="The Git Controller showing four changed files, and the changes to cart.js side by side"></webui-loop-video>

<webui-loop-video src="/video/loops/git-file-preview.mp4" poster="/video/loops/git-file-preview.webp" alt="README.md chosen in the Git Controller, then shown drawn with Preview"></webui-loop-video>

</webui-page-segment>

## 2. Choose what goes in the commit

<webui-page-segment elevation="10">

Each file starts as **Include**. Change it to:

- **Exclude** to leave it out of this commit only.
- **Ignore** to leave it out of every commit until you include it again. This suits local settings files you change but never commit.

**Toggle All** includes or excludes every file in the list, and leaves ignored files alone.

To throw away your changes to one file, click **Revert** at the end of its row, or **Delete** for a new file. Both ask first. **Revert All** at the top throws away every uncommitted change, so use it with care. It keeps the files you always leave out of commits, and any other repositories inside this one.

To change what git leaves out for good, open the **Ignore** tab. It edits the repository's `.gitignore` files, makes a new one with **New .gitignore**, and **Check a path** tells you whether git ignores a file or folder.

</webui-page-segment>

## 3. Write a message and commit

<webui-page-segment elevation="10">

Type a **Commit Message** and click **Commit**.

With AI set up, **Write with AI** under the message drafts it from the files you included, and a **Review** tab beside **Commit** reviews your changes before you commit them. See [Write with AI](/tutorials/ai).

To check your work first, choose a script under **Run Before Commit**, such as your tests. It runs in **Terminals** each time you commit, and the commit goes ahead only if the script succeeds.

Task Proxy remembers the message for each project and repository until the commit succeeds. You can switch projects, or close the app, without losing what you wrote.

While a commit runs, its buttons show what it is doing: **Processing Commit**, or **Running** and the script's name, with **Cancel**, while a script you chose under **Run Before Commit** runs first. Cancelling the script, or stopping it in the Terminals panel, commits nothing.

Turn on **Queue** to line commits up instead of starting them at once. Each queued commit keeps its message, files, and settings, and they run one at a time, in the order you queued them, which also keeps your computer from building several projects at once. You can queue commits in several projects: each one's script runs in its own project when its turn comes, whichever project is open then. A repository with a commit waiting shows **Currently Queued**, and **Cancel Queue** takes it back out. The **Queue** tab lists everything queued or running in every project, and how the latest commits went.

<webui-loop-video src="/video/loops/git-commit-ready.mp4" poster="/video/loops/git-commit-ready.webp" alt="A commit message typed in, with nav.json excluded, so Files to Commit shows 3 of 4"></webui-loop-video>

</webui-page-segment>

## 4. Link a ticket and time your work

<webui-page-segment elevation="10">

With a ticket plugin set up in the project, such as Jira, GitHub, GitLab, Azure DevOps, or TeamDynamix, **Tickets** beside the commit message lists your open tickets, with a search.

1. Click **Tickets** and choose the ticket you worked on. Its key goes into the message, which is how the service links the commit, and shows as a chip beside **Tickets**. The chip's remove button leaves it out again.
2. When the plugin can move the ticket on, such as a Jira transition, choose where it goes under **Once pushed, move … to**. **Leave It** keeps it where it is.
3. Commit with **Sync after commit** on. Once the commit is pushed, the ticket gets a note with the commit's id, link, and message.

By default the key goes at the start of the message. If your team writes it elsewhere, set **Name tickets** to **At the End** of the first line, a **Trailer Line** such as `Refs: PROJ-12`, or a **Template** such as `[{ref}] {message}`, and click **Save Format**. It's saved in the project's `.taskproxy/tickets.json`, so the whole team commits the same way.

<webui-loop-video src="/video/loops/commit-ticket.mp4" poster="/video/loops/commit-ticket.webp" alt="A commit message typed, a TeamDynamix ticket chosen from Tickets, set to move to Resolved once pushed, its timer started, and the commit made and synced"></webui-loop-video>

**Track your time** on a ticket with the clock beside it in the list. The timer shows in the header with the ticket's key: click it to pause or go on.

- Its stop button asks for the minutes and what was done. **Log Time** logs it to the ticket, **Keep for Later** keeps it with the day's entries, **Discard** drops it, and **Keep Timing** goes back. **Lower the remaining estimate** takes the time off the ticket's estimate.
- **Entries** in the header lists the time kept for later, to edit, remove, or send together. It also shows this week's time per ticket and day, with **Copy the Week** for your timesheet.
- Away from the computer for 10 minutes, the timer pauses from when you left, and asks when you're back whether to **Count It** or **Leave It Out**.
- A ticket you choose or time is linked to the branch you're on. With **Move the timer with the branch** on, checking out another ticket's branch moves the timer to that ticket.

To set up a ticket plugin, see [Add a plugin](/tutorials/plugins).

</webui-page-segment>

## 5. Sync with your team

<webui-page-segment elevation="10">

**Sync** pulls your teammates' commits, then pushes yours. Turn on **Sync after commit** to do this every time you commit.

The other buttons give you finer control:

| Button | What it does |
|:---|:---|
| **Fetch** | Checks the remote for new commits without changing your files |
| **Pull** | Brings in remote commits. It stops rather than overwrite work you haven't committed |
| **Push** | Sends your commits to the remote |
| **Force Pull** | Replaces your branch with the remote one, throwing away your local commits and changes |

</webui-page-segment>

## 6. Add your access token

<webui-page-segment elevation="10">

Pull and push need a personal access token. Task Proxy asks for one the first time it needs it, or you can set it in advance on the **Auth** tab:


1. Paste the token and click **Save Token**.
2. Under **Scope**, choose **Project Level** to use it for this project only, or **Global Level** for every project.
3. If your repository isn't on GitHub, set **Server** to the server the token is for, such as `gitlab.example.com`.

The token is encrypted and stays on your computer. It's only ever sent to the server it's for, over https, and it's never shown to pages or page scripts. **Delete Token** removes it.

When another of your projects has a token that works for this repository too, choose that project under **Use another project's token**, then **Use Its Token**, instead of making a new one. A plugin's token, such as the GitHub plugin's, is separate: pull and push don't use it.

<webui-loop-video src="/video/loops/git-auth.mp4" poster="/video/loops/git-auth.webp" alt="The Auth tab of the Git Controller, for entering a personal access token at project or global level"></webui-loop-video>

</webui-page-segment>

## Shrink a repository that grew too large

<webui-page-segment elevation="10">

A large file committed once stays in a repository's history, even after it's deleted. The **Maintenance** tab lists every file in the history, largest first, with how many versions it has, their size together, and whether it was deleted since.

| Button | What it does |
|:---|:---|
| **Remove from History** | Takes the files you tick out of every commit of every local branch and tag, as if they were never added. They stay on disk, untracked, so add them to `.gitignore` |
| **Start History Again** | Makes the branch you're on a single commit holding its files as they are now |
| **Compact Repository** | Lets go of what no branch or tag refers to any more, so the folder shrinks. It needs git installed |
| **Force Push** | Sends every local branch and tag over origin's |

Each one asks first, and needs every change committed. These rewrite history: after a **Force Push**, everyone else working on the repository must clone it again, or reset to it. Until you compact, what each branch was is noted in `.git/taskproxy-rewrite.log`, so it can be put back.

<webui-loop-video src="/video/loops/git-maintenance.mp4" poster="/video/loops/git-maintenance.webp" alt="The Git Controller's Maintenance tab listing a large deleted video in the history, ticked, with Remove from History asking before it rewrites anything"></webui-loop-video>

</webui-page-segment>

## Do it in many repositories at once

<webui-page-segment elevation="10">

**Git Across Repos**, at the right of the Git Controller's title, pulls, pushes, checks out a branch, commits, opens pull requests, or runs a script in many of your projects at once. See [Work across many repositories](/tutorials/git-across-repos).

**Open in GitKraken** and **Open in VS Code** beside it open the repository or the project there, when they're installed.

</webui-page-segment>

## See also

<webui-page-segment elevation="10">

[Task Proxy for everyone who uses git](/for-git-users)

</webui-page-segment>

<webui-flex justify="flex-end">
    <webui-button href="/tutorials/branches" theme="primary" end-icon="chevrons-right">Continue to Work with branches</webui-button>
</webui-flex>
