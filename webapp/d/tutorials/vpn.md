<webui-data data-page-title="Reach Private Servers with the Project VPN" data-page-subtitle="Tutorial: about 5 minutes" data-page-description="Import a project's OpenVPN profile so its database queries and port forwards reach private servers, without sending the rest of your computer through it."></webui-data>

## What the project VPN is for

<webui-page-segment elevation="10">

A project's databases and servers often sit behind a VPN. Turning on a VPN for your whole computer sends everything through it, needs admin rights, and is easy to forget. Task Proxy's **VPN** is a connection kept with the project that only Task Proxy uses:

- The rest of the computer never goes through it.
- Nothing on the computer changes: no network adapter, routes, or DNS, and no admin rights.
- It connects by itself when a query needs it, and disconnects when it's no longer used.

Click **VPN** among the project's screens at the bottom of the navigation. While the VPN is connected or connecting, a shield in the header shows it, and opens the page.

Set up and connect the VPN on the computer itself. A remote screen can't.

</webui-page-segment>

## 1. Import your profile

<webui-page-segment elevation="10">

1. Click **Import Profile**, at the top right.
2. Choose the `.ovpn` profile you use with the AWS VPN Client or another OpenVPN client.

The profile is kept encrypted on this computer, never in the project's files, since it holds certificates. Its name and what it holds show under **Profile**. **Import Another Profile** replaces it, and **Remove Profile** forgets it after asking.

It works with AWS Client VPN profiles that sign in with a username and password (Active Directory) or a client certificate, and OpenVPN servers set up the same way. A profile it can't use, such as one that signs in through a browser, says why when you import it.

</webui-page-segment>

## 2. Set up your sign-in

<webui-page-segment elevation="10">

1. Type your **Username**.
2. Under **Password from**, choose the secret variable that holds your password (set it in **Variables**), or **Ask each time** to type it by **Connect**.
3. Under **Disconnect when unused for**, choose how long it stays connected with nothing using it, from 5 minutes to 8 hours, or **Never**.
4. Click **Save Sign In**.

These are kept on this computer only. Until you save, a warning says there are changes that aren't saved, and **Revert** discards them.

A profile that signs in with its certificate alone says so. When the VPN asks for a one-time code, a field for it shows by **Connect**.

</webui-page-segment>

## 3. Connect

<webui-page-segment elevation="10">

You rarely need to: running a database query that needs the VPN connects it. To connect yourself, click **Connect**, and **Disconnect** when you're done.

While connected, the page shows how long, this computer's address in the VPN, the routes it reaches, and its DNS servers with the domains they answer for. When the server ends the session, the page says so and connects again the next time it's needed.

<webui-loop-video src="/video/loops/vpn.mp4" poster="/video/loops/vpn.webp" alt="A VPN profile imported on Task Proxy's VPN page, its sign-in saved with the password from a variable, then connected, with its address, routes and DNS"></webui-loop-video>

</webui-page-segment>

## 4. What goes through it

<webui-page-segment elevation="10">

| Goes through the VPN | When |
|:---|:---|
| Database query blocks | Their connection's server is in the VPN's routes, or a name its DNS knows |
| Request blocks and SurrealDB connections | Their host is one the VPN reaches |
| Port forwards | Always, while the VPN is connected |

Everything else goes directly, including log sources over SSH and scripts. A script reaches a server behind the VPN through a port forward.

</webui-page-segment>

## 5. Forward a port for your other tools

<webui-page-segment elevation="10">

A port forward makes an address on this computer, such as `127.0.0.1:15432`, that leads to a server through the VPN. Your SQL editor, or a script's `psql`, connects to that address without the VPN being on for the whole computer.

1. Click **Add Port Forward**, at the right of **Port Forwards**.
2. Under **Leads to**, choose one of the project's database connections, or type a **Name**, **Host**, and **Port**.
3. Keep the suggested **Port on this computer (127.0.0.1)**, or type another. Two forwards can't share one.
4. Click **Save Forward**.

Each forward is listed with its state and **Edit**, and listens while the VPN is connected. **Delete Forward**, beside **Cancel** in its dialog, removes it after asking.

</webui-page-segment>

<webui-flex justify="flex-end">
    <webui-button href="/tutorials/setup" theme="primary" end-icon="chevrons-right">Continue to Get a computer ready for a project</webui-button>
</webui-flex>
