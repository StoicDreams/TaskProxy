<webui-data data-page-title="Work with Branches" data-page-subtitle="Tutorial: about 5 minutes" data-page-description="Start, switch, stash, merge, and clean up git branches in Task Proxy, so you can try ideas without risking your main work."></webui-data>

## Why branches

<webui-page-segment elevation="10">

A branch lets you work on one change without disturbing anyone else. A common pattern is one branch per feature or fix, merged into `main` when it's done.

In the **Git Controller**, open the **Branches** tab. It lists your local branches and the remote ones, such as `origin/main`, with when each was last updated. A star marks the branch you're on.

<webui-loop-video src="/video/loops/git-branches.mp4" poster="/video/loops/git-branches.webp" alt="The Branches tab, listing local and remote branches with Switch, New, Merge, and Delete buttons"></webui-loop-video>

</webui-page-segment>

## Start a new branch

<webui-page-segment elevation="10">

To branch off the branch you're on, click **New Branch** at the right of the Branches title. To start from another branch:

1. Find the branch to start from, usually `main` or `origin/main`, and click **New** on its row.
2. Name the new branch in the dialog, for example `feature/cart-discounts` or `bug/checkout-rounding`, and click **Create**.

Task Proxy checks out the new branch for you. Starting from `origin/main` gives you your team's latest work, if you fetched recently.

Working on a ticket? Choose it from **Tickets** on the Commit tab, or start its timer, and it's linked to the branch you're on. With **Move the timer with the branch** on, switching to another ticket's branch moves the timer to that ticket. See [Review, commit, and sync your changes](/tutorials/commit-and-sync).

</webui-page-segment>

## Switch branches

<webui-page-segment elevation="10">

Click **Switch** on the branch you want.

Task Proxy won't switch if it would overwrite changes you haven't committed. Commit them, or put them aside with a stash first.

</webui-page-segment>

## Put work aside with a stash

<webui-page-segment elevation="10">

Need to switch branches in the middle of something?

1. Click **Stash** at the top of the Git Controller. Your uncommitted changes are saved and your files go back to the last commit.
2. Switch branches, and do what you need to.
3. Switch back, and click **Pop Stash** to bring your changes back.

</webui-page-segment>

## Merge a branch

<webui-page-segment elevation="10">

Click **Merge** on a branch, and confirm, to bring its commits into the branch you're on. For example, to update your feature branch with your team's latest work, switch to the feature branch and merge `origin/main` into it.

If both branches changed the same lines, Task Proxy tells you the merge has conflicts and leaves conflict markers (`<<<<<<<`) in those files. Fix each file, in [Files](/tutorials/files) or your own editor, then commit. Task Proxy won't commit a file that still has conflict markers in it.

</webui-page-segment>

## Clean up

<webui-page-segment elevation="10">

Click **Delete** to remove a branch you no longer need. This removes your local copy only. The branch stays on the remote.

If the branch has commits no other branch has, Task Proxy asks again first, since deleting it would lose them.

Need the same branch in several repositories, such as one feature that touches each website? **Check Out in Each**, in Git Across Repos, checks it out or makes it in every project at once. See [Work across many repositories](/tutorials/git-across-repos).

</webui-page-segment>

## See also

<webui-page-segment elevation="10">

[Task Proxy for teams](/for-teams)

</webui-page-segment>

<webui-flex justify="flex-end">
    <webui-button href="/tutorials/git-across-repos" theme="primary" end-icon="chevrons-right">Continue to Work across many repositories</webui-button>
</webui-flex>
