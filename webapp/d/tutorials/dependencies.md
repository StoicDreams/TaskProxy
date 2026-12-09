<webui-data data-page-title="Keep Dependencies Up to Date" data-page-subtitle="Tutorial: about 5 minutes" data-page-description="See every package your project uses, which are outdated or vulnerable, and update one with its release notes in front of you."></webui-data>

## What Dependencies is for

<webui-page-segment elevation="10">

Finding out what's outdated usually means a different command for each package manager, and finding out what's vulnerable means another. **Dependencies** lists every package the project uses, from npm, Cargo, NuGet, and pip together, with the version used, what's newer, and any security notices.

Open a project and click **Dependencies** among the project's screens at the bottom of the navigation.

</webui-page-segment>

## 1. Check them

<webui-page-segment elevation="10">

Click **Check Dependencies**, at the header's right. Task Proxy reads every `package.json`, `Cargo.toml`, `.csproj`, and `requirements.txt` in the project, in any folder except git-ignored ones, and looks each package up in its registry (npm, crates.io, NuGet, or PyPI) and in osv.dev for security notices, from your computer.

Each row of the table shows:

| Column | What it shows |
|:---|:---|
| **Dependency** | Its name, its package manager, the file naming it, and **dev** for a development dependency |
| **Used** | The version used, from the lock file where there is one |
| **Newest in Range** | The newest version its range takes |
| **Newest** | The newest version of all, with a **patch**, **minor**, or **major** badge for how big the update is |
| **Notices** | Security notices for the version used. Rest the pointer on one for what it says and the version that fixes it |
| **Last Update** | How its last update went |

Click a column's title to sort by it. The button becomes **Check Again** once checked.

</webui-page-segment>

## 2. Narrow the list

<webui-page-segment elevation="10">

The **Show** chips narrow the list to **Outdated**, **Vulnerable**, or **Major Updates**, or show **All**. The **Manager** chips show one package manager's dependencies, such as only npm's in a project that has Rust too.

Turn on **Check Once a Day**, under the header, and Task Proxy checks again a day after the last check, whichever screen is open. It's set for this project, on this computer. When something is vulnerable, the alerts say how many, and the count is added to the **Tools** button's.

<webui-loop-video src="/video/loops/dependencies.mp4" poster="/video/loops/dependencies.webp" alt="Task Proxy's Dependencies page after a check, narrowed to the vulnerable packages, with the pointer on a security notice"></webui-loop-video>

</webui-page-segment>

## 3. Update one

<webui-page-segment elevation="10">

1. Click **In Range**, at a row's right, for the newest version its range takes, or **To Newest** to go past the range. Rest the pointer on either to see the command it runs.
2. The **Update … to …** dialog shows the release notes between the version used and the new one, taken from the package's GitHub releases where its registry names a repository. **Read More** opens its changelog or releases page.
3. Choose **On a Branch of Its Own** to switch to a new branch named `deps/` with the package and version first. A commit message for the update waits in the Git Controller, for you to read and commit.
4. Choose **Run the Tests After** to run the project's tests once the update ends (`npm test`, `cargo test`, `dotnet test`, or `python -m pytest`). Both choices are kept for the project.
5. Click **Update**, at the dialog's right.

The package manager runs in Terminals, in the folder of the file naming the package. The row's **Last Update** shows **Updating…**, then **Updated**, **Updated, tests passed**, or that it failed, with its exit code.

</webui-page-segment>

## 4. Update everything in range

<webui-page-segment elevation="10">

**Update … in Range**, at the header's right beside **Check Again**, updates every dependency that can stay within its range, without asking about each one. Afterward, run the project's tests if you didn't choose to, and click **Check Again**.

Updates run only in a trusted project. When a protected environment is active, Task Proxy asks first.

</webui-page-segment>

<webui-flex justify="flex-end">
    <webui-button href="/tutorials/triggers" theme="primary" end-icon="chevrons-right">Continue to Run scripts on their own with triggers</webui-button>
</webui-flex>
