<webui-data data-page-title="GitHub Plugin" data-page-subtitle="Issues, pull requests, Actions and releases, beside your code" data-page-description="Set up the GitHub plugin to work with your repository's issues, pull requests, review comments, Actions runs and releases from Task Proxy."></webui-data>

## GitHub inside Task Proxy

<webui-page-segment elevation="10">

The GitHub plugin brings your repository's issues, pull requests, Actions runs and releases into Task Proxy, beside the code they're about. It finds the repository from your project's git remote, so there's nothing to pick, and a project with several GitHub repositories, or a fork and the repository it came from, gets a picker.

<webui-loop-video src="/video/loops/github/issues.mp4" poster="/video/loops/github/issues.webp" alt="My issues, listing open issues with their labels, assignees and milestone"></webui-loop-video>

</webui-page-segment>

## Set it up

<webui-page-segment elevation="10">

1. Open **Tools**, the toolbox at the top right, choose its **Plugins** tab, and install **GitHub**.
2. Create a token on [GitHub's token settings](https://github.com/settings/personal-access-tokens). A fine-grained token needs read and write access to Issues, Pull requests, Actions and Contents for the repositories you use. A classic token needs the `repo` scope, and `notifications` for your GitHub notifications, which a fine-grained token can't read.
3. With your project open, open GitHub's **Settings for This Project** in the same panel, and enter the token.

GitHub is set up one project at a time, so a project only reaches the account it was set up with. The token is saved encrypted on your computer, and only the GitHub plugin can read it.

</webui-page-segment>

## Issues

<webui-page-segment elevation="10">

**My issues** lists the issues assigned to you, and **All issues** every issue in the repository. Filter them by state, labels, assignee, milestone or text, and save the searches you use often.

- **Change them in place:** click an issue's labels, assignees, milestone or state in the list to choose others.
- **Open one beside the list,** with its description, its comments, and a box to add yours. Type **@** and a few letters to mention someone.
- **Create branch** names a branch after the issue, such as `12-fix-the-login`, and switches to it. Change the name first if you need to.
- **Fixes #12** adds that line to your commit message in the Git Controller, so the commit closes the issue.
- **New issue** starts an issue from text you select in **Terminals**, such as the lines of a failed run, as a code block.

<webui-loop-video src="/video/loops/github/issue.mp4" poster="/video/loops/github/issue.webp" alt="An issue opened beside the list, with its comments and the Create branch and Fixes buttons"></webui-loop-video>

</webui-page-segment>

## Pull requests

<webui-page-segment elevation="10">

**Pull requests** lists the open ones, yours, or those waiting for your review, each with its reviewers, its review state, its checks, and whether it can be merged.

Open one to read its description, checks, reviews and commits. **Files changed** shows each file's diff with its review comments beside the lines they're about, where you can reply to them and resolve them. Approve it, request changes, or comment, and merge it with the methods the repository allows. Task Proxy asks before each.

<webui-loop-video src="/video/loops/github/pull.mp4" poster="/video/loops/github/pull.webp" alt="A pull request's files changed, with review comments beside their lines"></webui-loop-video>

**New pull request** opens one from the branch you're on. **Write with AI** drafts its description from the branch's commits and changes with the AI model you chose in Task Proxy's AI settings, for you to change before you create it. From a fork, it opens the pull request in the repository the fork came from.

<webui-loop-video src="/video/loops/github/new-pull.mp4" poster="/video/loops/github/new-pull.webp" alt="A new pull request with its description drafted with AI"></webui-loop-video>

A change across many repositories gets a pull request in each at once from Task Proxy's **Git Across Repos**: its **Pull Requests** tab opens one from the branch checked out in every project chosen, each with that project's own GitHub sign-in, and names any already open rather than opening another.

</webui-page-segment>

## In the Git Controller

<webui-page-segment elevation="10">

The **Git Controller** shows your branch's pull request under the branch, with its checks and review, and the issue the branch is for when its name starts with the issue's number. Open a file's changes, and the pull request's review comments on that file show beside them, ready to answer.

<webui-loop-video src="/video/loops/github/git-controller.mp4" poster="/video/loops/github/git-controller.webp" alt="The Git Controller with the branch's pull request and a file's review comments"></webui-loop-video>

</webui-page-segment>

## Actions

<webui-page-segment elevation="10">

**Actions** lists the workflow runs for each branch and workflow. Open a run to see its jobs and steps, and a job's log, with the steps that failed first and open. Search the log to find a line, and re-run failed jobs or cancel a run from there.

**Run workflow** starts a workflow that can be run by hand, with its inputs as a form: choices as lists, switches for yes or no, and the repository's environments to pick from.

<webui-loop-video src="/video/loops/github/actions.mp4" poster="/video/loops/github/actions.webp" alt="A failed run opened from Actions, its job's log with the failed step first, searched for the failing test"></webui-loop-video>

</webui-page-segment>

## Releases

<webui-page-segment elevation="10">

**Releases** lists the repository's releases. **New release** writes its notes from the pull requests and commits since the last one, as GitHub does, and **Rewrite with AI** turns them into a summary you can change. It's saved as a draft, which you publish with a separate click when you're ready.

</webui-page-segment>

## Notifications

<webui-page-segment elevation="10">

With a classic token, review requests, mentions, assignments and workflow runs in the project's repositories show in Task Proxy's alerts, on the **Alerts** tab of **Tools**. Click one to open what it's about, and close it to mark it read on GitHub.

</webui-page-segment>

## What it can reach

<webui-page-segment elevation="10">

- **Websites:** only `api.github.com`, over HTTPS. A job's log is downloaded from where GitHub sends it, without your token.
- **Settings:** your GitHub token.
- **Git:** reading the project's repositories, their remotes and the current branch, creating a branch when you click **Create branch**, and adding a line to your commit message when you click **Fixes**. It never commits or pushes.
- **AI:** your AI provider, only when you click **Write with AI** or **Rewrite with AI**, and only when AI is turned on for plugins.

The screenshots use a made-up repository called **Beacon**.

</webui-page-segment>
