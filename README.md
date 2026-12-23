<img width="1344" height="756" alt="haqqi" src="https://github.com/user-attachments/assets/6a3f6d27-8029-434b-b287-a798bbaca3e3" />
================================================================================
  HAQQI - Multilingual Grievance Redressal System for Migrant Workers
================================================================================
  BEng (Hons) Software Engineering (Top-Up) - Final Year Undergraduate Project
  University of Greater Manchester
--------------------------------------------------------------------------------

  Full Name        : Mohammad Ali
  Application ID   : 2543A/MOHA/SEP25
  Student Number   : 2524797
  Programme        : BEng (Hons) Software Engineering (Top-Up)
  Academic Year    : 2025 / 2026
  Course Code      : COM009-D-WCL-4X
  Module           : SWE6010 (Undergraduate Project)
  Supervisor       : Dr. Fathima
  Submission Year  : 2026

================================================================================
  GETTING STARTED
================================================================================

  1. Run: npm install
  2. Run: npm run dev

================================================================================
  ABSTRACT
================================================================================

Migrant workers across the Gulf Cooperation Council (GCC) states and other
labour-importing regions face systemic barriers when attempting to report
workplace grievances. Language inaccessibility, fear of employer retaliation,
lack of institutional awareness, and the absence of transparent
complaint-tracking mechanisms collectively silence millions of vulnerable
workers each year.

Haqqi (Arabic: haqqy, meaning "my right") is a multilingual, web-based
grievance redressal system purpose-built to dismantle these barriers. The
platform enables migrant workers to submit complaints in any of eleven natively
supported languages - including Arabic, Hindi, Bengali, Urdu, Tagalog, Nepali,
Indonesian, Malayalam, Sinhala, and Amharic - through an intuitive,
mobile-first submission wizard.

Complaints are automatically routed to the appropriate institutional entity
(Ministry of Labour, Embassy, or NGO) based on grievance category. The system
provides three distinct role-based portals:

  - Admin Portal         : comprehensive complaint management and analytics
  - Policy Maker Portal  : read-only data-driven oversight
  - Entity Portal        : case-specific intervention by NGOs, embassies,
                           and government ministries

Workers retain the ability to track complaint status anonymously via a unique
tracking identifier. By combining multilingual accessibility, intelligent
routing, anonymous reporting, and institutional accountability dashboards,
Haqqi establishes a transparent, worker-centric grievance pipeline that
empowers migrant workers to exercise their fundamental labour rights.

================================================================================
  TABLE OF CONTENTS
================================================================================

  1.  Abstract
  2.  Introduction
        2.1  Background
        2.2  Problem Statement
        2.3  Aim of the Project
        2.4  Objectives
  3.  System Overview
        3.1  High-Level Explanation
        3.2  Key Features
  4.  Technologies Used
  5.  System Architecture
        5.1  Architectural Overview
        5.2  Component Descriptions
        5.3  Data Flow
  6.  Features
  7.  Installation Guide
  8.  Usage Guide
  9.  Code Structure
  10. Limitations
  11. Future Improvements
  12. Conclusion

================================================================================
  2. INTRODUCTION
================================================================================

--------------------------------------------------------------------------------
  2.1 Background
--------------------------------------------------------------------------------

The International Labour Organization (ILO) estimates that approximately 169
million international migrant workers are employed globally, with a significant
concentration in the Gulf Cooperation Council (GCC) states - Saudi Arabia, the
United Arab Emirates, Qatar, Kuwait, Bahrain, and Oman. These workers,
predominantly originating from South Asia, Southeast Asia, and East Africa,
form the backbone of the construction, hospitality, domestic service, and
agricultural sectors in host countries. Despite their critical economic
contributions, migrant workers remain among the most vulnerable populations in
the global labour market.

Structural vulnerabilities are compounded by the kafala (sponsorship) system,
which ties a worker's legal residency status to their employer, creating an
inherent power asymmetry. Under this framework, workers who report grievances
risk visa cancellation, deportation, or physical retaliation. The Human Rights
Watch and Amnesty International have extensively documented cases of wage
theft, passport confiscation, unsafe working conditions, physical abuse, and
inadequate housing affecting millions of migrant workers annually.

Critically, the existing grievance redressal mechanisms in most host countries
are designed for native-language speakers and assume a level of institutional
literacy that most migrant workers do not possess. A Bangladeshi construction
worker in Riyadh, a Nepali domestic worker in Doha, or a Filipino hospitality
worker in Dubai cannot meaningfully engage with Arabic-language complaint
portals, navigate bureaucratic processes, or identify the correct institutional
authority for their specific grievance. This linguistic and institutional gap
represents a fundamental failure of worker protection infrastructure.

--------------------------------------------------------------------------------
  2.2 Problem Statement
--------------------------------------------------------------------------------

Migrant workers in labour-importing countries lack access to an accessible,
multilingual, and transparent grievance reporting mechanism. Existing systems
suffer from the following critical deficiencies:

  - Language Barriers:
    Official complaint portals are typically available only in Arabic or English,
    excluding the majority of the migrant workforce who communicate in Hindi,
    Bengali, Urdu, Tagalog, Nepali, and other languages.

  - Institutional Opacity:
    Workers are unaware of which authority (Ministry of Labour, embassy, or NGO)
    handles their specific type of grievance, leading to misdirected complaints
    and procedural abandonment.

  - Fear of Retaliation:
    The absence of anonymous reporting mechanisms deters workers from filing
    complaints, as employer-linked visa systems create a direct threat of
    deportation.

  - Lack of Transparency:
    Once a complaint is submitted, workers have no visibility into its status,
    resolution timeline, or the actions taken by responsible entities.

  - Fragmented Stakeholder Coordination:
    Ministries, embassies, and NGOs operate in silos, with no unified platform
    for case management, inter-agency communication, or data-driven policy
    analysis.

--------------------------------------------------------------------------------
  2.3 Aim of the Project
--------------------------------------------------------------------------------

The aim of this project is to design and develop Haqqi, a multilingual,
web-based grievance redressal system that empowers migrant workers to submit,
track, and resolve workplace complaints in their native language, while
providing institutional stakeholders with the tools necessary for effective
case management, inter-agency coordination, and evidence-based policy
formulation.

--------------------------------------------------------------------------------
  2.4 Objectives
--------------------------------------------------------------------------------

The project pursues the following specific objectives:

  O1  : Design and implement a mobile-first, multilingual worker portal
        supporting eleven languages with full interface localisation.

  O2  : Develop a guided, step-by-step grievance submission wizard that captures
        structured complaint data including category, description, location,
        contact information, anonymity preference, and supporting evidence.

  O3  : Implement an intelligent complaint routing engine that automatically
        directs grievances to the appropriate institutional entity (Ministry of
        Labour, Embassy, or NGO) based on grievance category.

  O4  : Create a transparent complaint tracking system that allows workers to
        monitor the status of their grievances using a unique tracking
        identifier, without requiring account registration.

  O5  : Build a comprehensive Admin Portal with dashboard analytics, complaint
        management, status updates, and data visualisation capabilities.

  O6  : Develop a Policy Maker Portal providing read-only analytical access to
        aggregated grievance data for evidence-based policy formulation.

  O7  : Implement an Entity Portal enabling NGOs, embassies, and government
        ministries to manage assigned cases, add case notes, and communicate
        directly with affected workers.

  O8  : Ensure role-based access control across all portals with appropriate
        authentication and authorisation mechanisms.

  O9  : Support anonymous grievance submission to protect workers from employer
        retaliation.

  O10 : Deliver a responsive, accessible, and aesthetically polished user
        interface that accommodates users with varying levels of digital
        literacy.

================================================================================
  3. SYSTEM OVERVIEW
================================================================================

--------------------------------------------------------------------------------
  3.1 High-Level Explanation
--------------------------------------------------------------------------------

Haqqi is a client-side, single-page application (SPA) built with React and
TypeScript, designed to operate as a fully functional prototype demonstrating
the complete grievance redressal workflow. The system is architected around
four distinct portals, each serving a specific stakeholder group:

  1. Worker Portal
     A mobile-optimised interface where migrant workers select their preferred
     language, submit grievances through a guided wizard, and track complaint
     status using a unique tracking identifier.

  2. Admin Portal
     A full-width desktop interface providing system administrators with a
     comprehensive dashboard, complaint management tools, status update
     capabilities, worker messaging, and visual analytics.

  3. Policy Maker Portal
     A read-only analytical interface enabling government policy makers to
     review aggregated grievance data, identify systemic patterns, and inform
     evidence-based labour policy decisions.

  4. Entity Portal
     A case management interface for institutional entities (NGOs, embassies,
     and the Ministry of Labour) to manage assigned cases, add investigative
     notes, update case status, and communicate resolution actions to affected
     workers.

The application employs:
  - React Context API     : global state management
  - React Router          : client-side navigation
  - localStorage          : data persistence
  - Framer Motion         : UI animations
  - Tailwind CSS          : utility-first styling framework
  - Recharts              : data visualisation components

--------------------------------------------------------------------------------
  3.2 Key Features
--------------------------------------------------------------------------------

  Multilingual Support (11 Languages)
    Full interface localisation in Arabic, English, Hindi, Bengali, Urdu,
    Nepali, Tagalog, Indonesian, Malayalam, Sinhala, and Amharic, with RTL
    support for Arabic and Urdu.

  7-Step Submission Wizard
    Guided, animated grievance submission flow:
    category selection > description > location > contact > anonymity >
    file upload > review and submit.

  Intelligent Complaint Routing
    Automatic routing of grievances to the appropriate entity (Ministry of
    Labour, Embassy, or NGO) based on the selected grievance category.

  Anonymous Reporting
    Workers may submit complaints anonymously, with contact information
    automatically withheld from the grievance record.

  Complaint Tracking
    Workers can track complaint status (Pending, In Progress, Resolved) using
    a unique HAQ-XXXXX tracking identifier without requiring account
    registration.

  File Upload & Attachment Viewer
    Support for uploading images and PDF documents as supporting evidence, with
    a full-featured attachment viewer supporting image preview, PDF rendering,
    audio playback, and file download.

  Admin Dashboard & Analytics
    Statistical overview cards, recent complaint lists, and interactive charts
    (bar charts, pie charts) visualising grievance distribution by category,
    status, entity, and language.

  Policy Maker Analytics
    Read-only access to aggregated data and visual analytics for systemic
    pattern identification and policy formulation.

  Entity Case Management
    Entity-specific case views, case notes system, status management, and
    direct worker messaging for NGOs, embassies, and government ministries.

  Role-Based Access Control
    Protected routes with authentication for Admin, Policy Maker, and Entity
    portals, each with distinct permissions and capabilities.

  Mobile-First Design
    Worker portal constrained to mobile viewport (max-width: 448px) with
    touch-optimised interactions, while administrative portals use full-width
    responsive layouts.

  Animated User Interface
    Framer Motion-powered transitions, staggered animations, and
    micro-interactions for a polished, professional user experience.

  Seed Data
    Ten realistic, multilingual seed grievances demonstrating the full range
    of complaint categories, languages, statuses, and entity routing.

================================================================================
  4. TECHNOLOGIES USED
================================================================================

  Technology        Version  Purpose
  ----------------  -------  ---------------------------------------------------
  React             18.x     UI component library
  TypeScript        5.x      Statically typed JavaScript superset
  React Router DOM  6.x      Client-side routing
  Tailwind CSS      3.x      Utility-first CSS framework
  Framer Motion     11.x     Animation library
  Recharts          2.x      Data visualisation
  Lucide React      0.x      Icon library
  localStorage API  Web API  Client-side data persistence
  React Context API Built-in Global state management
  Vite              5.x      Build tool and development server

Custom Design Tokens
--------------------
  Token       Hex Value  Usage
  ----------  ---------  -------------------------------------------------------
  marigold    #E8A317    Primary accent, wage theft category, tracking ID display
  teal        #1A6B5C    Primary brand colour, headings, navigation, resolved
  crimson     #A8201A    Unsafe work category, alert states
  warmWhite   #FFFDF7    Worker portal background
  purple      #6B3FA0    Document seizure category, in-progress status
  warmOrange  #D4762C    Housing issues category
  sage        #4A7C59    Other category, file upload accents

================================================================================
  5. SYSTEM ARCHITECTURE
================================================================================

--------------------------------------------------------------------------------
  5.1 Architectural Overview
--------------------------------------------------------------------------------

Haqqi employs a client-side single-page application (SPA) architecture built
entirely with React and TypeScript. The architectural pattern follows a:

  Provider > Layout > Page > Component hierarchy.

  +-------------------------------------------------------------+
  |  BrowserRouter                                              |
  |  +-------------------------------------------------------+  |
  |  |  Context Providers                                    |  |
  |  |  +--------------+  +----------+  +----------------+  |  |
  |  |  | Language     |  | Auth     |  | Grievance      |  |  |
  |  |  | Provider     |  | Provider |  | Provider       |  |  |
  |  |  +--------------+  +----------+  +----------------+  |  |
  |  |                                                       |  |
  |  |  +--------------------------------------------------+ |  |
  |  |  |  Routes                                          | |  |
  |  |  |  +-------------+  +-------------------------+   | |  |
  |  |  |  | Worker      |  | Admin Layout            |   | |  |
  |  |  |  | Layout      |  | +--------+ +---------+  |   | |  |
  |  |  |  | (Mobile)    |  | |Sidebar | | Pages   |  |   | |  |
  |  |  |  +-------------+  | +--------+ +---------+  |   | |  |
  |  |  |                   +-------------------------+   | |  |
  |  |  |                   +-------------------------+   | |  |
  |  |  |                   | Policy Layout           |   | |  |
  |  |  |                   | (Read-Only Analytics)   |   | |  |
  |  |  |                   +-------------------------+   | |  |
  |  |  |                   +-------------------------+   | |  |
  |  |  |                   | Entity Layout           |   | |  |
  |  |  |                   | (Case Management)       |   | |  |
  |  |  |                   +-------------------------+   | |  |
  |  |  +--------------------------------------------------+ |  |
  |  +-------------------------------------------------------+  |
  +-------------------------------------------------------------+

--------------------------------------------------------------------------------
  5.2 Component Descriptions
--------------------------------------------------------------------------------

Context Providers (Global State Layer)
---------------------------------------
  LanguageProvider   context/LanguageContext.tsx
    Manages the selected language state, persists language preference to
    localStorage, and exposes a translation function t() that resolves
    localised strings from the translations dictionary.

  AuthProvider       context/AuthContext.tsx
    Manages authentication state for three distinct roles (Admin, Policy Maker,
    Entity), provides login/logout functions for each role, persists session
    state to localStorage, and tracks the authenticated entity name.

  GrievanceProvider  context/GrievanceContext.tsx
    Manages the complete grievance lifecycle: submission (with auto-generated
    tracking IDs and intelligent routing), retrieval, status updates, case note
    management, worker messaging, and data persistence with versioned migration.

Layout Components
------------------
  WorkerLayout   App.tsx  Mobile-constrained (max-w-md) with bottom nav bar.
  AdminLayout    App.tsx  Full-width with AdminSidebar (Dashboard, Complaints,
                          Analytics).
  PolicyLayout   App.tsx  Full-width with PolicySidebar (Dashboard, Complaints,
                          Analytics).
  EntityLayout   App.tsx  Full-width with EntitySidebar (Dashboard, Cases).

Protected Route Components
---------------------------
  ProtectedRoute         Admin         Redirects to /admin/login
  PolicyProtectedRoute   Policy Maker  Redirects to /policy/login
  EntityProtectedRoute   Entity        Redirects to /entity/login

--------------------------------------------------------------------------------
  5.3 Data Flow
--------------------------------------------------------------------------------

1. Grievance Submission Flow:
   Worker selects language
   > Navigates to Home
   > Selects category (or enters Submit Wizard)
   > Completes 7-step wizard:
       Category > Description > Location > Contact >
       Anonymity > File Upload > Review
   > submitGrievance() generates unique ID (HAQ-XXXXX)
     and determines routedEntity from category mapping
   > Grievance object saved to state and persisted to localStorage
   > Worker redirected to Success Screen with tracking ID

2. Complaint Routing Logic:
   Category "wage-theft"        > Ministry of Labour
   Category "unsafe-work"       > NGO
   Category "document-seizure"  > Embassy
   Category "harassment"        > NGO
   Category "housing-issues"    > NGO
   Category "other"             > NGO

3. Complaint Tracking Flow:
   Worker enters tracking ID (HAQ-XXXXX)
   > getGrievance() searches by trackingId
   > Displays status (Pending / In Progress / Resolved), category,
     routed entity, and any worker-facing messages from handling entity

4. Entity Case Management Flow:
   Entity logs in
   > Dashboard filters grievances by routedEntity matching entityName
   > Entity views case detail
   > Updates status > Adds case notes > Sends worker message
   > Changes persisted to localStorage
   > Visible to worker via tracking

================================================================================
  6. FEATURES
================================================================================

--------------------------------------------------------------------------------
  6.1 Multilingual Language Selection
--------------------------------------------------------------------------------

Purpose: Eliminate the primary barrier to grievance reporting by allowing
workers to interact with the system entirely in their native language.

Upon launching the application, users are presented with a full-screen language
selection interface displaying eleven language options. Each language is
presented with its native script name and English equivalent. Language
selection persists across sessions via localStorage.

Supported Languages:
  Arabic (العربية), English, Hindi (हिन्दी), Bengali (বাংলা), Urdu (اردو),
  Nepali (नेपाली), Tagalog, Indonesian (Bahasa), Malayalam (മലയാളം),
  Sinhala (සිංහල), Amharic (አማርኛ)

RTL Support: Arabic and Urdu grievance descriptions are rendered with
right-to-left text direction in complaint detail views.

--------------------------------------------------------------------------------
  6.2 Seven-Step Grievance Submission Wizard
--------------------------------------------------------------------------------

Purpose: Guide workers through a structured, step-by-step complaint submission
process that minimises cognitive load and ensures comprehensive data capture.

  Step 1 : Select Category      - Grid of six category cards with icons
  Step 2 : Describe Issue       - Free-text textarea
  Step 3 : Location             - Text input for workplace/incident location
  Step 4 : Contact Information  - Phone number input
  Step 5 : Anonymous Submission - Toggle switch with privacy notice
  Step 6 : File Upload          - Drag-and-drop file input (images, PDFs)
  Step 7 : Review & Submit      - Read-only summary of all entered data

Each step transition is animated using Framer Motion with horizontal slide
and fade effects. A ProgressDots component displays the current step position.

--------------------------------------------------------------------------------
  6.3 Intelligent Complaint Routing
--------------------------------------------------------------------------------

Purpose: Automatically direct each grievance to the most appropriate
institutional entity, eliminating the burden on workers to identify the
correct authority.

Category-to-Entity Mapping:
  Wage Theft                > Ministry of Labour (government enforcement)
  Unsafe Working Conditions > NGO (advocacy and inspection coordination)
  Document/Passport Seizure > Embassy (consular intervention)
  Harassment/Abuse          > NGO (urgent intervention and legal support)
  Housing Issues            > NGO (housing standards advocacy)
  Other                     > NGO (general support and triage)

--------------------------------------------------------------------------------
  6.4 Anonymous Grievance Submission
--------------------------------------------------------------------------------

Purpose: Protect workers from employer retaliation by enabling complaint
submission without disclosing personal identity.

Step 5 of the submission wizard presents an anonymity toggle. When activated,
the interface transitions to a dark visual state, and a privacy notice informs
the worker that their contact information will not be stored. Upon submission,
the contact field is automatically cleared from the grievance record. Workers
can still track anonymous complaints using their unique tracking identifier.

--------------------------------------------------------------------------------
  6.5 Complaint Tracking System
--------------------------------------------------------------------------------

Purpose: Provide workers with transparent visibility into the status and
progress of their submitted grievances.

Each submitted grievance is assigned a unique tracking identifier in the format
HAQ-XXXXX (e.g., HAQ-48291). Workers access the tracking interface from the
Home screen, enter their tracking ID, and receive a detailed status view
including:

  - Current Status  : Pending, In Progress, or Resolved
  - Grievance Category
  - Routed Entity   : The institutional body handling the complaint
  - Worker Message  : Any communication sent by the handling entity

The tracking system requires no account registration.

--------------------------------------------------------------------------------
  6.6 File Upload and Attachment Viewer
--------------------------------------------------------------------------------

Purpose: Enable workers to submit photographic and documentary evidence
supporting their grievances.

Step 6 of the submission wizard provides a file upload interface accepting
images and PDF documents. Uploaded files are converted to Base64 data URLs
and stored within the grievance record. The AttachmentViewer component
provides:

  - Image Preview  : Thumbnail grid with full-screen lightbox and zoom
  - PDF Rendering  : In-browser PDF display
  - Audio Playback : Native audio player for voice recordings
  - File Download  : Direct download capability for all attachment types

--------------------------------------------------------------------------------
  6.7 Admin Portal
--------------------------------------------------------------------------------

Purpose: Provide system administrators with comprehensive tools for grievance
oversight, management, and data analysis.

Access: /admin/login  |  Username: admin  |  Password: admin

Dashboard (/admin/dashboard):
  - Four statistical overview cards: Total, Pending, In Progress, Resolved
  - Recent complaints list with category indicators and status badges
  - Quick-access links to Complaints and Analytics sections

Complaints Management (/admin/complaints):
  - Complete list of all grievances with filtering and sorting
  - Navigation to individual complaint detail views

Complaint Detail (/admin/complaints/:id):
  - Full grievance information with RTL rendering for Arabic/Urdu
  - Status update controls (Pending > In Progress > Resolved)
  - Worker messaging interface
  - Attachment viewer for uploaded evidence

Analytics (/admin/analytics):
  - Statistical overview cards
  - Bar chart: Grievances by Category
  - Pie chart: Grievance Status Distribution
  - Bar chart: Grievances by Entity
  - Bar chart: Grievances by Language

--------------------------------------------------------------------------------
  6.8 Policy Maker Portal
--------------------------------------------------------------------------------

Purpose: Provide government policy makers with read-only analytical access to
grievance data for evidence-based labour policy formulation.

Access: /policy/login  |  Username: policy  |  Password: policy

  - Dashboard  : Statistical overview with four key metrics
  - Complaints : Read-only list of all grievances with detail views
  - Analytics  : Full analytical dashboard with charts identical to Admin Portal

The portal is intentionally read-only - policy makers can observe and analyse
without modifying operational data.

--------------------------------------------------------------------------------
  6.9 Entity Portal (NGO / Embassy / Ministry of Labour)
--------------------------------------------------------------------------------

Purpose: Enable institutional entities to manage cases routed to them,
conduct investigations, and communicate resolution actions to affected workers.

  Entity               Username  Password  Sees Cases Routed To
  -------------------  --------  --------  --------------------
  NGO                  ngo       ngo       NGO
  Embassy              embassy   embassy   Embassy
  Ministry of Labour   mol       mol       Ministry of Labour

Access: /entity/login

Each entity sees only cases routed to their organisation. The portal provides:
  - Dashboard    : Entity-specific statistics, urgent cases, recent cases
  - Cases List   : Filtered view of all cases assigned to authenticated entity
  - Case Detail  : Full grievance info, status management, case notes system,
                   worker messaging, and attachment review

--------------------------------------------------------------------------------
  6.10 Role-Based Access Control
--------------------------------------------------------------------------------

Purpose: Ensure each stakeholder group can only access the portal and
functionality appropriate to their role.

  Admin Authentication       : Boolean flag, protected by ProtectedRoute
  Policy Maker Auth          : Boolean flag, protected by PolicyProtectedRoute
  Entity Authentication      : Entity name-based, protected by EntityProtectedRoute
                               Entity name used to filter visible cases

--------------------------------------------------------------------------------
  6.11 Responsive and Mobile-First Design
--------------------------------------------------------------------------------

  Worker Portal           : max-w-md (448px), bottom navigation bar,
                            touch-optimised (minimum 48px tap targets)
  Admin/Policy/Entity     : Full-width responsive layouts with collapsible
                            sidebar navigation and responsive grid systems

--------------------------------------------------------------------------------
  6.12 Animated User Interface
--------------------------------------------------------------------------------

Framer Motion is used throughout the application for:
  - Page Transitions        : Fade and slide animations on route changes
  - Staggered List Animations
  - Wizard Step Transitions : Horizontal slide with crossfade
  - Success Celebration     : Spring-animated check icon with confetti dots
  - Micro-Interactions      : Button press scaling, hover effects
  - Custom Float Animation  : CSS keyframe animation for decorative elements

================================================================================
  7. INSTALLATION GUIDE
================================================================================

Prerequisites
-------------
  - Node.js 18.x or higher     https://nodejs.org/
  - npm 9.x or higher (included with Node.js)
  - Git 2.x or higher          https://git-scm.com/
  - A modern web browser (Chrome, Firefox, Edge, or Safari)

Step 1: Clone the Repository
-----------------------------
  - Unzip the folder
  - Run as VS Code

Step 2: Install Dependencies
-----------------------------
  npm install

  This installs React, TypeScript, React Router, Tailwind CSS, Framer Motion,
  Recharts, Lucide React, and all other required dependencies.

Step 3: Start the Development Server
--------------------------------------
  npm run dev

  The development server starts on http://localhost:5173/ by default.
  The terminal output will confirm the exact URL.

Step 4: Access the Application
--------------------------------
  Open your browser and navigate to the URL shown in the terminal.
  Default: http://localhost:5173/

Step 5: Build for Production (Optional)
-----------------------------------------
  npm run build

  Production-ready files will be output to the dist/ directory, suitable for
  deployment to any static hosting service (Vercel, Netlify, GitHub Pages,
  AWS S3, etc.).

================================================================================
  8. USAGE GUIDE
================================================================================

Worker Portal
-------------
  1. Select Language   : Choose from eleven available languages on first visit.
  2. Home Screen       : View grievance categories and access complaint tracking.
  3. Submit Grievance  : Tap a category card or "Report a Problem" area, then
                         follow the 7-step wizard.
  4. Tracking ID       : Note your unique HAQ-XXXXX identifier on success screen.
  5. Track Complaint   : Tap "Track" from Home, enter tracking ID to view status
                         and any messages from the handling entity.
  6. Help / FAQ        : Access via the bottom navigation bar.

Admin Portal
------------
  URL        : /admin/login
  Username   : admin
  Password   : admin
  Navigation : Sidebar links to Dashboard, Complaints, and Analytics.
  Actions    : Click any complaint to view details, update status, send
               worker messages, or review attachments.

Policy Maker Portal
--------------------
  URL        : /policy/login
  Username   : policy
  Password   : policy
  Navigation : Sidebar links to Dashboard, Complaints, and Analytics.
  Actions    : Review aggregated data and charts for policy analysis (read-only).

Entity Portal
-------------
  URL        : /entity/login
  Credentials:
    NGO                : ngo / ngo
    Embassy            : embassy / embassy
    Ministry of Labour : mol / mol
  Actions    : View assigned cases only. Click any case to view details,
               update status, add case notes, and send worker messages.

================================================================================
  9. CODE STRUCTURE
================================================================================

  haqqi/
  |-- App.tsx                       Root component: routing, layouts, routes
  |-- index.tsx                     Application entry point
  |-- index.css                     Global styles, Tailwind directives
  |-- tailwind.config.js            Tailwind CSS configuration with custom theme
  |
  |-- context/                      React Context providers (global state)
  |   |-- AuthContext.tsx           Authentication state for all roles
  |   |-- GrievanceContext.tsx      Grievance CRUD, routing, seed data
  |   +-- LanguageContext.tsx       Language selection, translation, persistence
  |
  |-- data/                         Static data modules
  |   |-- categories.ts             Grievance categories with icons and routing
  |   +-- translations.ts           Multilingual dictionary (11 languages, 978 lines)
  |
  |-- components/                   Reusable UI components
  |   |-- AdminSidebar.tsx          Admin portal navigation sidebar
  |   |-- AttachmentViewer.tsx      Multi-format file viewer
  |   |-- BottomNav.tsx             Worker portal bottom navigation bar
  |   |-- CategoryCard.tsx          Grievance category selection card
  |   |-- ConfettiDots.tsx          Success screen celebration animation
  |   |-- EntitySidebar.tsx         Entity portal navigation sidebar
  |   |-- PolicySidebar.tsx         Policy maker portal navigation sidebar
  |   |-- ProgressDots.tsx          Submission wizard step indicator
  |   +-- StatCard.tsx              Dashboard statistical overview card
  |
  +-- pages/                        Page-level components (one per route)
      |-- AdminAnalytics.tsx        Admin analytics dashboard with Recharts
      |-- AdminComplaintDetail.tsx  Admin individual complaint view
      |-- AdminComplaints.tsx       Admin complaints list
      |-- AdminDashboard.tsx        Admin overview dashboard
      |-- AdminLogin.tsx            Admin authentication page
      |-- EntityCaseDetail.tsx      Entity individual case view with notes
      |-- EntityCases.tsx           Entity cases list (filtered by entity)
      |-- EntityDashboard.tsx       Entity overview dashboard
      |-- EntityLogin.tsx           Entity authentication page
      |-- Help.tsx                  Worker FAQ page with accordion
      |-- Home.tsx                  Worker home screen with categories
      |-- LanguageSelect.tsx        Language selection screen (entry point)
      |-- PolicyAnalytics.tsx       Policy maker analytics dashboard
      |-- PolicyComplaintDetail.tsx Policy maker complaint detail (read-only)
      |-- PolicyComplaints.tsx      Policy maker complaints list
      |-- PolicyDashboard.tsx       Policy maker overview dashboard
      |-- PolicyLogin.tsx           Policy maker authentication page
      |-- SubmitWizard.tsx          7-step grievance submission wizard
      |-- SuccessScreen.tsx         Post-submission success with tracking ID
      +-- TrackComplaint.tsx        Complaint tracking by tracking ID

================================================================================
  10. LIMITATIONS
================================================================================

The following limitations are acknowledged as inherent to the current prototype
implementation:

  1. Client-Side Data Persistence
     All grievance data is stored in the browser's localStorage. Data is not
     shared across devices, is limited to approx. 5-10 MB, and is lost if the
     user clears browser data. A production system requires a server-side
     database (e.g., PostgreSQL, MongoDB).

  2. No Backend Server
     The application operates entirely on the client side. There is no REST API,
     no server-side validation, no database, and no real-time communication.

  3. Simplified Authentication
     Authentication uses hardcoded credentials. There is no password hashing,
     no JWT token management, no session expiry, and no multi-factor
     authentication. This requires a complete security overhaul for production.

  4. No Real-Time Notifications
     Workers must manually check complaint status. There are no push
     notifications, email alerts, or SMS updates.

  5. No Machine Translation
     While the interface is localised in eleven languages, the system does not
     translate grievance descriptions between languages. An admin viewing a
     Hindi complaint sees the original Hindi text.

  6. File Storage Limitations
     Uploaded files are stored as Base64 data URLs within localStorage, which
     is inefficient for large files. A production system would use cloud object
     storage (e.g., AWS S3, Google Cloud Storage).

  7. No Geolocation Integration
     Location data is captured as free text. Integration with a mapping API
     would enable precise geolocation tagging and geographic analysis.

  8. Single-Tenant Architecture
     The system does not support multi-tenancy across different countries or
     jurisdictions.

  9. Limited Accessibility Testing
     Comprehensive WCAG 2.1 AA compliance testing has not been conducted.
     Screen reader compatibility and keyboard navigation require further
     validation.

  10. No Automated Testing
      The current codebase does not include unit tests, integration tests, or
      end-to-end tests. A production system would require comprehensive test
      coverage using Jest, React Testing Library, and Cypress or Playwright.

================================================================================
  11. FUTURE IMPROVEMENTS
================================================================================

HIGH PRIORITY
-------------
  1. Backend API and Database Integration
     Develop a RESTful or GraphQL API with a PostgreSQL database for persistent,
     cross-device data storage and server-side validation.

  2. Real-Time Translation Engine
     Integrate Google Cloud Translation API or DeepL to automatically translate
     grievance descriptions for administrative users.

  3. Push Notification System
     Implement web push notifications and SMS alerts (via Twilio or similar)
     to notify workers of status changes without manual tracking checks.

  4. Secure Authentication
     Implement JWT-based authentication with bcrypt password hashing, refresh
     tokens, session management, and optional two-factor authentication.

  5. Voice Input for Grievance Description
     Enable speech-to-text input using the Web Speech API, allowing workers
     with limited literacy to describe grievances verbally in their native
     language.

MEDIUM PRIORITY
---------------
  6. Geolocation Mapping
     Integrate Leaflet with OpenStreetMap for precise location tagging and
     geographic heat maps of grievance hotspots in analytics dashboards.

  7. Mobile Application (React Native)
     Develop native mobile applications for iOS and Android using React Native,
     sharing the existing component logic and translation infrastructure.

  8. Inter-Entity Communication
     Enable secure messaging between entities within the platform (e.g., NGO
     coordinating with Embassy on a document seizure case).

  9. Automated Case Assignment
     Implement intelligent case assignment based on workload, expertise, and
     urgency.

  10. Export and Reporting
      Enable PDF and CSV export of analytics data, complaint records, and case
      notes for offline reporting and inter-agency communication.

LOWER PRIORITY
--------------
  11. Multi-Tenancy
      Architect the system for deployment across multiple countries and
      jurisdictions with configurable entity types, categories, and routing.

  12. Comprehensive Accessibility Audit
      Conduct full WCAG 2.1 AA compliance testing and remediation.

  13. Automated Testing Suite
      Implement unit tests (Jest), component tests (React Testing Library),
      and end-to-end tests (Playwright) with continuous integration pipeline.

  14. Offline Support
      Implement service workers and IndexedDB for offline grievance submission,
      with automatic synchronisation when connectivity is restored.

  15. AI-Powered Categorisation
      Use natural language processing to automatically suggest grievance
      categories based on the worker's description.

================================================================================
  12. CONCLUSION
================================================================================

Haqqi represents a purposeful application of modern web technologies to address
a pressing humanitarian challenge: the systemic silencing of migrant workers
who lack accessible mechanisms to report workplace grievances.

By combining multilingual interface localisation across eleven languages, an
intuitive mobile-first submission wizard, intelligent institutional routing,
anonymous reporting capabilities, and role-differentiated management portals,
the system establishes a comprehensive grievance redressal pipeline that centres
the needs of the most vulnerable stakeholders.

The project demonstrates proficiency across the full spectrum of software
engineering competencies: requirements analysis informed by real-world
humanitarian research, component-based architecture using React and TypeScript,
state management with the Context API, client-side routing with protected
role-based access, responsive design with Tailwind CSS, data visualisation with
Recharts, and polished user experience design with Framer Motion animations.

While the current implementation operates as a client-side prototype with
acknowledged limitations in data persistence, authentication security, and
backend infrastructure, the architectural decisions and component structure are
deliberately designed to facilitate seamless migration to a full-stack
production system.

The name "Haqqi" - meaning "my right" in Arabic - encapsulates the project's
core mission: to ensure that every migrant worker, regardless of language,
literacy, or legal status, has a clear, safe, and transparent pathway to assert
their fundamental labour rights.

================================================================================
  (C) 2026 Mohammad Ali - University of Greater Manchester
  BEng (Hons) Software Engineering (Top-Up) - SWE6010 Undergraduate Project
================================================================================
