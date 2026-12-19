# Biggar High School local folder and GLOW role test

This public repository contains a static GitHub Pages test for reading synthetic JSON from a teacher-selected local folder, plus a separate Apps Script test for checking GLOW Google Group membership.

## Live test page

Open https://biggar-high-school.github.io/folder-picker-test/ directly in Edge or Chrome. The page keeps the folder picker at top level and reads selected JSON in the browser. File contents are not uploaded.

The page also has a GLOW role-check bridge. It loads the Apps Script role check in a frame and receives only the role label. The Apps Script URL is visible in the public page source; group addresses stay in Apps Script Script Properties.

## Apps Script setup

Source and setup instructions are in [apps-script-group-check](apps-script-group-check/README.md). For the one-group test, set TEACHER_GROUP_EMAIL only in Script Properties. Deploy as the user accessing the web app and restrict access to signed-in GLOW users. After updating Code.gs or Index.html, deploy a new version.

## Data and access boundaries

- The repository and GitHub Pages site are public; source is visible to everyone.
- The page stores only the browser folder handle; JSON file contents stay in the current browser tab and are not sent to Apps Script or Pages.
- The Apps Script check returns a role label, not the user's email or group list.
- Role-based display is interface guidance only. A public static page cannot enforce authorization; users can alter client-side code.
- OneDrive's own sync behavior is separate from this site. Use synthetic data while testing.