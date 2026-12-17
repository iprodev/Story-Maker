import pathlib, base64, json, urllib.request, ssl, os
from blake3 import blake3
# manual fallback when the GitHub deploy is not set up: python3 tools/deploy_upload.py (needs a Pages upload token in .jwt)
jwt=pathlib.Path('.jwt').read_text().strip(); SITE=pathlib.Path('site')
CT={'.html':'text/html','.css':'text/css','.js':'application/javascript','.mjs':'application/javascript','.wasm':'application/wasm','.onnx':'application/octet-stream','.bin':'application/octet-stream','.mp4':'video/mp4','.txt':'text/plain','.xml':'application/xml','.jpeg':'image/jpeg','.woff2':'font/woff2','.png':'image/png','.webmanifest':'application/manifest+json','.json':'application/json','.jpg':'image/jpeg','.mp3':'audio/mpeg'}
API='https://api.cloudflare.com/client/v4'; ca=os.path.expanduser('~/.ccr/ca-bundle.crt'); ctx=ssl.create_default_context(cafile=ca) if os.path.exists(ca) else None
def call(path,body):
    req=urllib.request.Request(API+path,data=json.dumps(body).encode(),method='POST',headers={'Authorization':'Bearer '+jwt,'Content-Type':'application/json'})
    with urllib.request.urlopen(req,context=ctx,timeout=90) as r: return json.loads(r.read())
files=[];manifest={}
for p in sorted(SITE.rglob('*')):
    if not p.is_file() or p.name=='_headers': continue
    b64=base64.b64encode(p.read_bytes()).decode(); key=blake3((b64+p.suffix[1:]).encode()).hexdigest()[:32]
    manifest['/'+str(p.relative_to(SITE))]=key; files.append({'key':key,'value':b64,'metadata':{'contentType':CT.get(p.suffix,'application/octet-stream')},'base64':True})
need=set(call('/pages/assets/check-missing',{'hashes':[f['key'] for f in files]})['result'])
todo=[f for f in files if f['key'] in need]; print('upload',len(todo),'of',len(files))
batch=[];size=0
for f in todo+[None]:
    if f is None or (batch and size+len(f['value'])>12_000_000):
        if batch: print('upload',len(batch),round(size/1e6,1),'MB',call('/pages/assets/upload',batch)['success'])
        batch=[];size=0
        if f is None: break
    batch.append(f);size+=len(f['value'])
print(call('/pages/assets/upsert-hashes',{'hashes':[f['key'] for f in files]})['success'])
print('missing after',len(call('/pages/assets/check-missing',{'hashes':[f['key'] for f in files]})['result']))
print(json.dumps(manifest))
