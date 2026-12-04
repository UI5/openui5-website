# Events
```yaml
title: UI5ers live (December '26)
subTitle: 45 minute webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Arnaud Buchholz
  - Peter Muessig
url: 'https://youtube.com/live/dX7QFpdoNn4'
recordingUrl: https://youtube.com/live/dX7QFpdoNn4
id: ui5ers-64
start: '2026-12-10 15:15 Europe/Berlin'
end: '2026-12-10 16:00 Europe/Berlin'
```
ui5-test-runner v6 is out. Arnaud Buchholz explains the architectural changes, demonstrates the runner, and introduces its built-in MCP server, which makes the latest documentation available to compatible AI assistants to support migration from v5. 

Peter Muessig covers updates across all existing easy-ui5 generator templates, including the move from Karma to ui5-test-runner for coverage testing, and gives an overview of other improvements he has made.
```yaml
title: UI5ers live (November '26)
subTitle: 45 minute webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Thorsten Hochreuter
  - Peter Muessig
url: 'https://youtube.com/live/umT8kajl4w8'
recordingUrl: https://youtube.com/live/umT8kajl4w8
id: ui5ers-63
start: '2026-11-12 15:15 Europe/Berlin'
end: '2026-11-12 16:00 Europe/Berlin'
```
Native HTML lands in XML views. And the JSX runtime takes full advantage of it.

Thorsten Hochreuter walks through the new library shipped with OpenUI5 1.154 that lets you write standard HTML elements directly inside XML views. He covers what sap.html is and why it matters, how to use native elements in your views, what to watch out for (caveats, limitations, security boundaries), and how data binding works right inside your HTML markup.

Peter Muessig shows how the JSX/TSX runtime has been enhanced to take advantage of native HTML support in the OpenUI5 programming model, and demonstrates the new capabilities in a live demo.

```yaml
title: UI5ers live (October '26)
subTitle: 45 minute webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Florian Vogt
  - Peter Muessig
url: 'https://youtube.com/live/tWZc_2jkWl4'
recordingUrl: https://youtube.com/live/tWZc_2jkWl4
id: ui5ers-62
start: '2026-10-08 15:15 Europe/Berlin'
end: '2026-10-08 16:00 Europe/Berlin'
```
Coding agents get smarter about OpenUI5 and SAPUI4. And AI moves into the browser itself.

Florian Vogt walks through the UI5 Plugins for Coding Agents project — what plugins exist, what they enable, and how to install them. The plugins extend both OpenUI5 and SAPUI5 development in agents like Claude and GitHub Copilot with project creation, API documentation lookup, best-practice guidance, modernization workflows, and TypeScript conversion support.

Peter Muessig introduces Chrome's built-in AI: foundation models shipped directly inside the browser. No server, no API key, no round trip. Peter covers the key APIs (Summarizer, Writer, Translator, Prompt) explains why on-device AI matters for latency, cost, and user privacy, and shows how to integrate these capabilities into an OpenUI5 application.

```yaml
title: UI5 Views, Reimagined – Type-Safe TSX for a Modern Dev Experience
subTitle: Event by SAP Community
location: Online
logo: images/events/sap.svg
speakers:
  - Peter Muessig
url: 'https://www.youtube.com/watch?v=B4BRUJPwVzo'
recordingUrl: https://www.youtube.com/watch?v=B4BRUJPwVzo
id: devtoper26-2
start: '2026-10-09 12:30 Europe/Berlin'
end: '2026-10-09 13:30 Europe/Berlin'
```
OpenUI5 has long given us two ways to build views: XML views: declarative, but strongly-typed and JS views, which are code (and thus type-checkable) but imperative, hand-wiring controls with `new Button({...})`. What if you didn't have to choose? The JSX/TSX runtime is a hybrid: you write your view **declaratively**, like XML, but in **TypeScript**, so you get full type-checking, autocomplete on control properties, and JS-native loops and conditionals — while every OpenUI5 concept you already know (data binding, aggregations, controllers, i18n) stays exactly the same. In this session we start from an empty EasyUI5 TypeScript app, wire up the community JSX/TSX runtime, and build up a view step by step: controls, bindings, aggregations with templates, events, and the structural directives `For` and `If`. You'll leave knowing exactly how to adopt TSX views in your own app, one view at a time, with XML and TSX coexisting side by side.

*Note: The runtime is experimental — this session is also a call for community feedback.*

```yaml
title: Beyond copilots – Agentic development with SAPUI5
subTitle: Event by SAP Community
location: Online
logo: images/events/sap.svg
speakers:
  - Florian Vogt
url: 'https://www.youtube.com/watch?v=Rt6wxsCOjvY'
recordingUrl: https://www.youtube.com/watch?v=Rt6wxsCOjvY
id: devtoper26-1
start: '2026-09-25 14:00 Europe/Berlin'
end: '2026-09-25 15:15 Europe/Berlin'
```
AI-assisted development is moving beyond code completion. Modern coding agents can understand project context, execute workflows, validate results, and autonomously perform complex development tasks. The UI5 Plugins for Coding Agents project extends OpenUI5/SAPUI5 development with agent-aware capabilities such as project creation, API documentation access, validating, best-practice guidance, modernization workflows, and TypeScript conversion support.

In this session, we will explore what agentic development means in the context of OpenUI5/SAPUI5 and how developers can leverage coding agents to accelerate application delivery while maintaining quality and consistency. Through live demonstrations, attendees will see how agents can scaffold OpenUI5/SAPUI5 applications, navigate framework APIs, identify and fix OpenUI5/SAPUI5-specific issues, apply development best practices, modernize legacy codebases, and support larger transformation initiatives such as TypeScript adoption.

```yaml
title: UI5ers live (September '26)
subTitle: 45 minute webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Stefan Blamberg
  - Peter Muessig
url: 'https://youtube.com/live/ss9jCkBSiS8'
recordingUrl: https://youtube.com/live/ss9jCkBSiS8
id: ui5ers-61
start: '2026-09-10 15:15 Europe/Berlin'
end: '2026-09-10 16:00 Europe/Berlin'
```
New tools change how you work. Episode 61 has two of them.

Stefan Blamberg (UI5 dev team) showcases upcoming AI capabilities for adapting existing applications across no-code, low-code, and pro-code scenarios. See SAP Joule integrated directly into the key-user adaptation mode, describing intent in natural language, using live app runtime context to generate flexibility changes, and handling off semalessly to a code agent via the SAP Fiori tools MCP server when requirements go beyond key-user scope.

Peter Muessig introduces the JSX/TSX runtime for OpenUI5: write your views in TypeScript with full per-control type safety and IDE support – no virtual DOM, no reconciler, just OpenUI5 as you know it. Quietly announced at UI5con, this is the full story: live demo, key concepts, and how it works under the hood.

```yaml
title: UI5ers live (August '26)
subTitle: 45 minute webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Mario Kernich
  - Manasi Mishra
  - Komma Rakshitha
url: 'https://youtube.com/live/FIFtvnDJRPo'
recordingUrl: https://youtube.com/live/FIFtvnDJRPo
id: ui5ers-60
start: '2026-08-06 15:15 Europe/Berlin'
end: '2026-08-06 16:00 Europe/Berlin'
```
In this episode, Mario Kernich introduces a new generator for SAP Fiori launchpad plugins built on TypeScript and the current Extension API. Building launchpad plugins has traditionally meant wrestling with boilerplate and outdated tooling. Mario walks through the plugin architecture — which mirrors a standard SAPUI5 app but uses a single Component.ts as its entry point — and explores extension points for adding shell header buttons, triggering user actions, running background services, and embedding sidebars. He also covers how plugins access core launchpad capabilities via the AppLifeCycle service and UserInfo, plus a fallback approach for older SAPUI5 versions that still depend on direct Renderer access.

Manasi Mishra and Komma Rakshitha then show how to take SAPUI5 applications beyond standard controls by embedding modern open-source visualization libraries as first-class SAPUI5 custom controls. Drawing on real-world work inspired by SAP Visual Business, they demonstrate practical integration patterns for Three.js (3D shapes, drag-and-drop, selection) and MapLibre (vector maps, custom arrow overlays, spot markers, rectangular selection). The talk covers project setup, dependency management, and how to bridge the rendering and event models between SAPUI5 and external libraries — patterns you can apply immediately in your own apps.

```yaml
title: UI5ers live (June '26)
subTitle: 45 minute webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Biser Miloshev
  - Thorsten Hochreuter
url: 'https://youtube.com/live/aMmD2hTDW-U'
recordingUrl: https://youtube.com/live/aMmD2hTDW-U
id: ui5ers-59
start: '2026-06-18 15:15 Europe/Berlin'
end: '2026-06-18 16:00 Europe/Berlin'
```
Logistics dashboards, asset tracking, operational monitoring — location-based data is everywhere in enterprise apps, and developers have long relied on sap.ui.vbm.GeoMap to visualize it. With the MDC GeoMap control available since OpenUI5 1.142, map capabilities are now part of the metadata-driven MDC architecture. Biser Miloshev walks through the core concepts, live-codes a map-based application with GeoJSON data, and covers map providers, layers, and patterns for connecting geospatial views with business workflows.
  
Meanwhile, debugging apps just got a lot more convenient. OpenUI5 1.149 ships experimental built-in debug utilities — a global ui5 object in the browser console that gives you structured access to controls, modules, and framework internals. No globals required. Thorsten Hochreuter shows what's there and how to use it. Activate with sap-ui-debug-tools=true and type ui5.help() to get started.

```yaml
title: UI5ers live (May '26)
subTitle: 45 minute webcast
location: Onnline
logo: images/events/ui5ers.svg
speakers:
  - Holger Schäfer
  - Peter Muessig
url: 'https://youtube.com/live/11lju1pShew'
recordingUrl: https://youtube.com/live/11lju1pShew
id: ui5ers-58
start: '2026-05-21 15:15 Europe/Berlin'
end: '2026-05-21 16:00 Europe/Berlin'
```
What if Claude wasn't an API call, but a model you could bind to? In this episode, Holger Schäfer from the community introduces ClaudeJSONModel — an open-source, drop-in JSONModel replacement that turns Claude into a native, bindable data source for SAPUI5/OpenUI5. No imperative fetch logic, no manual loading states: your controls bind to AI results exactly the way they bind to OData.

Peter Muessig from the UI5 team walks through the removal of the experimental sap.ui.webc.* wrapper libraries in SAPUI5 1.147.0. They shipped a frozen snapshot of UI5 Web Components that couldn't evolve — the replacement, sap.ui.core.webc.WebComponent (public since 1.138), integrates Web Components natively from npm, always current, no frozen bundles. Peter will explain the reasoning behind this decision and show the recommended approach going forward.

```yaml
title: UI5ers live (Apr '26)
subTitle: 45 minute webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Patric Ksinsik
  - Rainer Liebisch
url: 'https://youtube.com/live/SyDK6mYQSFo'
recordingUrl: https://youtube.com/live/SyDK6mYQSFo
id: ui5ers-57
start: '2026-04-16 15:15 Europe/Berlin'
end: '2026-04-16 16:00 Europe/Berlin'
```
Two topics from the 1.146 release — one closing a long-standing community request, one expanding an existing feature to a new environment.

Bound Filters — Filtering a dropdown inside a table row based on another value in the same row (e.g. only show projects belonging to the row's client) required controller code and couldn't be expressed declaratively in the view. This gap was raised years ago in a GitHub issue and is now resolved: sap.ui.model.Filter supports data binding for value1 and value2. Patric Ksinsik will explain the use case, walk through the implementation, and show it running in a sample.

SAPUI5 Flexibility: Adapting UIs for Specific User Roles — Key users can create role-specific UI adaptations without developer involvement. Previously limited to the SAP BTP, ABAP environment, this capability is now also available on SAP BTP, Cloud Foundry environment as of 1.146. Rainer Liebisch will demo what this looks like end to end.

```yaml
title: UI5con 2026
subTitle: "Free community conference for UI5 enthusiasts."
external: true
location: St. Leon-Rot/Germany
logo: images/events/ui5con.svg
url: 'https://ui5con.org/index.html'
id: ui5con2026
start: '2026-07-14 09:00 Europe/Berlin'
end: '2026-07-14 18:00 Europe/Berlin'
```
(No description)

```yaml
title: UI5ers live (Feb '26)
subTitle: 45 minute webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Hristo Tsolev
  - Petar Dimov
url: 'https://youtube.com/live/2bfX-UyCTfo'
recordingUrl: https://youtube.com/live/2bfX-UyCTfo
id: ui5ers-56
start: '2026-02-12 15:15 Europe/Berlin'
end: '2026-02-12 16:00 Europe/Berlin'
```
Let's kick off 2026 with a fresh approach: we'll be streaming UI5ers live on YouTube! Of course, you’ll still be able to chat and ask questions live during the session.

In this episode, Hristo Tsolev will show the latest feature for Joule in SAP Build Code (Joule for developers): how to use it to generate development extensions in SAPUI5 adaptation projects. Joule is now able to help you create fragment coding and controller extension coding for your project based on your technical requirements.

The other main topic will be the latest feature in the UI5 MCP server: Petar Dimov will introduce the latest additions to the UI5 MCP Server with tools for AI-assisted UI Integration Cards development. It covers LLM-driven scaffolding, best-practice guidance, and manifest validation for generating and editing cards. This is also worth to check out when you have not looked into integration cards in general a lot so far.

We are excited (and a bit nervous) about switching to the new platform which will hopefully help us publish the recordings more easily and instantly. Join us and make it a great premiere!


```yaml
title: UI5con Bengaluru 2025/26
subTitle: "Free community conference for UI5 enthusiasts."
external: true
location: Bengaluru/India
logo: images/events/UI5con-Bengaluru.svg
url: 'https://openui5.org/ui5con/bengaluru2026/index.html'
id: ui5con2025-blr
start: '2026-02-28 10:00 Asia/Kolkata'
end: '2026-02-28 18:00 Asia/Kolkata'
```
(No description)

```yaml
title: UI5ers live (Dec '25)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Andreas Kunz
  - Stefan Beck
  - Peter Muessig
recordingUrl: https://youtu.be/gbCMpxN6_Q8
id: ui5ers-55
start: '2025-12-04 15:15 Europe/Berlin'
end: '2025-12-04 16:00 Europe/Berlin'
```
Join Andreas Kunz, Peter Muessig, Stefan Beck, and Margot Wollny for an engaging Ask Us Anything session where they directly address the community’s most pressing questions about SAPUI5. This session covers crucial updates on SAPUI5 2.0 (its status, timeline, and performance), the versatility of Adaptation Projects for standalone apps, and insights into UI5 versions for S/4HANA 2025. Dive into discussions on the Placeholder API, clarify SAP’s stance on Fiori Elements versus Freestyle development, and understand the future of the OData V4 model. The panel also shares updates on TypeScript migration tools, the role of Web Components in the UI5 ecosystem, and the strategic move towards ES Modules. Finally, get a sneak peek into SAPUI5’s key strategic focus areas and anticipated features for the upcoming year, including AI integration and developer experience enhancements.

```yaml
title: UI5ers live (Nov '25)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Andreas Kunz
  - Mario Kernich
id: ui5ers-54
start: '2025-11-13 15:15 Europe/Berlin'
end: '2025-11-13 16:00 Europe/Berlin'
```
In this episode, we'll be joined by community member Mario Kernich, who will introduce his UI5 FontAwesome Library. He'll show how this custom UI5 library integrates hundreds of FontAwesome icons directly into your applications. You'll see how to use them via `sap.ui.core.Icon`, with support for Solid, Regular, and Brands styles, and without needing any additional font installations. Mario will also demonstrate his work to extend the UI5 Icon Explorer, making it possible to browse and search these new icons.

The session will also explore how Joule, the coding assistant in SAP Build Code, can now generate new, best-practice UI5 applications based on a simple request. Andreas  Kunz will provide a live demonstration, share insights and learnings from the implementation process, and discuss the interesting concept of turning a plain Large Language Model (LLM) into an agent by metaphorically 'treating it like a human'.

If you want to showcase your UI5-related work or have an idea for a topic, let us know either via [e-mail](mailto:openui5@sap.com?subject=UI5ers live) or in the 
[#UI5ers_live](https://openui5.slack.com/archives/C01CP60AAN7) channel of the [OpenUI5 Slack](https://ui5-slack-invite.cfapps.eu10.hana.ondemand.com/)!

```yaml
title: UI5ers live (Oct '25)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Andreas Kunz
  - Thorsten Hochreuter
id: ui5ers-53
start: '2025-10-09 15:15 Europe/Berlin'
end: '2025-10-09 16:00 Europe/Berlin'
```
In this episode, we'll introduce and demonstrate the brand-new UI5 MCP server. Discover how this powerful tool supercharges the development of 
freestyle OpenUI5/SAPUI5 applications by providing coding agents with direct access to essential resources like the linter, official documentation, 
and your current project's configuration. We’ll show you how it can even scaffold entire best-practice projects from scratch, saving you time and 
ensuring a solid foundation. 

Additionally, we'll clarify the best ways to instantiate components. We'll provide a comprehensive overview of the different mechanisms available in 
OpenUI5, complete with clear guidance on when to use each one. Through practical code samples, you'll learn not only the "how" but also the "why." 
We'll cover crucial topics like migrating from outdated patterns to modern approaches and mastering asynchronous content creation with features 
like `IAsyncContentCreation`.

```yaml
title: UI5ers live (Sep '25)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Mariana Naboka
  - Hristo Tsolev
  - Viktor Sperling
id: ui5ers-52
start: '2025-09-11 15:15 Europe/Berlin'
end: '2025-09-11 16:00 Europe/Berlin'
```
This episode of UI5ers live explores two recent updates for OpenUI5/SAPUI5 developers. We'll introduce the NotAny and NotAll filter operators in OpenUI5 1.139, explaining the rationale behind their design, illustrating the complex filtering problems they solve, and providing deep dives into their implementation.

Additionally, we'll showcase significant enhancements in the SAP Fiori Tools Adaptation Editor, including streamlined quick actions with real-time UI previews, IntelliSense support for local annotation files, and an improved context menu in the outline pane for easier control selection.

```yaml
title: UI5ers live (Aug '25)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Juliane Dombrowski
  - Martin Broede
  - Patric Ksinsik
url: 'https://sap-se.zoom.com/j/94833714827'
recordingUrl: https://youtu.be/B3ob3SPPxPg
id: ui5ers-51
start: '2025-08-14 15:15 Europe/Berlin'
end: '2025-08-14 16:00 Europe/Berlin'
```
Want to streamline data exports and eliminate binding path errors in your applications? This episode is for you! 
First, learn how to implement performant data export to 
formats such as Excel using the `sap.ui.export.Spreadsheet control`. We will demonstrate implementation strategies for handling large datasets, error management, and flexible 
data provisioning (OData, table binding) using a real-world customer scenario, including the powerful filtering capabilities of the Export Handler.

Second, get an exclusive look at the new, experimental TypedJSONModel. As a type-safe alternative to the classic JSONModel, it enables compile-time checks, automatic type inference, and seamless auto-completion in VS Code. We'll show you in a live demo with code examples how you can boost your productivity and build more robust applications.

```yaml
title: UI5con 2025
subTitle: Free community conference for UI5 enthusiasts
external: true
location: St. Leon-Rot/BW/Germany
logo: images/events/ui5con.svg
url: 'https://ui5con.org/'
id: ui5con2025
start: '2025-07-08 08:00 Europe/Berlin'
end: '2025-07-08 22:00 Europe/Berlin'
```
(No description)

```yaml
title: UI5ers live (June '25)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Ilia Klopkov
  - Kevin Edinger
  - Dominik Stork
recordingUrl: https://youtu.be/daRlcy-H71U
id: ui5ers-50
start: '2025-06-05 15:15 Europe/Berlin'
end: '2025-06-05 16:00 Europe/Berlin'
```
In this episode, you’ll learn how to set up Jest with TypeScript for your OpenUI5 applications. 
See how to configure the testing environment, write meaningful unit tests, and use mocking techniques that fit your 
workflow.

You’ll also get hands-on with a new SAPUI5 Flexibility feature.
Now, as a Key User, you can change properties directly at the OData Model level and immediately update all controls 
that use those properties. The feature currently supports use cases like renaming and text arrangement. 
Finally, let's discuss the future of this technology; share your ideas for future development and potential use cases.

```yaml
title: UI5ers live (May '25)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Peter Muessig
recordingUrl: 'https://youtu.be/2o9tced_NeE'
id: ui5ers-49
start: '2025-05-08 15:15 Europe/Berlin'
end: '2025-05-08 16:00 Europe/Berlin'
```
Join us for an exciting UI5ers live session where we explore how to bring AI capabilities to your OpenUI5 applications using LM Studio and UI5 Web Components for AI.
We’ll show how LM Studio makes it easy to run large language models locally and how its TypeScript client can be seamlessly integrated into OpenUI5 apps. 
You'll also see how to build intelligent features using the AI UI components from UI5 Web Components – all powered by a locally running LLM.
This session is perfect for developers looking to get hands-on with AI in OpenUI5, experiment with local LLMs, and discover how to build smarter, more responsive applications.

```yaml
title: UI5ers live (Apr '25)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Ludwig Stockbauer-Muhr
  - Florian Vogt
  - Robin van het Hof
recordingUrl: 'https://youtu.be/Y1MCL3gC3RI'
id: ui5ers-48
start: '2025-04-10 15:15 Europe/Berlin'
end: '2025-04-10 16:00 Europe/Berlin'
```
This episode focuses on tools and techniques that can make your OpenUI5 development journey smoother and more efficient.  
Get ready to learn about the new autofix feature in UI5 linter version 1.12.0, a helpful addition that makes it easier to follow 
best practices and move away from outdated OpenUI5 and SAPUI5 APIs. We'll show you how autofix works and how it can help 
refresh your codebase with minimal effort.

We'll also discuss version management for OpenUI5. We'll provide you with information on the endpoints available for retrieving 
version information for OpenUI5 and SAPUI5. Then, we'll showcase three essential tools designed to manage and update 
OpenUI5 and SAPUI5 versions effectively: ui5-task-check-eocp, check-outdated-ui5-version, and UI5 Renovate Preset. 
Through live demonstrations, we'll illustrate the purpose and functionality of each tool, providing additional context to help you 
understand their benefits. We'll conclude with a comparative discussion of these solutions, providing insights to help you determine 
the best approach for your specific projects.

```yaml
title: UI5ers live (Mar '25)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Dominik Schreiber
  - Vinay Hospete
recordingUrl: 'https://youtu.be/KjSUuWWD61I'
id: ui5ers-47
start: '2025-03-13 15:15 Europe/Berlin'
end: '2025-03-13 16:00 Europe/Berlin'
```
This episode will teach you how to use the UI theme designer to migrate a theme to a new one while also constructing 'Theme Families' (e.g light, dark, high-contrast), 
providing a unified experience. We will illustrate the automated steps in theme migration and also walk you through hands-on theme migration for a more 
comprehensive understanding of the process and its individual parts. We will also discuss potential challenges that might pop up during the migration and offer 
practical troubleshooting tips to ensure a seamless transition.
Walk away with the knowledge and skills needed to confidently migrate your themes and enhance your SAPUI5 applications.

On top of that, we will showcase how the SAP Fiori tools' Project Accelerator uses AI to generate SAPUI5 applications based on business requirements.
By simply inputting an image, watch as the tool autonomously builds an application complete with data models, services, and sample data within a CAP project. 
As we explore this tool's capabilities, we will examine a variety of user input examples, highlighting how this knowledge can be adopted to save time and effort in the 
development of new SAPUI5 applications.

```yaml
title: UI5ers live (Feb '25)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Peter Muessig
  - Marco Beier
  - Nikolay Kolarov
url: 'https://sap-se.zoom.com/j/94833714827'
recordingUrl: 'https://youtu.be/RqtmVPHBJNE'
id: ui5ers-46
start: '2025-02-13 15:15 Europe/Berlin'
end: '2025-02-13 16:00 Europe/Berlin'
```
This episode will cover two key aspects of OpenUI5 development: the manifest.json file and accessibility. First, we will explore the crucial role of the manifest.json file as the central configuration point for OpenUI5 applications. We'll explore version dependencies, common pitfalls encountered when schema versions and runtime versions are mismatched, and best practices for maintaining a healthy manifest file.  Real-world examples will illustrate these challenges and demonstrate solutions to ensure compatibility and avoid unexpected issues. 

The second part will focus on recent accessibility advancements in OpenUI5 and UI5 Web Components. We will examine how WCAG (Web Content Accessibility Guidelines) principles influence development and showcase practical demos highlighting accessibility features in various controls. We'll also discuss our ongoing efforts to align with ARIA 1.2 standards, leveraging its new features and ensuring our code remains up-to-date with best practices. Finally, we'll provide insights into our screen reader testing environment, including the switch to JAWS 2024, and clarify the supported accessibility standards within the framework.

```yaml
title: UI5ers live (Jan '25)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Dominik Heim
  - Katrin Polloczek
recordingUrl: 'https://youtu.be/dNmbALBFb9w'
id: ui5ers-45
start: '2025-01-09 15:15 Europe/Berlin'
end: '2025-01-09 16:00 Europe/Berlin'
```
SAP Fiori elements provide a robust toolkit that enables developers to efficiently create SAPUI5 applications. However, many 
hidden features within the SAP Fiori elements toolkit may not always be apparent, making it challenging to align them with specific 
use cases. 
In this episode will explore strategies to analyze web application requirements and identifying the resources and functionalities of 
SAP Fiori elements that can optimize the implementation process. We will delve into resources such as the Flexible Programming Model 
and the SAP Fiori elements Feature Showcase app, guided by insights from the SAP BTP Developer Guide.

Furthermore, we will shift focus to the practical aspects of previewing an application during its development phase using SAP Fiori tools. 
Learn about the latest advancements in local app preview via the VSCode with the SAP Fiori Tools extension, and how the transition 
from local files to virtual routes can reduce maintenance efforts for developers. Additionally, we will introduce the first version 
of a converter designed to help transition existing applications to this new approach.

```yaml
title: UI5ers live (Dec '24)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Arnaud Buchholz
  - Peter Muessig
  - Mauricio Lauffer
recordingUrl: 'https://youtu.be/9yKep9YmYS4'
id: ui5ers-44
start: '2024-12-12 15:15 Europe/Berlin'
end: '2024-12-12 16:00 Europe/Berlin'
```
Following the phasing out of Karma last year, the debate around OpenUI5 testing and the karma-ui5 plugin's future heated up. 
While we initially believed that this wouldn't affect OpenUI5 development in the short term, changing circumstances have led to the 'karma-ui5' plugin's deprecation.

In this episode, we discuss why we've made this decision, look at alternative solutions, and guide you to the option that best suits your needs. We particularly focus on two UI5 Community test runners: the 'ui5-test-runner,' a dedicated runner for UI5 apps, and the 'wdio-qunit-service' for using WebDriverIO with QUnit, expanding your testing capabilities.

```yaml
title: UI5ers live (Nov '24)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Matthias Oßwald
  - Florian Vogt
  - Martin Häuser
recordingUrl: 'https://youtu.be/uIG7bSo8wpg'
id: ui5ers-43
start: '2024-11-14 15:15 Europe/Berlin'
end: '2024-11-14 16:00 Europe/Berlin'
```
In this episode, we will explore two innovative approaches to streamline and enhance the development and testing of SAPUI5/OpenUI5 applications.
First, Martin Häuser will introduce Joule, SAP's AI assistant, and demonstrate its capabilities in supporting SAPUI5 code writing. He will showcase Joule's available commands, discuss the concepts and ideas behind it, and how it can be leveraged to implement app features efficiently. Additionally, Martin will demonstrate Joule's latest SAPUI5 capability: AI-driven migration of existing SAPUI5 applications to TypeScript, simplifying the transition process for developers.

Following this, Matthias Oßwald and Florian Vogt will present the Test Starter, a concept designed to streamline the test setup for OpenUI5 applications and libraries. The Test Starter orchestrates QUnit and OPA5 tests, reducing the boilerplate code required for writing QUnit tests and ensuring the loading of commonly used testing frameworks. By loading these frameworks and test modules asynchronously and complying with the Content Security Policy, the Test Starter enables a more efficient and secure testing process. Matthias and Florian will demonstrate the ease of enabling a project using the Test Starter and highlight the significant benefits this new approach brings to test setup and configuration.

```yaml
title: Devtoberfest 2024
subTitle: wdi5 - lost in documentation
external: false
location: YouTube
logo: images/events/sap.svg
speakers:
  - Simon Coen
  - Volker Buzek
url: 'https://youtu.be/ijgPJTOIc08'
recordingUrl: 'https://youtu.be/ijgPJTOIc08'
id: sap-devtober24-04
start: '2024-10-25 10:00 Europe/Berlin'
end: '2024-10-25 11:00 Europe/Berlin'
```
Even though wdi5’s documentation and repo is full of content, examples and recipes, it’s easy to get lost in taking it all in. That’s why Simon Coen and Volker Buzek want to highlight a couple of not so obvious options to test OpenUI5/SAPUI5 apps with wdi5, hands-on:
- handle UI5 long polling of endpoints ("waitAsync is already running")
- BTP IAS authentication
- ominous "interaction: root" selector property
- screenshots and browser resolution in headless/CI mode

```yaml
title: Devtoberfest 2024
subTitle: What's New in UI5 Web Components 2.0 and UI5 Web Components for React 2.0
external: true
location: YouTube
logo: images/events/sap.svg
url: >-
  https://community.sap.com/t5/devtoberfest/what-s-new-in-ui5-web-components-2-0-and-ui5-web-components-for-react-2-0/ev-p/13812201
id: sap-devtober24-03
start: '2024-10-18 14:00 Europe/Berlin'
end: '2024-10-18 15:00 Europe/Berlin'
```
Join us to learn about the key updates in UI5 Web Components 2.0 and UI5 Web Components for React 2.0. 
This session will cover the improved performance and reliability of this major release. Discover how these changes make it easier to build modern web applications and 
how you can start using the new features in your projects. Perfect for developers and architects looking to stay up-to-date with the latest tools.

```yaml
title: Devtoberfest 2024
subTitle: Get ready for OpenUI5 2.x
location: YouTube
logo: images/events/sap.svg
speakers:
  - Peter Muessig
url: 'https://youtu.be/JWn2oXb73cA'
recordingUrl: 'https://youtu.be/JWn2oXb73cA'
id: sap-devtober24-02
start: '2024-10-18 11:00 Europe/Berlin'
end: '2024-10-18 12:00 Europe/Berlin'
```
Over the last years, the OpenUI5 framework has continuously advanced with innovations like the modularization, evolved rendering, an improved programming model, 
and the powerful UI5 Tooling. Now, to fully unlock its potential, it's time to retire deprecated and legacy APIs and embrace a new era. Enter OpenUI5 2.x – a modern, lightweight, 
next-generation framework designed for building enterprise-grade applications with a superior performance. In this session, you’ll discover how OpenUI5 2.x's modular design, 
asynchronous programming model, and streamlined API can boost your app’s performance, and learn the steps to seamlessly transition to this major upgrade of the OpenUI5 framework.

```yaml
title: UI5ers live (Oct '24)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Ilhan Myumyun
  - Thorsten Hochreuter
recordingUrl: 'https://youtu.be/EmIht4R6xV4'
id: ui5ers-42
start: '2024-10-10 15:15 Europe/Berlin'
end: '2024-10-10 16:00 Europe/Berlin'
```
In this episode we will provide you with the knowledge and skills to develop custom UI5 Web Components and seamlessly integrate them into 
your OpenUI5 applications. Our experts, Ilhan Myumyun and Thorsten Hochreuter, will guide you through the process with insightful discussions and hands-on demonstrations.
Ilhan will kick things off by walking you step by step through the process of creating your own UI5 Web Component from scratch. 
He will cover all the essential aspects you need to know to start crafting bespoke UI elements tailored to your specific requirements.
Following that, Thorsten will take the stage to demonstrate how to seamlessly integrate these newly crafted components into an existing OpenUI5 project. 
He'll demonstrate how to ensure that your custom components not only fit in but also fully leverage the robust features of the OpenUI5 programming model.

```yaml
title: Devtoberfest 2024
subTitle: 'UI5 Freestyle: TypeScript E2E Development - From Zero To Hero in 1hr!'
location: YouTube
logo: images/events/sap.svg
speakers:
  - Peter Muessig
recordingUrl: 'https://youtu.be/7aAehB4ejHQ'
id: sap-devtober24-01
start: '2024-09-27 11:00 Europe/Berlin'
end: '2024-09-27 12:00 Europe/Berlin'
```
With the official support for TypeScript in UI5 since UI5con 2023, the game has changed for UI5 developers! 
In this session, Peter Muessig will quickly walk you through the basics of TypeScript for UI5 before diving into an exciting live demo. 
You’ll discover how to kick off your TypeScript projects or libraries with Yeoman, streamline your development and builds using UI5 Tooling, 
and craft custom UI5 controls with TypeScript that seamlessly fit into your applications. Plus, Peter will show you how to effortlessly integrate third-party modules, 
customize your workflow with UI5 Tooling extensions, and test your code like a pro. Ready to level up your skills for UI5 and TypeScript? Join Peter and see how it’s done!

```yaml
title: Devtoberfest 2024
subTitle: SAP Fiori Tools - preview-middleware
external: false
location: YouTube
logo: images/events/sap.svg
speakers:
  - Dominik Heim
url: 'https://youtu.be/ijgPJTOIc08'
recordingUrl: 'https://youtu.be/ijgPJTOIc08'
id: sap-devtober24-05
start: '2024-09-27 10:00 Europe/Berlin'
end: '2024-09-27 10:30 Europe/Berlin'
```
In this presentation Dominik Heim will discuss the benefits of using the preview-middleware to reduce the amount of glue code required to locally run a SAPUI5 app in a 
sandbox launchpad. Additionally, he will explain how this middleware can streamline the process of running QUnit and OPA5 tests, improving efficiency and maintainability.

tl;dr: We're going to delete things.

```yaml
title: UI5ers live (Sep '24)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Johannes Gluch
  - Peter Muessig
  - Jan Mummenthaler
recordingUrl: 'https://youtu.be/DC_P0GRc7s0'
id: ui5ers-41
start: '2024-09-12 15:15 Europe/Berlin'
end: '2024-09-12 16:00 Europe/Berlin'
```
Jan Mummenthaler and Johannes Gluch will kick off the episode by providing an update on the progress made in modularizing the OpenUI5 core and its 
impact on the newly developed bootstrap. Building upon the initial proof of concept presented in episode 29, they will detail how this initiative is 
shaping the upcoming OpenUI5 2.x release. Jan and Johannes will explain how breaking down the monolitic core into distinct modules has enabled more 
flexible bootstrap configuration via a JSON-based approach. Experience the benefits firsthand through live demonstrations showcasing minimal bootstrapping, 
core bootstrap extension, custom configurations, and seamless splash screen integration. Leveraging Google Lighthouse metrics, Jan and Johannes will present 
a directly comparison the bootstrap performance between OpenUI5 1.x and 2.x, highlighting the significant improvements achieved. They will conclude their 
segment by offering a glimpse into the future, discussing how library chunking will further optimize UI5 application loading.

Then we head towards dynamic theming with CSS Custom Properties, fully supported in OpenUI5 since version 1.127. Peter Muessig will take us through the process 
of developing and theming custom UI5 controls using CSS Custom Properties. He will demonstrate how to seamlessly integrate your custom controls with existing 
OpenUI5 themes, enabling effortless switching between them. Furthermore, Peter will introduce the updated Theming Parameter Toolbox, which now includes all 
available CSS Custom Properties, providing developers with a invaluable resource for efficient and effective custom control theming.

```yaml
title: UI5ers live (Aug '24)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Andreas Kunz
  - Duc Vo Ngoc
recordingUrl: 'https://youtu.be/_3_iS-OoJ_4'
id: ui5ers-40
start: '2024-08-08 15:15 Europe/Berlin'
end: '2024-08-08 16:00 Europe/Berlin'
```
In this episode we will explore the new ui5-table component, an experimental replacement for the previous Table web component found in version 1.x. 
The new Table offers a range of advanced features for efficiently displaying and managing large datasets in a responsive manner. 
Duc Vo Ngoc will showcase the updated API and structure, demonstrate the enhanced capabilities of the new Web Component Table, and provide guidance on how to effectively utilize this component in your projects.

Additionally, we'll highlight improvements in TypeScript support for writing controller extensions. 
Controller extensions enable developers to add functionality to existing applications, facilitating extensibility and reusability. 
Previously, overriding an extension directly in a controller using TypeScript was not possible. 
However, with the latest advancements, we have closed this gap, providing full support for Controller Extensions in TypeScript.
Andreas Kunz will provide a detailed walkthrough of the options and techniques for leveraging controller extensions in your TypeScript projects.

If you want to showcase your UI5-related work or have an idea for a topic, let us know either via [e-mail](mailto:openui5@sap.com?subject=UI5ers live) or in the 
[#UI5ers_live](https://openui5.slack.com/archives/C01CP60AAN7) channel of the [OpenUI5 Slack](https://ui5-slack-invite.cfapps.eu10.hana.ondemand.com/)!

```yaml
title: UI5ers live (Jul '24)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Peter Muessig
recordingUrl: 'https://youtu.be/oeaui4N653c'
id: ui5ers-39
start: '2024-07-11 15:15 Europe/Berlin'
end: '2024-07-11 16:00 Europe/Berlin'
```
The UI5 tooling is the development and build tooling of UI5. It is built in a modular and extensible way so that it can be easily extended by your needs. 
In this episode Peter Muessig will showcase various tooling extensions which can boost your development experience by far so that you can really work offline, 
transpile your code in your project to use even newer versions of EcmaScript (than 2022 which is supported right now by the UI5 tooling), 
consume any npm package of your choice in your project, using different kind of proxies, and even stitching UI5 projects during development together 
to mimic your target environment.

If you want to showcase your UI5-related work or have an idea for a topic, let us know either via [e-mail](mailto:openui5@sap.com?subject=UI5ers live) or in the 
[#UI5ers_live](https://openui5.slack.com/archives/C01CP60AAN7) channel of the [OpenUI5 Slack](https://ui5-slack-invite.cfapps.eu10.hana.ondemand.com/)!

```yaml
title: UI5con 2024
subTitle: Free community conference for UI5 enthusiasts
external: true
location: St. Leon-Rot/BW/Germany
logo: images/events/ui5con.svg
url: 'https://openui5.org/ui5con/germany2024/'
id: ui5con2024
start: '2024-06-05 08:00 Europe/Berlin'
end: '2024-06-05 23:00 Europe/Berlin'
```
(No description)

```yaml
title: UI5ers live (May '24)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Andreas Kunz
  - Christian Voshage
recordingUrl: 'https://youtu.be/CFNw32Km9KI'
id: ui5ers-38
start: '2024-05-16 15:15 Europe/Berlin'
end: '2024-05-16 16:00 Europe/Berlin'
```
In this episode, we will be joined by Christian Voshage to delve into SAPUI5 Flexibility and the "One Service" project. The main goal of this project is to enhance the cloud experience of the SAPUI5 flexibility key user service, making it more streamlined and efficient. 
Christian will emphasize the concept of "build once, run everywhere," addressing the challenges associated with different data storage locations. 
Drawing from his cloud development experiences, he will provide valuabale insights and share his learnings. 

Additionally, Andreas Kunz will introduce the @ui5/dts-generator, a tool that generates TypeScript type definitions for OpenUI5. Recently published on [npm](https://www.npmjs.com/package/@ui5/dts-generator), this tool is now accessible to everyone, enabling them to utilize it for their own OpenUI5 library written in JavaScript. 
Andreas will walk you through the functionality and usage of the dts-generator, demonstrating how it can be employed for any custom OpenUI5 library.

If you want to showcase your UI5-related work or have an idea for a topic, let us know either via [e-mail](mailto:openui5@sap.com?subject=UI5ers live) or in the 
[#UI5ers_live](https://openui5.slack.com/archives/C01CP60AAN7) channel of the [OpenUI5 Slack](https://ui5-slack-invite.cfapps.eu10.hana.ondemand.com/)!

```yaml
title: UI5ers live (Apr '24)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Andreas Kunz
  - Patric Ksinsik
recordingUrl: 'https://youtu.be/p9aADnHag2Y'
id: ui5ers-37
start: '2024-04-11 15:15 Europe/Berlin'
end: '2024-04-11 16:00 Europe/Berlin'
```
In this episode, Patric will talk about an experimental prototype he recently worked on. This prototype utilizes OpenAI GTP-4 for natural language processing to enable users to interact with a UI5 app via both chat and voice commands. Patric will showcase the prototype and provide an overview of the technical aspects of the implementation.

In addition, Andreas will be sharing some insights about control development. He will address commonly asked questions such as integrating third-party content and incorporating elements like \<canvas\>.

If you want to showcase your UI5-related work or have an idea for a topic, let us know either via [e-mail](mailto:openui5@sap.com?subject=UI5ers live) or in the 
[#UI5ers_live](https://openui5.slack.com/archives/C01CP60AAN7) channel of the [OpenUI5 Slack](https://ui5-slack-invite.cfapps.eu10.hana.ondemand.com/)!

```yaml
title: UI5ers live (Mar '24)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Jens Pflüger
  - Merlin Beutlberger
recordingUrl: 'https://youtu.be/dQNKmXldGUE'
id: ui5ers-36
start: '2024-03-14 15:15 Europe/Berlin'
end: '2024-03-14 16:00 Europe/Berlin'
```
In this episode, Merlin will introduce the new UI5 linter, a helpful tool for getting your app ready for UI5 2.x. He'll show us how it works and give us a behind-the-scenes look at how it was built. Merlin will also share the roadmap for the tool, including what features are still planned before the first official release.

Then, Jens will dive into two additions to the UI5 table: the CopyProvider and the CellSelector. These features allow users to easily copy selected rows or individual cells from a table. Jens will demonstrate how to implement and customize these components in your own UI5 application.

If you want to showcase your UI5-related work or have an idea for a topic, let us know either via [e-mail](mailto:openui5@sap.com?subject=UI5ers live) or in the 
[#UI5ers_live](https://openui5.slack.com/archives/C01CP60AAN7) channel of the [OpenUI5 Slack](https://ui5-slack-invite.cfapps.eu10.hana.ondemand.com/)!

```yaml
title: UI5ers live (Feb '24)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Mikhail Benderskiy
  - Hristo Tsolev
recordingUrl: 'https://youtu.be/ptowv-TIbDw'
id: ui5ers-35
start: '2024-02-08 15:15 Europe/Berlin'
end: '2024-02-08 16:00 Europe/Berlin'
```
In this episode, we will explore the new opportunity to create adaptation projects not only in SAP Business Application Studio (BAS), 
but also in the popular Visual Studio Code (VSCode) editor, using the SAP Fiori tools extension. 
This version is currently in an experimental stage and is being released to gather early feedback from our developer community.
During the session, we will demonstrate the functionality of this VSCode extension, discuss its current limitations, and eagerly await your valuable feedback.

Furthermore, we will delve into the successful release of adaptation projects for S/4HANA Cloud in BAS. 
This launch enables developers to enhance SAPUI5 applications in Cloud ERP with comprehensive features that were previously exclusive to on-premise customers.
We will highlight the unique aspects of this offering and discuss key points to consider.

```yaml
title: UI5ers live (Jan '24)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Volker Buzek
  - Peter Muessig
recordingUrl: 'https://youtu.be/ZYgpOa2RuWc'
id: ui5ers-34
start: '2024-01-11 15:15 Europe/Berlin'
end: '2024-01-11 16:00 Europe/Berlin'
```
Join us us for the upcoming UI5ers live event and explore the latest advancements in the UI5 ecosystem. 

First up, we have Volker Buzek, who will showcase his contributions to the Easy-UI5 application templates. These templates now boast built-in wdi5 support, offering you a frictionless integration experience. Volker will guide you through the steps, illustrating how this fusion can supercharge your workflow and streamline your development process.

Next up is Peter Muessig, spotlighting a new feature of Easy UI5 – nesting generators. This powerful capability allows you to combine and leverage different generators with ease, amplifying their functionalities. Easy-UI5 handles all the download, installation, and execution tasks, simplifying your development experience and giving you more flexibility. 

But there is more! Peter will also unveil a fresh addition to the UI5 core – the Web Components base class. This class lays the foundation for seamlessly embedding Web Components into the data binding and rendering lifecycle of UI5. Now, you can smoothly incorporate any Web Component of your choice into UI5, elevating them first-class citizens within the framework.

So, get ready for an enlightening deep-dive into the dynamic world of UI5.

```yaml
title: UI5ers live (Dec '23)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - DJ Adams
  - Christian Braukmüller
  - Volker Buzek
  - Wouter Lemaire
recordingUrl: 'https://youtu.be/nrsTRdGkAac'
id: ui5ers-33
start: '2023-12-14 15:15 Europe/Berlin'
end: '2023-12-14 16:00 Europe/Berlin'
```
Join us for a special webinar celebrating the 10th anniversary of OpenUI5. Hear from key figures in the UI5 community, such as Wouter Lemaire, Volker Buzek, DJ Adams, and Christian Braukmüller, who have played a crucial role in shaping the community. Together, we will reflect on the past 10 years and highlight the major achievements of OpenUI5. We'll delve into the advancements made, the impact on the UI5 ecosystem, and the growth of the community.

Take a moment to reflect on a decade's worth of OpenUI5 achievements and share your thoughts on what the next ten years may bring. Don't miss this opportunity to be part of a significant celebration in the UI5 community. Mark your calendars and prepare to be part of this momentous occasion.

```yaml
title: UI5ers live (Nov '23)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Pieter Janssens
  - Daniel Nanovski
recordingUrl: 'https://youtu.be/Je6cAPVv4vs'
id: ui5ers-32
start: '2023-11-09 15:15 Europe/Berlin'
end: '2023-11-09 16:00 Europe/Berlin'
```
Join us for an enlightening session where our experts Pieter Janssens and Daniel Nanovski share their experiences and solutions with you. First, Pieter will discuss the challenges he faced while using UAA in combination with ui5-middleware-cfdestination, and how he collaborated with Peter to overcome these obstacles. He will also delve into the issues he encountered with TypeScript transpiling UI5. Pieter will share his journey of reaching out to the UI5 team and the solution they developed together. To make the session even more engaging, Pieter will demonstrate the solution to you, providing a hands-on experience.

Next, Daniel will shift focus to enhancing user experience by explaining the intricate technicalities involved in displaying comprehensible descriptions for IDs using SAPUI5 Smart Controls. In the world of business applications, cryptic IDs are ubiquitous. However, these can be confounding for everyday users. Daniel will explain how SAPUI5 Smart controls can be leveraged to address this challenge. He will guide you on utilizing proper annotations or control APIs to achieve the desired state, whether it's displaying both the description and ID side by side, showing only the description, or dealing with more technical scenarios where only the IDs are required.

Don't miss this opportunity to gain valuable insights and practical knowledge from these experts in the UI5 community and UI5 Team. Join us for an informative and interactive session that will enhance your UI5 development skills and empower you to tackle these important challenges.

If you want to showcase your UI5-related work or have an idea for a topic, let us know either via [e-mail](mailto:openui5@sap.com?subject=UI5ers live) or in the 
[#UI5ers_live](https://openui5.slack.com/archives/C01CP60AAN7) channel of the [OpenUI5 Slack](https://ui5-slack-invite.cfapps.eu10.hana.ondemand.com/)!

```yaml
title: UI5ers live (Oct '23)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Holger Schäfer
  - Dominik Stork
  - Christian Voshage
recordingUrl: 'https://youtu.be/Bbx9sflZoFc'
id: ui5ers-31
start: '2023-10-12 15:15 Europe/Berlin'
end: '2023-10-12 16:00 Europe/Berlin'
```
Join us for the next UI5ers live session on October 12, featuring Holger Schäfer from the UI5 community. Holger will showcase an innovative VitePress quickstart template he crafted using UI5 Web Components. 
Furthermore, we are thrilled to have Dominik Stork and Christian Voshage from the SAPUI5 Flexibility team on board. They'll be walking us through the latest advancements in SAPUI5 Flexibility, specifically focusing on versioning and content-based adaptation. Discover how these developments can empower you to create flexible and adaptable UI5 applications that can evolve with your business needs.

If you want to showcase your UI5-related work or have an idea for a topic, let us know either via [e-mail](mailto:openui5@sap.com?subject=UI5ers live) or in the 
[#UI5ers_live](https://openui5.slack.com/archives/C01CP60AAN7) channel of the [OpenUI5 Slack](https://ui5-slack-invite.cfapps.eu10.hana.ondemand.com/)!

```yaml
title: UI5ers live (Sep '23)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Peter Muessig
  - Benedikt Schoelch
recordingUrl: 'https://youtu.be/tzDBWwAFqIc'
id: ui5ers-30
start: '2023-09-14 15:15 Europe/Berlin'
end: '2023-09-14 16:00 Europe/Berlin'
```
Join us at UI5ers live in September for an exciting lineup of topics!
We are thrilled to welcome Benedikt Schoelch from the UI5 development team. Benedikt will introduce the recently published mdc library, explaining its relevance within OpenUI5, and it offers with UI5 2.0. Expect to gain comprehensive insights into the mdc library and its benefits.

But that's not all! Peter Muessig will also be on hand to demonstrate and explain the usage of the CDS plugin for UI5 and the UI5 middleware for CAP. Learn how these extensions can greatly improve your daily work and unlock new possiblities for your project structure and separation of the CDS server and UI5 apps. With these advancements, developing cloud applications has never been easier or more flexible.

Join in and get ready to take your UI5 development to the next level!


If you want to showcase your UI5-related work or have an idea for a topic, let us know either via [e-mail](mailto:openui5@sap.com?subject=UI5ers live) or in the 
[#UI5ers_live](https://openui5.slack.com/archives/C01CP60AAN7) channel of the [OpenUI5 Slack](https://ui5-slack-invite.cfapps.eu10.hana.ondemand.com/)!

```yaml
title: UI5ers live (July '23)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Jan Mummenthaler
  - Andreas Kunz
  - Peter Muessig
recordingUrl: 'https://youtu.be/SwlzuEoLcNk'
id: ui5ers-29
start: '2023-07-27 15:15 Europe/Berlin'
end: '2023-07-27 16:00 Europe/Berlin'
```
At the UI5con keynote it has been announced that the TypeScript support for UI5 is available for productive usage. Because there was only a limited time to show the topic, in this UI5ers live episode, Andreas and Peter will explain the new capabilities in more detail. 

Another interesting topic from the UI5con keynote is the Bootstrap Evolution as part of the Modular Core. Therefore, Jan will join this UI5ers live episode to provide some more insights into the changes of the UI5 core and the opportunities you have utilizing the lightweight bootstrap which is experimentally available in the latest snapshot of OpenUI5.

If you want to showcase your UI5-related work or have an idea for a topic, let us know either via [e-mail](mailto:openui5@sap.com?subject=UI5ers live) or in the 
[#UI5ers_live](https://openui5.slack.com/archives/C01CP60AAN7) channel of the [OpenUI5 Slack](https://ui5-slack-invite.cfapps.eu10.hana.ondemand.com/)!

```yaml
title: UI5con 2023
subTitle: Free community conference for UI5 enthusiasts
external: true
location: St. Leon-Rot/BW/Germany
logo: images/events/ui5con.svg
url: 'https://openui5.org/ui5con/germany2023/'
id: ui5con2023
start: '2023-07-06 08:00 Europe/Berlin'
end: '2023-07-06 22:00 Europe/Berlin'
```
(No description)

```yaml
title: UI5ers live (June '23)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Arnaud Buchholz
  - Alexandar Mitsev
recordingUrl: 'https://youtu.be/IESw1-kIzu8'
id: ui5ers-28
start: '2023-06-15 15:15 Europe/Berlin'
end: '2023-06-15 16:00 Europe/Berlin'
```
We’re looking forward to a reunion with Arnaud Buchholz, an expert in UI5 and particularly in UI5 testing. He is a frequent speaker at conferences, including [UI5con 2021](https://youtu.be/EBp0bdIqu4s) where he introduced a new test runner for UI5 applications that enables the parallel execution of tests. Since then, Arnaud has released two new versions of his [ui5-test-runner](https://github.com/ArnaudBuchholz/ui5-test-runner), which have successfully addressed many initial challenges, such as integrating it with the UI5 Tooling. In this episode, Arnaud will demonstrate the new capabilities of the test runner and discuss his plans for future releases. In addition, Alexandar Mitsev will provide updates on the development of integration cards. He will showcase how to create and embed a UI5 integration card into SAP Work Zone as a fully integrated end-to-end sample. 

If you want to showcase your UI5-related work or have an idea for a topic, let us know either via [e-mail](mailto:openui5@sap.com?subject=UI5ers live) or in the 
[#UI5ers_live](https://openui5.slack.com/archives/C01CP60AAN7) channel of the [OpenUI5 Slack](https://ui5-slack-invite.cfapps.eu10.hana.ondemand.com/)!

```yaml
title: UI5ers live (May '23)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Mike Zaschka
  - Peter Muessig
  - Andreas Kunz
recordingUrl: 'https://youtu.be/GzDNzlo9K1A'
id: ui5ers-27
start: '2023-05-11 15:15 Europe/Berlin'
end: '2023-05-11 16:00 Europe/Berlin'
```
Let's continue our discussion about TypeScript, this time with the focus on UI5. Andreas and Peter have been quite busy in the last months and made considerable progress towards implementing TypeScript support in UI5. They want to share the latest state of affairs with you.
In addition, we invited Mike Zaschka to talk about his [ChatGPT-like chat UI5](https://github.com/p36-io/cap-ui5-gpt-chat) built with UI5 and to discuss the findings he gained from complex UI5 projects with regard to project structure, utility functions, event handlers, and more.

If you want to showcase your UI5-related work or have an idea for a topic, let us know either via [e-mail](mailto:openui5@sap.com?subject=UI5ers live) or in the 
[#UI5ers_live](https://openui5.slack.com/archives/C01CP60AAN7) channel of the [OpenUI5 Slack](https://ui5-slack-invite.cfapps.eu10.hana.ondemand.com/)!

```yaml
title: UI5ers live (Apr '23)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Ilhan Myumyun
  - Hubert Drecker
recordingUrl: 'https://youtu.be/n6D-Kz4D4j8'
id: ui5ers-26
start: '2023-04-13 15:15 Europe/Berlin'
end: '2023-04-13 16:00 Europe/Berlin'
```
Let's talk TypeScript! Hubert Drecker will introduce us to odata2ts, a tool that generates TypeScript type definitions from OData metadata but also functions as an OData client with a typed query API. He will also tell us about a joint hackathon experiment using odata2ts with a mobx-based state management in UI5. Furthermore, Ilhan Myumyun will talk about the conversion of the UI5 Web Components code base to TypeScript and the newly introduced TypeScript decorators for defining component metadata. He will also go into the tooling support for developing custom UI5 web components in TypeScript.

```yaml
title: UI5ers live (Mar '23)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Dominik Feininger
  - Martin Häuser
  - Oliver Stoyanovski
  - Peter Muessig
recordingUrl: 'https://youtu.be/ariruRs1Pvg'
id: ui5ers-25
start: '2023-03-09 15:15 Europe/Berlin'
end: '2023-03-09 16:00 Europe/Berlin'
```
In this episode we have Dominik Feininger as a guest. He recently reworked the string replacer tooling extensions and will explain his changes as well as the new features he introduced. Dominik will also talk about how he centralized the tooling extension into a common NPM package (ui5-tooling-stringreplace) and why this makes sense.
We will also focus on some usability enhancements we recently published for the UI5 table personalization. For example, we have added a filter-bar-like functionality in the filter panel of the personalization dialog and a new column header personalization menu. Martin Häuser and Oliver Stoyanovski will introduce these enhancements to you.
And finally, Peter has some tips and tricks for working with custom libraries in UI5 projects with and without TypeScript.

If you want to showcase your UI5-related work or have an idea for a topic, let us know either via [e-mail](mailto:openui5@sap.com?subject=UI5ers live) or in the 
[#UI5ers_live](https://openui5.slack.com/archives/C01CP60AAN7) channel of the [OpenUI5 Slack](https://ui5-slack-invite.cfapps.eu10.hana.ondemand.com/)!

```yaml
title: UI5ers live (Feb '23)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Kateryna Sergieieva
  - Evgeny Reyzenkind
  - Holger Schäfer
  - Lars Kissel
  - Sven Bernhard
recordingUrl: 'https://youtu.be/bTzFt96yYzk'
id: ui5ers-24
start: '2023-02-09 15:15 Europe/Berlin'
end: '2023-02-09 16:00 Europe/Berlin'
```
In this episode we will focus mainly on some new features in the UI5 OData Model, so we added Lars Kissel and Sven Bernhard from the UI5 development team to the round of panelists. Lars will present the long-awaited Deep Create feature in the OData V2 model which lets you create an entity with its sub-entities via navigation properties with only one single OData request. And as a special goodie, Holger Schaefer from the community will showcase how he already benefits from this new feature in his UI5 projects.
Furthermore, we will discuss the complexities of timezones with Sven and share specific recommendations on how you can circumvent them when providing a configurable timezone independent from the local browser timezone for UI5.
In addition, Kateryna Sergieieva and Evgeny Reyzenkind from SAP Footprint Management will share three architectural approaches they developed for their UI5 projects that helped them to become more efficient and improved the readability of their code base.

If you have an idea for a topic, let us know either via [e-mail](mailto:openui5@sap.com?subject=UI5ers live) or in the 
[#UI5ers_live](https://openui5.slack.com/archives/C01CP60AAN7) channel of the [OpenUI5 Slack](https://ui5-slack-invite.cfapps.eu10.hana.ondemand.com/)!

```yaml
title: UI5ers live (Jan'23)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Christian Pfisterer
  - Merlin Beutlberger
  - Matthias Oßwald
  - Uwe Reeder
recordingUrl: 'https://youtu.be/CsXJSnE35fs'
id: ui5ers-23
start: '2023-01-12 15:15 Europe/Berlin'
end: '2023-01-12 16:00 Europe/Berlin'
```
We start this episode with Merlin Beutlberger and Matthias Osswald, who will introduce you to the upcoming UI5 Tooling version 3 and explain some of their ideas for the next major enhancements. Adding to this topic, Christian Pfisterer will show a productive OpenUI5 application used at Home Shopping Europe to demonstrate the magic of the UI5 Tooling when it’s used to develop an UI5 application with TypeScript as well as third-party npm packages and the OpenUI5 CDN.
Lastly, there is something new from the OData V4 model: Uwe Reeder will showcase how to defer the deletion of an entity via an API group using the OData V4 model. This new feature enables a non-draft application to postpone the deletion until the user presses the Save button, just like it’s done with property changes. The deletion can also be canceled again.

If you have an idea for a topic, let us know either via [e-mail](mailto:openui5@sap.com?subject=UI5ers live) or in the 
[#UI5ers_live](https://openui5.slack.com/archives/C01CP60AAN7) channel of the [OpenUI5 Slack](https://ui5-slack-invite.cfapps.eu10.hana.ondemand.com/)!

```yaml
title: UI5ers live (Dec'22)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Peter Muessig
  - Adrian Marten
  - Hanna Olbert
recordingUrl: 'https://youtu.be/oJCcFkwYyYM'
id: ui5ers-22
start: '2022-12-08 15:15 Europe/Berlin'
end: '2022-12-08 16:00 Europe/Berlin'
```
Since the UI5 Journey Recorder has been already prominently featured during SAP TechEd 2022, it’s about time to get to know the author of this great testing tool! Adrian Marten will take us on a tour with his point-and-click adventure Chrome extension for UI5. He will explain to us the benefits of the UI5 Journey Recorder, how fast you can create tests for your UI5 apps with little to no upfront knowledge, and what else can do with the UI5 Journey Recorder.
Hanna Olbert, our second guest, will present the ui5-task-cachebuster custom task she developed recently for the UI5 Ecosystem Showcase. This task enables cache busting for standalone apps running in the Cloud Foundry environment or on a web server other than the SAP Web Application Server.

```yaml
title: Bringing UI to the Next Level with SAPUI5 and UI5 Web Components
subTitle: SAP TechEd
external: true
location: virtual
logo: images/events/sap.svg
url: >-
  https://go3.events.sap.com/sapteched/hybrid/2022/reg/flow/sap/saptech2022/sapteched2022catalog/page/catalog/session/1661198040568001ECjN
id: sap-teched22-01
start: '2022-11-16 21:30 Europe/Berlin'
end: '2022-11-16 21:55 Europe/Berlin'
```
(No description)

```yaml
title: UI5ers live (Nov'22)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Peter Muessig
  - Jorge Martins
  - Stefan Beck
recordingUrl: 'https://youtu.be/CvYuiOGUnT0'
id: ui5ers-21
start: '2022-11-10 15:15 Europe/Berlin'
end: '2022-11-10 16:00 Europe/Berlin'
```
in this episode we have Jorge Martins with us. He reworked and harmonized the transpiling tooling extensions of the UI5 ecosystem showcase. The task and the middleware are now provided as part of the ui5-tooling-transpile package and can be used for e.g. your TypeScript projects to integrate the transpiling directly into the UI5 tooling lifecycle. This allows you to get rid of separate watch scripts and the source folder.
In addition we will discuss the innovations and improvements of UI5 1.108.

```yaml
title: Improving the Performance of UI5 Applications
subTitle: Devtoberfest 2022
external: false
location: virtual
logo: images/events/sap.svg
speakers:
  - Peter Muessig
  - Nico Schoenteich
recordingUrl: 'https://youtu.be/jp2-9O4K094'
id: sap-devtob22-03
start: '2022-10-25 09:00 Europe/Berlin'
end: '2022-10-25 09:30 Europe/Berlin'
```
In this session we will demonstrate how to improve the performance of a UI5 application step by step to reach good performance numbers in a lighthouse report.

Source code for this session: https://github.com/SAP-samples/ui5-exercises-codejam/tree/performance-devtoberfest

```yaml
title: Testing UI5 Apps with wdi5 - Zero to Hero to Continuous Integration
subTitle: Devtoberfest 2022
external: false
location: virtual
logo: images/events/sap.svg
speakers:
  - Volker Buzek
recordingUrl: 'https://youtu.be/f-0ztSnb2-c'
id: sap-devtob22-02
start: '2022-10-18 17:00 Europe/Berlin'
end: '2022-10-18 17:30 Europe/Berlin'
```
Showcasing the bootstrap of a UI5 application and equip it with wdi5 end-2-end test capabilities. Then moving into TDD mode and using some advanced wdi5 goodies. Finally leveling up the game to Champions League with connecting browserstack to your local dev environment for running your tests cross-platform and -browser.

```yaml
title: 'Clean SAPUI5 - More readable, maintainable and testable code'
subTitle: Devtoberfest 2022
external: false
location: virtual
logo: images/events/sap.svg
recordingUrl: 'https://youtu.be/rb3_io0OdO0'
id: sap-devtob22-01
start: '2022-10-18 09:00 Europe/Berlin'
end: '2022-10-18 10:00 Europe/Berlin'
```
The authors of the book Clean SAPUI5 are going to talk about how to make SAPUI5 / Javascript code more readable, maintainable and testable.

The book is written with the intention to help developers utilize the concept of clean code in their SAPUI5 projects. (It’s similar to Clean ABAP, in its concept.) The authors are excited to bring the same principles to those working with SAPUI5 and JavaScript! The book is designed to describe the rules, practices, principles, patterns, guidelines, and recommendations for how to make your SAPUI5/JavaScript code clean — that is, readable, understandable, maintainable, and testable.

```yaml
title: UI5ers live (Aug '22)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Peter Muessig
recordingUrl: 'https://youtu.be/H1Tkn6gNiAg'
id: ui5ers-20
start: '2022-08-11 15:15 Europe/Berlin'
end: '2022-08-11 16:00 Europe/Berlin'
```
Our summer break is just around the corner, but before there are some news to share. Firstly, there is a new version of Easy-UI5. Peter Muessig will demonstrate the new features of Easy-UI5 3.5 and also give an outlook on what is planned next. Then, we will have a look at the UI5 Tooling Modules. There was also an update, Peter had been involved. This is related to the feature that enables the option to put used NPM packages into the same namespace than the app. Peter will showcase how this new feature works and how to use it as well as discuss the benefits this provides.

```yaml
title: UI5ers live (July '22)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Marcel Schork
  - Ruben Tuider
  - Kateryna Sergieieva
  - Evgeny Reyzenkind
recordingUrl: 'https://youtu.be/P9ycQQ9hKBI'
id: ui5ers-19
start: '2022-07-14 15:15 Europe/Berlin'
end: '2022-07-14 16:00 Europe/Berlin'
```
In this first UI5ers live after UI5con 2022, we offer two very interesting sessions: First, Marcel Schork and Ruben Tuider from the community will talk about their Web Component library CoreUI and, more specifically, the version-independent bridge into UI5 that wraps the components into custom controls at runtime.
Afterwards, Kateryna Sergieieva and Evgeny Reyzenkind from the SAP Fiori app development will talk about their Notification Management System for UI5 freestyle apps that helps to achieve a modern user experience delivering constant feedback to the users - from any source and to any target!

```yaml
title: UI5con ON AIR 2022
subTitle: Free community conference for UI5 enthusiasts
external: true
location: Online
logo: images/events/ui5con.svg
url: 'https://openui5.org/ui5con/germany2022/'
id: ui5con2022-germany
start: '2022-07-07'
end: '2022-07-08'
```
(No description)

```yaml
title: UI5ers live (May '22)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Marian Zeis
  - Mathias Uhlmann
  - Uwe Reeder
recordingUrl: 'https://youtu.be/vYd0-wzcZrU'
id: ui5ers-18
start: '2022-05-12 15:15 Europe/Berlin'
end: '2022-05-12 16:00 Europe/Berlin'
```
This time, we welcome back Marian Zeis to our round of panelists. Over the last weeks, Marian worked on a web page that gathers the latest trends about UI5 community projects, be it applications, libraries, custom controls, tooling extensions, middlewares, tasks, or generators. We will talk with him about the source of this idea, the purpose of the page, and what remains to be done. We will also look at the specific features of the page and how they are implemented.
As an additional topic, Mathias Uhlmann and Uwe Reeder will demonstrate how data in different controls can be kept in sync using the OData V4 model with a sample application. They will also discuss important aspects of consuming a draft-enabled back-end service. Finally, they will present how to create inactive contexts in list binding to provide multiple empty table rows in edit mode.

```yaml
title: UI5ers live (April '22)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Mauricio Lauffer
  - Dirk Becker
  - Vladimir Velinov
recordingUrl: 'https://youtu.be/4R1SjJjPh5A'
id: ui5ers-17
start: '2022-04-14 15:15 Europe/Berlin'
end: '2022-04-14 16:00 Europe/Berlin'
```
In this episode, our special panelist is Mauricio Lauffer who is an experienced UI5 developer as well as a busy contributor to OpenUI5. Mauricio will showcase a project he published recently: a [UI5 library](https://www.npmjs.com/package/openui5-error-collector) you can use to seamlessly collect all JavaScript and UI5 errors and send them to a back end if errors need to be logged and saved for further analysis. In addition, we plan to talk about an issue that reached us via different channels: open sourcing further parts of SAPUI5, especially the smart controls. For this, Dirk Becker and Vladimir Velinov from the smart controls team extend our round of panelists. They both have seriously considered to open source the smart controls. However, they need to better understand how the smart controls could be used outside the SAP ecosystem. So, if you are a supporter of open sourcing the smart controls, this is your unique chance to speak up and raise your concern with the creators directly! As you can see, there is a lot to talk about and we are looking forward to it!

```yaml
title: UI5ers live (March '22)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Volker Buzek
  - Peter Muessig
  - Tobias Sorn
recordingUrl: 'https://youtu.be/iZ5P2BfkWo0'
id: ui5ers-16
start: '2022-03-10 15:15 Europe/Berlin'
end: '2022-03-10 16:00 Europe/Berlin'
```
Also in March we’ll gather for UI5ers live again. There are some excellent news for us to spread, so you shouldn’t miss that one!
As always, we have invited some additional panelists to our round. You can look forward to interesting discussions with Volker Buzek, co-author of [wdi5](https://js-soft.github.io/wdi5/#/), and Tobias Sorn, from the UI5 development team.
Now that it was officially announced that wdi5 becomes the legitimate successor of UIVeri5, we want to talk with Volker about what is currently happening in the project and the roadmap planning for wdi5. And for sure there will be enough time to answer any question you might have about this. 
Tobias is in charge of two new features or rather changes in the UI5 framework, which were recently delivered. The first one concerns the parsing of numbers and its change to strict parsing. Tobias will tell you what this means and how this affects your UI5 app. As his second topic, Tobias will introduce the new timezone configuration for timestamps. As always, we are looking forward to a lively exchange with you and our community!

```yaml
title: UI5ers live (February '22)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Marcel Schork
  - Jakob Marius Kjaer
  - Nicolai Geburek
recordingUrl: 'https://youtu.be/FLS-x0dyHQU'
id: ui5ers-15
start: '2022-02-10 15:15 Europe/Berlin'
end: '2022-02-10 16:00 Europe/Berlin'
```
We are pleased to again have some great contributions from the UI5 community this time: Jakob Kjaer and Marcel Schork are so kind as to share their current work around UI5 with us. Jakob recently created a universal login provider for the UI5 tooling, which will be especially useful in case authentication is requested in several components. He’s going to tell us in detail how he came up with this idea and how it all works. For a good while Marcel dealt with the creation of private UI5 templates for specific use cases and thought about configuration options to link private and public UI5 templates. He will talk about the needs from the customer's point of view, good reasons for private templates, and the way he deals with them in his projects. In this respect, Marcel showcases a new generator he came up with that allows you to customize existing templates to specific needs. Nico Geburek from the SAP Advocates team will also attend the episode and share the latest news around Easy-UI5. And as always, you can be curious about news from our UI5 experts.

```yaml
title: 'Web Components, Design Systems and Accessibility'
subTitle: Webinar hosted by Vaadin
location: via YouTube
speakers:
  - Ari Gilmore
  - Thomas Allmer
  - Westbrook Johnson
  - Elena Stoyanova
  - Serhii Kulykov
recordingUrl: 'https://www.youtube.com/watch?v=xz8yRVJMP2k'
id: vaadin-acc-web-components
start: '2022-01-20 19:00 Europe/Berlin'
end: '2022-01-20 20:00 Europe/Berlin'
```
Web Components are an excellent basis for building Design Systems, but providing good accessibility can seem like a daunting challenge.

In this webinar, we're joined by engineers and product owners from Adobe, IBM, SAP and ING for a panel discussion on the challenges they've faced, the solutions they've found, and the ways in which they approach these matters in general.

Topics include:
- Screen readers
- Shadow DOM challenges and solutions
- Testing processes
- The upcoming Accessibility Object Model

Host: Rolf Smeds, Vaadin

```yaml
title: UI5ers live (January '22)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Stefan Beck
  - Peter Muessig
  - Andreas Kunz
  - Wouter Lemaire
recordingUrl: 'https://youtu.be/krvsol8Sg0g'
id: ui5ers-14
start: '2022-01-13 15:15 Europe/Berlin'
end: '2022-01-13 16:00 Europe/Berlin'
```
UI5ers live is back on the scene to keep you updated on current projects in and around UI5. This time we start with Stefan Beck, who will give you an insight into the major milestones for UI5 he has set for 2022.
Next up, we’re really happy to have a contribution from the community again. Wouter Lemaire has dealt a lot with TypeScript in UI5 lately and has used it for several projects already. This gave him the idea to create a flexible column layout template to kick-start UI5 projects with TypeScript. In this episode, he will showcase this template to you. 
In addition, Peter Muessig and Andreas Kunz will talk about a tutorial for TypeScript in UI5 that they created.

```yaml
title: UI5 Web Components - The Latest Member of SAP’s UI Open Source Products
subTitle: SAP Open Source Webinar (1h)
location: Online
logo: images/events/sap.svg
speakers:
  - Stanislava Baltova
  - Ilhan Myumyun
registrationUrl: 'https://webinars.sap.com/ui5-web-components-14122021/en/registration.aspx'
id: sap-open-source-webinar-ui5-web-components
start: '2021-12-14 15:00 Europe/Berlin'
end: '2021-12-14 16:00 Europe/Berlin'
```
Join us for a webinar about the latest UI Open Source offering by SAP: UI5 Web Components. In this session, you will explore the UI5 Web Components, which are lightweight and easy to consume UI building blocks that allow you to build enterprise ready UIs with any technology of choice. They are also a carrier of Fiori design paradigm. 

The SAP Open Source Program Office is looking forward to hosting another open source webinar with two Product Owners and active contributors to this project, Ilhan Myumyun and Stanislava Baltova, who will also share their experience with open sourcing this project and discuss your questions.

In case of any questions or to cancel your registration, please contact ospo@sap.com.

```yaml
title: UI5ers live (December '21)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Volker Buzek
  - Andreas Kunz
  - Tobias Queck
recordingUrl: 'https://youtu.be/hyCXv5fIx6w'
id: ui5ers-13
start: '2021-12-09 15:15 Europe/Berlin'
end: '2021-12-09 16:00 Europe/Berlin'
```
For this episode we’re joined by Tobias Queck from SAP UX Engineering and Volker Buzek, SAP Mentor and UI5 enthusiast from the beginning. The two got together to drive forward the open sourcing of major parts of the SAP Fiori tools extension set while making sure that this is compatible with the UI5 Community tools. The main focus for the initial release of the Open UX Tools was to extract the SAP Fiori freestyle templates from the SAP Fiori application generator and provide them as a reusable writer module for the SAP Fiori application generator and the community-driven Easy-UI5 generator. Tobias and Volker will explain how this collaboration came about, how the modules work, and what else is possible.
Our second topic is about TypeScript in UI5. Andreas Kunz has been quite busy the last weeks and created a central entry point for TypeScript in UI5 with documentation, best practices and examples. In addition he will showcase how you can develop a custom control using TypeScript.

```yaml
title: UI5 Web Components - Build Enterprise Ready UIs with your Technology of Choice
subTitle: SAP Community Call (1h)
location: Online
logo: images/events/sap.svg
speakers:
  - Stanislava Baltova
  - Ilhan Myumyun
  - Filip Siderov
recordingUrl: 'https://youtu.be/CaaQswYKGLk'
id: sap-community-call-ui5-web-components
start: '2021-11-30 15:00 Europe/Berlin'
end: '2021-11-30 16:00 Europe/Berlin'
```
In this session we will explore the UI5 Web Components – the latest SAP UI Open Source offering. UI5 Web Components are lightweight and easy to consume UI building blocks that allow you to build enterprise ready UIs with your framework of choice. As they are also a carrier of SAP Fiori design language, apps built with UI5 Web Components perfectly support the SAP Fiori UX.

```yaml
title: UI5ers live (November '21)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Peter Muessig
  - Stanislava Baltova
recordingUrl: 'https://youtu.be/vxfj0d4bXSQ'
id: ui5ers-12
start: '2021-11-11 15:15 Europe/Berlin'
end: '2021-11-11 16:00 Europe/Berlin'
```
This time, we’re starting with news about the UI5 Web Components and the upcoming first major release 1.0.0. You’ll learn from Stanislava Baltova about everything that will come with it and what this means for the UI5 framework. Also in the first part, Peter Muessig will showcase an easy way to integrate any OSS library into your UI5 project using TypeScript as well as two enhancements to the UI5 Tooling that he contributed to the UI5 community project. In the second part, we invite you to have an active discussion with us to learn about your preferred options to get informed about major announcements, such as new security patches, discontinuations, and the like. We won’t record this second part of the episode to ensure a trusting atmosphere and encourage you to speak your mind freely.

```yaml
title: UI5ers live (October '21)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - James Zhang
  - Johannes Gluch
  - Marian Zeis
recordingUrl: 'https://www.youtube.com/watch?v=ksx7zhp_kkI'
id: ui5ers-11
start: '2021-10-14 15:15 Europe/Berlin'
end: '2021-10-14 16:00 Europe/Berlin'
```
UI5ers live is back from its summer break and starts with a packed agenda. Many of you may have heard that the SAP Mobile team improved their SAPUI5 barcode scanner control so that it can be used natively in the browser. We have invited James Zhang from SAP Mobile to answer your question on this subject and Marian Zeis from the UI5 community to showcases his PoC that contains the updated control.  
As a further topic, we're going to look at  asychronous loading of XML content. Johannes Gluch from the UI5 Core development team will explain the relevant new factory APIs and showcase how to enable the asychronous loading for XML views or fragments.

```yaml
title: UI5ers live (August '21)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Jiawei Cao
  - Peter Muessig
recordingUrl: 'https://youtu.be/lUZ0A-OUJaY'
id: ui5ers-10
start: '2021-08-12 15:15 Europe/Berlin'
end: '2021-08-12 16:00 Europe/Berlin'
```
In this episode we treat the topics Perceived Performance and Web Components.
Content placeholders reduce the perceived load time by informing the user of what interface to expect as early as possible in the loading process. We looked at the best way to enable content placeholders in our framework so they can be easily integrated into your UI5 app. Jiawei Cao will present our approach and demonstrate how you can display content placeholders in your UI5 app.
Next up, Peter Muessig will give an update on transitioning the UI controls to using UI5 Web Components and demonstrate, in this line, three brand new libraries.

```yaml
title: UI5ers live (July '21)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Sebastian Bender
  - Jay Barbhaiya
recordingUrl: 'https://youtu.be/qak4CciCxGY'
id: ui5ers-09
start: '2021-07-08 15:15 Europe/Berlin'
end: '2021-07-08 16:00 Europe/Berlin'
```
In this episode, we focus once again on tables. In addition to Sebastian Bender, we will have Jay Barbhaiya from the UI5 Tables team with us. Jay will show the new Column Resizer plug-in plus the auto pop-in feature for responsive tables. After that, there’s plenty of time for your questions. We will also address the remaining open questions about tables from last time. We hope you tune in!

```yaml
title: UI5con ON AIR
subTitle: Community conference around the UI5 framework
external: true
location: Online
logo: images/events/ui5con.svg
url: 'https://openui5.org/ui5con/onair2021/'
id: ui5con2021-onair
start: '2021-06-16'
end: '2021-06-17'
```
(No description)

```yaml
title: UI5ers live (May '21)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Stefan Beck
  - Tereza Chobanova
  - Sebastian Bender
recordingUrl: 'https://youtu.be/eGyklhGkeJg'
id: ui5ers-08
start: '2021-05-20 15:15 Europe/Berlin'
end: '2021-05-20 16:00 Europe/Berlin'
```
In this episode, we reinforce our team by two developers from our controls teams. With Tereza Chobanova everything turns around time. She demonstrates the most important time related UI elements to deliver a user-friendly, efficient application UI and shares some tips and best practices working with these controls.
Then with Sebastian Bender it is about tables. He brings some latest features with him and talks about configuration and formatting options to expert spreadsheets. Both are looking forward to your feedback and answer your questions. So don't miss it! Of course, there will also be the usual update from Stefan on what the UI5 teams are up to right now.

```yaml
title: Latest Developments in UI5
subTitle: SAP Community Call (60min)
location: Online
logo: images/events/sap.svg
speakers:
  - Peter Muessig
registrationUrl: 'https://sap-se.zoom.us/webinar/register/95894288263?tk'
recordingUrl: 'https://youtu.be/OuNMb9kPhTg?list=PLpQebylHrdh5XQts8bKoMUKexpun_YPvU'
id: sap-community-call-latest-development-in-ui5
start: '2021-04-14 16:00 Europe/Berlin'
end: '2021-04-14 17:00 Europe/Berlin'
```
Join Peter Muessig, Chief Product Architect of the UI5 family, on a journey of discovery through the main recent innovation features of UI5.
UI5’s evolution plan focuses on adapting to latest web standards not only within the core framework but also in the context of rendering.
We are well on our way to support TypeScript and the UI5 Web Components, which started as an independent library to be viable, are about to be returned to the UI5 framework
to act as the base frame for future UI5 control development. With the de-support of MS IE11 with UI5 1.88 one other significant hurdle has been taken to set the UI5 framework
up for the future. Another important pillar is the enablement of the UI5 community to take an active role in the future development of the framework’s ecosystem.
The UI5 Tooling laid the foundation and now bears fruit in the UI5 community organization.

```yaml
title: UI5ers live (Apr '21)
subTitle: 45 minute interactive webcast
location: Online
logo: images/events/ui5ers.svg
speakers:
  - Geert-Jan Klaps
  - Marius Obert
  - Andreas Kunz
recordingUrl: 'https://youtu.be/0notj9PPTho'
id: ui5ers-07
start: '2021-04-08 15:15 Europe/Berlin'
end: '2021-04-08 16:00 Europe/Berlin'
```
In this episode, we're joined by Marius Obert, owner of the [Easy-UI5 Generator](https://blogs.sap.com/2019/02/05/introducing-the-easy-ui5-generator/), and Geert-Jan Klaps, who recently published the [UI5 Library Generator](https://blogs.sap.com/2021/01/24/kickstart-your-ui5-library-development-with-the-ui5-library-generator/). We talk about the idea to open the easy-ui5 generator to the community and enable everyone to easily create their own plug-in for the generator. Thus, their use in projects becomes a no brainer.
In the second part of our webcast, Andreas talks about the progress of TypeScript support in UI5 app development. Of course, there will also be the usual update on what the UI5 teams are up to right now.

```yaml
title: UI5ers live (Mar '21)
subTitle: 45 minute interactive webcast
location: Webinar
logo: images/events/ui5ers.svg
speakers:
  - Stefan Beck
  - Jens Ittel
  - Tobias Sorn
  - Peter Muessig
recordingUrl: 'https://youtu.be/tLHuRt29ytI'
id: ui5ers-06
start: '2021-03-11 15:15 Europe/Berlin'
end: '2021-03-11 16:00 Europe/Berlin'
```
In this episode we deal with the two following topics: Content Security Policy (CSP) and caching. For this, we have Jens Ittel and Tobias Sorn with us, both colleagues from the UI5 Core development.

CSP compliance is a high-priority topic - not only for us. We already made some good progress here, but still need to remove some obstacles to support strict CSP. Jens will introduce this topic and the current status.

Tobias will be with us to show how the Service Worker API, which is available in modern web browsers, could be used in a UI5 app to realize different caching strategies.

And finally, Peter informs about the progress to retrofit the UI5 Web Components for the UI5 framework.

```yaml
title: UI5ers live (Feb '21)
subTitle: 45 minute interactive webcast
location: Webinar
logo: images/events/ui5ers.svg
speakers:
  - Volker Buzek
  - Marco Beier
  - Matthias Osswald
  - Stefan Beck
  - Peter Muessig
  - Andreas Kunz
  - Margot Wollny
recordingUrl: 'https://youtu.be/_TP5gomVjuo'
id: ui5ers-05
start: '2021-02-11 15:15 Europe/Berlin'
end: '2021-02-11 16:00 Europe/Berlin'
```
In this episode, everything revolves around custom libraries. We have therefore invited Volker Buzek and Marco Beier from the community to our talk. Together with Peter and Matthias Osswald they started a project aimed at providing a general concept how custom libraries can be reused in UI5 projects. It also addresses how to create libraries so they can be published and finally consumed (as nmp dependencies).

As always, there are also news from the UI5 labs led by Stefan. One of the topics to be covered is the planned removal of outdated UI5 resources from the CDN in Q3/2021.

```yaml
title: UI5 Tooling – The Build and Development Tooling for UI5
subTitle: 25 minute breakout session
location: Webinar
logo: images/events/sap.svg
speakers:
  - Peter Muessig
  - Merlin Beutlberger
url: 'https://sap-se.zoom.us/meeting/register/tJItdeyrqTorGtTkc4T51DgTDgI-P3JyNCYR'
recordingUrl: 'https://youtu.be/gXm46gcOJkw'
id: sap-community-teched-ui5-tooling
start: '2021-01-28 19:00 Europe/Berlin'
end: '2021-01-28 19:25 Europe/Berlin'
```
UI5 Tooling is a state-of-the-art way to develop UI5 projects by consuming SAPUI5 or OpenUI5 via npm. Visit this breakout session to understand what UI5 offers in the open source space and how this gives you a modern and flexible development experience.

To access reference materials for this session in advance, go to: https://github.com/SAP/ui5-tooling/.

```yaml
title: Developing Apps with SAPUI5
subTitle: 2 hour hands-on workshop
location: Webinar
logo: images/events/sap.svg
speakers:
  - Florian Vogt
  - Martin Häuser
url: 'https://sap-se.zoom.us/webinar/register/WN_c_PYXdqRR_-7bT9mrshwdA'
recordingUrl: 'https://youtu.be/WcgIj3DZh98'
id: sap-community-teched-developing-ui5-app
start: '2021-01-26 10:00 Europe/Berlin'
end: '2021-01-26 12:00 Europe/Berlin'
```
Learn how to build a freestyle app in the cloud using SAPUI5 following our latest recommendations and updated best practices. Develop apps quickly and efficiently with SAP Business Application Studio and evolved UI5 tooling, including new controls and updated application templates. Understand how to structure your app code to get the maximum out of recent and upcoming framework improvements.

To access the exercises in advance so you can follow the speakers during the session, go to: https://github.com/SAP-samples/teched2020-DEV164.

```yaml
title: UI5ers live (Jan '21)
subTitle: 45 minute interactive webcast
location: Webinar
logo: images/events/ui5ers.svg
speakers:
  - Stefan Beck
  - Kristian Kralijc
  - Peter Muessig
  - Andreas Kunz
recordingUrl: 'https://youtu.be/zQL1g1-kwg8'
id: ui5ers-04
start: '2021-01-14 15:15 Europe/Berlin'
end: '2021-01-14 16:00 Europe/Berlin'
```
We're rested and refreshed and ready for another chat with you! As always, we will start with latest news from the UI5 labs led by Stefan. One of the topics will be the discontinuation of support for IE11 starting with UI5 1.88.

For our discussion on performance, we invited Kristian Kraljic, Technical Lead Architect of SAP for Me and the SAP ONE Support launchpad, to join our webcast. He will share with us how his team optimized the bootstrap flow to boost the performance of their UI5 app.

Then we will take a closer look at the recently published full-stack sample app showcasing CAP, OData V4, and draft mode. Peter and Andreas, who were involved in this project, will guide us through the app and explain some basics, methods and tricks.

```yaml
title: UI5ers live (Dec '20)
subTitle: 45 minute interactive webcast
location: Webinar
logo: images/events/ui5ers.svg
speakers:
  - Margot Wollny
  - Stefan Beck
  - Marita Kruempelmann
  - Hansi Richstein
  - Peter Muessig
recordingUrl: 'https://youtu.be/yevYCV5i5z8'
id: ui5ers-03
start: '2020-12-10 15:15 Europe/Berlin'
end: '2020-12-10 16:00 Europe/Berlin'
```
This episode continues from where we left off in the last episode, so we will start off by presenting the results of our discussion on upcoming topics.

Then we will share the latest news from the UI5 labs led by Stefan.

Since many of you wanted to know more about SAP Fiori elements for OData V4, we invited Hans-Juergen Richstein and Marita Kruempelmann, Area Product Owners for SAP Fiori elements, to tell you more about their work.

Another topic that was ranked very high are best practices. Therefore, we will regularly point out some special features, starting with the correct handling of module loading in UI5, explained by Peter.

As this is the last episode for 2020, we want to wrap up with sharing our thoughts on 2020, our highlights and what kept us busy over the past months.

```yaml
title: UI5ers live (Nov '20)
subTitle: 45 minute interactive webcast
location: Webinar
logo: images/events/ui5ers.svg
speakers:
  - Stefan Beck
  - Nikolay Kolarov
  - Tobias Hoffmann
  - Peter Muessig
recordingUrl: 'https://youtu.be/QEt4hkBFKXE'
id: ui5ers-02
start: '2020-11-12 15:15 Europe/Berlin'
end: '2020-11-12 16:00 Europe/Berlin'
```
You might have realized that UI5 1.83 has been skipped. Stefan will say a few words about the reasons for this at the beginning of this session.

Afterwards Nikolay, accessibility expert for UI5, gives an overview of what has been done lately to align UI5 with the latest ARIA 1.1 specifications.

We are happy that we can feature a contribution from the community already in this second episode of the webcast and welcome Tobias Hofmann to our round. He will review the contributions to OpenUI5 together with Peter.

To conclude our webcast, we invite all participants to discuss with us topics of interest for the upcoming UI5ers live in December. To collect and rank the topics according to your level of interest, we will use an [idea collection board](https://app.sli.do/event/bw1oo15n/live/ideas). Everyone can access this board and share their opinions.

```yaml
title: UI5ers live (Oct '20)
subTitle: 45 minute interactive webcast
location: Webinar
logo: images/events/ui5ers.svg
speakers:
  - Thorsten Hochreuter
  - Alexandar Mitsev
  - Diana Mihaylova
recordingUrl: 'https://youtu.be/Hw6-ICD7CP0'
id: ui5ers-01
start: '2020-10-15 15:15 Europe/Berlin'
end: '2020-10-15 16:00 Europe/Berlin'
```
Welcome to our new webcast series!

In our first episode, we have some experts from our UI5 teams with us. First, Thorsten talks about what had to be done to upgrade UI5 to jQuery 3.5.1. This was not at all an easy thing. We introduced a compatibility layer to ensure that most of the existing application or control code won’t need any adjustment. Nevertheless, there are some things you should know to understand any current and possible future impact.

The cards topic is actually not new but was already introduced at UI5con@SAP 2019. However, a lot has happened since then and Alexandar summarizes everything for us and demonstrates some of the latest features.

With UI5 1.81, we introduced the badge control. Diana presents this new control and explains how you can use it.

No registration needed, just join the webcast at the assigned time.

```yaml
title: UI5con ON AIR
subTitle: Community conference around the UI5 framework
external: true
location: Online
logo: images/events/ui5con.svg
url: 'https://openui5.org/ui5con/onair2020/'
id: ui5con2020-onair
start: '2020-07-09 16:00 Europe/Berlin'
end: '2020-07-10 13:30 Europe/Berlin'
```
(No description)

```yaml
title: The UI5 Tooling — a modern CLI-based development experience!
subTitle: SAP Community Call (60min)
location: Online
logo: images/events/sap.svg
speakers:
  - Peter Muessig
recordingUrl: 'https://youtu.be/v6ImEbZRRlg?list=PLpQebylHrdh5XQts8bKoMUKexpun_YPvU'
id: sap-community-call-ui5-tooling
start: '2020-04-01 16:00 Europe/Berlin'
end: '2020-04-01 17:00 Europe/Berlin'
```
In this call, you will get an introduction into the possibilities of the UI5 Tooling and how it enhances your local development experience and efficiency.

```yaml
title: UI5con Belgium / Valentine's edition
subTitle: Community conference around the UI5 framework
external: true
location: Belgium
logo: images/events/ui5con.svg
url: 'https://openui5.org/ui5con/belgium2020/'
id: ui5con2020-belgium
start: '2020-02-14 09:00 Europe/Berlin'
end: '2020-02-14 16:30 Europe/Berlin'
```
(No description)
