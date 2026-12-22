<webui-data data-page-title="Get a Computer Ready for a Project" data-page-subtitle="Tutorial: about 5 minutes" data-page-description="List what a project needs on a computer, see what's missing at a glance, and install it with one click from the Setup page."></webui-data>

## What Setup is for

<webui-page-segment elevation="10">

A new teammate clones the project, runs the build, and finds out one error at a time that they need a newer Node.js, Docker, a `.env` file, and port 5432 free. **Setup** lists everything the project needs on a computer, checks this one, and installs what's missing.

Open a project and click **Setup** among the project's screens at the bottom of the navigation.

- Each requirement shows as **Ready**, **Missing**, or **Wrong version**, with what it needs and what was found.
- Above them, a count says how many are ready on this computer, with **Check Again** and **Install All** at the right.
- Task Proxy also checks when a project opens, and says in an alert what this computer is missing.

The list is kept in the project's `.taskproxy/setup.json` and committed with it, so everyone working on the project gets the same list.

</webui-page-segment>

## 1. List what the project needs

<webui-page-segment elevation="10">

With nothing listed yet, the page explains requirements and offers **Add Requirement**.

1. Click **Add Requirement**, at the top right.
2. Under **What the project needs**, choose what kind of thing it is.
3. Fill in the choices it shows, then click **Save Requirement**, at the dialog's right.

| Choice | What it checks |
|:---|:---|
| **A tool Task Proxy knows** | A tool chosen from Task Proxy's list: .NET, Node.js, PowerShell, Git, Docker, Python, Rust, or Go, with the oldest and newest versions the project takes, both optional |
| **Another program** | Any other program, by its name, its command, and the arguments that print its version |
| **A variable with a value** | One of the project's or global variables, which must have a value |
| **A file** | A file found in the project's folders, or typed by its path when it's made later, such as `.env` |
| **A free port** | A port nothing else is using, chosen from those development servers use, or typed |

**Edit** on a requirement opens the same dialog. **Delete Requirement**, at its left, asks first, and only changes the project's list: nothing on your computer changes.

</webui-page-segment>

## 2. Name the scripts that need it

<webui-page-segment elevation="10">

Under **Scripts that need it**, find the project's `.ps1` files that won't work without this requirement. Each shows as a chip.

When one of those scripts starts on a computer that's missing the requirement, its terminal says so first, in yellow, and so do the alerts, wherever the script was run from. A teammate learns what's wrong before the script fails halfway through.

</webui-page-segment>

## 3. Install what's missing

<webui-page-segment elevation="10">

A tool that's missing or too old has a button for it:

- **Install …** or **Update …** runs its install step in Terminals. Rest the pointer on it to see the command it runs. On Linux, the step uses your distribution's package manager (apt, dnf, or pacman) where Task Proxy knows the package.
- **Open … Install Page** opens the tool's download page in your browser, where the install step is a web page.

**Install All** queues every install step at once. Each requirement is checked again once its install ends, and **Check Again** checks everything now.

Task Proxy's own tools come with their checks and install steps. A check or install step the project wrote itself runs only once you trust the project, since it comes from the project's files.

<webui-loop-video src="/video/loops/setup.mp4" poster="/video/loops/setup.webp" alt="Task Proxy's Setup page with Node.js on the wrong version and Docker missing, both installed with Install All, then all three requirements ready after Check Again"></webui-loop-video>

</webui-page-segment>

## 4. Let AI build the list

<webui-page-segment elevation="10">

A project often says what it needs already, in its `package.json`, `.nvmrc`, `Cargo.toml`, `global.json`, `pyproject.toml`, `go.mod`, compose files, CI workflows, scripts, and README. AI can read them and propose the list.

1. In Settings' **AI** tab, under **Use AI For**, turn on **Setup**, and trust the project, since its files are sent to your AI provider.
2. On the Setup page, open **Tools**, then its **AI** tab, and in its **Guide** choose **Build the requirements from the project**.
3. The **Update Setup with AI** dialog lists each new or changed requirement, checked, with why and from which file. Requirements listed now that AI didn't find are offered for removal, unchecked.
4. Uncheck anything you don't want, then click **Apply**. **Cancel** leaves everything as it was.

Secret values are masked before anything is sent. AI sets a version only where a file states it.

</webui-page-segment>

## Where it's kept

<webui-page-segment elevation="10">

**Open setup.json**, at the top right, opens the list in Files once it exists, if you'd rather edit it by hand. A tool Task Proxy knows needs only its name and versions:

```json
{ "tool": "node", "min": "22" }
```

Other needs are as short: `{ "variable": "API_TOKEN" }`, `{ "file": ".env" }`, and `{ "port": 5432 }`. Commit `setup.json` with the project, and the next person to clone it sees exactly what to install.

</webui-page-segment>

<webui-flex justify="flex-end">
    <webui-button href="/tutorials/dependencies" theme="primary" end-icon="chevrons-right">Continue to Keep dependencies up to date</webui-button>
</webui-flex>
