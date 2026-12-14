"""Build the standalone Modern Dev Guidance distribution with Python 3.10+."""
from hashlib import sha256
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

ROOT = Path(__file__).resolve().parents[1]
NAME = 'modern-dev-guidance'
SOURCE = ROOT / 'skill' / NAME
OUTPUT = ROOT / 'dist' / 'skill'


def read(path):
    if path.is_symlink() or not path.is_file() or path.resolve() != path:
        raise ValueError(f'Unexpected source: {path}')
    return path.read_bytes().replace(b'\r\n', b'\n')


def documents():
    entries = {'SKILL.md': read(SOURCE / 'SKILL.md'), 'LICENSE': read(ROOT / 'LICENSE')}
    methods = SOURCE / 'metodo'
    if methods.resolve() != methods:
        raise ValueError('Unexpected method folder')
    for path in methods.rglob('*'):
        if path.is_symlink() or path.resolve() != path:
            raise ValueError(f'Unexpected link: {path}')
        if path.is_dir():
            continue
        if path.suffix != '.md' or path.name == 'AGENTS.md' or any(x.startswith('.') for x in path.relative_to(SOURCE).parts):
            raise ValueError(f'Unexpected method file: {path}')
        entries[path.relative_to(SOURCE).as_posix()] = read(path)
    if len(entries) <= 2:
        raise ValueError('Missing method documents')
    return entries


def build():
    entries = documents()
    if OUTPUT.resolve() != OUTPUT:
        raise ValueError('Unexpected output location')
    OUTPUT.mkdir(parents=True, exist_ok=True)
    target = OUTPUT / NAME
    archive = OUTPUT / (NAME + '.zip')
    for path in [target, archive, *target.rglob('*')]:
        if path.is_symlink() or path.resolve() != path:
            raise ValueError(f'Unexpected output link: {path}')
        if path.is_file() and path != archive and path.relative_to(target).as_posix() not in entries:
            raise ValueError(f'Review obsolete file before rebuilding: {path}')
    with TemporaryDirectory(dir=OUTPUT) as tmp:
        bundle = Path(tmp) / archive.name
        with ZipFile(bundle, 'w') as z:
            for name, data in sorted(entries.items()):
                item = ZipInfo(f'{NAME}/{name}', (2026, 12, 13, 0, 0, 0))
                item.create_system = 0
                item.external_attr = 0o100644 << 16
                z.writestr(item, data, compress_type=ZIP_DEFLATED, compresslevel=9)
        with ZipFile(bundle) as z:
            if z.testzip() or any(z.read(f'{NAME}/{k}') != v for k, v in entries.items()):
                raise ValueError('Invalid ZIP')
        for name, data in entries.items():
            dest = target / name
            dest.parent.mkdir(parents=True, exist_ok=True)
            staged = Path(tmp) / name
            staged.parent.mkdir(parents=True, exist_ok=True)
            staged.write_bytes(data)
            staged.replace(dest)
        bundle.replace(archive)
    print(sha256(archive.read_bytes()).hexdigest(), archive)


if __name__ == '__main__':
    build()
