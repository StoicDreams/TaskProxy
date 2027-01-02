<webui-data data-page-title="Edit Your Project's Files" data-page-subtitle="Tutorial: about 10 minutes" data-page-description="Browse, edit, search, and run your project's files in Task Proxy's Files, with tabs, split views, language support, and Write with AI."></webui-data>

## What Files is for

<webui-page-segment elevation="10">

**Files** shows every file and folder in your project, and edits them in a code editor built into Task Proxy. You can read a README, fix a config file, run a script, or follow a function to where it's defined, without leaving the app.

Open it from the **Files** icon, the folder tree, at the bottom of the left navigation.

- Files changed since the last commit are marked **M** (changed), **A** (new), or **D** (deleted), and so are the folders that hold them.
- Text files open in the editor, with line numbers and colors for the file's language. Images, video, audio, and PDFs are shown as they are.
- Task Proxy never changes anything inside a `.git` folder, and never reaches outside the project.

<webui-loop-video src="/video/loops/files.mp4" poster="/video/loops/files.webp" alt="Files opening src/cart.js from the tree, a line typed at its end, total found with Ctrl+F, and the file saved"></webui-loop-video>

</webui-page-segment>

## 1. Find a file

<webui-page-segment elevation="10">

1. Click a folder in the tree to open it, and a file to open it in a tab. The arrow keys move through the tree too: Right and Left open and close folders, and Enter opens what is selected.
2. To find a file anywhere in the project, type part of its name in **Find files by name**. `*` and `?` work as wildcards.
3. Files that `.gitignore` leaves out, such as `node_modules` and build output, are shown dimmed. Turn on **Hide ignored** to leave them out of the tree.

Changed files outside Task Proxy? **Refresh**, above the tree beside **New File** and **New Folder**, lists the open folders again. They are also checked whenever you come back to the window.

</webui-page-segment>

## 2. Work in tabs and side by side

<webui-page-segment elevation="10">

Each file you open gets a tab. Choosing a tab shows its file in the tree, opening its folders.

Right-click a tab, or press **Shift+F10** on it, for **Close**, **Close Others**, **Close to the Left**, **Close to the Right**, and **Close All**.

To see two files at once, drag a tab near the top, right, bottom, or left edge of the file shown. That side splits off, with the tab's file in the new half. A tab's menu also has **Split Right** and **Split Down**. Drag the edge between panes to size them.

- The pane you last clicked has focus: Find, Save, and the editor's other tools work on its file.
- A pane closes with its last tab.
- Your tabs and panes are kept with the project, so they're there the next time you open it.

</webui-page-segment>

## 3. Edit and save

<webui-page-segment elevation="10">

Click in the file and type. **Tab** and **Shift+Tab** indent and outdent the selected lines, and **Enter** keeps the line's indent. The file's own tabs or spaces, and its line endings, are kept.

The editor does what you'd expect from a code editor:

| To | Press |
|:---|:---|
| Undo, redo | **Ctrl+Z**, **Ctrl+Y** |
| Find, or find and replace | **Ctrl+F**, **Ctrl+H** (with **Match Case**, **Whole Word**, and **Pattern**) |
| Go to a line, or `line:column` | **Ctrl+G** |
| Add a cursor | **Alt+Click**, or **Ctrl+Alt+Up** and **Ctrl+Alt+Down** |
| Select the next match of a word, or every match | **Ctrl+D**, **Ctrl+Shift+L** |
| Fold or open the block at the cursor | **Ctrl+Shift+[**, **Ctrl+Shift+]** |
| Turn word wrap off or on | **Alt+Z**, or **Word Wrap** beside the file's path |

On a Mac, use **Cmd** for **Ctrl**. Every one of these can be changed on Settings' **Keymap** tab. See [Find anything and set your keys](/tutorials/keymap-and-search).

To keep your changes, click **Save**, above the file at the right, or press **Ctrl+S**. **Revert** drops them and shows the file as it is on disk.

- **Changes you haven't saved** show as a dot on the file's tab and in the tree. They're kept with the project, even when you close the tab, leave Files, or restart Task Proxy, until you save or revert them.
- **Changed on disk:** if the file changed outside Task Proxy after you started changing it, saving says so. **Reload** shows it as it is on disk now, and **Overwrite** saves yours over it.
- **Markdown, HTML, and SVG** files can also be shown drawn: **Preview** shows them, and **Raw** goes back to the text. See [Edit your project's docs](/tutorials/docs).
- Text files of 5 MB or more open read-only.

</webui-page-segment>

## 4. Search every file

<webui-page-segment elevation="10">

Click **Search Every File** above the tree, or press **Ctrl+Shift+F**. Task Proxy's **Search** opens with **All Files** on, and with whatever you had selected in the editor ready to search for.

Results show as you type, grouped by file. Click one, and the file opens with the match chosen and every other match in it marked.

<webui-loop-video src="/video/loops/files-search.mp4" poster="/video/loops/files-search.webp" alt="Search Every File finding cartTotal, and the match opening in src/cart.js, marked"></webui-loop-video>

Search can also look through your pages and your pending git changes. See [Find anything and set your keys](/tutorials/keymap-and-search).

</webui-page-segment>

## 5. Add language support

<webui-page-segment elevation="10">

With a language pack, the editor understands your code: it suggests names as you type, underlines errors, and finds definitions.

1. Open **Tools**, the toolbox at the top right, choose **Plugins**, then its **Languages** tab.
2. Install the pack for your language. Each pack says whether its language server is installed, and its install steps run in the **Terminals** tab, where you can watch them. Task Proxy never installs a server by itself.
3. Open a file in that language. A language server reads the project and can run its code, so it only starts in a project you trust. In one you haven't trusted yet, the editor offers **Trust and Start**. If the server isn't installed, or doesn't start, **Open Languages** takes you back to the Languages tab.

Once it runs:

| To | Do |
|:---|:---|
| See suggestions | Type a `.` or part of a name, or press **Ctrl+Space**. **Enter** or **Tab** puts one in |
| Read an error or warning | Point at its underline. Every one is listed under **Problems**, below the file |
| Go to where something is defined | **F12**, then **Alt+Left** to go back and **Alt+Right** to go forward |
| List where it is used | **Shift+F12** |
| Rename it everywhere | **F2**, or **Rename Symbol**. Other files open in tabs with the change, for you to check and save |
| Format the file | **Shift+Alt+F** |
| List what the file defines | **Ctrl+Shift+O**. This one works without a language pack too |

Right-click in the editor for all of these, along with **Cut**, **Copy**, and **Paste**.

<webui-loop-video src="/video/loops/files-language.mp4" poster="/video/loops/files-language.webp" alt="A JavaScript file open in Task Proxy's Files, its language server started with Trust and Start, a problem underlined in the code and listed under Problems"></webui-loop-video>

</webui-page-segment>

## 6. Run a PowerShell script

<webui-page-segment elevation="10">

Open a `.ps1` file, and Files shows an input for each parameter of its `param()` block, the command it will run, and **Run**. With changes not saved, the button reads **Save and Run**, since the saved file is what runs. The output shows in the **Terminals** tab of **Tools**.

<webui-loop-video src="/video/loops/files-script.mp4" poster="/video/loops/files-script.webp" alt="Files with the test script open, Suite set to e2e and Filter set to checkout, and the command it will run"></webui-loop-video>

[Run scripts and answer their prompts](/tutorials/run-scripts) walks through it.

</webui-page-segment>

## 7. Write with AI

<webui-page-segment elevation="10">

With AI set up, any text file can be written or changed by describing what you want.

1. Open **Settings**, choose the **AI** tab, then **Use AI For**, and turn on **Files**, and **Scripts** for PowerShell scripts.
2. In Files, click **Write with AI** and say what to change.
3. The answer replaces the file's text as a change you haven't saved. Check it, then **Save** it, undo it with **Ctrl+Z**, or **Revert** it.

With a language pack running, each item under **Problems** has **Fix with AI**, which opens its file and asks AI to fix that problem, for you to check.

See [Write with AI](/tutorials/ai) to set up a provider.

</webui-page-segment>

## 8. Make, rename, move, and delete

<webui-page-segment elevation="10">

- **New File** and **New Folder**, above the tree, make one in the selected folder. A name with `/` in it makes the folders it names too.
- Right-click a file or folder for **New File**, **New Folder**, **Rename**, **Delete**, **Copy Path**, **Reveal in File Manager**, **Open Terminal Here**, which opens a terminal in that folder in **Terminals**, and **Open in VS Code**.
- **F2** renames what's selected in the tree, and **Delete** deletes it.
- Drag a file or folder onto a folder to move it there. Its tab and unsaved changes move with it.
- Deleting asks first, then moves the file or folder to your computer's trash, so you can restore it from there.

Your edits are ordinary file changes, so they show up in the **Git Controller**, ready to commit. See [Review, commit, and sync your changes](/tutorials/commit-and-sync).

</webui-page-segment>

<webui-flex justify="flex-end">
    <webui-button href="/tutorials/commit-and-sync" theme="primary" end-icon="chevrons-right">Continue to Review, commit, and sync your changes</webui-button>
</webui-flex>
