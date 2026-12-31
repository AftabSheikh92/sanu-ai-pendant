# sanu-ai-pendant

Repository documentation.

<!-- GITDIAGRAM:START -->
## 🏗️ Architecture

```mermaid
flowchart TD

subgraph group_sanu_dashboard["SANU Dashboard"]
  node_dashboard_and_navigation["Dashboard and navigation<br/>[index.html]"]
  node_overview_activity["Overview activity<br/>[index.html]"]
end

subgraph group_personal_memory["Personal Memory"]
  node_memory_actions["Memory actions<br/>[index.html]"]
  node_memory_list["Memory list<br/>[index.html]"]
end

subgraph group_reminders["Reminders"]
  node_reminder_actions["Reminder actions<br/>[index.html]"]
  node_reminder_list["Reminder list<br/>[index.html]"]
end

subgraph group_preferences["Preferences"]
  node_settings_and_data_controls["Settings and data controls<br/>[index.html]"]
  node_browser_localstorage[("Browser localStorage")]
end

node_dashboard_and_navigation -->|"navigates screens"| node_overview_activity
node_dashboard_and_navigation -->|"opens memory"| node_memory_actions
node_dashboard_and_navigation -->|"opens reminders"| node_reminder_actions
node_overview_activity -->|"activity feed"| node_dashboard_and_navigation
node_memory_actions -->|"reads and saves memories"| node_browser_localstorage
node_memory_actions -->|"renders memories"| node_memory_list
node_memory_actions -->|"logs saved memory"| node_overview_activity
node_memory_list -->|"deletes memories"| node_browser_localstorage
node_memory_list -->|"refreshes count"| node_overview_activity
node_reminder_actions -->|"saves reminders"| node_browser_localstorage
node_reminder_actions -->|"renders reminders"| node_reminder_list
node_reminder_actions -->|"logs created reminder"| node_overview_activity
node_reminder_list -->|"deletes reminders"| node_browser_localstorage
node_settings_and_data_controls -->|"saves settings and clears data"| node_browser_localstorage
node_settings_and_data_controls -->|"refreshes memory view"| node_memory_list
node_settings_and_data_controls -->|"refreshes reminders"| node_reminder_list

click node_dashboard_and_navigation "https://github.com/AftabSheikh92/sanu-ai-pendant/blob/main/index.html"
click node_overview_activity "https://github.com/AftabSheikh92/sanu-ai-pendant/blob/main/index.html"
click node_memory_actions "https://github.com/AftabSheikh92/sanu-ai-pendant/blob/main/index.html"
click node_memory_list "https://github.com/AftabSheikh92/sanu-ai-pendant/blob/main/index.html"
click node_reminder_actions "https://github.com/AftabSheikh92/sanu-ai-pendant/blob/main/index.html"
click node_reminder_list "https://github.com/AftabSheikh92/sanu-ai-pendant/blob/main/index.html"
click node_settings_and_data_controls "https://github.com/AftabSheikh92/sanu-ai-pendant/blob/main/index.html"

classDef toneNeutral fill:#f8fafc,stroke:#334155,stroke-width:1.5px,color:#0f172a
classDef toneBlue fill:#dbeafe,stroke:#2563eb,stroke-width:1.5px,color:#172554
classDef toneAmber fill:#fef3c7,stroke:#d97706,stroke-width:1.5px,color:#78350f
classDef toneMint fill:#dcfce7,stroke:#16a34a,stroke-width:1.5px,color:#14532d
classDef toneRose fill:#ffe4e6,stroke:#e11d48,stroke-width:1.5px,color:#881337
classDef toneIndigo fill:#e0e7ff,stroke:#4f46e5,stroke-width:1.5px,color:#312e81
classDef toneTeal fill:#ccfbf1,stroke:#0f766e,stroke-width:1.5px,color:#134e4a
class node_dashboard_and_navigation,node_overview_activity toneBlue
class node_memory_actions,node_memory_list toneAmber
class node_reminder_actions,node_reminder_list toneMint
class node_settings_and_data_controls,node_browser_localstorage toneRose
```

[Open in GitDiagram](https://gitdiagram.com/AftabSheikh92/sanu-ai-pendant)
<!-- GITDIAGRAM:END -->
