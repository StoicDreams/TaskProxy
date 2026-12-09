<webui-data data-page-title="Azure DevOps Plugin" data-page-subtitle="Work items, the sprint board, pull requests and pipelines" data-page-description="Set up the Azure DevOps plugin for your Azure Boards work items, sprint board, pull requests and pipeline runs, and link commits to work items."></webui-data>

## Azure DevOps inside Task Proxy

<webui-page-segment elevation="10">

The Azure DevOps plugin brings your Azure Boards work items, your team's sprint board, and the project's pull requests and pipeline runs into Task Proxy, beside your code. It finds the organization, project and repository from your project's git remotes on `dev.azure.com` or `visualstudio.com`, over HTTPS or SSH, so there's nothing to pick.

It adds **My Work Items**, **Sprint Board**, **Pull Requests** and **Pipelines** to the menu.

</webui-page-segment>

## Set it up

<webui-page-segment elevation="10">

1. Open **Tools**, the toolbox at the top right, choose its **Plugins** tab, and install **Azure DevOps**.
2. In Azure DevOps, open **User settings**, then **Personal access tokens**, and create one with **Work Items** (Read & write), **Code** (Read & write), **Build** (Read) and **Project and Team** (Read).
3. With your project open, open Azure DevOps' **Settings for This Project** in the same panel, and enter the token as the **Personal access token**.

Azure DevOps is set up one project at a time, so a project only reaches the account it was set up with. The token is saved encrypted on your computer, and only the Azure DevOps plugin can read it.

</webui-page-segment>

## My Work Items

<webui-page-segment elevation="10">

**My Work Items** lists the open work items assigned to you in the project, with their type and state. Click a state to move the work item to another of its type's states, right in the list.

Click a work item to open it beside the list:

- **State** and **Assigned To** change in place. Choose someone from the team, or **Unassigned**.
- **Original Estimate**, **Remaining Work** and **Completed Work**, in hours, and its size as the project's process names it (**Story Points**, **Effort**, or **Size**): click one to change it.
- **Open in Azure DevOps**, for anything else.

</webui-page-segment>

## Sprint Board

<webui-page-segment elevation="10">

**Sprint Board** shows your team's current sprint, with its dates, as a column for each kind of state: **Proposed**, **In Progress**, **Resolved** when the project's process has it, and **Completed**. Each card shows its work item's type, title, who has it, and the work left.

- **Move a card** by clicking its state and choosing another column, which sets the work item to its type's state there.
- **Just mine** shows only the cards assigned to you, and Task Proxy remembers it for the project.
- Click a card's title to open its work item beside the board.

</webui-page-segment>

## Pull requests and pipelines

<webui-page-segment elevation="10">

**Pull Requests** lists the project's active pull requests, with their branch, who opened them, and each reviewer's vote. Drafts are shaded, and a pull request's number opens it in Azure DevOps.

**Pipelines** lists the project's 25 newest runs, with how each went, its pipeline, its run number, and its branch. Failed runs are marked, and a run's number opens it in Azure DevOps.

The **Git Controller** shows your branch's newest pull request under the branch, with whether it's active, a draft, completed or abandoned, and its reviewers.

A change across many repositories gets a pull request in each at once from Task Proxy's **Git Across Repos**: its **Pull Requests** tab opens one from the branch checked out in every project chosen, each with that project's own Azure DevOps sign-in, and names any already open rather than opening another.

</webui-page-segment>

## Commits and time

<webui-page-segment elevation="10">

In the **Git Controller**, **Tickets** beside the commit message lists your open work items. Choose one and `AB#123` goes in the message, which is how Azure Boards links a commit to a work item. Once the commit is pushed with **Sync after commit** on, the work item gets a comment with the commit's id, link, branch and message, and moves to the state you chose under **Once pushed, move … to**.

Time from the header's timer is added to the work item's **Completed Work**, and **Lower the remaining estimate** takes it off **Remaining Work**. What you say you did is added as a comment, such as "1h 30m spent: fixed the login". [Tickets for your commits](/plugins) covers the timer and its entries.

</webui-page-segment>

## What it can reach

<webui-page-segment elevation="10">

- **Websites:** only `dev.azure.com` and `*.visualstudio.com`, over HTTPS.
- **Settings:** your personal access token.
- **Git:** reading the project's repositories, their remotes, and the current branch. It never commits or pushes.

</webui-page-segment>
