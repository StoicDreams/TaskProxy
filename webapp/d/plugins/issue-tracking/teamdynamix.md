<webui-data data-page-title="TeamDynamix Plugin" data-page-subtitle="Your tickets, their feed, and your time, beside your code" data-page-description="Set up the TeamDynamix plugin for the tickets you're responsible for, with their feed and status, commits linked to them, and time logged."></webui-data>

## TeamDynamix inside Task Proxy

<webui-page-segment elevation="10">

The TeamDynamix plugin brings the tickets you're responsible for into Task Proxy, on your organization's own TeamDynamix: each one with its details and feed, a box to comment, its status changed in place, and a timer for the time you spend on it. Commits name their tickets, and each ticket's feed is told once a commit for it is pushed.

It adds **My Tickets** to the menu.

</webui-page-segment>

## Set it up

<webui-page-segment elevation="10">

1. Open **Tools**, the toolbox at the top right, choose its **Plugins** tab, and install **TeamDynamix**.
2. With your project open, open TeamDynamix's **Settings for This Project** in the same panel, and enter:
   - **Server:** your organization's TeamDynamix, such as `yourorg.teamdynamix.com`. For its sandbox, add `/SBTDWebApi`, as `https://yourorg.teamdynamix.com/SBTDWebApi`. This plugin needs it, since every organization has its own.
   - **Ticketing application id:** the number after `/Apps/` in a ticket's address in TeamDynamix.
   - **User name or BEID** and **Password or web services key:** your own TeamDynamix user name and password, or your organization's BEID and web services key, from **TDAdmin**, **Organization Details**.

TeamDynamix is set up one project at a time, so a project only reaches the server and sign-in it was set up with. The password or key is saved encrypted on your computer, only the TeamDynamix plugin can read it, and it's only sent to the server you named.

A BEID and web services key sign in as a service account rather than as you, so **My Tickets** lists everyone's open tickets.

</webui-page-segment>

## My Tickets

<webui-page-segment elevation="10">

**My Tickets** lists the open tickets you're responsible for, newest change first, with their status, priority, and who asked. Switch on **Everyone's tickets** to see every open ticket in the application.

Click a ticket to open it beside the list:

- **Status** changes in place. Click it and choose another.
- Its **Priority**, **Requestor**, who is **Responsible**, its **Type**, and its description.
- **Comment** adds to its feed, seen by everyone on the ticket.
- **Feed** lists its updates, with private ones marked.
- **Start Timer** times your work on it in Task Proxy's header.
- **Open in TeamDynamix**, for anything else.

</webui-page-segment>

## Commits and time

<webui-page-segment elevation="10">

In the **Git Controller**, **Tickets** beside the commit message lists your open tickets. Choose one and `TDX#48213` goes in the message. TeamDynamix doesn't link commits itself, so this is the plugin's own way of naming a ticket in a commit. Once the commit is pushed with **Sync after commit** on, the ticket's feed gets the commit's id, branch, message and link, and the ticket moves to the status you chose under **Once pushed, move … to**.

<webui-loop-video src="/video/loops/commit-ticket.mp4" poster="/video/loops/commit-ticket.webp" alt="Choosing a TeamDynamix ticket for a commit, choosing to move it to Resolved once pushed, starting its timer, and committing"></webui-loop-video>

Time from the header's timer, started from the Git Controller or with **Start Timer** on a ticket, is logged as a comment in the ticket's feed, such as "Spent 1h 30m: replaced the toner". It isn't a TeamDynamix time entry, so the ticket's estimate stays as it is. [Tickets for your commits](/plugins) covers the timer and its entries.

</webui-page-segment>

## What it can reach

<webui-page-segment elevation="10">

- **Websites:** only the server you name in its **Server** setting, over HTTPS.
- **Settings:** your server, ticketing application id, user name or BEID, and password or web services key.
- **Git:** nothing. Commits are linked through the Git Controller, which only puts the ticket's reference in the message you write.

The screenshots use a made-up organization called **Acme**.

</webui-page-segment>
