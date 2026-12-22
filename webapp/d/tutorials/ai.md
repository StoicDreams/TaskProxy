<webui-data data-page-title="Write with AI" data-page-subtitle="Tutorial: about 12 minutes" data-page-description="Set up an AI provider, then draft commit messages, code reviews, pages, scripts, and files that you check before anything is saved."></webui-data>

## What you'll do

<webui-page-segment elevation="10">

1. Add an AI provider, such as Claude Code, Ollama, or an API key.
2. Choose what to use AI for, and which models.
3. Draft a commit message, review your changes, and write pages, scripts, and files.

Every draft lands in an editor for you to read and change. Task Proxy never saves, commits, or runs a draft by itself.

</webui-page-segment>

## 1. Add a provider

<webui-page-segment elevation="10">

Open **Settings**, at the bottom of the navigation, and choose the **AI** tab. It has its own tabs: **Providers**, **Use AI For**, **Default Models** and **Instructions**. On **Providers**, click **Add Provider** and choose what you want to use:

| Choice | Providers | Good for |
|:---|:---|:---|
| **With a subscription you already have** | Claude Code, Codex (ChatGPT), GitHub Copilot, Cursor, Qwen Code | Using a plan you already pay for. Claude Code asks which models to use (**Claude Sonnet**, **Claude Opus**, **Claude Haiku**) and whether it may **Look at the project**. |
| **Free, on your computer** | Ollama, LM Studio | Free models that run on your own computer, so nothing leaves it. |
| **Pay for what you use, with an API key** | OpenAI, Anthropic, Google Gemini, Mistral, xAI, DeepSeek, Groq, Cerebras, Together AI, Fireworks AI, OpenRouter | Paste an API key from the provider's site. |
| **Through your company's cloud** | Azure OpenAI, AWS Bedrock, Google Vertex AI | Using the models your company already runs. |
| **Advanced** | A provider on another of your computers, another OpenAI-compatible server, another command | Writing with another computer's provider, such as its Ollama, through [Remote Connections](/tutorials/remote-connections); or, for those who know how, any compatible server, or any tool you can call from PowerShell. |

Each choice shows the steps to set it up, with a button to open each site it needs, and a **Run** button for each command, which runs in Terminals so you can watch it and answer what it asks. It asks only for what it needs. **Choose Something Else** goes back to the choice while the provider isn't saved yet.

1. Click **Save Providers** to keep your changes. Until you do, a warning says they aren't saved, and **Discard Changes** goes back to what is saved.
2. A server's models are listed once it is saved. Uncheck any you don't want to choose from. **Refresh Models** reads them again, and providers whose models are typed in, such as Azure's deployments, have **Add Model** or **Add Deployment**.
3. Click **Test** to check the provider answers.

Under each model is the exact version it last ran as, and the day, such as "Runs as claude-opus-5-5", or **Not run yet**. For Claude Code, whose models are always its newest, **Check Versions** finds them out without using any of your plan.

API keys stay on your computer, encrypted, and are never shown again. **Remove Key** removes one, and **Remove Provider** asks first, then takes it out once you save.

**Limits per model** sets how long to wait for each model, and the most characters sent to it at once: larger changes are cut down to fit, and larger reviews are done in parts. Leave one empty to use the limit suggested for that model, shown in it.

<webui-loop-video src="/video/loops/ai-providers.mp4" poster="/video/loops/ai-providers.webp" alt="Settings' AI tab, adding a provider with Add Provider and following its setup steps until its models are listed"></webui-loop-video>

</webui-page-segment>

### Free models on your computer, with Ollama

<webui-page-segment elevation="10">

Settings' **Local Models** tab sets up Ollama with nothing typed in a terminal. The Ollama choice on the **AI** tab links to it with **Manage Ollama and Its Models**. It has three tabs:

- **Ollama** says whether Ollama is installed and running, and its version. Install it, or **Update Ollama**, with the **Run** step shown, then **Check Again**. **Start Ollama** starts it when it's installed but not running. **Keep a Model Loaded** sets how long a model stays in memory after its last request, and **Loaded Now** lists the models in memory and the memory they take, with **Unload**.
- **Choose a Model** lists models picked for commit messages, reviews and page drafts, each saying whether it fits your graphics memory, will run on the CPU (slowly), or is too large for your computer. **Pull** downloads one with its progress and **Cancel**, and pulling it again carries on where it stopped.
- **Installed Models** shows each model's family, size and context length. **Pull Again** gets a model's newest version, downloading only what changed, and **Delete Model** asks first. **Pull by Name** pulls any model in Ollama's library, or on Hugging Face as `hf.co/user/model`.

Add **Ollama** as a provider, and every model you pull is offered at once wherever you write with AI, with limits that follow the model's own context length.

<webui-loop-video src="/video/loops/local-models.mp4" poster="/video/loops/local-models.webp" alt="Settings' Local Models tab, choosing a model that fits the computer's graphics memory and pulling it with its progress, then listed under Installed Models"></webui-loop-video>

</webui-page-segment>

## 2. Choose what AI is for

<webui-page-segment elevation="10">

Still on the **AI** tab:

- **Use AI For:** turn on **Git commit messages**, **Code reviews**, **Pages**, **Scripts** (in Files or Terminals), **Files** (any other text file open in Files), **Importing markdown files**, **Plugins** (plugins that write drafts, such as a pull request's description), **Tasks** (suggesting which problem each solution answers when importing pages), **AI Chats**, or the **AI Guide**. Each shows its own button where it is used, and nothing is sent until you choose it there.
- **Default Models:** pick a model for everything, or one for each use, for every project or just this one. Each place starts on the most specific one set, and you can pick another for a single request.
- **Instructions:** a tab for instructions shared by every request, and one for each use. Each shows the built-in instructions Task Proxy always sends first, then a box for every project and a box for this project. What you write adds to the built-in instructions, never replaces them, and this project's box is used in place of the global one when it has text.

A useful start for commit messages:

```text
A first line summarizing the change, then one line per change, each starting with Feature: or Bug:. No other text.
```

</webui-page-segment>

## 3. Draft a commit message

<webui-page-segment elevation="10">

In the **Git Controller**, include the files for your next commit, then click **Write with AI** under **Commit Message**. The message is written from the changes you included, following your instructions. Read it, change what you like, and commit as usual.

<webui-loop-video src="/video/loops/ai-commit-message.mp4" poster="/video/loops/ai-commit-message.webp" alt="The Git Controller writing a commit message with Write with AI from the included changes"></webui-loop-video>

</webui-page-segment>

## 4. Review your changes

<webui-page-segment elevation="10">

With code reviews turned on, the Git Controller has a **Review** tab beside **Commit**.

1. Choose whether to review the changes included for the next commit, or the whole project.
2. Optionally, fill in **What to look for this time**, such as "security" or "error handling".
3. Click **Review**.

A large review is done in parts and joined into one report. It keeps going while you work on other pages or projects. The report stays until you **Clear** it or review the repo again. **Copy** it, or **Save as Page** to keep it in the project's navigation under **Reviews**.

<webui-loop-video src="/video/loops/git-review.mp4" poster="/video/loops/git-review.webp" alt="The Git Controller's Review tab reviewing the included changes and showing the report"></webui-loop-video>

</webui-page-segment>

## 5. Write pages, scripts, and files

<webui-page-segment elevation="10">

- **Pages:** **Write with AI** in a page's top bar rewrites the whole page from what you ask, and the one in a part's editor writes that part. Say what it should say, or how to change what is there now.
- **Scripts and files:** open a file in **Files** and click **Write with AI**, then say what to write or change. The draft replaces the file's text as one change you can check, undo, save, or revert. PowerShell scripts use **Scripts**; every other text file uses **Files**. Terminals has **Write with AI** for its scripts too. Read every line of a script before you save or run it.
- **Problems:** with a language set up in Files, **Fix with AI** beside a problem opens its file and asks AI to fix that problem, for you to check.
- **Importing markdown:** on Settings' **Import** tab, **Suggest with AI** proposes titles, descriptions, and where each file goes in the navigation. See [Edit your project's docs](/tutorials/docs).

The book button beside each **Write with AI**, **Instructions for AI**, opens the instructions for that use.

<webui-loop-video src="/video/loops/ai-page-draft.mp4" poster="/video/loops/ai-page-draft.webp" alt="A page part drafted with Write with AI, shown in its editor for review"></webui-loop-video>

</webui-page-segment>

## Beyond drafts

<webui-page-segment elevation="10">

The same providers power three more features:

- [Chats](/tutorials/ai-chats) work on a project with you: they read its files, and change them and run commands once you allow it.
- [Agents](/tutorials/agents) do a project's recurring tasks with tools you choose, and ask before changing anything.
- The [AI Guide](/tutorials/ai-guide) answers questions about the screen you're on, and sets up a project's parts, agents, and more from its files.

</webui-page-segment>

## What is sent

<webui-page-segment elevation="10">

Only what you are working on, with the instructions: the included files' changes, or the whole project for a project review; the page, script, or file being edited; or the files being imported. What a chat sends is on [its own page](/tutorials/ai-chats).

- **Ollama** and **LM Studio** keep it on your computer.
- The subscription tools, the API providers, and the company clouds send it to their servers.
- **A provider on another of your computers** sends it to that computer, which sends it to its own provider. Its keys never leave it.
- Task Proxy's own variables and their values are never sent.

<webui-quote theme="warning">

With **Look at the project** on, Claude Code can read any file in the project, including a `.env` file, and what it reads is sent to Anthropic. Codex, GitHub Copilot, Cursor, and Qwen Code can also read the project's files, and send what they read. Leave these off, or choose another provider, for a project that keeps secrets in its files. Claude Code also only works in a project you have trusted.

</webui-quote>

</webui-page-segment>

<webui-flex justify="flex-end">
    <webui-button href="/tutorials/ai-chats" theme="primary" end-icon="chevrons-right">Continue to Chat with AI about your project</webui-button>
</webui-flex>
