<webui-data data-page-title="Task Story Plugin" data-page-subtitle="Your project's problems, solutions, and tasks, in step with Task Story" data-page-description="Set up the Task Story plugin to keep a project's problems, solutions, and tasks the same in Task Proxy and on TaskStory.com, by itself."></webui-data>

## Task Story inside Task Proxy

<webui-page-segment elevation="10">

Task Proxy's **Tasks** page and <a href="https://www.taskstory.com" target="_blank" rel="noopener">Task Story</a> work the same way: define a problem, propose solutions, track the work in tasks, and publish the story once it's solved. The Task Story plugin keeps the two in step, so you can plan from a phone or with your team on Task Story, and have it all beside your code in Task Proxy.

What you add, change, finish, delete, or publish in either shows in both. Your tasks stay private to you in both.

<webui-loop-video src="/video/loops/task-story/sync.mp4" poster="/video/loops/task-story/sync.webp" alt="Task Proxy's Task Story page with a solution changed in both places, opened to compare the two versions, and Task Proxy's kept"></webui-loop-video>

</webui-page-segment>

## Set it up

<webui-page-segment elevation="10">

You need a Task Story name, chosen the first time you open <a href="https://www.taskstory.com" target="_blank" rel="noopener">Task Story</a>.

1. In Task Proxy, sign in to Stoic Dreams in **Settings**, on the **Account** tab. Task Story uses the same account.
2. Open **Tools**, the toolbox at the top right, choose its **Plugins** tab, and install **Task Story**.
3. With your project open, turn Task Story on for it in the same panel. It shows only in projects where you do.
4. Open **Task Story** from the menu, choose what to sync with (your own space, a team's, or one project in either), and click **See What Would Change**.
5. Look over what each side would get. Nothing has changed yet. Click **Start Syncing**.

Items with the same type and name on both sides are kept as one, rather than added twice.

<webui-loop-video src="/video/loops/task-story/connect.mp4" poster="/video/loops/task-story/connect.webp" alt="Choosing a Task Story space for a project, seeing what would be added to each side, and starting to sync"></webui-loop-video>

</webui-page-segment>

## Syncing by itself

<webui-page-segment elevation="10">

Once started, the project syncs when you open it, a few seconds after an item changes, and every two minutes while it's open. The top of the **Tasks** page says how it goes, with **Sync Now** to sync at once.

- **Different parts changed on each side** are all kept: a new summary here and a new status there both go across.
- **The same part changed on both sides** waits for you. An alert and the Task Story page show both versions, and you choose which to keep.
- **Deleted on one side** is deleted on the other, unless it changed there since. Then you're asked.
- **Published as a story** in either place, a problem becomes a story in both.

</webui-page-segment>

## Branches and teammates

<webui-page-segment elevation="10">

Problems and solutions are files in your repository, so they come and go with its branches. A file that's missing, or older than the last one synced, never deletes or changes anything in Task Story. It's listed on the Task Story page, where you can bring it back.

In a team's space, each problem and solution has an owner, and only they can change it. What you change in a teammate's stays in your project, listed with its owner's name.

</webui-page-segment>

## What it can reach

<webui-page-segment elevation="10">

- **Tasks:** the open project's problems, solutions, stories, and your tasks, to read and change.
- **Account:** Task Story, as you. Task Proxy sends its requests, so the plugin never sees your sign-in.
- **Websites and git:** nothing.

**Disconnect**, on the Task Story page, stops syncing. Both sides keep everything they have. The order of items, quick tags, and pictures in your text aren't synced.

</webui-page-segment>
