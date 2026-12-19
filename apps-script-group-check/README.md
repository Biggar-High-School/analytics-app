# Apps Script local-folder and group-check test

This is a small Google Apps Script web app for testing local folder access and whether GLOW permits a server-side Google Groups check. It uses synthetic JSON only, does not read Drive files, and never sends local file contents to a server. `google.script.run` is used only to request a role label from the Apps Script group check.

Apps Script HTML Service uses a sandboxed iframe, and the browser File System Access API has top-level-origin and user-action requirements. The new-tab test checks whether a separate launch changes the result for this deployment; it is a diagnostic, not a guaranteed workaround. See [Apps Script HTML Service restrictions](https://developers.google.com/apps-script/guides/html/restrictions) and the [File System Access API specification](https://wicg.github.io/file-system-access/).

## Configure it in Apps Script

1. In the school Google account, create a new project at [script.google.com](https://script.google.com/).
2. Replace `Code.gs` with the file in this folder.
3. Add an HTML file named `Index` and paste in `Index.html`.
4. In **Project Settings**, enable **Show "appsscript.json" manifest file in editor**, then replace the manifest with `appsscript.json`. It requests the Groups scope and no user-email or Drive scope.
5. In **Project Settings → Script Properties**, add at least one group address:
   - For this first test, set `TEACHER_GROUP_EMAIL` to the temporary test group's address. Leave `SLT_GROUP_EMAIL` unset.
   - For later role testing, optionally add `SLT_GROUP_EMAIL` with the SLT group's address.

   Enter group addresses only in the GLOW Apps Script project. Do not paste them into this Replit project or send them to the external site.
6. Select **Deploy → New deployment → Web app**. Set **Execute as** to **User accessing the web app** so it checks the current user, not the script owner. Limit access to signed-in users in the school domain; do not publish anonymously.
7. Open the deployed URL in current Edge or Chrome. Do not embed it in another page for the first check.

## Test

1. Download the synthetic JSON from the overview.
2. On the folder page, click **Choose folder** to test `showDirectoryPicker()` and folder-handle storage. Record the page-context badge and the full result.
3. Click **Open this test in a new tab**. In that tab, check whether the context badge changes, then click **Choose folder** again. This tests whether launching a separate tab changes the Apps Script sandbox restrictions; it may not.
4. If either folder-picker attempt works, preview the synthetic JSON, reload that same deployed URL, and check whether the folder is restored. Use **Reconnect** if the browser asks for permission, then use **Forget folder**.
5. If both folder-picker attempts fail, use **Choose folder with browser file input**. That fallback reads the selected folder's JSON files in memory but cannot remember the folder; you must select it again after reload.
6. Open **Check GLOW role** and click **Check my role**. Approve the Groups scope if GLOW offers the consent screen. With the temporary group configured as `TEACHER_GROUP_EMAIL`, the page should show **Teacher role recognized** for a member, or **No configured group matched** for a non-member.
7. Report whether the group check succeeded or failed, the role label, and any error name. Do not send group addresses, user emails, or student data.

## Boundaries

- IndexedDB stores only the selected folder handle from the File System Access API test, if the browser permits that API.
- The browser file-input fallback stores no handle. Selected file objects and names stay in page memory.
- The app requests the Groups scope for one server-side role check. It does not request Drive access, user-email scope, or file-content uploads.
- Script Properties keep the two configured group addresses inside Apps Script. The server returns only the role label and does not return the user's email or full group list.
- The deployment access setting controls who can open this test; the group check separately distinguishes SLT, teachers, and other signed-in users.
- This test does not pass the role to an external static site. It checks whether GLOW permits the required scope first. Group lookup covers direct memberships; nested group membership is not checked.
- Showing or hiding interface features based on this result is not secure authorization. Users can alter client-side code in a static site.
- For ongoing school use, keep ownership with a school-managed account and have a second maintainer. Do not rely on a personal account remaining active after you leave.
