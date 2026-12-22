<webui-data data-page-title="See Everything About a Part" data-page-subtitle="Tutorial: about 6 minutes" data-page-description="Gather an app, form or service's errors, commits, docs, tickets, scripts and code in one view on the Parts page."></webui-data>

## What Parts is for

<webui-page-segment elevation="10">

A part is anything you look into as one: an app, a form, a service. When the contact form breaks, you want its errors, the commits that changed it, its docs, its tickets, its scripts and its code, without hunting for each. **Parts** gathers them in one view.

Click **Parts** among the project's screens at the bottom of the navigation. It lists the project's parts as cards under their groups, each with **Edit** and **Open**. With none yet, the page says what parts are, with **Add Part**.

Parts are saved in the project's `.taskproxy/parts.json`, committed with it, so your team shares them.

</webui-page-segment>

## 1. Add a part

<webui-page-segment elevation="10">

Click **Add Part** at the top right. Everything is chosen from the project's own folders, pages, scripts and logs, so nothing needs remembering. Only a name is required, and **Save Part** stays at the bottom right while the rest scrolls.

1. **About:** give it a **Name**, a **Group** such as Apps or Forms (groups other parts use are offered with a click), and a **Description** saying what it is.
2. **Code:** **Choose a File or Folder** opens the project's files as the Files page shows them. Click one, or find it by name, then **Choose**. Each shows as a chip you can remove. A pattern such as `site/forms/contact*` can be typed under **Or a pattern** instead.
3. **Docs:** find the project's pages by title or nav folder, and click one to add it.
4. **Scripts:** **Choose Scripts** opens the project's PowerShell scripts. Click each one you want, then **Add**.
5. Click **Save Part**.

Choosing a folder under **Code** also offers suggestions: a name from the folder, the scripts inside it, and the project's pages that name it. Each is added only when you click it, and the close button beside them dismisses them.

</webui-page-segment>

## 2. Connect its logs and tickets

<webui-page-segment elevation="10">

**Logs:** a part's errors come from the logs indexed on the Logs page, so mark its sources **Index for searches and reports** there first.

1. Choose a **Source** and a **Field**, such as `form`.
2. Click one of the field's values, shown with how many entries have it, to add it to the search, such as `form=contact`.

How many indexed entries the search finds shows as you go. You can also type a search in **Log search**.

**Tickets:** with a ticket plugin such as Jira or Azure DevOps set up for the project:

- **Ticket search** lists the open tickets it finds, everyone's, not only yours. The dialog shows the ones it finds now.
- **Add a link** offers the ticket plugins' pages and Task Proxy's screens, named for you. A web address can be added instead, with a **Link name** and **Add Link**.

A link to a plugin's create page, such as Jira's, also lets you make a ticket from the part's log entries, filled in with the entries you chose.

</webui-page-segment>

## 3. Look into a part

<webui-page-segment elevation="10">

Click **Open** on a part. It shows beside the list, everything about it together. When the window is too narrow for both, one shows at a time, with a strip at the side that shows the other. With many parts, **Find a part** narrows them by name, group, or description.

| Section | Shows |
|:---|:---|
| **Errors** | Its errors in the last 14 days, counted by day, with the newest listed. **Open in Logs** shows its search on the Logs page |
| **Recent commits** | Commits that changed its code, from whichever repository holds it, nested ones included |
| **Docs** | A button for each of its pages |
| **Tickets** | A button for each link, and the open tickets its ticket search finds, each opening in your browser |
| **Scripts** | A button that runs each script in Terminals, asking first in a protected environment |
| **Code** | Its files and folders, each with **Open in Files** |

It works the other way round too: a log entry its search finds, on the Logs page's **Search and Reports** tab, has a button that opens the part here.

**Edit** sits at the right of the part's name. **Delete Part**, in the Edit dialog beside **Cancel**, asks first, and leaves the part's code, logs and pages as they are.

<webui-loop-video src="/video/loops/parts.mp4" poster="/video/loops/parts.webp" alt="A part named Contact form opened in Task Proxy, showing its errors from the logs, recent commits, docs, tickets, scripts and code, then its errors opened in Logs"></webui-loop-video>

</webui-page-segment>

## Let AI suggest parts

<webui-page-segment elevation="10">

On the Parts page, open the [AI Guide](/tutorials/ai-guide), in Tools' **AI** tab, and choose **Suggest the project's parts**. AI reads the project's folders, files that route, pages, log formats and scripts, with secret values masked, and proposes parts with their code, group, docs, log search and scripts. New and changed ones show checked, each saying why. Only those you leave checked are saved, with **Apply**.

</webui-page-segment>

## Many parts, from a script

<webui-page-segment elevation="10">

`.taskproxy/parts.json` is plain JSON, so a project with many forms or models can write its parts with a script of its own, for example from a folder of forms:

```json
{
  "parts": [
    {
      "id": "contact-form",
      "name": "Contact form",
      "group": "Forms",
      "description": "The site's contact form",
      "code": ["site/forms/contact*"],
      "logs": "form=contact",
      "docs": [],
      "tickets": [{ "name": "Shop board", "to": "https://example.com/board" }],
      "scripts": [],
      "ticketSearch": ""
    }
  ]
}
```

</webui-page-segment>

<webui-flex justify="flex-end">
    <webui-button href="/tutorials/logs" theme="primary" end-icon="chevrons-right">Continue to Follow, search, and watch your logs</webui-button>
</webui-flex>
