import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, mkdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const { values } = parseArgs({
  options: { 'sdk-root': { type: 'string' }, javac: { type: 'string' } },
});
const compiler = values.javac ?? (process.env.JAVA_HOME
  ? join(process.env.JAVA_HOME, 'bin', process.platform === 'win32' ? 'javac.exe' : 'javac')
  : 'javac');
const sdk = values['sdk-root'] ?? process.env.ANDROID_HOME ?? process.env.ANDROID_SDK_ROOT;
const sources = ['LegacyPickerProbe.java', 'PickerProbe.java']
  .map(name => fileURLToPath(new URL(name, import.meta.url)));
assert(sdk, 'Pass --sdk-root or set ANDROID_HOME to an Android SDK with platforms 36.1 and 37.0.');
for (const file of sources) assert(existsSync(file), `Fixture source is missing: ${file}`);

const outputRoot = mkdtempSync(join(tmpdir(), 'mdg-android-'));
const steps = [
  { name: 'api37-guarded-picker', platform: '37.0', sources, expectedExit: 0 },
  { name: 'api36-legacy-picker', platform: '36.1', sources: sources.slice(0, 1), expectedExit: 0 },
  { name: 'api36-modern-symbol', platform: '36.1', sources, expectedExit: 1 },
];

function runCompiler(args) {
  const result = spawnSync(compiler, args, {
    encoding: 'utf8', timeout: 30_000, windowsHide: true,
  });
  if (result.error) throw result.error;
  return result;
}

try {
  const version = runCompiler(['-version']);
  assert.equal(version.status, 0, version.stderr || 'Could not read javac version');
  const results = steps.map(step => {
    const jar = join(sdk, 'platforms', `android-${step.platform}`, 'android.jar');
    assert(existsSync(jar), `Install Android SDK Platform ${step.platform}: ${jar}`);
    const output = join(outputRoot, step.name);
    mkdirSync(output);
    const result = runCompiler([
      '-J-Duser.language=en', '-J-Duser.country=US', '--release', '17',
      '-classpath', jar, '-d', output, ...step.sources,
    ]);
    assert.equal(result.status, step.expectedExit, `${step.name}: ${result.stderr}`);
    if (step.expectedExit === 0) {
      for (const file of step.sources) {
        const className = `${basename(file, '.java')}.class`;
        assert(existsSync(join(output, className)), `Expected ${className} from ${step.name}`);
      }
    } else {
      assert.match(result.stderr, /cannot find symbol[\s\S]*class ContactsPickerSessionContract/);
    }
    return { name: step.name, platform: step.platform, exit: result.status };
  });
  console.log(JSON.stringify({
    javac: (version.stdout || version.stderr).trim(),
    release: 17, environment: `${process.platform}/${process.arch}`,
    evidence_kind: 'compile', results,
  }, null, 2));
} finally {
  rmSync(outputRoot, { recursive: true, force: true });
}
