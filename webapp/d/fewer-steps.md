<webui-data data-page-title="Fewer Steps" data-page-subtitle="A team's jobs done by hand, counted step by step" data-page-description="The steps a team takes today for logs, docs, tickets, runbooks, and search, beside the steps the same job takes in Task Proxy."></webui-data>

## One job at a time

<webui-page-segment elevation="10">

A team that already has its tools has no reason to change all of them. VS Code edits the code, GitKraken commits it, Azure DevOps runs the pipelines, MobaXterm reaches the servers, and OneNote holds the docs. A new tool earns a place only by doing one of those jobs in fewer steps.

So here are the jobs teams still do by hand, each counted twice: the steps it takes today with those tools, and the steps it takes in Task Proxy. Each count starts with the job in mind and ends when it's done, and every step a person takes is counted, switching tools included. Nothing else has to move to Task Proxy first: start with the job that costs your team the most.

| Job | Today | In Task Proxy | Saved |
|:---|:---:|:---:|:---:|
| Check a server's logs | 6 | 3 | 3 |
| Find out whether an email went out | 6 | 3 | 3 |
| Keep a doc up to date | 5 | 3 | 2 |
| Link a commit to a support ticket | 6 | 3 | 3 |
| Follow a runbook | 6 | 4 | 2 |
| Find where something is written | 2 | 1 | 1 |

</webui-page-segment>

## Check a server's logs, without a terminal

<webui-page-segment elevation="10">

A form stopped saving uploads, and the answer is in ColdFusion's `application.log` on the server.

**Today: 6 steps**

1. Open MobaXterm.
2. Open the server's SSH session and sign in.
3. Change to the ColdFusion logs folder.
4. Type `tail -f application.log | grep FILEUPLOAD`, or recall it from the history.
5. Read the comma-separated lines as they scroll by, picking out the errors.
6. Select the lines in the terminal and paste them into the ticket.

**In Task Proxy: 3 steps**

1. Open **Logs** in the project. Its sources are saved with the project, so everyone has them, and the server's log is followed over SSH.
2. Click the saved **Upload errors** filter. Errors are marked as they arrive.
3. Click **Copy Shown**, or **Copy Link** to point a teammate at the same lines.

**3 steps fewer**, and no terminal.

<webui-loop-video src="/video/loops/logs-server.mp4" poster="/video/loops/logs-server.webp" alt="Task Proxy's Logs page following a server's ColdFusion log over SSH, then showing only the upload errors with a saved filter"></webui-loop-video>

</webui-page-segment>

## Find out whether an email went out

<webui-page-segment elevation="10">

Someone says they never got the confirmation email. Did it go, and when?

**Today: 6 steps**

1. Open MobaXterm.
2. Open the server's SSH session and sign in.
3. Change to the ColdFusion logs folder.
4. Type a `grep` for the address across `mailsent.log` and its older, rotated files.
5. Read the raw lines and work out the dates and subjects from them.
6. Count them, or copy them into a spreadsheet to show someone.

**In Task Proxy: 3 steps**

1. Open **Logs**, then **Search and Reports**. The logs are read into an index on your computer, with ColdFusion's format built in.
2. Type `to:` and the address.
3. Choose **Count by subject** to see each email by subject, with a chart over time. **Save Report** makes it one click next time, and **Export CSV** gives the spreadsheet.

**3 steps fewer**, and the answer is a report rather than raw lines.

<webui-loop-video src="/video/loops/logs-search.mp4" poster="/video/loops/logs-search.webp" alt="Task Proxy's log search finding every email sent to one address, counted by subject, with a chart over time"></webui-loop-video>

</webui-page-segment>

## Keep a doc up to date

<webui-page-segment elevation="10">

A script changed, and the page that explains it still describes the old one.

**Today: 5 steps**, once someone remembers the page exists

1. Open OneNote.
2. Search the shared notebook for the page about the script.
3. Open the change in GitKraken to see what's different.
4. Compare the page with the change, line by line.
5. Edit the page, which nobody reviews and nothing ties to the change.

**In Task Proxy: 3 steps**, and nobody has to remember

1. Open the page. Pages live in the repository, and a page naming a file that changed since the page did says so at the top, naming the file and the day.
2. Click **Suggest an Edit** for AI to draft the update from what changed, or edit it yourself. If the change doesn't affect the page, click **It's Still Right**.
3. Commit the page with the code, in the Git Controller, so it's reviewed with the change.

**2 steps fewer**, and the page asks for attention, instead of waiting to be found out of date.

<webui-loop-video src="/video/loops/docs-stale.mp4" poster="/video/loops/docs-stale.webp" alt="A Task Proxy page warning that the deploy script it names changed since the page did, with Suggest an Edit and It's Still Right"></webui-loop-video>

</webui-page-segment>

## Link a commit to a support ticket

<webui-page-segment elevation="10">

The fix is ready, and the TeamDynamix ticket should show the commit and move to Resolved.

**Today: 6 steps**

1. Open TeamDynamix in the browser and find the ticket.
2. Copy its number.
3. In GitKraken, write the commit message with the number, commit, and push.
4. Open the repository in Azure DevOps, find the commit, and copy its link.
5. Back in TeamDynamix, add the link to the ticket's feed.
6. Change the ticket's status to Resolved, and save.

**In Task Proxy: 3 steps**, with the TeamDynamix plugin

1. In the Git Controller, click **Tickets** and choose the ticket. Your open tickets are listed, and its reference goes into the message in your team's format.
2. Choose where it moves once pushed, such as **Resolved**.
3. Click **Commit**. With Sync after commit on, it's pushed, and the ticket's feed gets a note with the commit's link as its status moves.

**3 steps fewer.** The clock beside a ticket starts a timer in the header, and stopping it logs the time to the ticket, so the time is counted as you work rather than remembered at the end of the day.

<webui-loop-video src="/video/loops/commit-ticket.mp4" poster="/video/loops/commit-ticket.webp" alt="Task Proxy's Git Controller with a TeamDynamix ticket chosen for a commit, set to move to Resolved once pushed, and its timer started"></webui-loop-video>

</webui-page-segment>

## Follow a runbook

<webui-page-segment elevation="10">

Form emails stopped going out, and there's a page that says what to do.

**Today: 6 steps**

1. Open OneNote and find the runbook.
2. Open MobaXterm and the server's SSH session.
3. Copy each command from OneNote into the terminal, one step at a time.
4. Keep track of which steps are done.
5. Write down what was done and when, in the ticket or a chat.
6. Tell the help desk it's fixed.

**In Task Proxy: 4 steps**

1. Open the runbook page in the project.
2. Click **Start Runbook**.
3. Run each step's script with its **Run** button, ticking it done with a note.
4. Click **Finish Runbook**. The run, its notes, and its scripts' results are kept with the project, and a step can send the help desk its message.

**2 steps fewer**, and a record of every run that the team can read.

<webui-loop-video src="/video/loops/runbook.mp4" poster="/video/loops/runbook.webp" alt="A runbook page in Task Proxy, started, with notes on a step, every step ticked done, and the run kept"></webui-loop-video>

</webui-page-segment>

## Find where something is written

<webui-page-segment elevation="10">

Where is the deploy explained, and which files does it touch?

**Today: 2 steps**, in 2 tools

1. Search the OneNote notebook.
2. Search the code in VS Code.

**In Task Proxy: 1 step**

1. Click **Search**, or press Ctrl+Shift+F, and type. The project's pages, its files, and the changes not yet committed are searched together, and a result opens where it is.

**1 step fewer**, and no switching between tools to put the answers together.

<webui-loop-video src="/video/loops/search-everywhere.mp4" poster="/video/loops/search-everywhere.webp" alt="Task Proxy's search finding a word across the project's pages and files at once"></webui-loop-video>

</webui-page-segment>

## Start with one job

<webui-page-segment elevation="10">

Pick the job that costs your team the most, and try only that one. The rest of your tools stay as they are.

<webui-flex gap="var(--padding)" wrap>
    <webui-link href="/getting-started" icon="rocket" theme="primary">Getting Started</webui-link>
    <webui-link href="/for-teams" icon="users" theme="secondary">Task Proxy for Teams</webui-link>
</webui-flex>

</webui-page-segment>
