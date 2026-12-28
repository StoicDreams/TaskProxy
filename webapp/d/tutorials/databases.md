<webui-data data-page-title="Query Your Databases from a Page" data-page-subtitle="Tutorial: about 6 minutes" data-page-description="Connect a project to SQL Server, PostgreSQL, MySQL, SQLite or SurrealDB, then run saved queries from its pages, safely, in each environment."></webui-data>

## What Databases is for

<webui-page-segment elevation="10">

The queries you run again and again, such as recent orders, a customer's account, or a stuck job, belong next to the docs that explain them. **Databases** keeps the project's database connections, and a query block on any of its pages runs against them, showing the results right under the block.

Task Proxy connects to **SQL Server**, **PostgreSQL**, **MySQL**, **SQLite** and **SurrealDB**.

Click **Databases** among the project's screens at the bottom of the navigation. Connections are saved in the project's `.taskproxy/databases.json`, committed with the project, so the team shares them. Passwords are never saved there.

</webui-page-segment>

## 1. Add a connection

<webui-page-segment elevation="10">

1. Click **New Connection** at the top right.
2. Give it a **Name**, such as `Orders`, and choose its **Kind**.
3. Choose its server from **A saved server**, one from the project's **Servers** page, or type it in **Server**.
4. Choose its **Port**: **The kind's own**, or **Another port** with its **Port number**.
5. Fill in its **Database** and **User**, and for SurrealDB its **Namespace**. For SQLite, choose one of the project's database files instead.
6. **Encryption** is always on. For a database on your own computer or a local address, choose **When offered**, **Required**, or **Off**. Turn on **Trust the server's own certificate** for a server that made its own.
7. Under **Password from**, choose the secret variable that holds the password, or **No password**.
8. Click **Save Connection**.

Each person sets the password variable in **Variables** on their own computer, so everyone uses their own sign-in and no password is committed.

Already set up the same database in another project? Choose it under **Import from another project**, at the top of **New Connection**, to fill everything in, then save. If this project has no value for its password's variable, that can be copied too.

Click the connection's **Test** button to check it. It says under the button how many tables it found, or why it couldn't connect.

<webui-loop-video src="/video/loops/databases.mp4" poster="/video/loops/databases.webp" alt="A connection named Orders added on Task Proxy's Databases page, saved, and tested, finding its two tables"></webui-loop-video>

</webui-page-segment>

## 2. Use a different database in each environment

<webui-page-segment elevation="10">

Turn on **A different database in each environment** to give Dev, Prod, and the project's other environments each their own server. The same query then runs against whichever environment is active, and each connection's card lists where it is in each one.

</webui-page-segment>

## 3. Add a query to a page

<webui-page-segment elevation="10">

On any page, add a `taskproxy-query` code block, with its title after a colon:

````markdown
```taskproxy-query:Recent orders
@connection Orders
@rows 500
SELECT id, customer, total, created
FROM orders
WHERE customer = {CUSTOMER}
ORDER BY created DESC
```
````

| Line | What it does |
|:---|:---|
| `@connection Orders` | Which connection it runs on. Needed when the project has more than one |
| `@rows 500` | The most rows it keeps. 1,000 by default |
| `@timeout 60` | How many seconds it may run. 30 by default |

Write a value as `{CUSTOMER}`, without quotes, for a page variable or one of the project's or global values. It's sent to the database as a parameter, never pasted into the query, so a value can't change what the query does.

Not sure of the tables? The block's **Tables** button lists the connection's tables, each opening to its columns and their types; click a column to copy its name. **Write with AI** asks what the query should find, and **Write the Query** drafts it, knowing the tables.

</webui-page-segment>

## 4. Run it

<webui-page-segment elevation="10">

Above the block are its connection and the environment it will run in. Click **Run Query**.

The results show under the block, with the connection, environment, and how long it took:

- A table you can sort by any column, a hundred rows at a time, with **Previous rows** and **Next rows**.
- **Copy as CSV** and **Export CSV** to take the results elsewhere.
- A choice of result, when the query returns more than one.

When rows were left out, it says so: raise `@rows` to keep more.

<webui-loop-video src="/video/loops/page-query.mp4" poster="/video/loops/page-query.webp" alt="A query block on a Task Proxy page run, its results shown as a table, then sorted by total"></webui-loop-video>

</webui-page-segment>

## 5. Know what's safe

<webui-page-segment elevation="10">

- A query that only reads can't change anything, even by mistake.
- A query that changes data shows **Changes data** above it, and asks first, with **Run Change**. A change can't be undone in Task Proxy.
- In a protected environment, you type the environment's name before a change runs.
- Queries run only once the project is trusted, as its scripts do. What ran, where, and when is kept with the project on this computer.

To remove a connection, click **Edit** on its card, then **Delete Connection** beside **Cancel**. Query blocks naming it stop working, and the database itself is left as it is.

</webui-page-segment>

<webui-flex justify="flex-end">
    <webui-button href="/tutorials/vpn" theme="primary" end-icon="chevrons-right">Continue to Reach private servers with the project VPN</webui-button>
</webui-flex>
