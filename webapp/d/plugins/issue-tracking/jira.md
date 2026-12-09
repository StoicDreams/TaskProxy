<webui-data data-page-title="Jira Plugin" data-page-subtitle="Jira Cloud, without the wait" data-page-description="Set up the Jira Cloud plugin to see your issues, change them in place, handle comments, link commits, and log your time."></webui-data>

## Jira inside Task Proxy

<webui-page-segment elevation="10">

The Jira plugin brings the parts of Jira you use every day into Task Proxy: your issues and your team's, which you can change right in the list, each issue together with the story and epic above it, new issues, a branch for each issue, and issues for your commits and the time you spend. It talks to Jira Cloud (`your-team.atlassian.net`) directly, so pages open quickly and show only what you asked for.

<webui-loop-video src="/video/loops/jira/my-issues.mp4" poster="/video/loops/jira/my-issues.webp" alt="My Issues, listing issues with their status, priority, sprint, and story points"></webui-loop-video>

</webui-page-segment>

## Set it up

<webui-page-segment elevation="10">

1. Open **Tools**, the toolbox at the top right, choose its **Plugins** tab, and install **Jira**.
2. Create an API token on [Atlassian's API tokens page](https://id.atlassian.com/manage-profile/security/api-tokens).
3. With your project open, open Jira's **Settings for This Project** in the same panel, and enter your Jira site, such as `https://your-team.atlassian.net`, the email you sign in with, and the token.

Jira is set up one project at a time, so each project only reaches the Jira account it was set up with, and Jira's pages only show in projects that have one. A project you have not set up shows no Jira menu at all. To add Jira to another project, open it, then open Jira's **Settings for This Project** in the plugins panel, and use the settings you already entered or new ones for that project, such as a client's Jira. The token is saved encrypted on your computer, and only the Jira plugin can read it.

</webui-page-segment>

## My Issues and All Issues

<webui-page-segment elevation="10">

**My Issues** starts with your open issues, newest change first, and **All Issues** with everyone's, so you can see your team's work and filter it by who it is assigned to.

A subtask you have finished stays in My Issues until its parent is finished too, so after you mark your development subtask Done, the story stays in view while it moves on through code review, deployment, and testing.

- **Filters:** open **Filters** beside **Search** to narrow the list by project, type, status, priority, or sprint. All Issues also filters by one or more people, or by issues nobody has yet.
- **JQL:** the **JQL** button shows the query behind the list, which you can change as in Jira's advanced search. The filters are added to it.
- **Sorting:** click a column title to sort by it, and click it again to reverse the order.
- **Columns:** choose the columns from the issue, its parent, and its grandparent, such as the story a task belongs to.
- **Saved searches:** save the searches you use often, such as your sprint's bugs, filters and sort included.

Click an issue's key to open it beside the list, in a split you can resize by dragging, which Task Proxy remembers. In a narrow window, buttons switch between the two at full height. Rows alternate shades so they are easier to follow, and coming back to My Issues or All Issues shows the list at once, and reopens the issue you had open beside it.

</webui-page-segment>

## Change issues without opening them

<webui-page-segment elevation="10">

Status, priority, assignee, sprint, story points, and other fields picked from a list change right in the table. Click the value, then choose a new one. Time estimates show as hours and minutes, such as `1h 30m`: click one to choose from 15 minutes to 40 hours, or **Other…** to type your own. Long text is cut short in the table: point at it to read more, or click it to read all of it, and edit it there when Jira lets you. A description opens formatted, with its screenshots and other images shown small. Point at an image to see it larger, or click it to open it full size. **Show raw** shows the markdown as written.

<webui-loop-video src="/video/loops/jira/change-in-place.mp4" poster="/video/loops/jira/change-in-place.webp" alt="Changing an issue's status from the My Issues table"></webui-loop-video>

</webui-page-segment>

## Comments and mentions

<webui-page-segment elevation="10">

The Comment column shows each issue's latest comment. Click it to read every comment and add your own. Type **@** and a few letters to mention someone, as in Jira, and pick them from the people who can see the issue. Mentions work on the issue page too.

<webui-loop-video src="/video/loops/jira/comments.mp4" poster="/video/loops/jira/comments.webp" alt="Reading an issue's comments and mentioning a teammate in a new one"></webui-loop-video>

</webui-page-segment>

## Your team's issues

<webui-page-segment elevation="10">

<webui-loop-video src="/video/loops/jira/all-issues.mp4" poster="/video/loops/jira/all-issues.webp" alt="All Issues with its filters open, including who issues are assigned to"></webui-loop-video>

</webui-page-segment>

## Notifications

<webui-page-segment elevation="10">

Your Jira notifications show in Task Proxy's alerts, on the **Alerts** tab of **Tools** at the top right. Click an issue in one to open it, and close one to mark it read. Jira's **Notifications** page lists them too.

When Jira's notification bell does not answer the plugin, the notifications are what others did on issues you are assigned, reported, or watch in the last week: mentions, comments, assignments, and status changes. Those are marked read in Task Proxy only.

</webui-page-segment>

## Each issue with its parents

<webui-page-segment elevation="10">

Jira shows one issue at a time, so the story or epic a task belongs to is another click away. Task Proxy shows them together. The issue comes first, then its parent, then the parent's parent, each in its own section you can open or close. Task Proxy remembers which you closed.

<webui-loop-video src="/video/loops/jira/issue.mp4" poster="/video/loops/jira/issue.webp" alt="An issue opened beside My Issues, with its status, people, description, and comments, followed by its parent story"></webui-loop-video>

From the issue you can:

- **Change its fields** where they are. Click a value picked from a list, such as the status or assignee, to choose another, or click a field's name, such as **Description**, to edit it.
- **Move it** to another status.
- **Comment**, with markdown for bold, italics, code, lists, and links.
- **Start Timer**, to time your work on it in Task Proxy's header.
- **Create branch**, named after the issue, such as `ATL-142-show-ci-status-on-the-dashboard`. Change the name in the box first if you need to.
- **Open in Jira**, for anything else.

<webui-loop-video src="/video/loops/jira/issue-parents.mp4" poster="/video/loops/jira/issue-parents.webp" alt="The parent story with its acceptance criteria, and the epic above it"></webui-loop-video>

</webui-page-segment>

## Branch names your team uses

<webui-page-segment elevation="10">

Many teams have rules for branch names, such as `feature/PROJ-123_short-name`. **Branch Names** in the Jira menu sets the format Task Proxy suggests, for each Jira sign-in, so a client's Jira can follow the client's rules. A format is the parts of an issue in braces with filters after them, such as `{type|map:Bug=bugfix,*=feature}/{key}-{summary|slug|max:40}`. The page shows how your format names a real issue before you save it, and has a guide to every part and filter.

</webui-page-segment>

## Views: choose what each level shows

<webui-page-segment elevation="10">

A **View** sets which fields show for the issue, and separately for its parent, its grandparent, and so on. Each level also lists its subtasks, with how many are done, and its linked work items, grouped by how they are linked, such as "is blocked by". Their status, assignee, and other values change right in the list. For example, a team view might show a task's status, people, story points, sprint, description, and comments; its story's description, acceptance criteria, and comments; and only the epic's description.

<webui-loop-video src="/video/loops/jira/views.mp4" poster="/video/loops/jira/views.webp" alt="The Views page, listing the built-in View and a project View"></webui-loop-video>

Open **Views** in the menu to make one:

1. Click **New View**, or **Copy** on the built-in one.
2. In each layer, add the fields you want, including your site's custom fields, and move them up or down.
3. Add a layer for each level of parent you want to see.
4. Under each layer, **Subtasks** sets what its subtasks show. They start with the fields Jira shows (priority, story points, assignee, and status), which you can change, or you can hide them. **Linked work items** works the same way, starting with status, assignee, and priority.
5. Save it for yourself, or for the project. A project View is saved in the project's `.taskproxy` folder, so everyone on the project gets it through git.

<webui-loop-video src="/video/loops/jira/view-editor.mp4" poster="/video/loops/jira/view-editor.webp" alt="Editing a View, with fields for the issue, its parent, and its grandparent"></webui-loop-video>

Choose a View at the top of any issue. Task Proxy remembers the last one you picked.

</webui-page-segment>

## Create issues

<webui-page-segment elevation="10">

**Create Issue** asks for the project, type, summary, and description, and optionally a parent. It assigns the issue to you unless you clear the box, then opens it.

<webui-loop-video src="/video/loops/jira/create-issue.mp4" poster="/video/loops/jira/create-issue.webp" alt="Creating an issue in the Atlas project"></webui-loop-video>

</webui-page-segment>

## Your branch's issue in the Git Controller

<webui-page-segment elevation="10">

When your branch name has an issue key in it, such as `ATL-142-…` or `feature/atl-142-…`, the **Git Controller** shows that issue's status, summary, and who has it, under the branch. Click the key to open the issue.

<webui-loop-video src="/video/loops/jira/git-controller-card.mp4" poster="/video/loops/jira/git-controller-card.webp" alt="The Git Controller showing the issue for the current branch"></webui-loop-video>

</webui-page-segment>

## Commits and time

<webui-page-segment elevation="10">

In the **Git Controller**, **Tickets** beside the commit message lists your open issues. Choose one and its key goes in the message, so Jira links the commit to it. Once the commit is pushed with **Sync after commit** on, the issue gets a comment with the commit's id, link and message, and, if you chose a transition under **Once pushed, move … to**, it moves there.

Time from the header's timer, started from the issue list in the Git Controller or with **Start Timer** on an issue, is logged as a worklog on the issue, with what you say you did as its comment. **Lower the remaining estimate** takes the time off the issue's remaining estimate, or turn it off to leave the estimate as it is. [Tickets for your commits](/plugins) covers the timer and its entries.

<webui-loop-video src="/video/loops/jira/start-timer.mp4" poster="/video/loops/jira/start-timer.webp" alt="Start Timer on Jira issue ATL-142 in Task Proxy, the header's timer running, then stopped and 25 minutes logged with the remaining estimate lowered"></webui-loop-video>

</webui-page-segment>

## What it can reach

<webui-page-segment elevation="10">

- **Websites:** only `*.atlassian.net`, over HTTPS.
- **Settings:** your Jira site, email, and API token.
- **Git:** reading the current branch, and creating a branch when you click **Create branch**. Commits are linked through the Git Controller, which only puts the issue's key in the message you write.
- **Your projects:** only `.taskproxy/plugins/jira`, where project Views are saved.

The screenshots use a made-up project called **Atlas**.

</webui-page-segment>
