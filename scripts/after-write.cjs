const fs = require('node:fs');
const path = require('node:path');

fs.writeFileSync(
  path.join(process.cwd(), 'HOOK_RAN.txt'),
  `Hook executed in ${process.cwd()}\n`,
  'utf8',
);
