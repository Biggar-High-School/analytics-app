# Local folder access test for GitHub Pages

This static page checks whether a top-level GitHub Pages site can select a local, OneDrive-synced folder and read synthetic JSON in the browser. It also has an Apps Script popup bridge that returns only a role label to the existing GitHub Pages tab. File contents are never sent to Apps Script or GitHub Pages.

## Publish it in the school organization

This test is deployed at https://biggar-high-school.github.io/folder-picker-test/. Its repository and source are public. For another deployment, upload `index.html` to the root of a public repository and enable GitHub Pages from `main` and `/(root)`.

GitHub Free for organizations requires the source repository to be public for Pages. The HTML and its code will be visible to everyone. The Apps Script deployment URL is visible in the page source; group addresses remain only in Apps Script Script Properties.

## Run the test

1. Open the page and click **Check GLOW access**. The browser opens Apps Script in a popup, so the GitHub Pages tab stays in place. A Teacher or SLT result returns to that tab and tries to close the popup. If GLOW sign-in disconnects the popup from its opener, the popup returns to GitHub Pages and uses a one-time local-storage result to notify the original tab. If automatic return is blocked, click **Return to GitHub Pages** in the popup.
2. Download the synthetic JSON and put it in a test folder. Do not use student records.
3. Click **Choose folder**, select the test folder, and preview the JSON.
4. Reload the page. You must check GLOW access again. If the browser asks for folder permission, click **Reconnect**.
5. Use **Forget folder** to clear the saved handle.
6. If the remembered-folder picker is unavailable, try **Use standard folder picker**. That fallback does not remember the folder after reload.

## Data handling

- The browser stores only the selected directory handle in IndexedDB.
- File contents are read and parsed in the current page; the popup bridge sends only the role label and a one-time state to the original tab. The one-time result is shared through local storage only when the Apps Script popup cannot message its opener, then removed after use.
- Folder access is per browser profile and computer. A new browser or computer needs its own selection.
- OneDrive files must be available locally on the computer.
- Teacher and SLT results reveal the interface only for that tab. This is a visible gate that visitors can bypass; the public GitHub Pages site is not securely access-controlled.
- The Apps Script popup does not relax the default frame policy. Its result is checked against the one-time state, whether it arrives by a message or the same-origin popup return.
- Copying the public code does not give anyone access to another person's local files. Each user must grant their own browser access to their own folder.

