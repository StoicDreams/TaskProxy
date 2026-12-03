<webui-data data-page-title="Edit Your Project's Docs" data-page-subtitle="Tutorial: about 5 minutes" data-page-description="Edit your project's markdown docs with a live preview, and turn a folder of markdown files into Task Proxy pages."></webui-data>

## Edit markdown with a live preview

<webui-page-segment elevation="10">

**Files** edits every file in your project, the markdown ones such as `README.md` or the files in a `docs` folder included. Open it from the folder icon at the bottom of the left navigation.

1. Click the file in the tree. Folders open as you click them, and **Find files by name** finds a file anywhere in the project.
2. Edit the markdown. **Preview** shows it drawn, and **Raw** goes back to the text.
3. Click **Save**, or press **Ctrl+S**, to write the file, or **Revert** to throw away your changes.

Changes you haven't saved are kept with the project, even when you leave the page or close Task Proxy, until you save or revert them.

<webui-loop-video src="/video/loops/files-markdown.mp4" poster="/video/loops/files-markdown.webp" alt="Files with README.md open, a Support section typed at its end, then shown drawn in Preview"></webui-loop-video>

</webui-page-segment>

## Turn your docs into pages

<webui-page-segment elevation="10">

Already have a `docs` folder? Task Proxy can turn its markdown files into pages, nested in the navigation the way the files are nested in their folders.

1. Open **Settings** from the Task Proxy logo at the top left, and choose the **Import** tab.
2. Pick the **Folder** to import, or **The whole project**.
3. Under **Place the pages**, choose **In a new folder**, and give it a **Folder name**, or **At the top of the navigation**.
4. Click **Import Pages**.

Links between the files open their new pages, and images and videos the files show by relative address, such as `images/setup.png`, show on the pages too. The files themselves are only read, never changed.

With AI set up, **Suggest with AI** proposes each page's title, description, and navigation folder before you import. Change anything you like first. See [Write with AI](/tutorials/ai).

<webui-loop-video src="/video/loops/page-import.mp4" poster="/video/loops/page-import.webp" alt="Settings' Import tab, importing a folder of markdown files as pages"></webui-loop-video>

</webui-page-segment>

## Bring one file into a page

<webui-page-segment elevation="10">

To add a single file to a page you already have, click **Import** at the top of the page, choose the **Markdown file**, and whether it goes **Before this page's content** or **After this page's content**. An empty page takes the file as its content.

</webui-page-segment>

## Then commit it

<webui-page-segment elevation="10">

Your edits, and imported pages, are ordinary file changes, so they show up in the **Git Controller**, ready to review and commit. See [Review, commit, and sync your changes](/tutorials/commit-and-sync).

Docs or pages? Use docs for things people read anywhere, such as on GitHub. Use [Task Proxy pages](/tutorials/team-pages) for steps people carry out in Task Proxy, with scripts they can run.

</webui-page-segment>

<webui-flex justify="flex-end">
    <webui-button href="/tutorials/plugins" theme="primary" end-icon="chevrons-right">Continue to Add a plugin</webui-button>
</webui-flex>
