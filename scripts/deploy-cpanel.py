#!/usr/bin/env python3
"""Deploy dist/ to the live folder on the cPanel host, through the host's MCP server.

Uploads only files whose content changed (compared by SHA-256 with what is on the server),
assets first and pages last, so a live page never points at a file that is not there yet.
Nothing on the server is deleted unless --prune is given (and even then, .zip files are kept).

Needs, in the environment (never commit these):
  HOSTING_MCP_URL    e.g. https://premium231.web-hosting.com/mcp
  HOSTING_MCP_TOKEN  the bearer token from the hosting panel
Optional:
  HOSTING_DIR        folder under the home directory (default: public_html/daairah)

Usage:
  npm run build && python3 scripts/deploy-cpanel.py            # dry run: lists what would change
  python3 scripts/deploy-cpanel.py --apply                     # upload
  python3 scripts/deploy-cpanel.py --apply --prune             # upload, then delete stale files
"""
import base64, hashlib, json, os, ssl, sys, urllib.request
from pathlib import Path

URL = os.environ.get('HOSTING_MCP_URL')
TOKEN = os.environ.get('HOSTING_MCP_TOKEN')
REMOTE = os.environ.get('HOSTING_DIR', 'public_html/daairah').strip('/')
DIST = Path(__file__).resolve().parent.parent / 'dist'
TEXT = {'.html', '.css', '.js', '.json', '.xml', '.txt', '.svg', '.htaccess', '.webmanifest', ''}
LAST = {'.html', '.xml', '.txt', '.htaccess', ''}

if not URL or not TOKEN:
    sys.exit('Set HOSTING_MCP_URL and HOSTING_MCP_TOKEN first.')

ctx = ssl.create_default_context(cafile=os.environ.get('SSL_CERT_FILE') or None)
handlers = [urllib.request.HTTPSHandler(context=ctx)]
if os.environ.get('HTTPS_PROXY') or os.environ.get('https_proxy'):
    handlers.insert(0, urllib.request.ProxyHandler({'https': os.environ.get('HTTPS_PROXY') or os.environ.get('https_proxy')}))
opener = urllib.request.build_opener(*handlers)
session = {'id': None, 'n': 0}


def rpc(method, params=None, notify=False):
    body = {'jsonrpc': '2.0', 'method': method}
    if not notify:
        session['n'] += 1
        body['id'] = session['n']
    if params is not None:
        body['params'] = params
    h = {'Authorization': f'Bearer {TOKEN}', 'Content-Type': 'application/json', 'Accept': 'application/json, text/event-stream'}
    if session['id']:
        h['Mcp-Session-Id'] = session['id']
    r = opener.open(urllib.request.Request(URL, data=json.dumps(body).encode(), headers=h, method='POST'), timeout=300)
    session['id'] = r.headers.get('Mcp-Session-Id') or session['id']
    raw = r.read().decode()
    if notify:
        return None
    if raw.lstrip().startswith('{'):
        return json.loads(raw)
    for line in raw.splitlines():
        if line.startswith('data:'):
            d = json.loads(line[5:])
            if 'id' in d:
                return d
    raise RuntimeError('No response from server')


def tool(name, args):
    res = rpc('tools/call', {'name': name, 'arguments': args})['result']
    text = res['content'][0]['text']
    if res.get('isError'):
        raise RuntimeError(f'{name}: {text}')
    # results are wrapped in a short notice; the payload is the JSON object inside
    i, j = text.find('{'), text.rfind('}')
    return json.loads(text[i:j + 1]) if i >= 0 else text


def run(exe, args):
    out = tool('exec_run', {'executable': exe, 'args': args, 'root': 'home', 'max_runtime': '120s'})
    if out.get('exit_code') != 0:
        raise RuntimeError(f'{exe} failed: {out.get("stderr")}')
    return out['stdout']


def local_manifest():
    return {p.relative_to(DIST).as_posix(): hashlib.sha256(p.read_bytes()).hexdigest() for p in DIST.rglob('*') if p.is_file()}


HASH_PY = (
    'import hashlib,json,os,sys\n'
    'b=os.path.expanduser(sys.argv[1]);o={}\n'
    'for d,_,fs in os.walk(b):\n'
    ' for f in fs:\n'
    '  p=os.path.join(d,f);o[os.path.relpath(p,b)]=hashlib.sha256(open(p,"rb").read()).hexdigest()\n'
    'print(json.dumps(o))'
)


def main():
    apply, prune = '--apply' in sys.argv, '--prune' in sys.argv
    if not DIST.is_dir():
        sys.exit('No dist/ folder: run npm run build first.')
    rpc('initialize', {'protocolVersion': '2025-03-26', 'capabilities': {}, 'clientInfo': {'name': 'daairah-deploy', 'version': '1'}})
    rpc('notifications/initialized', notify=True)

    remote = json.loads(run('python3', ['-c', HASH_PY, '~/' + REMOTE]))
    local = local_manifest()
    changed = sorted((p for p in local if remote.get(p) != local[p]), key=lambda p: (Path(p).suffix in LAST or p.endswith('.htaccess'), p))
    stale = sorted(p for p in remote if p not in local and not p.lower().endswith('.zip'))

    print(f'{len(local)} files in dist/, {len(remote)} on the server in ~/{REMOTE}')
    print(f'{len(changed)} to upload' + ('' if changed else ' (the server is up to date)'))
    for p in changed:
        print('  +', p, '(new)' if p not in remote else '')
    if stale:
        print(f'{len(stale)} on the server but not in dist/' + (' (will be deleted)' if prune else ' (kept; --prune deletes them)'))
        for p in stale:
            print('  -', p)
    if not apply:
        print('\nDry run. Add --apply to upload.')
        return

    for p in changed:
        dst = f'{REMOTE}/{p}'
        data = (DIST / p).read_bytes()
        parent = str(Path(dst).parent)
        tool('fs_mkdir', {'root': 'home', 'path': parent}) if Path(p).parent.as_posix() != '.' else None
        suffix = Path(p).suffix if not p.endswith('.htaccess') else '.htaccess'
        if suffix in TEXT:
            try:
                tool('fs_write', {'root': 'home', 'path': dst, 'content': data.decode('utf-8')})
                print('  uploaded', p)
                continue
            except UnicodeDecodeError:
                pass
        # binary: write base64 next to it, decode on the server, then remove the temporary file
        tmp = dst + '.b64upload'
        tool('fs_write', {'root': 'home', 'path': tmp, 'content': base64.b64encode(data).decode()})
        run('python3', ['-c', 'import base64,os,sys;t=os.path.expanduser(sys.argv[1]);d=os.path.expanduser(sys.argv[2]);open(d+".part","wb").write(base64.b64decode(open(t).read()));os.replace(d+".part",d);os.remove(t)', '~/' + tmp, '~/' + dst])
        print('  uploaded', p, '(binary)')

    if prune:
        for p in stale:
            tool('fs_delete', {'root': 'home', 'path': f'{REMOTE}/{p}'})
            print('  deleted', p)

    after = json.loads(run('python3', ['-c', HASH_PY, '~/' + REMOTE]))
    bad = [p for p in local if after.get(p) != local[p]]
    print('Verified: every file on the server matches dist/.' if not bad else f'MISMATCH after upload: {bad}')
    if bad:
        sys.exit(1)


if __name__ == '__main__':
    main()
