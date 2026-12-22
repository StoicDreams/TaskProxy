<webui-data data-page-title="Start Everything Your Project Runs" data-page-subtitle="Tutorial: about 5 minutes" data-page-description="List the API, web app, worker, and database a project runs, then start, watch, and stop them together, each once those it waits for are healthy."></webui-data>

## What Services is for

<webui-page-segment elevation="10">

Most projects need a few things running while you work: an API, a web app, a worker, a database. **Services** starts them together, in the right order, watches that each stays healthy, and stops them together when you're done.

Click **Services** among the project's screens at the bottom of the navigation. With none listed yet, the page says what services are, with **Add Service**.

Services are saved in the project's `.taskproxy/services.json`, committed with the project, so the whole team starts the same things the same way. **Open services.json**, at the top right, opens the file in Files once it exists.

</webui-page-segment>

## 1. Add a service

<webui-page-segment elevation="10">

1. Click **Add Service** at the top right.
2. Under **What starts it**, choose **A script of the project**, one of its `.ps1` files, or **A command**, such as `npm run dev` or `docker compose up db`. It runs in PowerShell in the project's folder.
3. Under **Port it listens on**, choose none, one of the ports development servers use most (3000, 5173, 8080 and the like), or **Another port**.
4. Under **Healthy when**, choose how Task Proxy knows it's ready:

| Choice | Healthy once |
|:---|:---|
| **Running (or its port opening)** | It's running, or the port it listens on opens |
| **An address answers** | An address, such as `http://localhost:5173/`, answers |
| **A line in its output** | It prints a line, such as `Listening on` |
| **Another port opens** | Some other port opens |

5. Under **Waits for**, choose **After …** for each service that must be healthy first, such as the database before the API.
6. Turn on **Start it again when it stops on its own** to restart it if it stops, up to three times a minute.
7. Click **Save Service**.

</webui-page-segment>

## 2. Use the services your compose file already has

<webui-page-segment elevation="10">

When the project's folder has a `compose.yaml` (or `docker-compose.yml`), its services are listed too, with nothing to set up. Each starts with `docker compose up` and its name, after those it `depends_on`, and is healthy once the first port it publishes opens.

They belong to the compose file, so they have no **Edit**. To leave them out, add `"compose": false` beside `"services"` in `services.json`.

</webui-page-segment>

## 3. Start, watch, and stop them

<webui-page-segment elevation="10">

Click **Start All** to start every service, each once those it waits for are healthy, and **Stop All** to stop them. Each service also has its own **Start** and **Stop** button, named for it, such as **Start Web**.

Each shows its state:

| State | Means |
|:---|:---|
| **Starting** | Started, and waiting for its health check to answer |
| **Healthy** | Its health check answered |
| **Failing** | Its check stopped answering, its port is taken (with what holds it), or it stopped on its own |
| **Stopped** | Stopped |

How many are healthy shows above them, and failing services are added to the count on the **Tools** button, whichever screen you're on.

Click a service's **Show … Output** button, such as **Show Web's Output**, to open its terminal in **Terminals**. Lines that read as errors, such as `ERROR`, `fatal`, an exception, or `failed`, are marked in red so they stand out.

<webui-loop-video src="/video/loops/services.mp4" poster="/video/loops/services.webp" alt="Task Proxy's Services page starting the database, then the API and web app that wait for it, each turning healthy in order, then the web app's output in Terminals"></webui-loop-video>

</webui-page-segment>

## 4. Start them when the project opens

<webui-page-segment elevation="10">

Turn on **Start them when this project opens** to start every service whenever you open the project, and stop them when you open another. It's kept on this computer only, so it doesn't change anyone else's.

Services run only once the project is trusted, as its scripts do. In a protected environment, Task Proxy asks before they start.

</webui-page-segment>

## 5. Let AI find them

<webui-page-segment elevation="10">

Open **Tools**, choose its **AI** tab while on Services, and in its **Guide** choose **Suggest the project's services**. AI reads the project's compose file, `package.json` scripts, scripts, and config with ports, and proposes services with what starts them, their port, health check, and order, each saying why. Only those you leave checked are saved, when you click **Apply**.

</webui-page-segment>

<webui-flex justify="flex-end">
    <webui-button href="/tutorials/databases" theme="primary" end-icon="chevrons-right">Continue to Query your databases from a page</webui-button>
</webui-flex>
