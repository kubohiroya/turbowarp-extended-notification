// What only this extension needs. `turbowarp-extension-tools repo check` runs first and checks
// what the whole family shares.
import {readFile} from 'node:fs/promises';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';

interface PackageMetadata {
  homepage?: string;
  scripts?: Record<string, string>;
}

interface RepoPolicy {
  homepage: string;
  extension: {
    bundle: string;
  };
}

interface PackResult {
  files: {path: string}[];
}

const execFileAsync = promisify(execFile);
const errors: string[] = [];

const packageMetadata = JSON.parse(await readFile('package.json', 'utf8')) as PackageMetadata;
const policy = JSON.parse(await readFile('repo-policy.json', 'utf8')) as RepoPolicy;
const readme = await readFile('README.md', 'utf8');
const viteConfig = await readFile('vite.config.ts', 'utf8');
const bundle = await readFile(policy.extension.bundle, 'utf8');

checkPolicy();
checkPackageMetadata();
checkReadme();
checkBundleMetadata();
await checkPackContents();

if (errors.length > 0) {
  throw new Error(`Repository policy check failed:\n- ${errors.join('\n- ')}`);
}

process.stdout.write('Repository policy is aligned.\n');

function checkPolicy() {
  if (policy.homepage !== 'pages') errors.push('repo-policy.json homepage must record Pages as the user entrypoint');
}

function checkPackageMetadata() {
  if (packageMetadata.homepage !== 'https://kubohiroya.github.io/turbowarp-extended-notification/') {
    errors.push('package.json homepage must point to the Pages user guide');
  }
  if (/\bnpm run\b/u.test(packageMetadata.scripts?.prepublishOnly ?? '')) {
    errors.push('package.json prepublishOnly must use pnpm run');
  }
}

function checkReadme() {
  if (!readme.includes('Node.js 24') || !readme.includes('pnpm install --frozen-lockfile')) {
    errors.push('README.md must document the Node/pnpm baseline');
  }
  if (!readme.includes('SPDX-License-Identifier: MPL-2.0')) {
    errors.push('README.md License section must include the SPDX identifier');
  }
}

function checkBundleMetadata() {
  if (!viteConfig.includes("license: extensionConfig.license")) {
    errors.push('vite.config.ts must use extensionConfig license metadata');
  }
  for (const line of [
    '// Name: Extended Notification',
    '// ID: kubohiroyaextendednotification',
    '// License: MPL-2.0'
  ]) {
    if (!bundle.includes(line)) errors.push(`dist/extended-notification.js must include ${line}`);
  }
}

async function checkPackContents() {
  const {stdout} = await execFileAsync('npm', ['pack', '--dry-run', '--ignore-scripts', '--json']);
  const [pack] = JSON.parse(stdout) as PackResult[];
  if (!pack) {
    errors.push('npm pack must report a package');
    return;
  }
  const files = new Set(pack.files.map((file) => file.path));
  for (const file of ['dist/extension-manifest.json', 'dist/extension-package.json']) {
    if (!files.has(file)) errors.push(`npm pack must include ${file}`);
  }
}
