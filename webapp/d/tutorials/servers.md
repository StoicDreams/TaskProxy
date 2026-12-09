<webui-data data-page-title="Run Commands on Your Servers" data-page-subtitle="Tutorial: about 4 minutes" data-page-description="Save the project's servers with the commands you run there often, and run each over SSH with one click, its output kept in Terminals."></webui-data>

## What Servers is for

<webui-page-segment elevation="10">

Restarting a service, clearing a cache, checking disk space, deploying by hand: the commands you run on a server over and over. **Servers** keeps each of the project's servers as a card with those commands as buttons, so you click one instead of signing in and typing it again.

Click **Servers** among the project's screens at the bottom of the navigation. With none saved yet, the page says what servers are for, with **Add Server**.

Servers are saved in the project's `.taskproxy/servers.json`, committed with the project, so everyone working on it has the same buttons. The Logs page and database connections can use them too.

</webui-page-segment>

## 1. Add a server

<webui-page-segment elevation="10">

1. Click **Add Server** at the top right.
2. Give it a **Name**, such as `Web 1`, which is what its card is called.
3. Choose its **Host** from **A host the project knows**, or type another.
4. Choose its **User**, or type one. Leave it empty to use your SSH settings (`~/.ssh/config`).
5. Choose its **Port**: **SSH's own**, or **Another port** with its **Port number**.
6. Choose its **Key file**: **Choose a Key File on This Computer** opens your desktop's file dialog in `~/.ssh`, or type its path in **Key file path**. Leave it empty to sign in with your SSH agent and settings.
7. Click **Save Server**.

A key file's path can name the project's variables, such as `~/.ssh/{ENVIRONMENT}.pem`, so each environment uses its own key.

Keep passwords out of servers: they're saved with the project. Use keys, or answer a password prompt in Terminals when it asks.

</webui-page-segment>

## 2. Add its commands

<webui-page-segment elevation="10">

In the server's dialog, under **Commands**, click **Add Command** for each one. Give it a name, which becomes its button, and the command, which the server's shell runs as written:

| Name | Command |
|:---|:---|
| Restart web | `sudo systemctl restart web` |
| Disk space | `df -h` |
| Clear cache | `rm -rf /var/cache/app/*` |

The trash button beside a row removes it. Click **Save Server** when you're done.

</webui-page-segment>

## 3. Run a command

<webui-page-segment elevation="10">

Click a command's button on the server's card. Rest the pointer on it first to see what it runs.

It runs with `ssh` in **Terminals**, which opens on it, named for the server and the command. Its output is kept with the project's runs, and a password, a key's passphrase, or `sudo` is answered right there in the terminal.

- Commands run only once the project is trusted, as its scripts do, and only the commands saved on the page.
- When the project's active environment is protected, Task Proxy asks before a command runs.

<webui-loop-video src="/video/loops/servers.mp4" poster="/video/loops/servers.webp" alt="A server added in Task Proxy with a Restart web command, saved, then run over SSH with its output in Terminals"></webui-loop-video>

</webui-page-segment>

## 4. Change or remove a server

<webui-page-segment elevation="10">

Click **Edit** on a server's card to change it or its commands. **Delete Server**, beside **Cancel** in that dialog, removes it and its commands from the project after asking. Nothing on the server itself changes.

</webui-page-segment>

<webui-flex justify="flex-end">
    <webui-button href="/tutorials/services" theme="primary" end-icon="chevrons-right">Continue to Start everything your project runs</webui-button>
</webui-flex>
