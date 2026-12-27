// Collapse space/tab runs to one space, trim line edges.
// preserving blank lines and the absence of a trailing newline.
import { readFileSync } from 'fs';

const text = readFileSync(process.argv[2], 'utf8');
process.stdout.write(text.replace(/[ \t]+/g, ' ').replace(/^ | $/gm, ''));
