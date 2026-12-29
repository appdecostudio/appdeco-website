// Checks public/apps.json, which is served at https://appdeco.ca/apps.json. Whatever reads it skips an entry it can't
// read without saying so, so a mistake has to be caught here.
//
// Usage: node scripts/check-apps-json.mjs
import { readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const publicDir = fileURLToPath(new URL('../public/', import.meta.url));
const iconPattern = /^https:\/\/appdeco\.ca\/(images\/apps\/[A-Za-z0-9._-]+)$/;

function findProblems() {
  let data;
  try {
    data = JSON.parse(readFileSync(`${publicDir}apps.json`, 'utf8'));
  } catch (error) {
    return [`can't be read as JSON: ${error.message}`];
  }

  if (!Array.isArray(data?.apps) || data.apps.length === 0) {
    return ['lists no apps'];
  }

  const problems = [];
  const seenIDs = new Set();

  data.apps.forEach((app, index) => {
    const label = `apps[${index}] (${app?.name || app?.id || 'unnamed'})`;

    for (const field of ['id', 'name', 'subtitle', 'iconURL']) {
      if (typeof app?.[field] !== 'string' || app[field].trim() === '') {
        problems.push(`${label} has no ${field}`);
      }
    }

    if (!Number.isInteger(app?.appStoreID)) {
      problems.push(`${label}: appStoreID isn't a whole number`);
    }

    if (app?.id) {
      if (seenIDs.has(app.id)) problems.push(`${label}: another entry has the id ${app.id}`);
      seenIDs.add(app.id);
    }

    if (app?.iconURL) {
      const path = iconPattern.exec(app.iconURL)?.[1];
      if (!path) {
        problems.push(`${label}: iconURL isn't https://appdeco.ca/images/apps/<file>`);
      } else if (!statSync(publicDir + path, { throwIfNoEntry: false })?.isFile()) {
        problems.push(`${label}: public/${path} doesn't exist`);
      }
    }
  });

  return problems;
}

const problems = findProblems();
for (const problem of problems) console.error(`public/apps.json: ${problem}`);
if (problems.length > 0) process.exit(1);
console.log('public/apps.json is fine');
