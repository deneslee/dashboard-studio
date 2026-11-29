# Product brief

## What it is

Dashboard Studio is a tool for building **data apps**. A data app is a dashboard that shows data and also lets people act on it.

- Users build a dashboard on a grid. They drag, resize and configure **widgets**: charts, tables, KPIs, 3D views, node graphs, inputs and forms.
- Users arrange the dashboard in **sections**: page headers, grids, tabs and collapsible areas.
- Widgets read data from **datasources**: static files, APIs, databases and R.
- **Inputs** and **actions** let users filter data, select items, submit forms and write data back.
- **Plugins** add all of this: new widgets, datasources, actions, shell panels, search and an AI chat.

## Who uses it (v1)

- One workspace with many users.
- Three roles: `owner`, `editor`, `viewer`.

## What v1 must do

- Sign-in.
- Create, edit, save and view dashboards.
- Show charts from static and server-side datasources.
- Filter with inputs. Link widgets through variables.
- Run simple actions, including write-back to a datasource.
- Search everything from one place (Spotlight).
- Show help, context and an AI chat in the context bar.
- Show the UI in more than one language.

## What v1 does not do

- Third-party plugins, or plugins installed at runtime.
- Orgs, multi-tenancy and billing.
- Real-time co-editing.
- Offline mode.
- Editing on mobile. Mobile is view only.
- Public share links.
- Access to databases on a local network from the cloud.

## Quality goals

- Clear module boundaries. A plugin can be added, replaced or removed without changes to other plugins.
- One design system. All UI uses the same semantic tokens.
- A failed plugin never stops the app.
- The base (runtime, UI, shell, auth) can start other apps.
