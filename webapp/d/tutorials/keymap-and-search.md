<webui-data data-page-title="Find Anything and Set Your Keys" data-page-subtitle="Tutorial: about 5 minutes" data-page-description="Search your project's pages, files, and pending changes from anywhere, and set Task Proxy's keyboard shortcuts to the ones you already know."></webui-data>

## Search from anywhere

<webui-page-segment elevation="10">

**Search**, the magnifying glass in the header, looks through the open project's pages, its files, and the changes you haven't committed, all in one place. Press **Ctrl+Shift+F** (**Cmd+Shift+F** on a Mac) to open it from any screen, and press it again, or **Escape**, to close it.

Search opens over the page. Drag it by its header and size it from its corner, and it opens where you left it next time.

<webui-loop-video src="/video/loops/search-everywhere.mp4" poster="/video/loops/search-everywhere.webp" alt="Search finding deploy across the project's pages and files, then in its pages, then on the page shown"></webui-loop-video>

</webui-page-segment>

## 1. Choose where to look

<webui-page-segment elevation="10">

Turn on as many of these as you like:

| Choice | Searches |
|:---|:---|
| **This Page** | The page shown: its text, its scripts, and its front matter |
| **All Pages** | Every page in the project |
| **This File** | The file shown in Files |
| **All Files** | Every file in the project, except what `.gitignore` leaves out, `.git`, files that aren't text, and files over 5 MB |
| **Pending Changes** | The changed lines in the Git Controller's chosen repository |

**This Page**, **All Pages**, and **All Files** are on to start with. Your choices are kept for each project, and pressing **Ctrl+Shift+F** turns **All Pages** and **All Files** back on as Search opens. A choice that doesn't apply where you are, such as **This File** while a page shows, comes back when it does.

</webui-page-segment>

## 2. Search

<webui-page-segment elevation="10">

Type what to find. Results show once you stop typing, grouped by where they were found, with a count for each.

- **Match Case**, **Whole Word**, and **Pattern** (a regular expression) narrow the search.
- For files and changes, you can also list the files to search, such as `src/**, *.rs`, and the files to leave out.

Move through the results with the up and down arrow keys, and press **Enter** or click one to open it:

- **On a page**, its segment scrolls into view and is outlined for a moment, with the words found marked.
- **In Files**, the match is selected, and every other place it appears in the file is marked.
- **In the Git Controller**, the change scrolls to its line, with the words marked.

The marks stay until you edit, open another result, or press **Escape**. Search stays open for the next one.

Every secret value is masked before anything is searched, so a secret is never found or shown, even from a remote browser.

</webui-page-segment>

## Set your keys

<webui-page-segment elevation="10">

Every keyboard shortcut in Task Proxy is a named action you can change. Open **Settings**, the gear at the bottom of the left navigation, and choose the **Keymap** tab.

The table lists each **Action**, **Where** it works (everywhere, in Files, in the code editor, or on another computer's screen), and its **Keys**. Type to find one by its name or its keys, and click a column's heading to sort by it.

Help, menus, and tooltips always show your keys as they are now, so what you change here is what the app tells you to press.

</webui-page-segment>

## 3. Use the keys you know

<webui-page-segment elevation="10">

Coming from another editor? Under **Ready-made set**, choose **VS Code** or **JetBrains**, and click **Use This Set**. You get their keys for what they share with Task Proxy, such as **Ctrl+B** for Go to Definition and **Shift+F6** for Rename Symbol in the JetBrains set. Change any of them afterwards.

**Reset All** asks first, then goes back to Task Proxy's own keys.

</webui-page-segment>

## 4. Change a shortcut

<webui-page-segment elevation="10">

1. Click an action's keys, and press the new ones.
2. To make a chord, such as **Ctrl+K Ctrl+0**, press a second key after the first. For a single key, click **Done**. **Cancel** or **Escape** stops without changing it.
3. **Add** gives an action another set of keys, the cross removes one, and **Reset** puts the action back as it was.

If another action already uses those keys in the same place, Task Proxy says so before saving: **Swap** gives that action your old keys, or **Cancel** leaves both as they were. It also warns you about keys your system keeps, and keys programs in Terminals need, such as **Ctrl+C**.

<webui-loop-video src="/video/loops/keymap.mp4" poster="/video/loops/keymap.webp" alt="Settings' Keymap tab in Task Proxy switched to JetBrains's set, then Replace given Find's Ctrl+F, the conflict asked about, and the keys swapped"></webui-loop-video>

</webui-page-segment>

## 5. Take your keys with you

<webui-page-segment elevation="10">

Your keys belong to you, not to a project, so they work the same in every project.

- **Export**, at the top right of the tab, saves them as a file, and **Import** beside it reads one in. Ctrl is Cmd on a Mac, so a file from either works on both.
- **Sync this keymap with your computers** carries it to your other computers allowed under Remote Connections, once it's turned on there too. See [Use Task Proxy from another computer](/tutorials/remote-connections).

</webui-page-segment>

## Shortcuts to start with

<webui-page-segment elevation="10">

These are Task Proxy's own keys. On a Mac, use **Cmd** for **Ctrl**.

| Action | Keys |
|:---|:---|
| **Save** | Ctrl+S |
| **Search** | Ctrl+Shift+F |
| **Open Terminals** | Ctrl and the backtick key, left of 1 |
| **AI** | Ctrl+Shift+I |
| **Move Up**, **Move Down** (a focused segment, page, or item) | Alt+Up, Alt+Down |
| **Find**, **Replace** (in Files) | Ctrl+F, Ctrl+H |
| **Go to Line**, **Go to Symbol** | Ctrl+G, Ctrl+Shift+O |
| **Go to Definition**, **Find References** | F12, Shift+F12 |
| **Go Back**, **Go Forward** | Alt+Left, Alt+Right |
| **Rename Symbol**, **Format Document** | F2, Shift+Alt+F |
| **Word Wrap** | Alt+Z |

[Edit your project's files](/tutorials/files) covers the code editor's keys.

</webui-page-segment>

<webui-flex justify="flex-end">
    <webui-button href="/tutorials/make-it-yours" theme="primary" end-icon="chevrons-right">Continue to Make Task Proxy yours</webui-button>
</webui-flex>
