<webui-data data-page-title="Getting Started with Task Proxy" data-page-subtitle="Quickly set up your first project" data-page-description="Set your security key, link a project folder, and tour the modules, so your first Task Proxy project is running in minutes."></webui-data>

## 1. Set Your Security Key
<webui-page-segment elevation="10">
Upon opening Task Proxy for the first time, you will be prompted to create a **Security Key**. 

This acts as a master password used to encrypt and protect sensitive variables (like API tokens and passwords). 
- Task Proxy securely stores this key in your operating system's native credential manager (e.g., Windows Credential Manager or macOS Keychain).
- **Important:** Be sure to back this key up in a password manager. If you move to a new computer, you will need the exact same key to decrypt your project's secure variables.
</webui-page-segment>

## 2. Link a Project Folder
<webui-page-segment elevation="10">
Once your security key is saved, you can add your first project.

1. Click **Select Project Folder** on the welcome screen.
2. Choose the root directory of your code repository.
3. Task Proxy will instantly create a `.taskproxy` folder in that directory to house your custom pages, non-sensitive variables, and UI configurations.

*Tip: Because everything relies on standard JSON and Markdown files in the `.taskproxy` folder, you can seamlessly commit these files to Git and share your Task Proxy workflows with your entire team.*
</webui-page-segment>

## 3. Explore the Modules
<webui-page-segment elevation="10">
With your project loaded, explore the primary management tools located in the left navigation drawer:

- **Files:** Browse, search and edit every file of your project, with markdown shown drawn and any PowerShell script ready to run.
- **Script & Terminal Manager:** Write `.ps1` scripts, automatically generate input parameters, and execute them in live terminal views directly from the app.
- **Git Controller:** Use the built-in Git interface to commit your work, switch branches, sync with remote repositories, and view line-by-line diffs.
- **Tools:** The toolbox at the top right opens a panel with a tab for each tool:
    - **Variables:** define Page, Project, and Global variables for easy injection into your scripts and documentation.
    - **Processes:** find every process you run, such as a dev server left running after its terminal closed, and stop it.
    - **Plugins:** add integrations such as Jira.
    - **Theme** and **Accessibility:** choose one of 48 themes, and set text size, motion, and more.
    - **Account:** sign in to your Stoic Dreams account, for Remote Connections.
- **Favorite Scripts:** Keep the scripts you run most in a row at the bottom, one click each.
- **Write with AI:** Set up an AI provider in Settings to draft commit messages, code reviews, pages, and scripts.
</webui-page-segment>

## 4. Learn by Doing
<webui-page-segment elevation="10">
Each [tutorial](/tutorials) covers one task from start to finish, with screenshots and short videos:

- [Set up Task Proxy and your first project](/tutorials/first-project)
- [Review, commit, and sync your changes](/tutorials/commit-and-sync)
- [Work with branches](/tutorials/branches)
- [Run scripts and answer their prompts](/tutorials/run-scripts)
- [Find and stop what is still running](/tutorials/processes)
- [Build a page for your team](/tutorials/team-pages)
- [Plan work on the Tasks page](/tutorials/tasks)
- [Use variables, secrets, and environments](/tutorials/variables-and-environments)
- [Edit your project's docs](/tutorials/docs)
- [Add a plugin](/tutorials/plugins)

To see what Task Proxy shares through git and what stays on your computer, read [How It Works](/how-it-works).
</webui-page-segment>
