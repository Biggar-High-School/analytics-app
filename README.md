# Biggar High School local folder and GLOW role test

This public repository contains a static GitHub Pages test for reading synthetic JSON from a teacher-selected local folder, plus an Apps Script test for checking GLOW Google Group membership.

## Live test page

Open https://biggar-high-school.github.io/folder-picker-test/ directly in Edge or Chrome. The page reads selected JSON in the browser; file contents are never uploaded.

The GLOW role check opens the restricted Apps Script web app in the same tab, then returns to Pages after the user checks their role. Only the role label and a one-time state return in a URL fragment. The page validates the state, displays the label, and immediately removes the fragment. Group addresses remain in Apps Script Script Properties.

## Apps Script setup

Source and setup instructions are in [apps-script-group-check](apps-script-group-check/README.md). Set TEACHER_GROUP_EMAIL only in Script Properties. Deploy as the user accessing the web app and restrict access to signed-in GLOW users. After updating Code.gs or Index.html, edit the existing deployment and deploy a new version.

## Data and access boundaries

- The repository and GitHub Pages site are public; source and the Apps Script deployment URL are visible to everyone.
- The page stores only the browser folder handle; JSON file contents stay in the current browser tab and are not sent to Apps Script or Pages.
- The Apps Script check returns only a role label, not the user's email or full group list.
- Role-based display is interface guidance only. A public static page cannot enforce authorization; users can alter client-side code.
- OneDrive's own sync behavior is separate from this site. Use synthetic data while testing.