# Biggar High School folder-access test

This public repository hosts a static GitHub Pages test for reading synthetic JSON from a teacher-selected local folder. It also contains a separate Apps Script prototype for testing GLOW Google Group role lookup.

## Live folder-access page

Open https://biggar-high-school.github.io/folder-picker-test/ directly in Edge or Chrome. The page reads selected files in the browser and has no file-upload code. Use synthetic data only. The folder picker was tested on the published Pages site and restored its folder handle after a reload in the test browser.

## GLOW group-role test

The Apps Script source and setup guide are in [apps-script-group-check](apps-script-group-check/README.md). This is a standalone test; it is not yet connected to the Pages site. It checks the signed-in user's direct group memberships and returns only a role label.

For the first test, set only TEACHER_GROUP_EMAIL in the Apps Script project's Script Properties to the temporary test group's address. Leave SLT_GROUP_EMAIL unset. Keep group addresses in GLOW; do not commit or paste them into this public repository.

Deploy the Apps Script web app to execute as the user accessing it, and restrict access to signed-in GLOW users. The test requests the Google Groups scope. GLOW may require administrator approval.

## Privacy and limits

- This repository and the Pages site are public; source files are visible to everyone.
- The Pages page reads the chosen JSON locally. OneDrive's own sync behavior is separate from the page.
- The Apps Script prototype is only for role-display guidance. A role returned to a public browser page would not be secure authorization, and it does not yet restrict access to the site.
- The Apps Script check does not return a user's email or the full group list. It checks direct memberships only.