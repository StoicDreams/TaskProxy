<webui-data data-page-title="Proxy Terminal" data-page-subtitle="Run PowerShell scripts without PowerShell" data-page-description="Proxy Terminal is a fast shell for Windows, Mac, and Linux. Task Proxy has it built in, so your scripts run where PowerShell isn't installed."></webui-data>

<webui-page-segment elevation="10">

Task Proxy has Proxy Terminal built in. When PowerShell isn't installed, it runs your project's PowerShell scripts and page blocks with Proxy Terminal, and you can write pages' code in Proxy Terminal's own language too. It is also a shell you can install and use anywhere, with its documentation on stoicdreams.com.

<webui-flex gap="var(--padding)" wrap>
<webui-button theme="primary" start-icon="window_terminal|bordered" href="https://www.stoicdreams.com/products/proxy-terminal">Read the documentation</webui-button>
<webui-button theme="secondary" start-icon="rocket" href="https://www.stoicdreams.com/products/proxy-terminal/getting-started">Getting Started</webui-button>
<webui-button theme="shade" start-icon="github" href="https://github.com/StoicDreams/Terminal">View on GitHub</webui-button>
</webui-flex>

</webui-page-segment>

## What it is

<webui-page-segment elevation="10">
<webui-content src="https://www.stoicdreams.com/d/content/proxy-terminal/overview.md"></webui-content>
</webui-page-segment>

## Why use it

<webui-cards card-width="280" src="https://www.stoicdreams.com/cards/proxy-terminal/features.json"></webui-cards>

## Use it in Task Proxy

<webui-page-segment elevation="10">

Start a code block on a page with `proxsh` to run it with Proxy Terminal:

````markdown
```proxsh
ls --files | sort --by size -r | first 3
```
````

<webui-flex gap="var(--padding)" wrap>
<webui-link href="/tutorials/run-scripts" icon="terminal">Run Scripts tutorial</webui-link>
<webui-link href="https://www.stoicdreams.com/products/proxy-terminal/powershell" icon="file_code|bordered">What PowerShell it covers</webui-link>
</webui-flex>

</webui-page-segment>
