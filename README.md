# Biggar High School local folder and GLOW role test

This public repository contains a static GitHub Pages test for reading synthetic JSON from a teacher-selected local folder, plus an Apps Script test for checking GLOW Google Group membership.

## Live test page

Open https://biggar-high-school.github.io/folder-picker-test/ directly in Edge or Chrome. It automatically opens the restricted Apps Script page and checks GLOW group membership. Sign in or approve the Groups permission if asked. A Teacher or SLT result reveals the local-folder test for that tab; an unmatched role or error leaves it hidden. The check runs again on reload.

Apps Script returns only the role label and a one-time state in a URL fragment. The page validates it, displays the role, and immediately removes the fragment. The return is automatic when the browser allows it; Apps Script displays a return link if automatic navigation is blocked.

## Apps Script setup

Source and setup instructions are in [apps-script-group-check](apps-script-group-check/README.md). Set TEACHER_GROUP_EMAIL only in Script Properties. Deploy as the user accessing the web app and restrict access to signed-in GLOW users. After updating Apps Script code, edit the existing deployment and deploy a new version.

## Data and access boundaries

- The repository and GitHub Pages site are public; source and the Apps Script deployment URL are visible to everyone.
- Public means visitors can view, copy, or fork source code. Only people with write access can change this repository or its live Pages deployment.
- The visible gate is not secure access control. Visitors can bypass client-side checks in their own browser; it is for interface guidance only.
- Copying the code does not give anyone access to another person's local files. Each person must grant their own browser access to their own folder.
- The page reads local JSON in the browser and never sends file contents to Apps Script or Pages.
- The Apps Script check returns only a role label, not the user's email or full group list.
- OneDrive sync behavior is separate from this site. Use synthetic data while testing.