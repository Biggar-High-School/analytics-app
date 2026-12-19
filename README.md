# Biggar High School local folder and GLOW role test

This public repository contains a static GitHub Pages test for reading synthetic JSON from a teacher-selected local folder, plus an Apps Script test for checking GLOW Google Group membership.

## Live test page

Open https://biggar-high-school.github.io/folder-picker-test/ directly in Edge or Chrome. Visitors must pass the GLOW group check in a top-level Apps Script page before the test interface is revealed. A Teacher or SLT role opens the interface for the current tab; no matching role or a failed check leaves it hidden.

The role label and a one-time state return in a URL fragment. The page validates the state, displays the label, and immediately removes the fragment. Group addresses remain in Apps Script Script Properties.

## Apps Script setup

Source and setup instructions are in [apps-script-group-check](apps-script-group-check/README.md). Set TEACHER_GROUP_EMAIL only in Script Properties. Deploy as the user accessing the web app and restrict access to signed-in GLOW users. After updating Apps Script code, edit the existing deployment and deploy a new version.

## Data and access boundaries

- The repository and GitHub Pages site are public; source and the Apps Script deployment URL are visible to everyone.
- Public means visitors can view, copy, or fork source code. Only people with write access can change this repository or its live Pages deployment.
- The GLOW screen is a visible client-side gate, not secure access control. Visitors can bypass client-side checks in their browser; use it only for interface guidance.
- The page reads local JSON in the browser and never sends file contents to Apps Script or Pages.
- The Apps Script check returns only a role label, not the user's email or full group list.
- OneDrive sync behavior is separate from this site. Use synthetic data while testing.