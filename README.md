# Biggar High School local folder and GLOW role test

This public repository contains a static GitHub Pages test for reading synthetic JSON from a teacher-selected local folder, plus an Apps Script role check for GLOW Google Group membership.

## Live test page

Open https://biggar-high-school.github.io/folder-picker-test/ in Edge or Chrome and click **Check GLOW access**. A small Apps Script popup runs the GLOW group check while the GitHub Pages tab stays open. A Teacher or SLT result returns to the original tab and reveals the local-folder test. The popup waits for the page to acknowledge the role before trying to close.

Browsers block popups launched automatically when a page loads, so one click is required. If GLOW sign-in disconnects the popup from its opener, the popup returns to GitHub Pages and sends the one-time role result through local storage shared with the original tab. If automatic return is blocked, click **Return to GitHub Pages** in the popup. A direct-check option remains available if the popup cannot return.

## Apps Script setup

Source and deployment instructions are in [apps-script-group-check](apps-script-group-check/README.md). Set TEACHER_GROUP_EMAIL only in Script Properties. Deploy the web app as the user accessing it and restrict access to signed-in GLOW users. After updating Apps Script code, edit the existing deployment and deploy a new version.

## Data and access boundaries

- The repository and GitHub Pages site are public; anyone can view, copy, or fork the source. Only users with write access can change this repository or its live Pages deployment.
- The visible role gate is interface guidance, not secure authorization; visitors can bypass client-side checks in their own browser.
- The popup bridge sends only a role label and one-time state. It does not relax Apps Script's default frame policy. The one-time state is removed after the original tab accepts the result.
- The Apps Script deployment remains restricted to signed-in GLOW users. Group addresses stay in Script Properties; the bridge does not return email addresses or the full group list.
- Copying the public code does not grant access to another person's local files. Each person grants their own browser access to their own folder.
- The page reads local JSON in the browser and never uploads file contents to Apps Script or Pages.
- OneDrive sync behavior is separate from this site. Use synthetic data while testing.