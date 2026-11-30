const versionDimensions = new Set([
  'go.language', 'go.toolchain', 'node.runtime', 'powershell.runtime',
  'ci.runner', 'express.version', 'fastify.version', 'git.client', 'python.runtime', 'sqlite.engine',
  'android.compile-sdk', 'android.device-api', 'android.kotlin', 'android.min-sdk', 'android.target-sdk',
  'android.display-smallest-width-dp',
  'compose.resolved', 'jetpack.version',
  'java.release-target',
  'web.chrome', 'web.edge', 'web.firefox', 'web.safari',
]);

function readVersion(input, dimension) {
  if (typeof input !== 'string' && !Number.isFinite(input)) return null;
  let text = String(input).trim();
  if (dimension === 'java.release-target') {
    text = text.replace(/^1\.([1-8])$/, '$1');
    if (!/^[1-9]\d*$/.test(text)) return null;
  }
  if (dimension.startsWith('go.')) {
    text = text.replace(/^go/, '').replace(/(\d)(rc|beta)(\d+)$/, '$1-$2.$3');
  }
  if (dimension === 'git.client') {
    text = text.replace(/^git version\s+/, '').replace(/^(\d+\.\d+\.\d+)\.windows\.\d+$/, '$1');
  }
  const match = /^v?(\d+(?:\.\d+){0,3})(?:-([\da-zA-Z-]+(?:\.[\da-zA-Z-]+)*))?(?:\+[\da-zA-Z-]+(?:\.[\da-zA-Z-]+)*)?$/.exec(text);
  if (!match) return null;
  const numbers = match[1].split('.').map(Number);
  if (!numbers.every(Number.isSafeInteger) || (numbers.length === 4 && dimension !== 'powershell.runtime')) return null;
  const prerelease = match[2]?.split('.') ?? [];
  if (prerelease.some((label) => /^\d+$/.test(label) && !Number.isSafeInteger(Number(label)))) return null;
  return { numbers, prerelease };
}

function compareCore(a, b) {
  for (let i = 0; i < 4; i++) {
    const comparison = Math.sign((a.numbers[i] ?? 0) - (b.numbers[i] ?? 0));
    if (comparison) return comparison;
  }
  return 0;
}

function compareVersions(a, b) {
  const core = compareCore(a, b);
  if (core) return core;
  if (!a.prerelease.length || !b.prerelease.length) {
    return Math.sign(Number(!a.prerelease.length) - Number(!b.prerelease.length));
  }
  for (let i = 0; i < Math.min(a.prerelease.length, b.prerelease.length); i++) {
    const left = a.prerelease[i];
    const right = b.prerelease[i];
    if (left === right) continue;
    const leftNumeric = /^\d+$/.test(left);
    const rightNumeric = /^\d+$/.test(right);
    if (leftNumeric && rightNumeric) {
      const comparison = Math.sign(Number(left) - Number(right));
      if (comparison) return comparison;
    } else if (leftNumeric !== rightNumeric) {
      return leftNumeric ? -1 : 1;
    } else {
      return left < right ? -1 : 1;
    }
  }
  return Math.sign(a.prerelease.length - b.prerelease.length);
}

function compareBounds(a, b, side) {
  if (!a || !b) return (Number(!b) - Number(!a)) * (side === 'lower' ? 1 : -1);
  return compareVersions(a.version, b.version) ||
    (Number(b.inclusive) - Number(a.inclusive)) * (side === 'lower' ? 1 : -1);
}

function disjoint(upper, lower) {
  if (!upper || !lower) return false;
  const comparison = compareVersions(upper.version, lower.version);
  return comparison < 0 || (comparison === 0 && (!upper.inclusive || !lower.inclusive));
}

function readRange(text, dimension) {
  if (typeof text !== 'string' || !text.trim()) return null;
  const range = { lower: null, upper: null };
  for (const part of text.trim().split(/\s+/)) {
    const [, operator = '=', input] = /^(<=|>=|<|>|=)?(.+)$/.exec(part);
    const version = readVersion(input, dimension);
    if (!version) return null;
    const bound = { version, inclusive: operator.includes('=') };
    if (operator.includes('>') || operator === '=') {
      if (compareBounds(bound, range.lower, 'lower') > 0) range.lower = bound;
    }
    if (operator.includes('<') || operator === '=') {
      if (compareBounds(bound, range.upper, 'upper') < 0) range.upper = bound;
    }
  }
  return disjoint(range.upper, range.lower) ? null : range;
}

export function compareRange(dimension, value, expected) {
  if (!versionDimensions.has(dimension)) return { state: 'unknown', reason: 'no_comparator' };
  const requirement = readRange(expected, dimension);
  if (!requirement) throw new Error(`Invalid range for ${dimension}: ${expected}`);
  let target;
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    target = readRange(value.range, dimension);
  } else {
    const version = readVersion(value, dimension);
    if (version) {
      const bound = { version, inclusive: true };
      target = { lower: bound, upper: bound };
    }
  }
  if (!target) return { state: 'unknown', reason: 'invalid_version' };
  if (disjoint(target.upper, requirement.lower) || disjoint(requirement.upper, target.lower)) {
    return { state: 'mismatch' };
  }
  const [lower, upper] = [target.lower?.version, target.upper?.version];
  const unlistedPreview = [lower, upper].some((version) => version?.prerelease.length &&
    ![requirement.lower, requirement.upper].some((bound) => bound?.version.prerelease.length &&
      compareCore(version, bound.version) === 0));
  if (unlistedPreview) {
    if (lower?.prerelease.length && upper?.prerelease.length && compareCore(lower, upper) === 0) {
      return { state: 'mismatch' };
    }
    return { state: 'unknown', reason: 'range_overlap' };
  }
  if (compareBounds(target.lower, requirement.lower, 'lower') >= 0 &&
      compareBounds(target.upper, requirement.upper, 'upper') <= 0) {
    return { state: 'match' };
  }
  return { state: 'unknown', reason: 'range_overlap' };
}
