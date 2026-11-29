# Weekly Progress Journal — Aadita Garg (Roll No: 1024030461)

**Project Name:** TeamSync (Real-Time Team Collaboration and Task Synchronisation)
**Repository:** https://github.com/AaditaGarg/TeamSync.git
**Role:** Ideation, Proposal, Data Flow Diagrams & Frontend Lead (also Presentation Lead)

---

## Week 1 (Aug 3 - Aug 9): Project Selection
- Led the group brainstorming with Ridhima Goel and Vedika Gupta for ideation and topic selection (Aug 3 - Aug 9).
- Drove the discussion to settle on TeamSync as the project idea.
- Listed the candidate feature areas that later became the app's modules: teammate matching, hackathon listings, squad workspaces, a Kanban board, team chat and notifications.

## Week 2 (Aug 10 - Aug 16): Proposal Drafting
- Worked with the team on the problem statement, literature review and project scope (Aug 10 - Aug 14).
- Wrote the research proposal and documentation in LaTeX (Aug 10 - Aug 16).
- Started the concept presentation (PPT) for the proposal review (from Aug 14).
- **Design:** Described the planned frontend, data and deployment layers in the proposal at a high level.

## Week 3 (Aug 17 - Aug 23): Concept Presentation & Proposal Review
- Finalised the concept presentation (PPT) on Aug 17.
- Took part in the proposal review and fed the feedback into the next draft (Aug 18 - Aug 23).

## Week 4 (Aug 24 - Aug 30): Design Preparation
- Prepared for the system design phase and the Data Flow Diagrams, alongside Ridhima's repository setup and Vedika's Gantt chart planning.
- **Design:** Identified the main data entities the DFDs would need to show: users, candidates, hackathon listings, squads, tasks, messages and notifications.

## Week 5 (Aug 31 - Sep 6): Proposal Update, DFDs & Prototype
- Updated the proposal with workflows and visuals (Aug 31 - Sep 6).
- Started the Data Flow Diagrams (Level 0, 1 and 2) (from Aug 31).
- Supported Vedika on the interactive prototype, the team-workspace dashboard (from Sep 1).
- **Frontend:** Set up the Vite-based frontend project for the prototype and helped lay out the navbar and page routes for the main modules.
- **Data:** Helped define the seed data the prototype loads on start, since it keeps state in memory.

## Week 6 (Sep 7 - Sep 13): DFDs, Prototype & Mid-Sem Report
- Completed the Data Flow Diagrams (Level 0, 1 and 2) (by Sep 13).
- Completed the interactive prototype with Vedika (by Sep 13).
- Worked on the mid-semester report and presentation with the team (from Sep 7).
- Added individual journal entries (Sep 13).
- **Frontend:** Built interactive behaviour in the prototype, including toast notifications and modal forms for the posting and creation flows.
- **Data flow:** Mapped how a user action (for example sending a handshake request) updates shared state and shows up on other pages.

## Week 7 (Sep 14 - Sep 20): Mid-Semester Evaluation
- Finalised the mid-sem report and presentation (Sep 14).
- Took part in the mid-semester evaluation and collected the feedback (Sep 15 - Sep 20).
- **Follow-up:** Noted the feedback that affects the frontend rebuild, mainly persistence and navigation consistency.

## Week 8 (Sep 21 - Sep 27)
- No tasks scheduled in the project plan this week.

## Week 9 (Sep 28 - Oct 4)
- No tasks scheduled in the project plan this week.

## Week 10 (Oct 5 - Oct 11)
- No tasks scheduled in the project plan this week.

## Week 11 (Oct 12 - Oct 18): Detailed UML Design
- Reviewed the UML design plan for the frontend and the team's detailed diagrams, starting with Vedika's class diagram (from Oct 12).
- **Frontend:** Compared the class diagram's entities with the planned frontend state, so the rebuild would use the same names and fields.

## Week 12 (Oct 19 - Oct 25): Detailed UML Design (continued)
- Reviewed the class, swimlane, sequence and deployment diagrams against the frontend design, as the team produced them (Oct 19 - Oct 25).
- **Frontend:** Planned the component structure for the Matchmaker, Chat and Squad Workspace/Kanban screens.
- **Deployment:** Checked the deployment diagram against the planned hosting setup.

## Week 13 (Oct 26 - Nov 1): Frontend Rebuild & UI Polish
- Rebuilt the frontend with Ridhima and Vedika: Matchmaker, Chat and Squad Workspace/Kanban (Oct 26 - Oct 31).
- Polished the UI with the team: navbar, landing page and typography (Oct 29 - Nov 1).
- **Frontend:** Implemented the Teammates filters (college, role and search) with the empty state and Reset Filters, and the Connect / "Handshake Sent" button state.
- **Frontend:** Built the Kanban board with four columns (Backlog, In Progress, Under Review, Completed) and Move / Back controls.
- **Data:** Kept all app state in memory, seeded on load, so every change resets on refresh.
- **Integration:** Aligned the project's naming with the CampusSync to TeamSync rename that Ridhima made in the README.

## Week 14 (Nov 2 - Nov 8): Frontend Testing
- Tested the frontend with the team and fixed bugs (from Nov 2).
- **Testing:** Ran manual checks on the Teammates, Hackathons, Squads, Kanban, Chat and Notifications pages.
- **Frontend:** Fixed input validation, such as blocking empty or space-only titles and chat messages.

## Week 15 (Nov 9 - Nov 15): Frontend Testing Completed
- Completed frontend testing and bug fixes with the team (by Nov 15).
- **Testing:** Re-ran the checks after each fix and confirmed that button states, toasts and counters behaved as expected.
- **Testing:** Helped write the functional test cases for the prototype.

## Week 16 (Nov 16 - Nov 22): Deployment & Final Report
- Started deploying the live website with the team (from Nov 16), with **the application hosted on Render**.
- Started the final report and documentation (from Nov 16).
- **Deployment:** Prepared the production build of the Vite frontend and **configured the Render service to build and serve it from the GitHub repository**.
- **Report:** Began the final report's design, implementation and testing chapters.

## Week 17 (Nov 23 - Nov 29): Deployment Complete & Final Presentation
- Completed deployment of the live website (by Nov 25); **the application is live on Render at https://teamsync-app-pdg2.onrender.com**.
- Started final presentation preparation as lead (from Nov 23); about 60% complete.
- Continued the final report and documentation (about 80% complete).
- **Deployment:** **Verified the Render deployment: the live site loads and the main flows (Teammates, Hackathons, Squads, Kanban, Chat, Notifications) work in the deployed build.**
- Nov 29 status update: project progress stands at 94% overall. Remaining work is the final report, the final presentation, and the project submission and demo (Nov 30 - Dec 4).
- Nov 29 - Held a group discussion with the team, completed the architecture of the repository, organised the project files and folders, and completed the pending work in preparation for the final submission.
