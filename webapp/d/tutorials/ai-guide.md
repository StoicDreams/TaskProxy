<webui-data data-page-title="Get Help from the AI Guide" data-page-subtitle="Tutorial: about 4 minutes" data-page-description="Ask AI about the screen you're on, and let it set up a project's parts, agents, services, triggers and log sources from its own files."></webui-data>

## What the AI Guide does

<webui-page-segment elevation="10">

The **AI Guide** is the first tab of Tools' **AI** tab, beside whatever you are doing, and follows the screen you're on. It does two things:

- **Answers questions** about the screen shown and about Task Proxy.
- **Sets screens up from the project's files**: on screens such as Parts and Agents, it reads the project and proposes what to add, and nothing is saved until you choose.

It writes with your own AI providers, so set one up first. See [Write with AI](/tutorials/ai).

</webui-page-segment>

## 1. Turn it on

<webui-page-segment elevation="10">

1. Open Settings' **AI** tab, and add a provider with its models on **Providers**.
2. On **Use AI For**, turn on **AI Guide**.
3. Optionally, choose its model on **Default Models**, and add your own instructions for it on **Instructions**, such as "We run everything through the scripts in scripts/, never npm directly."

Until it is set up, the guide says what's missing, with **Open AI Settings**.

</webui-page-segment>

## 2. Open it

<webui-page-segment elevation="10">

With a project open, open **Tools**, the toolbox at the top right, and choose its **AI** tab, the sparkles, then **Guide**, which is always first. The tabs beside it are your [chats](/tutorials/ai-chats). Ctrl+Shift+I opens it from anywhere, and pressing it again closes Tools.

Switch screens and the guide follows, offering that screen's actions. Each screen keeps its own conversation until you open another project.

</webui-page-segment>

## 3. Ask a question

<webui-page-segment elevation="10">

1. Type a question, such as "How do I run this page's scripts on another computer?"
2. Choose **Ask**. Enter starts a new line, for a longer question.

Your question is sent with where you are: the screen's name and its help, the open project's name, and on one of the project's pages, the page itself, with every secret value masked.

Answers show as formatted text. A link to one of Task Proxy's screens goes there when clicked, and a web link opens in your browser. Ask on to follow up, since the screen's conversation is sent with your next question. **Start Over** clears it.

</webui-page-segment>

## 4. Let it set up a screen

<webui-page-segment elevation="10">

On screens that are set up from the project's files, the guide shows **On this page** with a card for each action:

| Screen | Action | What AI reads |
|:---|:---|:---|
| **Parts** | **Suggest the project's parts** | Its folders, files that route, pages, log formats and scripts |
| **Agents** | **Suggest agents for this project** | Its scripts, log sources, ticket plugins and CI workflows |
| **Services** | **Suggest the project's services** | Its compose file, `package.json` scripts, Procfile, scripts, and config with ports |
| **Triggers** | **Suggest triggers** | Its scripts, CI workflows and services |
| **Logs** | **Suggest log sources** | Its logging configuration, log files and folders, scripts that write to files, and saved servers |
| **Setup** | **Build the requirements from the project** | Its manifests, CI workflows, scripts and README |
| **Runbooks** | **Draft a Runbook with AI** | What you ask for, in the same dialog as the Runbooks page's own button |

Choose one, and what AI proposes shows in a dialog:

1. New and changed ones are checked, each saying why, and a changed one says what changes. Ones the screen already lists are named under **Already listed**.
2. Uncheck anything you don't want.
3. Choose **Apply** to save only what is checked, or **Cancel** to leave everything as it was.

Other screens have no actions: ask about them instead. To have AI change the project's files or run commands, [start a chat](/tutorials/ai-chats).

<webui-loop-video src="/video/loops/ai-guide.mp4" poster="/video/loops/ai-guide.webp" alt="The AI Guide in Task Proxy's Tools suggesting the project's parts, the proposals shown in a dialog, one left out, and the rest applied"></webui-loop-video>

</webui-page-segment>

## What is sent

<webui-page-segment elevation="10">

Everything goes to the provider you chose for the AI Guide. Ollama and LM Studio keep it on your computer; other providers send it to their servers.

- A question sends the screen's name and help, the project's name, and the page you're on.
- An action reads the project's files and sends them, so actions work only in a trusted project.
- Every secret value Task Proxy knows is masked before anything is sent.

</webui-page-segment>

<webui-flex justify="flex-end">
    <webui-button href="/tutorials/agents" theme="primary" end-icon="chevrons-right">Continue to Hand recurring work to agents</webui-button>
</webui-flex>
