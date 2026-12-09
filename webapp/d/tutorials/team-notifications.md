<webui-data data-page-title="Tell Your Team in Slack, Teams, or Discord" data-page-subtitle="Tutorial: about 5 minutes" data-page-description="Send a message to your team's Slack, Microsoft Teams, or Discord channel when commits are pushed, scripts fail, or pipelines finish."></webui-data>

## What you'll do

<webui-page-segment elevation="10">

**Team Notifications** tells your team's channel what happened in a project, without anyone copying it over: a commit pushed, with the tickets it names, a script that failed, a pipeline that finished. It's built into Task Proxy, so there's no plugin to install, and it works with Slack, Microsoft Teams, and Discord.

It's set up for each project on each computer, and sends only from a computer where you switch it on, so your team isn't told twice.

</webui-page-segment>

## 1. Make a webhook in the channel

<webui-page-segment elevation="10">

An incoming webhook is an address that posts whatever is sent to it into one channel.

- **Slack:** add an incoming webhook to your workspace, choose the channel, and copy its webhook URL.
- **Microsoft Teams:** add an incoming webhook to the channel, and copy its URL.
- **Discord:** open the channel's settings, then **Integrations**, **Webhooks**, and **New Webhook**, and click **Copy Webhook URL**.

The address must start with `https://`. Anyone who has it can post to the channel, so keep it to yourself.

</webui-page-segment>

## 2. Keep the address as a variable

<webui-page-segment elevation="10">

1. Open **Tools**, the toolbox at the top right, and choose its **Variables** tab.
2. On the **Project** tab, or on **Global** to use the same channel for every project, add a variable such as `slack_hook`.
3. Paste the webhook's address as its value.

The value stays on your computer, encrypted, and is never committed with the project. See [Variables, Secrets, and Environments](/tutorials/variables-and-environments) for more.

</webui-page-segment>

## 3. Choose what to send

<webui-page-segment elevation="10">

With the project open, open **Settings**, at the bottom of the navigation, and choose the **Team Notifications** tab. It shows only while a project is open.

1. Switch on **Send from this computer**.
2. Choose the **Service**: **Slack**, **Microsoft Teams**, or **Discord**.
3. Under **Webhook address (a variable)**, choose the variable you made.
4. Switch on what to send:

| Switch | Sends |
|:---|:---|
| **Commits pushed** | The branch, the message's first line, the tickets it names, and a link, when a commit is pushed with **Sync after commit** |
| **Scripts failing** | The script's name, how it ended, and its last lines of output |
| **Every script finishing** | The same, for every script that ends, not only failures |
| **Agent jobs ending** | The agent's name, how its job ended, and the start of its result |
| **Watched patterns found in the logs** | The log line a watched pattern found |
| **Runbooks run** | The runbook's name, and how many of its steps were done, once you click **Finish Runbook** |
| **Pipelines finishing** | A CI pipeline of the project's repositories: its service, how it went, and a link |

A trigger's script runs count as scripts too, named `Trigger: …`.

Then click **Send a Test** to check that a message reaches the channel.

</webui-page-segment>

## 4. Word messages your team's way

<webui-page-segment elevation="10">

Open **Messages** to change what each one says, such as **Commit pushed** or **Script ended**. Each message's fields show as buttons under it, such as `{branch}` and `{message}`: click one to add it at the end. Any project or global variable can be added as `{NAME}`, and the channel's own shortcodes, such as `:rocket:` in Slack, work too.

A preview under each message shows how it reads. Click **Save Messages** to keep your wording, and until you do, the tab says it isn't saved yet.

<webui-loop-video src="/video/loops/team-notifications.mp4" poster="/video/loops/team-notifications.webp" alt="Task Proxy's Team Notifications set to send to Slack from a webhook variable, a test sent, then a message's wording changed and saved"></webui-loop-video>

</webui-page-segment>

## What's never sent

<webui-page-segment elevation="10">

Every secret value Task Proxy knows is masked in a message before it's sent, including values filled into scripts, so a script that prints a token doesn't post it to the channel.

Messages are sent from this computer only, straight to the webhook's address.

</webui-page-segment>

<webui-flex justify="flex-end">
    <webui-button href="/tutorials/ai" theme="primary" end-icon="chevrons-right">Continue to Write with AI</webui-button>
</webui-flex>
