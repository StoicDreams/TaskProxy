<webui-data data-page-title="Plan Work on the Tasks Page" data-page-subtitle="Tutorial: about 5 minutes" data-page-description="Keep a project's problems, solutions and tasks in one list, filter it with a click, order it by dragging, and publish a solved problem as a story."></webui-data>

## What the Tasks page is for

<webui-page-segment elevation="10">

Ideas in one document, planned work in another, and finished work waiting for a check in a third: moving an item means cutting and pasting, and nothing links an idea to the work that answered it. **Tasks**, among a project's screens at the bottom of the navigation, keeps all of it in one list.

- **Problems** say what's wrong or missing, from the user's side: who has it, and how to see it.
- **Solutions** answer a problem, with what was found and how it's tested.
- **Tasks** are small pieces of your own work.

Each problem, solution, and story is a small markdown file in the project's `.taskproxy/data/` folder, committed with it, so your team gets the same list from git, and a pull request shows exactly what changed. Your tasks are private to you: Task Proxy keeps them encrypted on your computer, never in the project.

</webui-page-segment>

## 1. Show what you need

<webui-page-segment elevation="10">

Toggles above the list choose what it shows, a click each: types, statuses such as **Planned** and **In Progress**, and quick tags such as **bug** and **blocked**. **Show only items tagged** narrows it to one problem and everything linked to it. Your choices are kept for the project.

The list is in priority order. Drag an item up or down to change it; only that item changes.

Choose an item to open it beside the list. **Details** shows everything written about it, and each other tab is one field, with the question it answers. Status and quick tags are a click away, and **Link to an Item** links it to its problem from a list, with nothing to type.

<webui-loop-video src="/video/loops/tasks.mp4" poster="/video/loops/tasks.webp" alt="The Tasks page showing only problems, one opened beside the list, set In Progress, its Who field written and saved, then a task dragged to the top of the list"></webui-loop-video>

</webui-page-segment>

## 2. Publish a solved problem as a story

<webui-page-segment elevation="10">

When every solution of a problem is **Done** or **Cancelled**, **Publish Story** appears on the problem. It shows the story first: the problem, the solutions **Implemented** and the ones **Dropped**. Publishing keeps that one story, listed on the **Stories** tab and searchable, and removes the problem and its solutions from the list. Git keeps their history.

<webui-loop-video src="/video/loops/tasks-story.mp4" poster="/video/loops/tasks-story.webp" alt="A problem with one solution done and one cancelled published as a story, then shown on the Stories tab"></webui-loop-video>

</webui-page-segment>

## Write better problems and stories

<webui-page-segment elevation="10">

Two guides from Task Story, our web app for teams that work this way in a shared space:

- [Problem statement template](https://www.taskstory.com/guides/problem-statement-template): how to describe a problem without choosing its answer, with a worked example
- [How to record rejected solutions](https://www.taskstory.com/guides/record-rejected-solutions): what to note about a solution you drop, so nobody has to try it again

</webui-page-segment>

## More you can do

<webui-page-segment elevation="10">

- **New Item** gets the toggles' tags, so a solution added while showing one problem is linked to it.
- **Import Pages** turns a project's existing ideas, tasks and review pages into items, with AI suggesting which problem each solution answers if you've set it up. The pages are kept.
- **This Computer** keeps your own items, in no project, and syncs them with your other computers when you turn it on, directly between them. **Every Project** lists every project's items together.
- **[Task Story](/plugins/issue-tracking/task-story)** can hold the same items: its plugin keeps a project in step with your space or a team's by itself, so you can plan from a phone too.
- If someone changes an item's file while you edit it, saving shows both versions for you to choose.

</webui-page-segment>

<webui-flex justify="flex-end">
    <webui-button href="/tutorials/variables-and-environments" theme="primary" end-icon="chevrons-right">Continue to Use variables, secrets, and environments</webui-button>
</webui-flex>
