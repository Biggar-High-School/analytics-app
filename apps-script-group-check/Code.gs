const ROUTES = ['overview', 'folder', 'preview', 'role'];
const PAGES_RETURN_URL = 'https://biggar-high-school.github.io/folder-picker-test/';
const PAGES_ORIGIN = 'https://biggar-high-school.github.io';

function doGet(e) {
  const requestedBridge = Boolean(e && e.parameter && e.parameter.bridge === '1');
  const candidateState = e && e.parameter && typeof e.parameter.state === 'string'
    ? e.parameter.state
    : '';
  const bridgeState = /^[a-f0-9]{36}$/i.test(candidateState) ? candidateState : '';
  const bridgeMode = requestedBridge && Boolean(bridgeState);
  const embeddedMode = bridgeMode && Boolean(e && e.parameter && e.parameter.embedded === '1');
  let requestedPage = 'overview';
  if (bridgeMode) {
    requestedPage = 'role';
  } else if (e && e.parameter && e.parameter.page) {
    requestedPage = String(e.parameter.page);
  } else if (e && e.parameter && e.parameter.standalone === '1') {
    requestedPage = 'folder';
  }
  const template = HtmlService.createTemplateFromFile('Index');
  template.initialPage = ROUTES.includes(requestedPage) ? requestedPage : 'overview';
  template.webAppUrl = ScriptApp.getService().getUrl() || '';
  template.bridgeMode = bridgeMode;
  template.embeddedMode = embeddedMode;
  template.bridgeState = bridgeState;
  template.pagesReturnUrl = PAGES_RETURN_URL;
  template.pagesOrigin = PAGES_ORIGIN;

  const output = template
    .evaluate()
    .setTitle('Apps Script local folder and group test')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');

  if (embeddedMode) {
    // Only the read-only role bridge can be framed. Its client sends results
    // to the fixed Pages origin, and hides all role details inside the frame.
    output.setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
  }
  return output;
}

function checkConfiguredRole() {
  const properties = PropertiesService.getScriptProperties();
  const sltGroup = normalizeGroupEmail_(properties.getProperty('SLT_GROUP_EMAIL'));
  const teacherGroup = normalizeGroupEmail_(properties.getProperty('TEACHER_GROUP_EMAIL'));

  if (!sltGroup && !teacherGroup) {
    throw new Error('Configure at least one group address in Script Properties.');
  }

  const userGroups = new Set(
    GroupsApp.getGroups().map(function (group) {
      return group.getEmail().trim().toLowerCase();
    })
  );

  if (sltGroup && userGroups.has(sltGroup)) {
    return { role: 'slt' };
  }
  if (teacherGroup && userGroups.has(teacherGroup)) {
    return { role: 'teacher' };
  }
  return { role: 'none' };
}

function normalizeGroupEmail_(value) {
  return typeof value === 'string' && value.trim()
    ? value.trim().toLowerCase()
    : '';
}
