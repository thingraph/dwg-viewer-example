/**
 * Pre-deploy release gate for dwg-viewer-example (dwg.thingraph.site).
 * Audits all public files for secrets, passwords, private/internal info,
 * forbidden files, and broken local href/src references.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

const FORBIDDEN_FILES = [
  /(?:^|\/)\.env/i,
  /(?:^|\/)ThinGraph\.txt$/i,
  /\.(?:pem|key|p12|pfx|map)$/i,
  /(?:^|\/)(?:id_rsa|id_ed25519|credentials\.json|service-account[^/]*\.json|\.npmrc|\.vsce|\.ovsx)$/i,
];

const SECRET_AND_PRIVATE_RULES = [
  { name: 'Private key block', re: /-----BEGIN [A-Z0-9 ]*PRIVATE KEY-----/ },
  { name: 'GitHub token', re: /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{20,}\b/ },
  { name: 'GitHub fine-grained PAT', re: /\bgithub_pat_[A-Za-z0-9_]{20,}\b/ },
  { name: 'npm token', re: /\bnpm_[A-Za-z0-9]{20,}\b/ },
  { name: 'Google API key', re: /\bAIzaSy[0-9A-Za-z_-]{33}\b/ },
  { name: 'Google OAuth client secret', re: /\bGOCSPX-[A-Za-z0-9_-]{12,}\b/ },
  { name: 'Google OAuth auth code', re: /[?&]code=4\/[0-9A-Za-z_-]{15,}/ },
  { name: 'AWS access key', re: /\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/ },
  { name: 'Hardcoded Bearer JWT', re: /Bearer\s+eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/ },
  { name: 'Hardcoded secret/password', re: /\b(?:db_password|admin_password|smtp_password|secret_key|private_key|client_secret|VSCE_PAT|OVSX_PAT|NPM_TOKEN)\s*[:=]\s*['"][^'"]{6,}['"]/i },
  { name: 'Internal Aliyun Codeup URL', re: /codeup\.aliyun\.com|rdc\.aliyuncs\.com/i },
  { name: 'Private LAN URL', re: /https?:\/\/(?:192\.168\.\d+\.\d+|10\.\d+\.\d+\.\d+|172\.(?:1[6-9]|2\d|3[01])\.\d+\.\d+)/ },
  { name: 'Local developer filesystem path', re: /(?:[A-Za-z]:\\(?:Users|code)\\|file:\/\/\/[A-Za-z]:\/|ThinGraph\.txt)/i },
];

const TEXT_EXT = /\.(?:html|css|js|mjs|json|xml|txt|md|svg)$/i;
const errors = [];
let scanned = 0;

function walk(dir, base = '') {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules' || entry.name === 'scripts' || entry.name === 'libs') continue;
    const rel = base ? `${base}/${entry.name}` : entry.name;
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(abs, rel);
    } else {
      scanned++;
      for (const re of FORBIDDEN_FILES) {
        if (re.test(rel)) errors.push(`Forbidden file: ${rel}`);
      }
      if (TEXT_EXT.test(rel)) {
        const text = fs.readFileSync(abs, 'utf8');
        for (const rule of SECRET_AND_PRIVATE_RULES) {
          if (rule.re.test(text)) errors.push(`[SECRET/PRIVACY GATE] ${rule.name} in ${rel}`);
        }
        if (rel === 'index.html') {
          for (const m of text.matchAll(/(?:href|src|link:\s*)["'](\.\/[^"'#?]+)["']/g)) {
            const target = m[1].replace(/^\.\//, '');
            if (!fs.existsSync(path.join(root, target))) {
              errors.push(`Broken local reference in ${rel}: ${m[1]}`);
            }
          }
        }
      }
    }
  }
}

walk(root);
if (errors.length > 0) {
  console.error('\n[DWG-VIEWER-EXAMPLE RELEASE GATE FAILED]');
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(`[DWG-VIEWER-EXAMPLE RELEASE GATE PASSED] ${scanned} files audited; 0 secret/privacy/link issues.`);
