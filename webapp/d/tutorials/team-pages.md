<webui-data data-page-title="Build a Page for Your Team" data-page-subtitle="Tutorial: about 10 minutes" data-page-description="Add a page to the navigation, write it in markdown, attach runnable scripts, and share it with your team through the repository."></webui-data>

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

The quickest way: click the **New Page** button (the plus) at the bottom of the left navigation, or right-click a page or folder there and choose **New Page After** or **New Page in Folder**. Type its name, and click **Make Page**. The new page opens with a segment ready to type in.

<webui-loop-video src="/video/loops/page-new.mp4" poster="/video/loops/page-new.webp" alt="Right-clicking a page in the navigation, choosing New Page After, naming the page, and the new page opening beside it"></webui-loop-video>

The same right-click menu, and the **Page** menu at the top of a page, rename a page, move it up or down, or delete it. A deleted page's file goes to your system's trash, where you can restore it.

To arrange many pages at once:

1. Open the **Navigation Manager** from the compass icon at the bottom of the left navigation.
2. Click **Add Page**, or **Add Folder** to group pages together.
3. Type a **Name**, and pick an icon from **Icon Search**.
4. Drag items to reorder them, or to move a page into a folder.
5. Click **Save**. **Cancel** throws away your changes.

<webui-loop-video src="/video/loops/nav-manager.mp4" poster="/video/loops/nav-manager.webp" alt="The Navigation Manager, with the project&#x27;s pages and folders on the left and Icon Search on the right"></webui-loop-video>

</webui-page-segment>

## 2. Write the page

<webui-page-segment elevation="10">

Open the new page from the left navigation.

1. Click the header at the top to give the page a title and subtitle.
2. Click **Add** to add a segment. Each segment is a heading, a block of text, or a line.
3. Click a segment's edit button to open its editor. Pick its type from the row at the top: **segment** for text, **h1** to **h6** for headings, or **line break**. Type its content in markdown, and click the edit button again to close it.
4. Use the editor's buttons to **Move Up**, **Move Down**, **Add Below**, **Duplicate**, **Split** at the caret, **Merge Down**, or **Delete** a segment. **Undo Delete** puts a deleted segment back. You can also drag a segment by its edit button, or right-click the edit button for the same choices.
5. Press **Ctrl+S** (**Cmd+S** on a Mac), or click **Save**.

A few shortcuts:

- **Write with AI** in a segment's editor drafts it from what you describe, for you to read and change. See [Write with AI](/tutorials/ai).
- **Import** at the top of the page brings in one of the project's markdown files, before or after what is there. To turn a whole folder of docs into pages, see [Edit your project's docs](/tutorials/docs).
- Images and videos from the project show by their address relative to the page's file in `.taskproxy/pages`, such as `![Setup](../../docs/images/setup.png)`, as they would beside the file in your repository. Right-clicking an image offers **Copy image**.
- **Paste a screenshot** into a segment's editor with Ctrl+V, or **drop pictures and videos** onto a segment from your file manager. Task Proxy copies them into the project's `.taskproxy/media` folder, so they're committed with the page, and adds them to the segment. Pictures show in the page, and videos in VP8, VP9 or AV1 (as WebM, MP4, MOV or Matroska files) play right in it.

<webui-loop-video src="/video/loops/page-picture.mp4" poster="/video/loops/page-picture.webp" alt="A picture dropped onto a segment being edited, added to its markdown, shown in the page, and the page saved with Ctrl+S"></webui-loop-video>

<webui-loop-video src="/video/loops/page-edit-segment.mp4" poster="/video/loops/page-edit-segment.webp" alt="A segment open for editing, with its type picked from a row of options, a Delete button, its markdown on the left, and a preview on the right"></webui-loop-video>

</webui-page-segment>

## 3. Add scripts

<webui-page-segment elevation="10">

A fenced code block marked `pwsh`, `powershell`, or `ps1` becomes a script with a run button:

````markdown
Drops and reseeds the local database. Your data is lost.

```pwsh
$databaseName = 'acme_dev'
npm run db:reset -- --database $databaseName
```
````

If a variable called **databaseName** is set, Task Proxy puts its value into the script in place of `'acme_dev'` when it runs. Each teammate can then use their own value without editing the page. See [Use variables, secrets, and environments](/tutorials/variables-and-environments).

You can also show a variable's value in the page text. Write its name in capitals inside braces, so a variable named `api_url` shows as `{API_URL}`.

</webui-page-segment>

## 4. Run a step

<webui-page-segment elevation="10">

Click the run button on a script. The first time you run a script from a project, Task Proxy shows you the script, with long values masked, and asks whether you trust the project. Scripts can do anything your user account can, so only trust projects you know.

The script runs in the Terminal Manager, which opens to show its output.

<webui-loop-video src="/video/loops/page-script-confirm.mp4" poster="/video/loops/page-script-confirm.webp" alt="The Run Script From This Project prompt, showing the script with its value masked, and a Trust Project and Run button"></webui-loop-video>

</webui-page-segment>

## 5. Share it

<webui-page-segment elevation="10">

Commit the new files in `.taskproxy`, the page and `Navigation.json`, and push. Teammates get the page the next time they pull.

</webui-page-segment>

## See also

<webui-page-segment elevation="10">

[Task Proxy for teams](/for-teams)

</webui-page-segment>

<webui-flex justify="flex-end">
    <webui-button href="/tutorials/variables-and-environments" theme="primary" end-icon="chevrons-right">Continue to Use variables, secrets, and environments</webui-button>
</webui-flex>
