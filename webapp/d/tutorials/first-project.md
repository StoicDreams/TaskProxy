<webui-data data-page-title="Set Up Task Proxy and Your First Project" data-page-subtitle="Tutorial: about 5 minutes" data-page-description="Create your security key, add a project folder, and find your way around Task Proxy in about five minutes."></webui-data>

## What you'll do

<webui-page-segment elevation="10">

1. Create the security key that protects your secrets.
2. Add a project folder.
3. Find your way around the app.

You'll need Task Proxy installed. Get it from the [home page](/). To run scripts you'll also need PowerShell, which Task Proxy can install for you when you first run one.

</webui-page-segment>

## 1. Create your security key

<webui-page-segment elevation="10">

The first time Task Proxy opens, it asks for a **Security Key**. It encrypts everything you keep in Task Proxy, such as tokens and passwords.

1. Click **Generate Key** to make a strong random key, or type your own of at least 20 characters.
2. Copy the key into your password manager. You need the same key to read your data on another computer.
3. Click **Save**.

Task Proxy keeps the key in your operating system's credential store, so you won't be asked for it again on this computer.

<webui-loop-video src="/video/loops/first-run-security-key.mp4" poster="/video/loops/first-run-security-key.webp" alt="The welcome page, asking for a security key, with Generate Key and Save buttons"></webui-loop-video>

</webui-page-segment>

## 2. Add a project

<webui-page-segment elevation="10">

A project is a folder on your computer, usually the root of a git repository.

1. Type a **Project Name**, or leave it blank to use the folder's name.
2. Click **Select Project Folder** and choose the folder.

Task Proxy creates a `.taskproxy` folder inside it for the pages and settings your team shares. If the folder already has one, because a teammate set the project up, Task Proxy loads it, and you get their pages straight away.

Have several projects? Click **Add Multiple Projects** to add them all at once. Later, add more from Settings' **Projects** tab, with **Add Project** or **Add Multiple Projects**.

<webui-loop-video src="/video/loops/add-first-project.mp4" poster="/video/loops/add-first-project.webp" alt="The Add Your First Project page, with Select Project Folder and Add Multiple Projects buttons"></webui-loop-video>

</webui-page-segment>

## 3. Find your way around

<webui-page-segment elevation="10">

- **Left navigation:** the project's pages, with the **Project** picker below them, to switch between your projects. At the bottom are the Task Proxy logo and an icon for each of the project's screens: **Settings** (the gear), **Navigation Manager**, **Git Controller**, **Files**, **Logs**, **Parts**, **Tasks**, and the rest. Point at an icon to see its name.
- **Top right:** **Search**, **Save**, **Feedback**, and **Tools**, the toolbox, with **Check for Updates** and the screen saver's moon beside them. Tools opens a panel on the right, beside whatever you are doing, with a tab for each tool: **Terminals**, **Processes**, **Variables**, **Alerts**, **AI**, **Plugins**, **Settings**, **Theme**, **Accessibility**, and **Account**. Its button counts running scripts and new alerts.
- **Bottom:** your [favorite scripts](/tutorials/favorites), each a click away.
- **Help:** every screen has a **Help** bubble in the corner. It opens Help for what you're looking at, which you can move and resize, and keep open while you work. Click **Detach help** to put it in a window of its own, anywhere on your desktop: it stays above your other windows, and follows the page you show. **Attach help** brings it back into Task Proxy.
- **Settings:** the gear, or the Task Proxy logo, at the bottom of the left navigation. Its tabs manage your **Projects**, **Import** markdown files as pages, set up **Team Notifications**, change your **Security Key**, set up **AI** and **Local Models**, and change your **Keymap**. The quick settings, for app updates, script performance, the tray icon, and the screen saver, are on Tools' **Settings** tab.
- **Keys:** **Ctrl+S** saves, and **Ctrl+Shift+F** searches the project from anywhere. See [Find anything and set your keys](/tutorials/keymap-and-search) to change any shortcut.

<webui-loop-video src="/video/loops/tools-drawer.mp4" poster="/video/loops/tools-drawer.webp" alt="Tools opening on the right, moving through its Terminals, Processes, Variables, and Theme tabs"></webui-loop-video>

Removing a project only takes it out of Task Proxy. Your files and the `.taskproxy` folder stay where they are.

<webui-loop-video src="/video/loops/settings.mp4" poster="/video/loops/settings.webp" alt="Settings, moving through its tabs, then Tools' Settings tab with the quick settings"></webui-loop-video>

</webui-page-segment>

<webui-flex justify="flex-end">
    <webui-button href="/tutorials/files" theme="primary" end-icon="chevrons-right">Continue to Edit your project's files</webui-button>
</webui-flex>
