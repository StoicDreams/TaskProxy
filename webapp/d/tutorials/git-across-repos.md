<webui-data data-page-title="Work Across Many Repositories" data-page-subtitle="Tutorial: about 5 minutes" data-page-description="Pull, push, branch, commit, open pull requests, and run scripts in many of your projects at once with Git Across Repos."></webui-data>

## What Git Across Repos is for

<webui-page-segment elevation="10">

Some changes reach every repository you have: a shared header on each website, a version bump in every service, a dependency update across the board. **Git Across Repos** does the same git step, or runs the same script, in many of your projects at once, and shows how each one went.

Open it with **Git Across Repos** at the right of the Git Controller's title, or beside your projects on Settings' **Projects** tab.

<webui-loop-video src="/video/loops/git-across-repos.mp4" poster="/video/loops/git-across-repos.webp" alt="Git Across Repos checking out feature/shared-header in each project, reviewing and committing the change in all of them, then opening a pull request in each"></webui-loop-video>

</webui-page-segment>

## 1. Choose the projects

<webui-page-segment elevation="10">

Choose which projects to work on:

| Choice | Works on |
|:---|:---|
| **All projects** | Every project you've added to Task Proxy |
| **A group** | A group you saved, such as Websites or Services |
| **Picked** | The projects you tick under **Choose Projects** |

To save a group, choose **A group**, click **New Group**, name it, and click **Make Group**. Then click **Choose Projects**, tick the ones it holds, and click **Done Choosing**. **Edit Group** renames a group or deletes it. Deleting a group never removes its projects.

Each project is worked on in the repository its Git Controller has chosen, or its first one.

</webui-page-segment>

## 2. Read the table

<webui-page-segment elevation="10">

A row for each project shows its **Repo**, **Branch**, **Changes**, the commits it is **Ahead** and **Behind**, its **CI** result (**Passed**, **Failed**, or **Running**), and the **Result** of the last step you ran. Each is filled in as it's read, and a column's heading sorts by it.

Click a row to read its whole result, with **Open in Git Controller** to go to that project, and **New Pull Request** or **Open Pull Request** when a git hosting plugin is set up there.

</webui-page-segment>

## 3. Pick a step

<webui-page-segment elevation="10">

The tabs above the table each do one job in every project chosen:

| Tab | What it does |
|:---|:---|
| **Status** | **Fetch All** fetches every project's remotes, and **Refresh** reads each project's status again. Ahead and behind compare with the last fetch |
| **Pull & Push** | **Pull All** pulls each project's branch, and **Push All** pushes it, each with that project's own access token |
| **Branch** | Choose a branch the projects have, or type a new one, then **Check Out in Each**. Each project checks out its own branch of that name, or origin's, or makes a new one. Work you haven't committed is never overwritten: that project says so in its row instead |
| **Commit** | Write the message, then **Review Changes** to list each project's changes. Untick a project or a file to leave it out, and click **Diff** to see what changed. **Commit in N Projects** commits them |
| **Pull Requests** | Type a **Title** and **Description**, or leave the title blank for each to use its own. **Merge into** is each repository's default branch when blank, and **Open as drafts** opens them as drafts. Click **Open N Pull Requests**, then **Open Them** |
| **Scripts** | Choose a **Project script**, such as `PowerShell/Build.ps1`, or type a **Command**, such as `dotnet build`, then **Run in Each** |

A few things to know:

- Commits go through each project's commit queue, the same as in the Git Controller, so each one's **Run Before Commit** script runs first, in projects you trust.
- Pull requests need a git hosting plugin that opens them, such as GitHub's, set up in each project. Push the branches first. A branch that already has one open is named in its row instead of getting a second.
- Scripts run in a terminal of each project's own, so each one's output stays apart in **Terminals**. Projects you haven't trusted say so instead of running.

</webui-page-segment>

## 4. Watch it run

<webui-page-segment elevation="10">

Four projects run at once, and the rest wait their turn. A bar shows how many are done. A failure in one project stops none of the others, and each one's result shows in its row as it ends.

**Cancel** stops the projects still waiting, and the scripts and commits running. A pull, push, or checkout already under way finishes.

When a project's environment is marked protected, its script or Run Before Commit asks before it runs.

</webui-page-segment>

<webui-flex justify="flex-end">
    <webui-button href="/tutorials/run-scripts" theme="primary" end-icon="chevrons-right">Continue to Run scripts and answer their prompts</webui-button>
</webui-flex>
