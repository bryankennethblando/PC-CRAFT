# PC-CRAFT system flows

These diagrams show how a learner uses PC-CRAFT. A data flow diagram (DFD) shows **what information moves**; a flowchart shows **the order of actions and decisions**. Arrows show the direction of information or the next step.

## DFD level 0 — system context

```mermaid
flowchart TD
    L[Learner] -->|Account details, answers, actions| S[PC-CRAFT]
    S -->|Status, content and results| L
```

The whole application is shown as one process. The learner provides information and receives learning content and feedback.

## DFD level 1 — main processes

```mermaid
flowchart TD
    L[Learner]
    A[1. Account]
    C[2. Learn]
    Q[3. Take quiz]
    T[4. Troubleshoot]
    S[5. Simulate assembly]
    U[(Accounts and sessions)]
    M[(Learning and quiz content)]
    R[(Quiz attempts and results)]
    B[(Browser storage)]
    L -->|Account details| A
    A -->|Account status| L
    A <-->|Account and session data| U
    L -->|Lesson selection| C
    M -->|Lessons| C
    C -->|Learning content| L
    L -->|Selection and answers| Q
    M -->|Questions and choices| Q
    Q <-->|Attempts and results| R
    Q -->|Score and review| L
    Q <-->|Draft answers| B
    L -->|Selection and actions| T
    T -->|Guidance and feedback| L
    T <-->|Guided progress| B
    L -->|Build, mode and actions| S
    S -->|Instructions and feedback| L
```

Account information and submitted quiz results are stored by the system. Quiz drafts and guided troubleshooting progress are kept in the browser. The troubleshooting experience uses built-in scenarios; its guided flow is separate from the server's troubleshooting attempt API.

## DFD level 2 — detailed processes

This expands the account, quiz, guided troubleshooting and assembly simulation processes from level 1. Each process is shown separately for readability.

### 1. Account

```mermaid
flowchart TD
    L[Learner]
    A1[1.1 Register]
    A2[1.2 Log in]
    U[(Accounts)]
    L -->|Details and consent| A1
    A1 -->|Account and consent| U
    A1 -->|Registration status| L
    L -->|Credentials| A2
    U -->|Verification data| A2
    A2 -->|Session| U
    A2 -->|Login status| L
```

### 3. Quiz

```mermaid
flowchart TD
    L[Learner]
    Q1[3.1 Start or resume quiz]
    Q2[3.2 Answer and submit]
    Q3[3.3 Review results]
    M[(Quiz content)]
    R[(Quiz results)]
    B[(Browser storage)]
    L -->|Quiz selection| Q1
    M -->|Questions| Q1
    Q1 <-->|Attempt| R
    Q1 -->|Questions| L
    L -->|Answers| Q2
    Q2 <-->|Draft answers| B
    M -->|Answer key| Q2
    Q2 -->|Answers and score| R
    R -->|Results| Q3
    Q3 -->|Score and review| L
```

### 4. Guided troubleshooting

```mermaid
flowchart TD
    L[Learner]
    T1[4.1 Select scenario]
    T2[4.2 Diagnose and repair]
    B[(Browser storage)]
    L -->|Scenario selection| T1
    T1 -->|Scenario and guidance| L
    L -->|Diagnosis and repair| T2
    T2 <-->|Guided progress| B
    T2 -->|Feedback and status| L
```

Registration saves the account and privacy consent; login checks credentials and creates a session. A quiz attempt can be resumed, then submitted for scoring and review. Guided troubleshooting responds to the learner's actions and stores guided progress in the browser.


### 5. Assembly simulation

```mermaid
flowchart TD
    L[Learner]
    S1[5.1 Select build and mode]
    S2[5.2 Perform assembly steps]
    S3[5.3 Check progress]
    L -->|Build and mode| S1
    S1 -->|Build instructions| L
    L -->|Component and cable actions| S2
    S2 -->|Action feedback| L
    L -->|Progress check| S3
    S3 -->|Compatibility and completion| L
```

The learner chooses a build and assembly or disassembly mode, follows the component steps, and sees progress and compatibility feedback. Assembly also includes cable connections. Progress stays in the current browser tab.

### Combined level 2 view

This view brings the four detailed processes together. The learner uses an account to access quiz attempts and the troubleshooting experience. The arrows show information flows; the separate diagrams above provide more detail.

```mermaid
flowchart TD
    L[Learner]
    A[1.1 Register]
    A2[1.2 Log in]
    U[(Accounts and sessions)]
    Q1[3.1 Start or resume quiz]
    Q2[3.2 Answer and submit]
    Q3[3.3 Review results]
    M[(Quiz content)]
    R[(Quiz results)]
    T1[4.1 Select scenario]
    T2[4.2 Diagnose and repair]
    B[(Browser storage)]
    S1[5.1 Select build and mode]
    S2[5.2 Perform assembly steps]
    S3[5.3 Check progress]
    L -->|Details and consent| A
    A -->|Account and consent| U
    A -->|Registration status| L
    L -->|Credentials| A2
    U -->|Verification data| A2
    A2 -->|Session| U
    A2 -->|Login status| L
    L -->|Quiz selection| Q1
    M -->|Questions| Q1
    Q1 <-->|Attempt| R
    Q1 -->|Questions| L
    L -->|Answers| Q2
    M -->|Answer key| Q2
    Q2 <-->|Draft answers| B
    Q2 -->|Answers and score| R
    R -->|Results| Q3
    Q3 -->|Score and review| L
    L -->|Scenario selection| T1
    T1 -->|Scenario and guidance| L
    L -->|Diagnosis and repair| T2
    T2 <-->|Guided progress| B
    T2 -->|Feedback and status| L
    L -->|Build and mode| S1
    S1 -->|Build instructions| L
    L -->|Component and cable actions| S2
    S2 -->|Action feedback| L
    L -->|Progress check| S3
    S3 -->|Compatibility and completion| L
```


## Flowcharts

### 1. Login page

```mermaid
flowchart TD
    A([Start]) --> B[Open login page]
    B --> C[Enter email and password]
    C --> D{Credentials valid?}
    D -- No --> E[Show error]
    E --> C
    D -- Yes --> F[Create session and open application]
    F --> G{Current privacy notice accepted?}
    G -- No --> H[Review and accept notice]
    H --> I([Continue])
    G -- Yes --> I
```

The learner retries if the credentials are invalid. After login, the application may ask for acceptance of the current privacy notice.

### 2. Register page

```mermaid
flowchart TD
    A([Start]) --> B[Open register page]
    B --> C[Enter name, email and password]
    C --> D[Accept privacy notice and submit]
    D --> E{Details and consent valid?}
    E -- No --> F[Show error]
    F --> C
    E -- Yes --> G[Create account]
    G --> H([Continue to login])
```

The system checks the submitted details and consent before creating the account. Errors, including an unavailable email, must be corrected before trying again.

### 3. Quiz section

```mermaid
flowchart TD
    A([Start]) --> B[Choose a quiz]
    B --> C[Start a new attempt or resume one]
    C --> D[Answer questions]
    D --> E{Ready to submit?}
    E -- No --> F[Continue answering or save and exit]
    F --> D
    E -- Yes --> G[Review and submit answers]
    G --> H[System scores the attempt]
    H --> I[Review score and answers]
    I --> J([Finish or start another attempt])
```

Answers can be changed before submission. Unanswered questions may be submitted and are treated as unanswered in the results. Draft answers are stored in the current browser.

### 4. Troubleshooting section

```mermaid
flowchart TD
    A([Start]) --> B[Choose a troubleshooting scenario]
    B --> C[Read the fault and guidance]
    C --> D[Inspect or test the PC]
    D --> E[Choose and perform a repair action]
    E --> F[Read feedback and verify the repair]
    F --> G{Scenario complete?}
    G -- No --> D
    G -- Yes --> H([Finish or choose another scenario])
```

The learner follows the scenario's instructions, uses feedback to diagnose the fault, and verifies the repair. The exact actions depend on the scenario.

### 5. Assembly simulation

```mermaid
flowchart TD
    A([Start]) --> B[Choose assembly or disassembly mode]
    B --> C[Choose a PC build]
    C --> D[Follow the component instructions]
    D --> E{Action accepted?}
    E -- No --> F[Read feedback and try again]
    F --> D
    E -- Yes --> G{More steps or cables?}
    G -- Yes --> D
    G -- No --> H[Review completion and compatibility]
    H --> I([Finish or choose another build])
```

The learner follows the steps for the chosen mode. The simulation gives feedback on actions and displays progress; assembly includes the required cable connections.
