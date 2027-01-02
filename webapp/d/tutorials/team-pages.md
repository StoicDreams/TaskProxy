<webui-data data-page-title="Build a Page for Your Team" data-page-subtitle="Tutorial: about 15 minutes" data-page-description="Add a page to the navigation, write it in markdown, add scripts, inputs, and requests that run, and share it with your team."></webui-data>

## Watch it first

<webui-page-segment elevation="10">

<webui-flex align="center" justify="center">
<video controls playsinline preload="none" poster="/video/build-a-page.webp">
    <source src="/video/build-a-page.mp4" type="video/mp4">
    Your browser can't play this video. The steps below cover the same thing.
</video>
</webui-flex>
</webui-page-segment>

## What a page is for

<webui-page-segment elevation="10">

A page is a document that can do things. Write the steps for a job in markdown, and include the PowerShell that carries each one out. Anyone on your team can then follow the page and run each step with a click.

Pages are saved in your project's `.taskproxy/pages` folder. Commit them, and everyone who opens the project in Task Proxy gets them.

Good first pages:

- **Onboarding:** install the tools, set up local settings, and start the app.
- **Release checklist:** run the tests, bump the version, and publish.
- **Runbooks:** health checks, restarts, and other jobs you don't do often enough to remember.

<webui-loop-video src="/video/loops/page-onboarding.mp4" poster="/video/loops/page-onboarding.webp" alt="An onboarding page with headings, steps, and PowerShell blocks that each have a run button"></webui-loop-video>

</webui-page-segment>

## 1. Add the page to the navigation

<webui-page-segment elevation="10">

The quickest way: right-click a page or folder in the left navigation and choose **New Page After** or **New Page in Folder**, or choose **New Page** from the **Page** menu at the top of a page. Type its name, and click **Make Page**. The new page opens with a segment ready to type in.

<webui-loop-video src="/video/loops/page-new.mp4" poster="/video/loops/page-new.webp" alt="Right-clicking a page in the navigation, choosing New Page After, naming the page, and the new page opening beside it"></webui-loop-video>

The same right-click menu, and the **Page** menu at the top of a page, rename a page, move it up or down, or delete it. A deleted page's file goes to your system's trash, where you can restore it.

To arrange many pages at once:

1. Open the **Navigation Manager** from its icon at the bottom of the left navigation, or choose **Manage Navigation** from a page's **Page** menu.
2. Click **Add Page**, or **Add Folder** to group pages together.
3. Type a **Name**, and pick an icon by searching the icons below it.
4. Drag items to reorder them, or to move a page into a folder. Dashed boxes show where an item can land.
5. Click **Save**, or press **Ctrl+S**. **Revert** undoes every change since you last saved.

<webui-loop-video src="/video/loops/nav-manager.mp4" poster="/video/loops/nav-manager.webp" alt="The Navigation Manager, with the project&#x27;s pages and folders on the left and Icon Search on the right"></webui-loop-video>

</webui-page-segment>

## 2. Write the page

<webui-page-segment elevation="10">

Open the new page from the left navigation.

1. Click the page title at the top of the window to give the page a title and subtitle.
2. Click **Add** to add a segment. Each segment is a heading, a block of text, or a line.
3. Click a segment's pencil to open its editor. Pick its type from the row at the top: **segment** for text, **h1** to **h6** for headings, or **line break**. Type its content in markdown, and see the result beside it as you type. Click the pencil again to close it.
4. Use the editor's buttons to **Move Up**, **Move Down**, **Add Below**, **Duplicate**, **Split** at the caret, **Merge Down**, or **Delete** a segment. **Undo Delete** puts a deleted segment back. You can also drag a segment by its pencil, or right-click the pencil for the same choices.
5. Press **Ctrl+S** (**Cmd+S** on a Mac), or click **Save**.

Changes you haven't saved are kept until you save or revert them, even when you leave the page or close Task Proxy. The arrow under a segment's pencil puts that segment back as saved, and **Revert** beside **Save** discards every change to the page. Following a link away from a page with changes asks whether to save them first.

A few shortcuts:

- **Write with AI** in a segment's editor drafts it from what you describe, for you to read and change. See [Write with AI](/tutorials/ai).
- **Import** at the top of the page brings in a **Markdown File** of the project, before or after what is there, or an **API Description**, one of the project's OpenAPI or Swagger files, as a segment with a request for each operation (see step 5). To turn a whole folder of docs into pages, see [Edit your project's docs](/tutorials/docs).

<webui-loop-video src="/video/loops/page-edit-segment.mp4" poster="/video/loops/page-edit-segment.webp" alt="A segment open for editing, with its type picked from a row of options, a Delete button, its markdown on the left, and a preview on the right"></webui-loop-video>

</webui-page-segment>

## 3. Add pictures and videos

<webui-page-segment elevation="10">

- **Paste a screenshot** into a segment's editor with **Ctrl+V**, or **drop pictures and videos** onto a segment from your file manager. Task Proxy copies them into the project's `.taskproxy/media` folder, so they're committed with the page, and adds them to the segment.
- Pictures and videos already in the project show by their address from the page's file in `.taskproxy/pages`, such as `![Setup](../../docs/images/setup.png)`, as they would beside the file in your repository.
- A picture or video on a line of its own shows in the page. Click a picture to open it larger, or right-click it to copy it. Videos play right in the page, with their sound: WebM, MP4, MOV, and Matroska files in VP8, VP9, AV1, H.264, or HEVC. H.264 and HEVC use your computer's own decoders, so on Linux they need FFmpeg installed.
- Pictures and videos on lines next to each other, with no blank line between them, show as a **gallery** of thumbnails.
- Set a picture's largest width, or the picture a video shows until it plays, after its address: `![Chart](chart.png "width: 960")` or `![Demo](demo.mp4 "poster: demo.jpg")`.
- **From the web:** `![Name](https://...)` on a line of its own shows a picture or plays a video from a web address. Loading one tells its server your computer's address, so in a project you haven't trusted it waits, with **Load from the Web**. **Show Web Pictures** and **Hide Web Pictures**, in the **Page** menu, turn it on or off for the project.

<webui-loop-video src="/video/loops/page-picture.mp4" poster="/video/loops/page-picture.webp" alt="A picture dropped onto a segment being edited, added to its markdown, shown in the page, and the page saved with Ctrl+S"></webui-loop-video>

</webui-page-segment>

## 4. Add scripts

<webui-page-segment elevation="10">

A fenced code block marked `pwsh`, `powershell`, `ps1`, or `ps` becomes a script with a run button:

````markdown
Drops and reseeds the local database. Your data is lost.

```pwsh
$ErrorActionPreference = 'Stop'
$databaseName = 'acme_dev'
if (-not (Get-Command npm -ErrorAction SilentlyContinue)) { throw 'npm was not found. Install Node.js first.' }
npm run db:reset -- --database $databaseName
if ($LASTEXITCODE -ne 0) { throw "The reset failed with exit code $LASTEXITCODE." }
```
````

Give the block a title after a colon on its opening line, such as `pwsh:Reset the database`, and its run button and its terminal are named by the title. Any code block can have a title, and every code block has a copy button. Without one, the line just above the block names them.

If a variable called **databaseName** is set, Task Proxy puts its value into the script in place of `'acme_dev'` when it runs. Each teammate can then use their own value without editing the page. See [Use variables, secrets, and environments](/tutorials/variables-and-environments).

You can also show a variable's value in the page text. Write its name in capitals inside braces, so a variable named `api_url` shows as `{API_URL}`.

</webui-page-segment>

## 5. Ask for values, call APIs, and reuse steps

<webui-page-segment elevation="10">

A few special code blocks make a page do more. They work in your project's pages.

**Ask for a value.** A `taskproxy-input` block shows an input that sets a page variable, so a page reads as steps: fill this in, then run that. Here, what you type replaces the default in `$Version = '1.0.0'` in the page's scripts. `kind` can be `text`, `message` for several lines, `choice` with `options: a, b, c`, or `file` with `filter: *.ps1` to choose one of the project's files.

````markdown
```taskproxy-input
variable: Version
label: Version
kind: text
```
````

**Call an API.** A `taskproxy-request` block holds the method and address, then a header on each line, then a blank line and the body. `{NAME}` is filled from your variables, so the active environment picks Dev or Prod. **Send Request** sends it from your computer and shows the answer under it: its status, time, size, headers, and body, with JSON as a tree that folds (**Tree**, or **Raw** as it came). An `@save` line keeps a value from the answer as a page variable, for the next request or script. You can also paste a `curl` command as the block, and **Copy as curl** and **Copy as PowerShell** copy it back out, with secrets hidden. Requests are only sent in a project you trust.

````markdown
```taskproxy-request:Sign in
@save TOKEN = data.token
POST {API_URL}/login
Content-Type: application/json

{ "user": "{USER}" }
```
````

<webui-loop-video src="/video/loops/page-request.mp4" poster="/video/loops/page-request.webp" alt="A request block on a Task Proxy page sent with Send Request, its 200 OK status shown and the JSON answer as a tree"></webui-loop-video>

**Reuse steps.** A `taskproxy-include` block shows a markdown file in its place, so steps you share between pages are written once: a file of the project, by its address from the page's file, or one of Web UI's documents at `https://cdn.myfi.ws/d/`.

````markdown
```taskproxy-include
src: ../../docs/steps.md
```
````

**Show steps per computer.** Tabs show parts of a segment one at a time. A tab with `(os: windows)`, `(os: macos)`, or `(os: linux)` after its name opens on that kind of computer, and the tab you choose is kept for the page.

```markdown
<!-- tabs -->
<!-- tab: Windows (os: windows) -->
Install with winget.
<!-- tab: Linux (os: linux) -->
Install with your package manager.
<!-- /tabs -->
```

Start with `<!-- tabs: side -->` in place of `<!-- tabs -->` for vertical tabs, down the left side.

**Call out what matters.** A quote whose first line is `[!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]`, or `[!CAUTION]` shows as a callout, the way GitHub shows them, in pages and in Files' preview.

```markdown
> [!WARNING]
> Pushing to main releases.
```

Pages can also arrange content in splits, columns, cards, and sections that open when clicked. The **Help** bubble on any page has a guide to everything a page can show, with examples to copy.

</webui-page-segment>

## 6. Run a step

<webui-page-segment elevation="10">

Click the run button on a script. The first time you run a script from a project, Task Proxy shows you the script, with long values masked, and asks whether you trust the project, with **Trust Project & Run**. Scripts can do anything your user account can, so only trust projects you know.

The script runs in the **Terminals** tab of **Tools**, which opens to show its output.

<webui-loop-video src="/video/loops/page-script-confirm.mp4" poster="/video/loops/page-script-confirm.webp" alt="The Run Script From This Project prompt, showing the script with its value masked, and a Trust Project and Run button"></webui-loop-video>

</webui-page-segment>

## 7. Open pages side by side

<webui-page-segment elevation="10">

Drag a page, or a screen such as Files or the Git Controller, from the left navigation onto the page area. Dropped near a pane's edge, it opens in a new pane on that side. Dropped in a pane's middle, it opens in a new tab there. A page's right-click menu in the navigation also has **Open in a New Tab** and **Open to the Side**.

- The pane you last clicked has focus, and links in the navigation, **Search**, **Help**, and **Ctrl+S** go with it.
- Drag the line between panes to size them, or click **Even Out Panes** in the header to make them even.
- Right-click a tab for **Close**, **Close Others**, **Split Right**, and **Split Down**.
- Your panes and tabs come back the next time you open the project on this computer.

</webui-page-segment>

## 8. Export it

<webui-page-segment elevation="10">

To send a page to someone who doesn't use Task Proxy, choose **Export** at the top of the page, then save or copy it as:

| Format | Gives you |
|:---|:---|
| **PDF** | A document to print or send. Copied, it pastes as a file |
| **HTML** | A web page that opens in any browser. Copied, it pastes formatted |
| **Markdown** | Markdown any editor reads, without Task Proxy's components |
| **Web UI Markdown** | The page's own file as it is saved, for another project or a Web UI site |
| **Plain Text** | Just the text, for an email or a chat |

Variables are exported as their `{NAME}`, never their values.

</webui-page-segment>

## 9. Share it

<webui-page-segment elevation="10">

Commit the new files in `.taskproxy`, the page and `Navigation.json`, and push. Teammates get the page the next time they pull.

</webui-page-segment>

## See also

<webui-page-segment elevation="10">

[Task Proxy for teams](/for-teams)

</webui-page-segment>

<webui-flex justify="flex-end">
    <webui-button href="/tutorials/tasks" theme="primary" end-icon="chevrons-right">Continue to Plan work on the Tasks page</webui-button>
</webui-flex>
