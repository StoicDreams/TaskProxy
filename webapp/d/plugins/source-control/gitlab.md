<webui-data data-page-title="GitLab Plugin" data-page-subtitle="Issues, merge requests and pipelines, beside your code" data-page-description="Set up the GitLab plugin for your project's issues, merge requests, pipelines and job logs, on gitlab.com or your own GitLab server."></webui-data>

## GitLab inside Task Proxy

<webui-page-segment elevation="10">

The GitLab plugin brings your project's issues, merge requests and pipelines into Task Proxy, beside the code they're about. It works with gitlab.com, or with your own GitLab server. It finds the GitLab project from your project's git remotes, over HTTPS or SSH, so there's nothing to pick.

It adds **Issues**, **New Issue**, **Merge Requests** and **Pipelines** to the menu.

</webui-page-segment>

## Set it up

<webui-page-segment elevation="10">

1. Open **Tools**, the toolbox at the top right, choose its **Plugins** tab, and install **GitLab**.
2. On GitLab, open **Preferences**, then **Access tokens**, and add a personal access token with the **api** scope.
3. With your project open, open GitLab's **Settings for This Project** in the same panel, and enter the token as the **Personal access token**.
4. For your own GitLab, enter its address as the **Server**, such as `gitlab.example.com`. Leave it empty for gitlab.com.

GitLab is set up one project at a time, so a project only reaches the account and server it was set up with. The token is saved encrypted on your computer, only the GitLab plugin can read it, and it's only sent to that server.

</webui-page-segment>

## Issues

<webui-page-segment elevation="10">

**Issues** lists the issues assigned to you, newest change first. Search by words or `#12`, and filter by **Assigned to** (**You** or **Anyone**), **State**, **Labels** and **Milestone**.

Click an issue to open it beside the list, with its description, its pictures, and its comments:

- **Change it in place:** click its **State**, **Labels** or **Milestone** to choose others.
- **Edit** its title and description, and **Save**.
- **Comment**, in markdown.
- **On GitLab** opens it there, for anything else.

**New issue** opens **New Issue**, which asks for a title, a description and labels. When you have a branch checked out, the new issue's description ends with the branch's name, so the issue says which branch it's for.

</webui-page-segment>

## Merge requests

<webui-page-segment elevation="10">

**Merge Requests** lists the open ones, with those waiting on your review first. **Approve** one right from the list, and Task Proxy asks first.

Open one to see its changes file by file, with each discussion thread beside the lines it's about:

- **Reply** to a thread, and **Resolve** or **Unresolve** it.
- **Comment on a line**, of the changed file or the file before, or add a comment to the whole merge request.
- **Merge** it, or, while its pipeline runs, **Merge when the pipeline passes**. **Don't merge when it passes** takes that back. A draft says to mark it ready on GitLab first.
- **Edit** its title and description, and **Draft with AI** writes both from its commits and changes with the AI model you chose in Task Proxy's AI settings. The draft goes in the form for you to check and **Save**, or **Clear the draft**.

A change across many repositories gets a merge request in each at once from Task Proxy's **Git Across Repos**: its **Pull Requests** tab opens one from the branch checked out in every project chosen, each with that project's own GitLab sign-in, and names any already open rather than opening another.

</webui-page-segment>

## In the Git Controller

<webui-page-segment elevation="10">

The **Git Controller** shows your branch's merge request under the branch, with whether it's open, merged or a draft, and how its pipeline went. Click it to open it on GitLab.

</webui-page-segment>

## Pipelines

<webui-page-segment elevation="10">

**Pipelines** lists the project's newest pipelines, with their status, branch, and who started them. **Retry** a failed one from the list.

Open a pipeline to see each job by stage, with its state and how long it took. **Retry the failed jobs** runs them all again, or retry one job on its own. Open a job's log, and **Where it failed** shows the lines that say what went wrong first, above the rest of the log.

</webui-page-segment>

## Commits and time

<webui-page-segment elevation="10">

In the **Git Controller**, **Tickets** beside the commit message lists your open issues. Choose one and `#12` goes in the message, so GitLab links the commit to the issue. Once the commit is pushed with **Sync after commit** on, the issue gets a note with the commit's id, link and message, and closes if you chose **Closed** under **Once pushed, move … to**.

Time from the header's timer is logged as time spent on the issue, in GitLab's own time tracking, with what you say you did as a comment. [Tickets for your commits](/plugins) covers the timer and its entries.

</webui-page-segment>

## What it can reach

<webui-page-segment elevation="10">

- **Websites:** only `gitlab.com`, or the server you name in its **Server** setting, over HTTPS.
- **Settings:** your personal access token, and the server.
- **Git:** reading the project's repositories, their remotes, and the current branch. It never commits or pushes.
- **AI:** your AI provider, only when you click **Draft with AI**, and only when AI is turned on for plugins.

</webui-page-segment>
