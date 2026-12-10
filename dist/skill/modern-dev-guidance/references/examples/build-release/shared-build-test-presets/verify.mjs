import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const directory = mkdtempSync(join(tmpdir(), 'mdg-cmake-presets-'));
function run(program, ...args) {
  const result = spawnSync(program, args, { cwd: directory, encoding: 'utf8' });
  assert.equal(result.status, 0, result.error?.message ?? `${result.stdout}\n${result.stderr}`);
  return result.stdout;
}

try {
  writeFileSync(join(directory, 'CMakeLists.txt'), `cmake_minimum_required(VERSION 3.20)
project(PresetFixture NONE)
if(NOT MODE STREQUAL "contract")
  message(FATAL_ERROR "Missing expected configuration")
endif()
add_custom_target(output ALL COMMAND "\${CMAKE_COMMAND}" -E copy_if_different
  "\${CMAKE_SOURCE_DIR}/expected.txt" "\${CMAKE_BINARY_DIR}/result.txt")
enable_testing()
add_test(NAME output_matches COMMAND "\${CMAKE_COMMAND}" -E compare_files
  "\${CMAKE_SOURCE_DIR}/expected.txt" "\${CMAKE_BINARY_DIR}/result.txt")
`);
  writeFileSync(join(directory, 'expected.txt'), 'preserved output\n');
  writeFileSync(join(directory, 'CMakePresets.json'), JSON.stringify({ version: 2,
    configurePresets: [{ name: 'demo', generator: 'Ninja', binaryDir: '\${sourceDir}/preset-build', cacheVariables: { MODE: 'contract' } }],
    buildPresets: [{ name: 'demo', configurePreset: 'demo' }],
    testPresets: [{ name: 'demo', configurePreset: 'demo' }],
  }));
  run('cmake', '-S', '.', '-B', 'explicit-build', '-G', 'Ninja', '-DMODE=contract');
  run('cmake', '--build', 'explicit-build');
  assert.match(run('ctest', '--test-dir', 'explicit-build'), /100% tests passed/);
  run('cmake', '--preset', 'demo');
  run('cmake', '--build', '--preset', 'demo');
  assert.match(run('ctest', '--preset', 'demo'), /100% tests passed/);
  assert.deepEqual(readFileSync(join(directory, 'explicit-build/result.txt')), readFileSync(join(directory, 'preset-build/result.txt')));
  console.log(run('cmake', '--version').split(/\r?\n/)[0]);
  console.log('PASS explicit and preset paths each passed CTest and produced identical output');
} finally {
  rmSync(directory, { recursive: true, force: true });
}
