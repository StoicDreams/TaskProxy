<webui-data data-page-title="Run Scripts on Their Own with Triggers" data-page-subtitle="Tutorial: about 5 minutes" data-page-description="Run a project's scripts, commands, or agents on a schedule, after a pull, when files change, or when an error or ticket comes in."></webui-data>

## What triggers are for

<webui-page-segment elevation="10">

Some scripts should run without anyone remembering to: installing packages after a pull changes the lock file, building styles when they change, or a morning job at 8:30. **Triggers** runs a project's scripts, commands, and agents on their own, when something happens.

Open a project and click **Triggers** among the project's screens at the bottom of the navigation. With none yet, the page explains triggers and offers **Add Trigger**.

Triggers are kept in the project's `.taskproxy/triggers.json` and committed with it, so the team shares them. But each one runs on a computer only once it's turned on there, so a teammate's triggers never run on your computer unasked.

</webui-page-segment>

## 1. Add a trigger

<webui-page-segment elevation="10">

1. Click **Add Trigger**, at the top right.
2. Under **What it runs**, choose **A script of the project** (found among its `.ps1` files, and named after it until you name it), **An agent** (one of the project's agents), or **A command**, typed, such as `npm ci`.
3. Under **When it runs**, choose one or more of the choices below.
4. Click **Save Trigger**, at the dialog's right. Until it can be saved, the dialog says what's missing.

| When it runs | Runs |
|:---|:---|
| **Each day at** a time, or repeating every so often | On a schedule, with **Weekdays only** for Monday to Friday |
| **When the project opens** | Each time you open the project |
| **After a** pull, checkout, or commit | After that git action, and with **Only when these files changed**, only when matching files changed in it, such as `package-lock.json` |
| **When files change** | When matching project files change, such as `src/**/*.scss` |
| **For new log entries matching** | When a search of the project's logs, saved on the Logs page or typed under **Or a log search of your own**, finds new entries |
| **When a pipeline is** | When the project's CI is **Failing**, **Passing**, or **Finishing either way** for its pushed commit |
| **New tickets** | For **Every new ticket** from the project's ticket plugins, or **Those matching a search**, with **Everyone's, not only yours** |

Files are chosen from the project's folders: a folder stands for everything in it, a file for itself, and you can narrow the pattern by typing. With an agent, an error in the logs or a new ticket can start the agent's job to look into it, told what started it.

**Edit** on a trigger opens the same dialog. **Delete Trigger**, at its left, asks first, and leaves what it runs as it is.

</webui-page-segment>

## 2. On here

<webui-page-segment elevation="10">

A trigger runs only on the computers where it's switched on, so a teammate's triggers never run on your computer unasked.

1. A trigger you make here starts **On here**, as the dialog's **On here** box shows. One that came with the project from a teammate starts off: turn on its **On here** switch to run it on this computer.
2. Each trigger shows when it runs, its last run, and what started it.

**Run Now** runs one at once, to try it. **Pause every trigger** stops them all until you switch it off again, which is handy while you're in the middle of something.

Triggers run only once the project is trusted, as its scripts do. When a protected environment is active, **Run Now** asks first.

<webui-loop-video src="/video/loops/triggers-add.mp4" poster="/video/loops/triggers-add.webp" alt="A trigger added in Task Proxy that runs a project script after a pull that changed package-lock.json, saved and turned on for this computer"></webui-loop-video>

</webui-page-segment>

## 3. Watch it run

<webui-page-segment elevation="10">

A trigger runs in Terminals as "Trigger: " and its name, saying what started it. Its runs queue rather than overlap, so a burst of file changes never starts the same build three times at once. A failed run says so in an alert.

</webui-page-segment>

## 4. Let AI suggest triggers

<webui-page-segment elevation="10">

1. On the Triggers page, open **Tools**, then its **AI** tab, and in its **Guide** choose **Suggest triggers**.
2. AI reads the project's scripts, `package.json` scripts, CI workflows, and services, with secret values masked, and proposes triggers, such as installing packages after a pull or building styles when they change.
3. A dialog lists them, new and changed ones checked, each with why. Uncheck any you don't want, then click **Apply**.

Only the ones you leave checked are saved, and none runs on this computer until you turn it on.

</webui-page-segment>

## Where it's kept

<webui-page-segment elevation="10">

**Open triggers.json**, at the top right, opens the list in Files once it exists. Each trigger has an `id`, a `name`, and what it runs, either `run` (a `.ps1` of the project or a command, run in PowerShell in the project's folder) or `agent`, plus when it runs:

```json
{ "id": "deps", "name": "Packages", "run": "scripts/Install.ps1", "git": ["pull"], "changed": "package-lock.json" }
```

Whether a trigger is on is never in this file: that choice is kept on each computer, with the project's values there.

</webui-page-segment>

<webui-flex justify="flex-end">
    <webui-button href="/tutorials/runbooks" theme="primary" end-icon="chevrons-right">Continue to Walk through an incident with a runbook</webui-button>
</webui-flex>
