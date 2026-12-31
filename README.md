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
  node_memory_manager["Memory manager<br/>[index.html]"]
  node_browser_local_storage[("Browser local storage")]
end

subgraph group_reminders_and_settings["Reminders and Settings"]
  node_reminder_manager["Reminder manager<br/>[index.html]"]
  node_settings["Settings<br/>[index.html]"]
end

node_user(("User"))

node_user -->|"navigates pages"| node_dashboard_and_navigation
node_user -->|"saves activity"| node_overview_activity
node_dashboard_and_navigation -->|"renders memories"| node_memory_manager
node_dashboard_and_navigation -->|"renders reminders"| node_reminder_manager
node_dashboard_and_navigation -->|"loads settings"| node_settings
node_memory_manager -->|"reads and saves memories"| node_browser_local_storage
node_memory_manager -->|"records memory activity"| node_overview_activity
node_reminder_manager -->|"reads and saves reminders"| node_browser_local_storage
node_reminder_manager -->|"records reminder activity"| node_overview_activity
node_settings -->|"saves settings"| node_browser_local_storage

click node_dashboard_and_navigation "https://github.com/AftabSheikh92/sanu-ai-pendant/blob/main/index.html"
click node_overview_activity "https://github.com/AftabSheikh92/sanu-ai-pendant/blob/main/index.html"
click node_memory_manager "https://github.com/AftabSheikh92/sanu-ai-pendant/blob/main/index.html"
click node_reminder_manager "https://github.com/AftabSheikh92/sanu-ai-pendant/blob/main/index.html"
click node_settings "https://github.com/AftabSheikh92/sanu-ai-pendant/blob/main/index.html"

classDef toneNeutral fill:#f8fafc,stroke:#334155,stroke-width:1.5px,color:#0f172a
classDef toneBlue fill:#dbeafe,stroke:#2563eb,stroke-width:1.5px,color:#172554
classDef toneAmber fill:#fef3c7,stroke:#d97706,stroke-width:1.5px,color:#78350f
classDef toneMint fill:#dcfce7,stroke:#16a34a,stroke-width:1.5px,color:#14532d
classDef toneRose fill:#ffe4e6,stroke:#e11d48,stroke-width:1.5px,color:#881337
classDef toneIndigo fill:#e0e7ff,stroke:#4f46e5,stroke-width:1.5px,color:#312e81
classDef toneTeal fill:#ccfbf1,stroke:#0f766e,stroke-width:1.5px,color:#134e4a
class node_dashboard_and_navigation,node_overview_activity,node_user toneBlue
class node_memory_manager,node_browser_local_storage toneAmber
class node_reminder_manager,node_settings toneMint
```

[Open in GitDiagram](https://gitdiagram.com/AftabSheikh92/sanu-ai-pendant)
<!-- GitDiagram source afad0c04ecc2b32daabc287235d222de473889b2079785899f2dde4d43de499a -->
<!-- GITDIAGRAM:END -->
