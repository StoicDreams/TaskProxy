<webui-data data-page-title="Follow, Search, and Watch Your Logs" data-page-subtitle="Tutorial: about 7 minutes" data-page-description="Add a project's log files, follow them live, search and count their entries, save reports, and get an alert when a pattern shows up."></webui-data>

## What Logs is for

<webui-page-segment elevation="10">

When something breaks, the answer is usually in a log: on your computer, in a folder of dated files, or on a server. **Logs** keeps the project's log sources in one place, so you can follow them as they're written, search everything they've ever said, and be told when an error shows up.

Click **Logs** among the project's screens at the bottom of the navigation. It has two tabs:

| Tab | What it does |
|:---|:---|
| **Live** | Shows new lines as they're written, the newest at the bottom, with filters and copying |
| **Search and Reports** | Searches, counts, and charts every entry of the sources you index |

**Log source**, under the header, chooses the source both tabs show.

</webui-page-segment>

## 1. Add a log source

<webui-page-segment elevation="10">

1. Click **Add Log Source**, at the header's right (or in the middle of the page while there are none).
2. Name the log, then choose where it is:

| Where | What to choose |
|:---|:---|
| **A file** | A file of the project. **Choose a Log File** opens its files as the Files page shows them, ignored ones included: click one, or find it by name, then **Choose**. For a file outside the project, type its path, such as `~/logs/app.log`. |
| **A folder's newest file** | A folder, then which files to follow under **Files followed, by name**, such as `*.log`. The newest match is followed until a newer one appears. |
| **A file on a server (SSH)** | One of the project's servers from the **Servers** page, then the file's path there. |
| **From a plugin** | A log a plugin set up in this project offers, such as a cloud service's log stream. |

3. Choose its **Format**, which says how its entries are read into fields such as time, level, and message. JSON lines, plain text, and ColdFusion's logs are built in.
4. Click **Save Source**.

A file is followed as it grows, and read again from its start when it's replaced or emptied, as logs are when they rotate.

Sources are saved in the project's `.taskproxy/logs/sources.json`, so they're committed with the project and everyone working on it has them. **Edit Source**, at the right of **Log source**, changes the one shown, and **Delete Source** in that dialog removes it from the project. The log itself is left alone.

Logs over SSH use your computer's own `ssh`, so your SSH settings and agent apply. Task Proxy never asks for a password there: a sign-in that needs one fails, and the log says so.

In a project you haven't trusted, only sources inside its folder are read. A source outside it says so until you trust the project.

<webui-loop-video src="/video/loops/logs-add-source.mp4" poster="/video/loops/logs-add-source.webp" alt="A log source added on Task Proxy's Logs page as a logs folder's newest .log file, read as JSON lines and indexed, then its lines shown"></webui-loop-video>

</webui-page-segment>

## 2. Follow it live

<webui-page-segment elevation="10">

The **Live** tab shows new lines as they arrive, keeping the last 20,000 lines of each source. Errors, warnings, and information are marked with a bar of their color, and a JSON line shows as its fields, the message first.

Narrow what you see:

- Type in **Filter** to show only lines with that text.
- The **Level** chips show **Errors**, **Warnings and errors**, **Info and up**, **Debug and up**, or **Every level**.
- The **Since** chips show the last 15 minutes, hour, day, or week, or **Any time**.

To keep a filter, click **Save as Filter** at the end of the **Saved** chips, name it, and click **Save Filter**. Click its chip to filter by it again, and again to see every line.

To share what you found, click a line to choose it, with Ctrl or Shift for more, then:

- **Copy Selected** copies the lines chosen, and **Copy Shown** copies every line the filter shows, for a ticket, a commit, or a page.
- **Copy Link** copies a link to those lines. Clicked in a page, or in a commit or ticket read in Task Proxy, it opens Logs on that source with those lines chosen.

**Clear** empties the list, and new lines arrive from then on. While lines are chosen, the list stops following the newest, so you can scroll up and read.

<webui-loop-video src="/video/loops/logs-server.mp4" poster="/video/loops/logs-server.webp" alt="Logs following an application log on a server, filtered to its upload errors by a saved filter, then Copy Shown"></webui-loop-video>

</webui-page-segment>

## 3. Index a source for searches and reports

<webui-page-segment elevation="10">

The **Live** tab only keeps recent lines. To search everything a log has said, turn on **Index for searches and reports** in its dialog, when you add it or from **Edit Source**. Until a source is indexed, **Search and Reports** says so and offers **Edit Source**.

Task Proxy then reads the source from its start into an index on this computer, every matching file of a folder included, and keeps reading it as it's written while the project is open. A rotated file isn't read twice. **Search and Reports** says how far each source has been read.

</webui-page-segment>

## 4. Search, count, and chart

<webui-page-segment elevation="10">

Open **Search and Reports** and type a search:

| Search | Finds entries |
|:---|:---|
| `timeout` | With that word, in any case |
| `to:pat@example.com` | Whose `to` field holds that text |
| `level=error` | Whose `level` field is exactly that |
| `file:*` | With any value in the `file` field |
| `-health` | Without that word |
| `"connection refused"` | With those words together |

**Since** limits the search to a recent time. Then:

- **Count by** a field, such as `to`, `app`, or `level`, lists each value with how many entries have it and their first and last times. Click a value to add it to the search.
- **Over time** counts the entries by hour, day, week, or month as bars. Click a bar to see only that time, and **Every Time** to go back.
- Choose entries to **Copy Selected**, or click **Export CSV** to save every entry found, with a column for each field.
- An entry that names a file has **Open File**, which opens it in Files.

To keep a search, click **Save as Report** at the end of the **Reports** chips, name it, and click **Save Report**. Reports are saved in `.taskproxy/logs/reports.json`, so your team gets them too.

<webui-loop-video src="/video/loops/logs-search.mp4" poster="/video/loops/logs-search.webp" alt="Searching the indexed logs for every email sent to one address, then counting them by day and by subject"></webui-loop-video>

</webui-page-segment>

## 5. Get an alert when a pattern shows up

<webui-page-segment elevation="10">

1. On the **Live** tab, open **Watched patterns** and click **Watch a Pattern**.
2. Type a pattern, such as `Exception`.
3. Optionally choose a page as its **Runbook**, such as the steps your team takes for that failure.
4. Click **Watch**.

A new line of that source with the pattern, in any case, raises an alert in Task Proxy, at most once every ten seconds for each pattern. With a runbook chosen, the alert offers **Open Runbook**. A pattern's **Edit** changes it, and **Stop Watching** in its dialog stops watching it.

</webui-page-segment>

## 6. Teach it your log's format

<webui-page-segment elevation="10">

When a log isn't JSON or one of the built-in formats, describe it once and its entries get fields you can search and count. Click **Edit Formats** to open the project's `.taskproxy/logs/formats.json` in Files, made with an example the first time. A format can name its CSV columns, or a pattern whose named parts become fields, where an entry starts so a stack trace stays with it, and which field holds the time. One format can extend another.

Rather not find every log yourself? Open **Tools**, choose its **AI** tab while on Logs, and in its **Guide** choose **Suggest log sources**. AI reads where the project writes its logs and proposes sources, each with a format when one fits. Only those you leave checked are saved, when you click **Apply**. It needs the project trusted.

</webui-page-segment>

<webui-flex justify="flex-end">
    <webui-button href="/tutorials/servers" theme="primary" end-icon="chevrons-right">Continue to Run commands on your servers</webui-button>
</webui-flex>
