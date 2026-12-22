<webui-data data-page-title="Chat with AI about Your Project" data-page-subtitle="Tutorial: about 6 minutes" data-page-description="Hold chats with AI that read your project, change its files and run commands once you allow it, with the exact model behind every reply."></webui-data>

## What you'll do

<webui-page-segment elevation="10">

1. Start a chat about a project, with the model you choose.
2. Give it files and pictures, and tell it what you want done.
3. Allow or deny each change it wants to make, or let it carry on by itself.

A chat does the work, not only talk about it: it reads the project's files, changes them, and runs commands such as your tests. It works with every kind of AI provider, so set one up first. See [Write with AI](/tutorials/ai).

<webui-loop-video src="/video/loops/ai-chats.mp4" poster="/video/loops/ai-chats.webp" alt="A new chat started in Task Proxy's Tools, a file added to it, a message sent, the change it asks to make allowed, and its reply with the exact model that wrote it"></webui-loop-video>

</webui-page-segment>

## 1. Turn it on

<webui-page-segment elevation="10">

1. Open **Settings**, then its **AI** tab.
2. On **Use AI For**, turn on **AI Chats**.
3. Optionally, choose the model new chats start with on **Default Models**, and add your own instructions on **Instructions**, such as "Run the tests after each change."

A chat reads files, changes them, and runs commands only in a project you have trusted. In any other project it only talks: it sees what you give it, and says what to change.

</webui-page-segment>

## 2. Start a chat

<webui-page-segment elevation="10">

Open **Tools**, the toolbox at the top right, and choose its **AI** tab, the sparkles. Ctrl+Shift+I opens it from anywhere. The first tab in it is always the [Guide](/tutorials/ai-guide), and each chat you open is a tab beside it.

1. Click **New Chat**.
2. Give it a **Name**, or leave it empty for "Chat 1" and so on.
3. Choose its **Model** and its **Project**. The open project is chosen for you, and any of your other projects can be instead.
4. Choose its **Permissions**: **Ask First**, or **Auto**. Step 4 below says what each does.
5. Click **Start Chat**.

</webui-page-segment>

## 3. Tell it what you want

<webui-page-segment elevation="10">

1. Type your message, such as "The total is NaN for some items. Find out why and fix it." Enter starts a new line, so a long message is easy to write.
2. To show it something, drop pictures or text files on the chat, or click **Add Files** to choose some of the project's files. Each shows by the message until you send it, with a button to take it off.
3. Click **Send**.

The reply shows as it's written. Under it is the exact model that wrote it, such as `claude-opus-5-5`, as its provider said, so you know how far to trust it.

If a message can't be sent, such as with a kind of file a chat can't read, the chat says why and your message stays there to change and send again.

</webui-page-segment>

## 4. Decide what it may do

<webui-page-segment elevation="10">

Reading and searching the project never asks. For changes and commands, choose with **Permissions**, for each chat, at any time, even while it answers:

| Permissions | What happens |
|:---|:---|
| **Ask First** | Before each file it changes and each command it runs, the chat shows what it would do, with **Deny** and **Allow**. Nothing happens until you choose. |
| **Auto** | It carries on without asking about each step. What isn't clearly safe and part of what you asked for still asks, saying why. |

Commands run in **Terminals**, in a terminal named after the chat, so you can watch them. Claude Code runs them itself instead, with its own tools.

<webui-quote theme="warning">

Auto lowers the risk of a mistake, and doesn't remove it. Use it where a mistake can be undone, such as in a project with its work committed.

</webui-quote>

</webui-page-segment>

## 5. Run several, and stop any

<webui-page-segment elevation="10">

A chat keeps working while you use other tabs, screens, and projects.

- **Running**, on the right side, lists every chat that's answering, in any project, with its model, what it's doing, and for how long. Click one to open it. **One at a Time** shows only the chats or only **Running**, with a bar to switch between them.
- **Stop** is there for each of them, and takes the place of **Send** while a chat answers. It ends a command the chat is running too, and the reply keeps what was written.
- **Tabs for** shows the chats of **This Project**, or of **All Projects**.

Open chats come back when Task Proxy restarts. Closing a chat's tab keeps the chat: **Chats in** your project, under **Running**, lists the closed ones to open again. Right-click a tab to **Rename** or **Delete** it. Closing Task Proxy stops every chat.

</webui-page-segment>

## 6. Carry on with another model

<webui-page-segment elevation="10">

Choose another **Model** by the message at any time. Your next message goes to it with the whole chat so far, so you can start with a quick model and hand a hard problem to a stronger one.

Settings' **AI** tab shows which exact version each model last ran as, and the day, such as "Runs as claude-opus-5-5". On the Claude Code card, **Check Versions** finds them out without using any of your plan.

</webui-page-segment>

## What is sent

<webui-page-segment elevation="10">

Your messages, what you attach, and what the chat reads in the project go to the provider of the chat's model. Ollama and LM Studio keep it on your computer; other providers send it to their servers. Chats are kept on your computer, encrypted.

Every secret value Task Proxy knows is masked in what it sends.

<webui-quote theme="warning">

Claude Code works with its own tools, so what it reads in the project, such as a `.env` file, isn't masked and is sent to Anthropic. To have it masked, set **Tools in chats** to **Task Proxy's** on the Claude Code card in Settings' **AI** tab.

</webui-quote>

</webui-page-segment>

<webui-flex justify="flex-end">
    <webui-button href="/tutorials/ai-guide" theme="primary" end-icon="chevrons-right">Continue to Get help from the AI Guide</webui-button>
</webui-flex>
