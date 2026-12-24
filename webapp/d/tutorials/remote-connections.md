<webui-data data-page-title="Use Task Proxy from Another Computer" data-page-subtitle="Tutorial: about 5 minutes" data-page-description="Turn on Remote Connections, then open your computer's Task Proxy from www.taskproxy.com in a browser anywhere, signed in to your account."></webui-data>

## What Remote Connections does

<webui-page-segment elevation="10">

**Remote Connections** lets you use Task Proxy on your computer from a browser somewhere else, such as a laptop or phone, on www.taskproxy.com. The browser shows your computer's own Task Proxy, running your computer's projects and scripts, so you can check on a build or a test run while you are away from your desk.

The browser connects straight to your computer. Your projects, files, and secrets stay on it.

You'll need a Stoic Dreams account, signed in to in both places: in Task Proxy on your computer, and with **Sign In** at the top of www.taskproxy.com.

</webui-page-segment>

## 1. Sign in on your computer

<webui-page-segment elevation="10">

In Task Proxy, open **Tools**, the toolbox at the top right, and choose its **Account** tab. Click **Sign in to Stoic Dreams**. Your browser opens StoicDreams.com: sign in there if it asks, and approve the sign-in when it shows the same code as Task Proxy.

Task Proxy keeps the sign-in in your system's keychain, so you only do this once.

<webui-loop-video src="/video/loops/account.mp4" poster="/video/loops/account.webp" alt="The Account tab of Tools, signing in to a Stoic Dreams account with a code shown in both places"></webui-loop-video>

</webui-page-segment>

## 2. Turn on Remote Connections

<webui-page-segment elevation="10">

1. Open **Tools** at the top right and choose **Account**. Sign in to your Stoic Dreams account if you haven't; **Remote Connections** shows below it once you're signed in.
2. Give this computer a name you'll recognize, such as "Work desktop", and click **Turn On**.
3. Choose whether to **Keep this computer awake**, so your browsers can reach it, or **Let this computer sleep as usual**. Its screen can still turn off.

<webui-loop-video src="/video/loops/remote-connections.mp4" poster="/video/loops/remote-connections.webp" alt="Remote Connections in the Account panel, turned on, with this computer's name and a browser that connected"></webui-loop-video>

</webui-page-segment>

## 3. Connect from a browser

<webui-page-segment elevation="10">

1. On the other device, open [www.taskproxy.com](/) and click **Sign In** at the top right, with the same account.
2. Click the account button at the top right. Its panel has **Connect to Your Computers**, a table of each computer with Remote Connections on. Click **Connect** on yours.
3. The site opens its [Remote Connections](/remote) page, which says **Connecting** while it takes a moment, then shows your computer's Task Proxy, filling the page.

A browser signed in to your account connects straight away: nobody has to approve it on the computer. If it can't connect, you're taken back to the table, where an alert under that computer says why.

On a phone, your computer's Task Proxy fills the screen and shows one thing at a time: the page, or Tools. The logo in the corner opens the start menu, with your projects and the rest of the buttons. Drag a finger to scroll and tap to click. Hold a finger still and lift it for a right click, or hold it then move it to drag.

Reloading the page connects again. **Disconnect**, or leaving the page, closes the connection, and the page then says **Not Connected**.

</webui-page-segment>

## 4. Choose what each browser may do

<webui-page-segment elevation="10">

A browser that connects is listed under **Browsers** in Task Proxy on your computer, and may do everything there. You can lower its level at any time:

| Level | It may |
|:---|:---|
| **View** | Look at projects, changes, and runs |
| **Work** | Also edit, set variables, and run trusted scripts |
| **Commit** | Also commit, pull, push, and change branches |

**Disconnect** ends its connection. **Remove** disconnects it and keeps it out for 10 minutes; **Let It Connect** lets it back sooner. **Show Activity** lists what each browser did, without what it sent.

A browser opens the app on a page of its own, so it never moves what you see on the computer. Turning Remote Connections on or off, and changing what a browser may do, can only be done on the computer itself.

</webui-page-segment>

## 5. Connect your computers to each other

<webui-page-segment elevation="10">

Task Proxy on one of your computers can use Task Proxy on another, signed in to the same account, just as a browser does. Turn on Remote Connections on both, then:

1. In **Tools**, **Account**, under **Remote Connections**, **Your Computers** is a table of your other computers. On the computer you want to use, turn on **Allow** for this one, check that the key code it shows matches the one this computer shows above its table, and choose **Allow**.
2. Back on this computer, click **Connect** in that computer's row. Until it's allowed there, its row says **Not allowed there**, and connects as soon as **Allow** is turned on.
3. Once connected, the screen button in its row shows that computer's Task Proxy here: its projects, Files, Git Controller and Terminals, working on that computer. While its screen has focus, your keys go to it, Tab included; press **Shift+Escape** to take them back.

<webui-loop-video src="/video/loops/your-computers.mp4" poster="/video/loops/your-computers.webp" alt="Your Computers in the Account panel connecting to another computer, then showing that computer's Task Proxy screen"></webui-loop-video>

**One way or both ways.** Allowing a computer lets it use the one that allowed it, and nothing more: it gets nothing on its own computer in return. For two computers to use each other, allow each on the other.

**Spreading the work:**

- **Run on:** when a connected computer has the open project too (the same git remote), page scripts, favorites, and scripts in Terminals offer a **Run on** choice. The script runs there, from that computer's own copy of the project, and its output shows in Terminals here.
- **AI on another computer:** on the **AI** tab, add **A provider on another of your computers** to write commit messages, reviews, and drafts with a model running there, such as its Ollama. Its keys stay on it.
- **Synced variables:** your computers that allow each other sync the tokens and other variables you choose while they're connected, so they stay the same on all of them ([Variables and environments](/tutorials/variables-and-environments)). Values go straight between your computers, never through our servers.
- **Three computers:** open one computer's screen from another, and its Write with AI can use a model on a third. Each step is a connection you allowed, and Task Proxy stops any command that would go round in a loop.

Task Proxy remembers each computer the first time it connects. If that computer's key changes, as after installing Task Proxy there again, its row says **Key changed**, and it connects only once you choose **Trust New Key**. A browser does the same: the alert under that computer says its key has changed, and it connects only once you choose **Trust the New Key** there.

</webui-page-segment>

## If it won't connect

<webui-page-segment elevation="10">

- **None of your computers show:** check Task Proxy is open on the computer, signed in to the same account, with Remote Connections on. Your Computers lists only the other computers, never the one you're on.
- **The computer answered, but no connection could be made:** when a direct connection isn't possible, as behind a firewall or between networks that hide their addresses, the connection goes through Task Proxy's relay, still encrypted end to end. If even that fails, update Task Proxy on the computer, or try another network, such as mobile data, in case this one blocks the relay.
- **Different versions:** update Task Proxy on the computer, or reload the page. A computer on an older version of Task Proxy, from before browsers connected without approval, can't be connected to until it's updated.
- **The browser was refused:** it was removed in Task Proxy on that computer in the last 10 minutes, or this device's clock is more than 2 minutes off.
- **Signing in doesn't stick:** your browser may be blocking the sign-in cookie. Allow cookies for the site, then sign in again.

</webui-page-segment>

<webui-flex justify="flex-end">
    <webui-button href="/tutorials" theme="primary" end-icon="graduation-cap">Back to All Tutorials</webui-button>
</webui-flex>
