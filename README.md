# Biggar High School local folder and GLOW role test

This public repository contains a static GitHub Pages test for reading synthetic JSON from a teacher-selected local folder, plus an Apps Script role check for GLOW Google Group membership.

## Live test page

Open https://biggar-high-school.github.io/folder-picker-test/ in Edge or Chrome. The page runs the read-only GLOW group check in a hidden Apps Script frame. A Teacher or SLT result reveals the local-folder test on GitHub Pages without opening the Apps Script screen.

If GLOW sign-in, permission approval, browser cookie rules, or framing restrictions block the background check, the page shows an Open GLOW check directly fallback. The fallback may display the Apps Script check page.

## Apps Script setup

Source and deployment instructions are in [apps-script-group-check](apps-script-group-check/README.md). Set TEACHER_GROUP_EMAIL only in Script Properties. Deploy the web app as the user accessing it and restrict access to signed-in GLOW users. After updating Apps Script code, edit the existing deployment and deploy a new version.

## Data and access boundaries

- The repository and GitHub Pages site are public; anyone can view, copy, or fork the source. Only users with write access can change this repository or its live Pages deployment.
- The visible role gate is interface guidance, not secure authorization; visitors can bypass client-side checks in their own browser.
- The hidden Apps Script bridge is frameable by any site because Apps Script requires ALLOWALL for embedding. The bridge hides its UI and sends only a role label and one-time state to the fixed GitHub Pages origin.
- The Apps Script deployment remains restricted to signed-in GLOW users. Group addresses stay in Script Properties; the bridge does not return email addresses or the full group list.
- Copying the public code does not grant access to another person's local files. Each person grants their own browser access to their own folder.
- The page reads local JSON in the browser and never uploads file contents to Apps Script or Pages.
- OneDrive sync behavior is separate from this site. Use synthetic data while testing.