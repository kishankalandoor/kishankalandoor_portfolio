import sys

mermaids = {
    "flowchart TD %% Styling classDef core fill:#e2e8f0,stroke:#334155,stroke-width:2px,color:#0f2942,rx:5px,ry:5px classDef external": """flowchart TD
%% Styling
classDef core fill:#e2e8f0,stroke:#334155,stroke-width:2px,color:#0f2942,rx:5px,ry:5px
classDef external fill:#f1f5f9,stroke:#94a3b8,stroke-width:1px,stroke-dasharray: 5 5,color:#475569
classDef agent fill:#ebf8ff,stroke:#3182ce,stroke-width:2px,color:#2b6cb0
classDef hardware fill:#f0fff4,stroke:#38a169,stroke-width:2px,color:#276749

subgraph "External Actors"
Cust[Customers: Voice & WhatsApp]:::external
OEM[Manufacturers & Vendors]:::external
end

subgraph "ISP Core AI Platform"
Core[AI Operations Orchestrator]:::core
Voice[Omnichannel AI Agent]:::agent
NOC[AI NOC & Infrastructure Monitoring]:::agent
Bill[Billing & CRM Database]:::core
Dispatch[AI Technician Dispatch Engine]:::agent
Inv[AI Inventory & Procurement Engine]:::agent
end

subgraph "Supply Chain & Channel"
Dist[Distributor AI Agents / B2B Supply Chain]:::agent
end

subgraph "Physical Infrastructure"
Infra[Hardware: OLT / ONU / OFC / Antennas]:::hardware
Tech[Field Technicians Application]:::hardware
end

Cust <--> Voice
Voice <--> Core
Core <--> NOC
Core <--> Bill
Core <--> Dispatch
Core <--> Inv
NOC <--> Infra
Dispatch <--> Tech
Inv <--> Dist
Dist <--> OEM
Core -.->|Automated Outage Notifications| Cust""",

    "flowchart LR %% Styling classDef hardware fill:#f0fff4,stroke:#38a169,stroke-width:2px,color:#276749,rx:4px,ry:4px classDef core fill:#e2e8f0,stroke:#334155,stroke-width:2px,color:#0f2942,rx:4px,ry:4px": """flowchart LR
%% Styling
classDef hardware fill:#f0fff4,stroke:#38a169,stroke-width:2px,color:#276749,rx:4px,ry:4px
classDef core fill:#e2e8f0,stroke:#334155,stroke-width:2px,color:#0f2942,rx:4px,ry:4px
classDef external fill:#f1f5f9,stroke:#94a3b8,stroke-width:1px,stroke-dasharray: 5 5,color:#475569

subgraph "Customer Premises"
Cust[Customer]:::external
Router[ONU / Router]:::hardware
end

subgraph "Last Mile Distribution"
Split[Optical Splitter]:::hardware
OFC[OFC Segment]:::hardware
DP[Distribution Point]:::hardware
end

subgraph "ISP Core"
OLT[OLT Node]:::hardware
Core[Core ISP Network]:::core
end

Cust --> Router
Router --> Split
Split --> OFC
OFC --> DP
DP --> OLT
OLT --> Core""",

    "sequenceDiagram autonumber box rgba(49, 130, 206, 0.05) External participant Cust as Customers": """sequenceDiagram
autonumber
box rgba(49, 130, 206, 0.05) External
participant Cust as Customers
end
box rgba(56, 161, 105, 0.05) Infrastructure
participant Net as Network
participant Tech as Field Tech
end
box rgba(15, 41, 66, 0.05) AI Core
participant AI as ISP AI Platform
end
box rgba(226, 232, 240, 0.5) Supply Chain
participant Dist as Distributor AI
end

Net->>AI: Telemetry Alert (Equipment Failure)
Cust->>AI: Customer Calls (Internet Down)
AI->>AI: Correlate Events & Identify Failure Node
AI-->>Cust: Auto-Notify Affected Area
AI->>AI: Check Internal Inventory for Replacements
opt Insufficient Stock
AI->>Dist: Query Stock & Price
Dist-->>AI: Quotation & Availability
AI->>Dist: Auto-Purchase Order (Post-Approval)
Dist-->>Tech: Dispatch Hardware to Field
end
AI->>Tech: Dispatch Tech (Location/Workload Logic)
Tech->>Net: Technician Repairs Infrastructure
Net->>AI: Telemetry Returns to Normal
AI->>AI: System Verifies Resolution
AI-->>Cust: Auto-Notify Service Restored
AI->>AI: Close Incident""",

    "flowchart LR classDef hardware fill:#f0fff4,stroke:#38a169,stroke-width:2px,color:#276749,rx:4px,ry:4px classDef core fill:#e2e8f0,stroke:#334155,stroke-width:2px,color:#0f2942,rx:4px,ry:4px classDef external fill:#f1f5f9": """flowchart LR
classDef hardware fill:#f0fff4,stroke:#38a169,stroke-width:2px,color:#276749,rx:4px,ry:4px
classDef core fill:#e2e8f0,stroke:#334155,stroke-width:2px,color:#0f2942,rx:4px,ry:4px
classDef external fill:#f1f5f9,stroke:#94a3b8,stroke-width:1px,stroke-dasharray: 5 5,color:#475569
classDef agent fill:#ebf8ff,stroke:#3182ce,stroke-width:2px,color:#2b6cb0

M[Manufacturer]:::external --> D[Distributor AI Agent]:::agent
D --> R[Regional Dealer / Reseller]:::external
R --> I[ISP AI Agent]:::agent
I --> C[End Customer]:::external""",

    "flowchart LR classDef hardware fill:#f0fff4,stroke:#38a169,stroke-width:2px,color:#276749,rx:4px,ry:4px classDef external fill:#f1f5f9,stroke:#94a3b8,stroke-width:1px,stroke-dasharray: 5 5,color:#475569 C[Customer]:::external": """flowchart LR
classDef hardware fill:#f0fff4,stroke:#38a169,stroke-width:2px,color:#276749,rx:4px,ry:4px
classDef external fill:#f1f5f9,stroke:#94a3b8,stroke-width:1px,stroke-dasharray: 5 5,color:#475569

C[Customer]:::external --> ONU[ONU]:::hardware
ONU --> S[Splitter]:::hardware
S --> DP[DP]:::hardware
DP --> OFC[OFC]:::hardware
OFC --> OLT[OLT]:::hardware
OLT --> R[Router]:::hardware
R --> Core[Core]:::hardware
Core --> I[Internet]:::external""",

    "flowchart TD classDef agent fill:#ebf8ff,stroke:#3182ce,stroke-width:2px,color:#2b6cb0 classDef core fill:#e2e8f0,stroke:#334155,stroke-width:2px,color:#0f2942,rx:4px,ry:4px classDef hardware fill:#f0fff4": """flowchart TD
classDef agent fill:#ebf8ff,stroke:#3182ce,stroke-width:2px,color:#2b6cb0
classDef core fill:#e2e8f0,stroke:#334155,stroke-width:2px,color:#0f2942,rx:4px,ry:4px
classDef hardware fill:#f0fff4,stroke:#38a169,stroke-width:2px,color:#276749,rx:4px,ry:4px

A[Network Alert]:::hardware --> AI[Incident Commander AI]:::agent

subgraph "Parallel Orchestration"
N[NOC]:::core
C[CRM]:::core
F[Field]:::core
Cust[Customer]:::core
end

AI --> N
AI --> C
AI --> F
AI --> Cust
N --> R[Resolution]:::hardware
C --> R
F --> R
Cust --> R""",

    "flowchart TD classDef core fill:#e2e8f0,stroke:#334155,stroke-width:2px,color:#0f2942,rx:4px,ry:4px C[Customer Complaint]:::core --> H[Human Support Triage]": """flowchart TD
classDef core fill:#e2e8f0,stroke:#334155,stroke-width:2px,color:#0f2942,rx:4px,ry:4px
C[Customer Complaint]:::core --> H[Human Support Triage]:::core
H --> M[Manual Diagnosis]:::core
M --> D[Technician Dispatch]:::core
D --> R[Repair Execution]:::core""",

    "flowchart TD classDef agent fill:#ebf8ff,stroke:#3182ce,stroke-width:2px,color:#2b6cb0 classDef core fill:#e2e8f0,stroke:#334155,stroke-width:2px,color:#0f2942,rx:4px,ry:4px T[Telemetry + Customer Data]": """flowchart TD
classDef agent fill:#ebf8ff,stroke:#3182ce,stroke-width:2px,color:#2b6cb0
classDef core fill:#e2e8f0,stroke:#334155,stroke-width:2px,color:#0f2942,rx:4px,ry:4px

T[Telemetry + Customer Data]:::core --> D1[AI Detects & Correlates]:::agent
D1 --> D2[AI Diagnoses Root Cause]:::agent
D2 --> C[AI Communicates Auto]:::agent
D2 --> D3[AI Dispatches Field]:::agent
C --> R[Tech Executes Repair]:::core
D3 --> R
R --> V[AI Verifies & Closes]:::agent""",

    "flowchart TD classDef core fill:#e2e8f0,stroke:#334155,stroke-width:2px,color:#0f2942,rx:4px,ry:4px classDef agent fill:#ebf8ff,stroke:#3182ce,stroke-width:2px,color:#2b6cb0 F[React + TypeScript]:::core --> B[Node.js + Express]": """flowchart TD
classDef core fill:#e2e8f0,stroke:#334155,stroke-width:2px,color:#0f2942,rx:4px,ry:4px
classDef agent fill:#ebf8ff,stroke:#3182ce,stroke-width:2px,color:#2b6cb0

F[React + TypeScript]:::core --> B[Node.js + Express]:::core

subgraph "Data & AI Layer"
M[(MongoDB)]:::core
P{{Python FastAPI AI Services}}:::agent
R[(Redis)]:::core
end

B --> M
B --> P
B --> R
P --> W[AI / ML Workflows]:::agent""",

    "flowchart TD classDef agent fill:#ebf8ff,stroke:#3182ce,stroke-width:2px,color:#2b6cb0,rx:4px,ry:4px classDef core fill:#e2e8f0,stroke:#334155,stroke-width:2px,color:#0f2942,rx:4px,ry:4px classDef success": """flowchart TD
classDef agent fill:#ebf8ff,stroke:#3182ce,stroke-width:2px,color:#2b6cb0,rx:4px,ry:4px
classDef core fill:#e2e8f0,stroke:#334155,stroke-width:2px,color:#0f2942,rx:4px,ry:4px
classDef success fill:#f0fff4,stroke:#38a169,stroke-width:2px,color:#276749,rx:4px,ry:4px
classDef danger fill:#fff5f5,stroke:#e53e3e,stroke-width:2px,color:#c53030,rx:4px,ry:4px

A[AI Recommendation]:::agent --> P{Policy Engine}:::core
P -->|Low Risk| Auto[Automatic Action]:::success
P -->|High Risk| Hum[Human Approval]:::danger""",

    "flowchart TD classDef external fill:#f1f5f9,stroke:#94a3b8,stroke-width:1px,stroke-dasharray: 5 5,color:#475569 classDef proxy fill:#e2e8f0,stroke:#334155,stroke-width:2px,color:#0f2942,rx:4px,ry:4px": """flowchart TD
classDef external fill:#f1f5f9,stroke:#94a3b8,stroke-width:1px,stroke-dasharray: 5 5,color:#475569
classDef proxy fill:#e2e8f0,stroke:#334155,stroke-width:2px,color:#0f2942,rx:4px,ry:4px
classDef web fill:#ebf8ff,stroke:#3182ce,stroke-width:2px,color:#2b6cb0,rx:4px,ry:4px
classDef api fill:#f0fff4,stroke:#38a169,stroke-width:2px,color:#276749,rx:4px,ry:4px
classDef ai fill:#fffff0,stroke:#d69e2e,stroke-width:2px,color:#975a16,rx:4px,ry:4px
classDef db fill:#f1f5f9,stroke:#475569,stroke-width:2px,color:#1e293b,rx:4px,ry:4px

I[Internet]:::external --> CF[Cloudflare]:::proxy

subgraph "AWS EC2 (t3.large) + Docker Compose"
CF --> N[Nginx Reverse Proxy]:::proxy
N --> R[React Frontend]:::web
N --> API[Node.js API]:::api
API <--> R
API <--> Py[Python AI Services]:::ai
API --> DB[(Databases:<br/>MongoDB, Redis, PostgreSQL)]:::db
Py --> DB
end"""
}

with open('/Users/apple/Desktop/portfolio/telecom_case_study.html', 'r') as f:
    html = f.read()

parts = html.split('<div class="mermaid">')
new_html = parts[0]
success_count = 0

for part in parts[1:]:
    end_idx = part.find('</div>')
    m_code = part[:end_idx].strip()
    after_code = part[end_idx:]
    
    # Clean the html entity decoding issue
    m_code_clean = m_code.replace('&lt;', '<').replace('&gt;', '>').replace('&amp;', '&')
    
    replaced = False
    for prefix, correct_code in mermaids.items():
        if m_code_clean.startswith(prefix):
            new_html += '<div class="mermaid">\n' + correct_code + '\n' + after_code
            replaced = True
            success_count += 1
            break
            
    if not replaced:
        print(f"Warning: Could not match mermaid block starting with: {m_code_clean[:100]}")
        new_html += '<div class="mermaid">\n' + m_code + '\n' + after_code

with open('/Users/apple/Desktop/portfolio/telecom_case_study.html', 'w') as f:
    f.write(new_html)

print(f"Successfully fixed {success_count} mermaid blocks.")
