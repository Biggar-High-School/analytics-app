const ROUTES = ['overview', 'folder', 'preview', 'role'];

function doGet(e) {
  const requestedPage = e && e.parameter && e.parameter.page
    ? String(e.parameter.page)
    : e && e.parameter && e.parameter.standalone === '1'
      ? 'folder'
      : 'overview';
  const template = HtmlService.createTemplateFromFile('Index');
  template.initialPage = ROUTES.includes(requestedPage) ? requestedPage : 'overview';
  template.webAppUrl = ScriptApp.getService().getUrl() || '';

  return template
    .evaluate()
    .setTitle('Apps Script local folder and group test')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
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
