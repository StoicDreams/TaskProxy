<webui-data data-page-title="Task Proxy Privacy Policy" data-page-description="What Task Proxy and www.taskproxy.com keep, what they send, and the choices you have."></webui-data>

<webui-quote theme="primary">

Last updated December 6, 2026. This notice covers www.taskproxy.com and the Task Proxy app, both made by Stoic Dreams LLC. The app works on your own computer: your projects, pages, scripts, and secrets stay there, and nothing is sent anywhere unless a feature you use needs it. The website collects only what is described below.

</webui-quote>

<webui-myfi-storage-consent></webui-myfi-storage-consent>

## The Website

<webui-page-segment>

- **Analytics:** www.taskproxy.com uses Google Analytics to understand how the site is used. It uses cookies to collect the pages you visit, how you got here, your browser, and your general location. You can opt out with [Google's opt-out browser add-on](https://tools.google.com/dlpage/gaoptout). The site shows no ads.
- **Browser storage:** the site keeps your settings, such as its theme, in your browser's storage.
- **Your Stoic Dreams account:** signing in is optional, and needed only for Remote Connections. Signing in goes through Stoic Dreams' account service (api.myfi.ws), which keeps your session in a secure cookie. What that service keeps about your account is covered by Stoic Dreams' privacy notice at [www.stoicdreams.com](https://www.stoicdreams.com/privacy).
- **Remote Connections:** when you connect to your computer's Task Proxy from the site, your browser makes a key that stays in it, our service passes the first signed messages between your browser and your computer, and everything after that goes directly between them, encrypted. What you see and do there stays between your browser and your computer.
- **Feedback and email:** what you send us with the feedback form or by email is kept so we can answer it.
- **Servers:** like any website, the servers that host it, and cdn.myfi.ws, which serves its files, see your network address and keep logs for security, which are not linked to accounts.

We don't sell or rent your information. We share it only with the service providers that run the site for us (hosting and Google Analytics), when the law requires it, or as part of a transfer of our business under this same notice.

</webui-page-segment>

## The App: What Stays on Your Computer

<webui-page-segment>

- **Your projects:** Task Proxy reads and changes the files of the projects you add, only on your computer. Their pages, navigation, and variable definitions are saved in each project's `.taskproxy` folder, where they are shared only the way the rest of the project is, such as through your Git server.
- **Your settings and values:** the list of your projects, your settings, and your variables' values, secrets included, are saved in Task Proxy's own data folder, encrypted (AES-256-GCM) with a security key kept in your operating system's credential manager. They are never saved in a project's folder.
- **What scripts print:** the output of the scripts you run, and the processes listed in Processes, are kept in memory while Task Proxy runs.
- **Websites in pages:** a website a page shows keeps its own sign-ins and data in a folder of Task Proxy's own, apart from Task Proxy and from other projects.

Task Proxy has no analytics, advertising, or tracking, and it doesn't report how you use it.

</webui-page-segment>

## The App: What Is Sent, and Only When You Use It

<webui-page-segment>

- **Your Git servers:** the Git Controller fetches, pulls, and pushes with the remotes your repositories name, sending your access token only to the server it is for. It also asks GitHub or GitLab for the CI status of your branches.
- **AI providers:** Write with AI sends what you are working on (the changes for a commit or review, the page, file, or script you are writing, or the files you import) to the AI provider you set up, and nothing until you ask. What that provider does with it is up to its own terms. A chat with AI sends your messages, what you attach, and what it reads in the project to do what you ask. Your variables' values are never sent, but a provider that can read the project's files, such as Claude Code with Look at the project on or in a chat, can read any file in it. API keys you give Task Proxy are kept encrypted on your computer and sent only to their provider.
- **Plugins:** a plugin you install can reach only the services it lists, such as Jira for the Jira plugin, with the settings you give it for a project.
- **Your Stoic Dreams account:** signing in is optional. When you sign in, Task Proxy keeps the session in your operating system's credential manager and learns only your account's id and name, never your email address.
- **Feedback:** a message you send with Feedback goes to Stoic Dreams, with your account when you're signed in.
- **Remote Connections:** when you turn it on, your computer is listed under your Stoic Dreams account, and our service (api.myfi.ws) passes the first signed messages between it and a browser signed in to your account, or another of your computers that you allow. Everything after that goes directly between the two, encrypted. The list of browsers that connected and computers you allowed, the keys of the computers you connected to, and the log of what they did are kept only on your computer.
- **Updates and downloads:** Task Proxy loads icons and parts of its screens from cdn.myfi.ws, and checks there for new versions of itself, its plugins, and its language packs when you ask, or every six hours with automatic checks on. These requests say what is asked for, and, as with any request, the server sees your computer's network address. They carry nothing about you or your projects.
- **Websites you open:** a website a page shows, or a link you follow, is visited as a browser would visit it.

</webui-page-segment>

## Your Choices

<webui-page-segment>

- In the app, every feature that sends something, other than loading icons and parts of its screens, is one you choose to use or turn on, and you can stop using it at any time.
- On the website, you can block or delete its cookies and storage in your browser's settings, and opt out of Google Analytics with the link above.
- To see, correct, or delete what Stoic Dreams holds about your account, or your feedback, email [support@stoicdreams.com](mailto:support@stoicdreams.com) from your account's address. We answer within 30 days, and won't treat you differently for asking.

</webui-page-segment>

## Visitors Outside the United States

<webui-page-segment>

Stoic Dreams LLC is based in the United States, and information it receives is processed there. If you are in the European Economic Area, the United Kingdom, or a place with similar laws, we use your information to provide what you ask for, for our legitimate interests in running and securing the site, to meet legal obligations, and, for analytics where the law requires it, with your consent, which you can withdraw at any time. You can also object to our use of your information, ask us to limit it, ask for a copy, and complain to your local data protection authority.

</webui-page-segment>

## Children

<webui-page-segment>

Task Proxy is a tool for developers and isn't directed to children under 13. If you believe a child under 13 has given us personal information, email [support@stoicdreams.com](mailto:support@stoicdreams.com) and we will delete it.

</webui-page-segment>

## Changes to This Notice

<webui-page-segment>

When this notice changes, we post the new version here, and with the next version of the app, with the date at the top changed.

</webui-page-segment>
