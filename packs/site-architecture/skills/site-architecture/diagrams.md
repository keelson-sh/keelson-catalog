# Mermaid diagrams

Templates for visual sitemaps. Replace the labels with the site's pages.

## Hierarchy with URLs

```mermaid
graph TD
    HOME["Homepage<br/>/"] --> FEAT["Features<br/>/features"]
    HOME --> PRICE["Pricing<br/>/pricing"]
    HOME --> BLOG["Blog<br/>/blog"]
    HOME --> ABOUT["About<br/>/about"]
    FEAT --> F1["Reports<br/>/features/reports"]
    FEAT --> F2["Automation<br/>/features/automation"]
    BLOG --> B1["Post<br/>/blog/post-slug"]
```

## Navigation zones

Subgraphs show which pages appear in which part of the navigation.

```mermaid
graph TD
    subgraph "Header"
        HOME["Homepage"]
        FEAT["Features"]
        PRICE["Pricing"]
        BLOG["Blog"]
        CTA["Call to action"]
    end
    subgraph "Footer"
        ABOUT["About"]
        CONTACT["Contact"]
        PRIVACY["Privacy"]
        TERMS["Terms"]
    end
    HOME --> FEAT
    HOME --> PRICE
    HOME --> BLOG
    HOME --> ABOUT
    FEAT --> F1["Reports"]
    FEAT --> F2["Automation"]
```

## Hub and spokes

Solid lines are hub links; dashed lines are links between spokes.

```mermaid
graph TD
    HUB["Guide (hub)"]
    HUB --> S1["Keyword research"]
    HUB --> S2["On-page"]
    HUB --> S3["Technical"]
    S1 -.-> S2
    S2 -.-> S3
```

## Links between sections

```mermaid
graph LR
    subgraph "Marketing"
        HOME["Homepage"]
        FEAT["Features"]
        PRICE["Pricing"]
    end
    subgraph "Content"
        BLOG["Blog"]
        CASE["Case studies"]
    end
    subgraph "Product"
        DOCS["Docs"]
    end
    HOME --> FEAT
    HOME --> BLOG
    BLOG --> FEAT
    BLOG --> CASE
    CASE --> PRICE
    FEAT --> DOCS
```

## Before and after a restructure

```mermaid
graph TD
    subgraph "Before"
        B_HOME["Homepage"] --> B1["Page 1"]
        B_HOME --> B2["Page 2"]
        B_HOME --> B3["Page 3"]
        B_HOME --> B4["Page 4"]
        B_HOME --> B5["Page 5"]
        B_HOME --> B6["Page 6"]
    end
    subgraph "After"
        A_HOME["Homepage"] --> A1["Features"]
        A_HOME --> A2["Resources"]
        A_HOME --> A3["Company"]
        A1 --> A4["Feature A"]
        A1 --> A5["Feature B"]
        A2 --> A6["Blog"]
        A3 --> A7["About"]
    end
```

## Marking page status

```mermaid
graph TD
    HOME["Homepage"] --> FEAT["Features"]
    HOME --> NEW["New section"]
    HOME --> OLD["Page to redirect"]
    style HOME fill:#4CAF50,color:#fff
    style FEAT fill:#4CAF50,color:#fff
    style NEW fill:#2196F3,color:#fff
    style OLD fill:#f44336,color:#fff
```

Green for unchanged pages, blue for new ones, red for pages removed or
redirected, yellow (`#FFC107`) for pages that move. Say what the colors mean
next to the diagram.
