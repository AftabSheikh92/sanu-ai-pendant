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
  node_memory_screen["Memory screen<br/>[index.html]"]
  node_memory_actions["Memory actions<br/>[index.html]"]
end

subgraph group_reminders["Reminders"]
  node_reminder_screen["Reminder screen<br/>[index.html]"]
  node_reminder_actions["Reminder actions<br/>[index.html]"]
end

subgraph group_companion_controls["Companion Controls"]
  node_ai_assistant_screen["AI assistant screen<br/>[index.html]"]
  node_voice_screen["Voice screen<br/>[index.html]"]
  node_pendant_screen["Pendant screen<br/>[index.html]"]
  node_settings_screen["Settings screen<br/>[index.html]"]
end

node_user(("User"))
node_browser_localstorage[("Browser localStorage")]

node_user -->|"navigates dashboard"| node_dashboard_and_navigation
node_user -->|"adds or deletes memories"| node_memory_actions
node_user -->|"creates or completes reminders"| node_reminder_actions
node_user -->|"saves settings or clears local data"| node_settings_screen
node_dashboard_and_navigation -->|"shows activity"| node_overview_activity
node_dashboard_and_navigation -->|"renders memories"| node_memory_screen
node_dashboard_and_navigation -->|"renders reminders"| node_reminder_screen
node_memory_actions -->|"reads and writes memories"| node_browser_localstorage
node_memory_actions -->|"records saved memory activity"| node_overview_activity
node_memory_actions -->|"refreshes memory list"| node_memory_screen
node_reminder_actions -->|"reads and writes reminders"| node_browser_localstorage
node_reminder_actions -->|"records reminder activity"| node_overview_activity
node_reminder_actions -->|"refreshes reminder list"| node_reminder_screen
node_memory_screen -->|"reads memories"| node_browser_localstorage
node_reminder_screen -->|"reads reminders"| node_browser_localstorage
node_settings_screen -->|"reads and writes settings"| node_browser_localstorage

click node_dashboard_and_navigation "https://github.com/AftabSheikh92/sanu-ai-pendant/blob/main/index.html"
click node_overview_activity "https://github.com/AftabSheikh92/sanu-ai-pendant/blob/main/index.html"
click node_memory_screen "https://github.com/AftabSheikh92/sanu-ai-pendant/blob/main/index.html"
click node_memory_actions "https://github.com/AftabSheikh92/sanu-ai-pendant/blob/main/index.html"
click node_reminder_screen "https://github.com/AftabSheikh92/sanu-ai-pendant/blob/main/index.html"
click node_reminder_actions "https://github.com/AftabSheikh92/sanu-ai-pendant/blob/main/index.html"
click node_ai_assistant_screen "https://github.com/AftabSheikh92/sanu-ai-pendant/blob/main/index.html"
click node_voice_screen "https://github.com/AftabSheikh92/sanu-ai-pendant/blob/main/index.html"
click node_pendant_screen "https://github.com/AftabSheikh92/sanu-ai-pendant/blob/main/index.html"
click node_settings_screen "https://github.com/AftabSheikh92/sanu-ai-pendant/blob/main/index.html"

classDef toneNeutral fill:#f8fafc,stroke:#334155,stroke-width:1.5px,color:#0f172a
classDef toneBlue fill:#dbeafe,stroke:#2563eb,stroke-width:1.5px,color:#172554
classDef toneAmber fill:#fef3c7,stroke:#d97706,stroke-width:1.5px,color:#78350f
classDef toneMint fill:#dcfce7,stroke:#16a34a,stroke-width:1.5px,color:#14532d
classDef toneRose fill:#ffe4e6,stroke:#e11d48,stroke-width:1.5px,color:#881337
classDef toneIndigo fill:#e0e7ff,stroke:#4f46e5,stroke-width:1.5px,color:#312e81
classDef toneTeal fill:#ccfbf1,stroke:#0f766e,stroke-width:1.5px,color:#134e4a
class node_dashboard_and_navigation,node_overview_activity,node_user toneBlue
class node_memory_screen,node_memory_actions,node_browser_localstorage toneAmber
class node_reminder_screen,node_reminder_actions toneMint
class node_ai_assistant_screen,node_voice_screen,node_pendant_screen,node_settings_screen toneRose
```

[Open in GitDiagram](https://gitdiagram.com/AftabSheikh92/sanu-ai-pendant)
<!-- GitDiagram source 5006c8f5035bdf7affd0684bff07b12dfe5464f8bac9538da4f5ea7bd62f8f43 -->
<!-- GITDIAGRAM:END -->
