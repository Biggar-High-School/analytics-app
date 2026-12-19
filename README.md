# Local folder access test for GitHub Pages

This small static page checks whether a top-level GitHub Pages site can select a local, OneDrive-synced folder and read synthetic JSON in the browser. It does not use a backend, make file-content network requests, or contain student data.

## Publish it in the school organization

1. Extract this archive on your computer.
2. In GitHub, create a **public** repository in the school organization. A suggested repository name is `local-folder-access-test`.
3. Upload `index.html` and commit it to the repository's `main` branch.
4. Open the repository's **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/(root)`, then save.
6. Wait for GitHub Pages to finish publishing. Open the resulting site URL directly in Edge or Chrome; do not embed it in SharePoint or another page for this test.

GitHub Free for organizations requires the source repository to be public for Pages. The HTML and its code will be visible to everyone. This archive contains only synthetic test data and no group addresses, credentials, or student records.

## Run the test

1. Download the synthetic JSON from the page.
2. Put that file in a test folder. Do not use student records.
3. Click **Choose folder**, select the test folder, and preview the JSON.
4. Reload the page. If the browser says permission is needed, click **Reconnect**. Check whether the saved folder can be read again.
5. Use **Forget folder** to clear the saved handle.
6. If the remembered-folder picker is unavailable, try **Use standard folder picker**. That fallback does not remember the folder after reload.

## Data handling

- The browser stores only the selected directory handle in IndexedDB.
- File contents are read and parsed in the current page; the page has no upload code or backend.
- Folder access is per browser profile and computer. A new browser or computer needs its own selection.
- OneDrive files must be available locally on the computer.
- This test does not check GLOW group membership or restrict access to GitHub Pages.

