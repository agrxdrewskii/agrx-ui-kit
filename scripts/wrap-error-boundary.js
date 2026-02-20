// scripts/wrap-error-boundary.js
// Wraps all non-tab app routes with <TabErrorBoundary>

const fs = require('fs');
const path = require('path');

const files = [
  'api-settings', 'community', 'competitions', 'copy-trading', 'curated-portfolios',
  'demo', 'events', 'futures', 'gamification', 'leader-profile', 'league-detail',
  'learn-module', 'learn', 'login', 'market-data', 'notification-settings',
  'notifications', 'onboarding', 'options', 'portfolio-detail', 'referral',
  'register-confirm-password', 'register-email', 'register-password', 'register-terms',
  'research', 'responsible-trading', 'settings', 'share-card', 'strategy-builder',
  'strategy-templates', 'trade-execute', 'trading-ladder',
].map((f) => ({ name: f, filePath: path.join('/home/user/app/app', f + '.tsx') }));

let count = 0;

for (const { name, filePath } of files) {
  let content = fs.readFileSync(filePath, 'utf8');

  if (content.includes('<TabErrorBoundary')) {
    console.log('SKIP (already wrapped):', name);
    continue;
  }

  const tabName = name
    .split('-')
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(' ');

  const lines = content.split('\n');

  // Find the LAST 'return (' in the file (the component return)
  let returnLineIdx = -1;
  for (let i = lines.length - 1; i >= 0; i--) {
    if (lines[i].trim() === 'return (') {
      returnLineIdx = i;
      break;
    }
  }

  if (returnLineIdx === -1) {
    console.log('SKIP (no return):', name);
    continue;
  }

  const returnIndent = lines[returnLineIdx].match(/^(\s*)/)[1];

  // Find closing: a line whose trimmed content is ');' at the return indent level
  // Accept '  );' or '  ) ;' or '  ) ; ' etc.
  let closingLineIdx = -1;
  for (let i = returnLineIdx + 1; i < lines.length; i++) {
    const trimmed = lines[i].replace(/\s/g, '');
    const indentOnly = lines[i].match(/^(\s*)/)[1];
    if (trimmed === ');' && indentOnly === returnIndent) {
      closingLineIdx = i;
      break;
    }
  }

  if (closingLineIdx === -1) {
    console.log('SKIP (no closing):', name);
    continue;
  }

  const innerLines = lines.slice(returnLineIdx + 1, closingLineIdx);
  const indentedInner = innerLines.map((l) => '  ' + l);

  const newLines = [
    ...lines.slice(0, returnLineIdx + 1),
    returnIndent + '  <TabErrorBoundary tabName="' + tabName + '">',
    ...indentedInner,
    returnIndent + '  </TabErrorBoundary>',
    ...lines.slice(closingLineIdx),
  ];

  fs.writeFileSync(filePath, newLines.join('\n'));
  count++;
  console.log('WRAPPED:', name);
}
console.log('\nDone:', count, 'files wrapped.');
