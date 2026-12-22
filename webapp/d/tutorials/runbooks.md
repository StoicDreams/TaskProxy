<webui-data data-page-title="Walk Through an Incident with a Runbook" data-page-subtitle="Tutorial: about 5 minutes" data-page-description="Turn a page into a runbook, run it step by step with notes and scripts, tell people as you go, and keep a record of every run."></webui-data>

## What a runbook is

<webui-page-segment elevation="10">

When something breaks, nobody wants to hunt for the steps, copy commands out of a document, and remember afterward what was done and when. A runbook is a Task Proxy page that walks through an incident one step at a time. Each segment is a step, with what to check and the script, request, or query that checks or fixes it.

**Runbooks**, among the project's screens at the bottom of the navigation, lists the project's runbooks with when each last ran. Click a runbook's title, or **Open** at its row's right, to open it. A runbook never run, or not run for 90 days, is marked **Check it**, so you can make sure it still works before it's needed.

<webui-loop-video src="/video/loops/runbook.mp4" poster="/video/loops/runbook.webp" alt="A runbook page in Task Proxy, started, with notes on a step, every step ticked done, and the run kept"></webui-loop-video>

</webui-page-segment>

## 1. Make a runbook

<webui-page-segment elevation="10">

Any page can be a runbook. Add `runbook: "true"` to the page's front matter, and write each step as its own segment, with a `pwsh` block where a script checks or fixes something.

Or let AI draft one from what happened last time:

1. Turn on **Pages** in Settings' **AI** tab, under **Use AI For**.
2. On the Runbooks screen, click **Draft a Runbook with AI**, at the header's right.
3. Under **What happened**, write your notes: what broke, what was checked, and what fixed it. Or, under **Start from a run's record**, click **Use …** beside one of the project's earlier runs, listed newest first.
4. Click **Draft Runbook**, at the dialog's right.

The new runbook page is added at the end of the navigation and opened. Read it through and check each step before it's needed. The same dialog opens from **Tools**, in the **Guide** of its **AI** tab.

</webui-page-segment>

## 2. Run it

<webui-page-segment elevation="10">

1. Open the runbook and click **Start Runbook** in its bar.
2. Work through the steps. Run a step's script with its run button, and write what you found in its notes.
3. Tick **Step … done** for each step. A step is marked done by itself when its script finishes, and shows how each of its scripts ended. The bar counts the steps done.
4. Click **Finish Runbook** when you're through.

One runbook runs at a time. While another is going on, a runbook's bar says to finish that one first.

</webui-page-segment>

## 3. Tell people as you go

<webui-page-segment elevation="10">

A step can say who to tell, and how, with a `taskproxy-tell` block:

```taskproxy-tell
who: #deploys
how: channel
message: Version {VERSION} is out on production.
```

The message is drafted from the page's values, for you to edit in place. Then click **Send to the Channel** (the channel from Settings' Team Notifications), **Write the Email** (which opens your mail app), or **Copy the Message**, depending on `how`. **Draft Again** puts the drafted message back. While a runbook runs, the step notes who was told and when.

</webui-page-segment>

## 4. Open it from the logs

<webui-page-segment elevation="10">

A watched pattern on the **Logs** page can name its runbook. When that pattern raises an alert, the alert offers **Open Runbook**, so the steps are one click from the error.

</webui-page-segment>

## The record

<webui-page-segment elevation="10">

**Finish Runbook** keeps the run in the project's `.taskproxy/runbooks/` folder, committed with the project. It holds when the run started and ended, each step done or not and when, the steps' scripts and how they ended, and your notes: everything you need to start the write-up, and a record the whole team can read.

A run's record can also be the start of the next runbook drafted with AI.

</webui-page-segment>

<webui-flex justify="flex-end">
    <webui-button href="/tutorials/favorites" theme="primary" end-icon="chevrons-right">Continue to Run your favorite scripts in one click</webui-button>
</webui-flex>
