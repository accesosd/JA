#!/usr/bin/env python3
"""Publica una pieza en @somos.vida.integral.

Uso: python3 publicar.py NN [--dry-run]
  NN = número de la pieza (01, 02, ...), según contenido-semana*.md y diseno/contenido.js.

- Toma el caption del bloque "**Caption:**" de la sección "## NN · ..." del markdown.
- Sube las imágenes (convertidas a JPEG) o el video del reel al repo público
  accesosd/vidaintegral-media y usa URLs fijadas al commit.
- Crea el contenedor (carrusel, imagen o reel), espera a que esté listo y publica.
- El token lo inyecta el proxy del entorno (no hay token en este archivo).
"""
import glob, json, os, re, subprocess, sys, time, urllib.parse, urllib.request
from datetime import datetime, timezone

IG = '17841479783358688'
API = 'https://graph.facebook.com/v21.0'
BASE = os.path.dirname(os.path.abspath(__file__))
PNG = os.path.join(BASE, 'diseno', 'png')
MEDIA_REPO = '/home/user/vidaintegral-media'
RAW = 'https://raw.githubusercontent.com/accesosd/vidaintegral-media'
PROHIBIDO = re.compile(r'adventist|iglesia', re.I)


def api(method, path, **params):
    data = urllib.parse.urlencode(params).encode() if method == 'POST' else None
    url = f'{API}/{path}' + ('' if method == 'POST' else '?' + urllib.parse.urlencode(params))
    req = urllib.request.Request(url, data=data, method=method)
    try:
        with urllib.request.urlopen(req, timeout=120) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        raise SystemExit(f'Error API {e.code}: {e.read().decode()}')


def caption(num):
    textos = ''.join(open(f).read() for f in sorted(glob.glob(os.path.join(BASE, 'contenido-semana*.md'))))
    sec = re.search(rf'^## {num} · .*?(?=^## |\Z)', textos, re.S | re.M)
    if not sec:
        raise SystemExit(f'No encuentro la sección ## {num} en contenido-semana*.md')
    cap = re.search(r'\*\*Caption:\*\*\n```\n(.*?)\n```', sec.group(0), re.S).group(1)
    if PROHIBIDO.search(cap):
        raise SystemExit('El caption menciona "adventista" o "iglesia": corrígelo antes de publicar.')
    return cap


def archivos(num):
    carpeta = [d for d in glob.glob(os.path.join(PNG, f'{num}-*')) if os.path.isdir(d)]
    reel = glob.glob(os.path.join(PNG, 'reels', f'{num}-*.mp4'))
    if reel:
        portada = glob.glob(os.path.join(PNG, 'portadas-reels', f'{num}-*.png'))
        return 'REEL', reel[0], portada[0] if portada else None
    if carpeta:
        imgs = sorted(glob.glob(os.path.join(carpeta[0], '*.png')))
        return ('CAROUSEL' if len(imgs) > 1 else 'IMAGE'), imgs, None
    raise SystemExit(f'No encuentro archivos para la pieza {num}')


def subir(num, rutas):
    """Copia al repo de medios (PNG→JPEG), hace push y devuelve las URLs fijadas al commit."""
    if not os.path.isdir(os.path.join(MEDIA_REPO, '.git')):
        subprocess.run(['git', 'clone', '--depth', '1', 'https://github.com/accesosd/vidaintegral-media', MEDIA_REPO], check=True)
    subprocess.run(['git', '-C', MEDIA_REPO, 'pull', '-q', '--ff-only', 'origin', 'main'], check=False)
    destino = os.path.join(MEDIA_REPO, '2027', num)
    os.makedirs(destino, exist_ok=True)
    rel = []
    for i, r in enumerate(rutas):
        if r.endswith('.png'):
            out = os.path.join(destino, f'{i + 1:02d}.jpg')
            subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', r, '-q:v', '2', out], check=True)
        else:
            out = os.path.join(destino, os.path.basename(r))
            subprocess.run(['cp', r, out], check=True)
        rel.append(os.path.relpath(out, MEDIA_REPO))
    subprocess.run(['git', '-C', MEDIA_REPO, 'add', '-A'], check=True)
    if subprocess.run(['git', '-C', MEDIA_REPO, 'diff', '--cached', '--quiet']).returncode:
        subprocess.run(['git', '-C', MEDIA_REPO, 'commit', '-qm', f'Media pieza {num}'], check=True)
        subprocess.run(['git', '-C', MEDIA_REPO, '-c', 'push.negotiate=true', 'push', '-q', 'origin', 'main'], check=False)
    sha = subprocess.check_output(['git', '-C', MEDIA_REPO, 'rev-parse', 'HEAD'], text=True).strip()
    remoto = subprocess.check_output(['git', '-C', MEDIA_REPO, 'ls-remote', 'origin', 'refs/heads/main'], text=True).split()[0]
    if remoto != sha:
        raise SystemExit('El push al repo de medios no llegó a GitHub.')
    return [f'{RAW}/{sha}/{p}' for p in rel]


def esperar(cid, minutos=10):
    for _ in range(minutos * 12):
        st = api('GET', cid, fields='status_code,status')
        if st.get('status_code') == 'FINISHED':
            return
        if st.get('status_code') in ('ERROR', 'EXPIRED'):
            raise SystemExit(f'Contenedor con error: {st}')
        time.sleep(5)
    raise SystemExit('El contenedor no terminó a tiempo.')


def main():
    num = sys.argv[1].zfill(2)
    dry = '--dry-run' in sys.argv
    cap = caption(num)
    tipo, rutas, portada = archivos(num)
    print(f'Pieza {num}: {tipo}')
    if dry:
        print(cap[:200], '...'); print(rutas, portada); return
    if tipo == 'REEL':
        urls = subir(num, [rutas] + ([portada] if portada else []))
        params = dict(media_type='REELS', video_url=urls[0], caption=cap, share_to_feed='true')
        if portada:
            params['cover_url'] = urls[1]
        cid = api('POST', f'{IG}/media', **params)['id']
        esperar(cid, 15)
    elif tipo == 'IMAGE':
        url = subir(num, rutas)[0]
        cid = api('POST', f'{IG}/media', image_url=url, caption=cap)['id']
        esperar(cid)
    else:
        urls = subir(num, rutas)[:10]
        hijos = []
        for u in urls:
            h = api('POST', f'{IG}/media', image_url=u, is_carousel_item='true')['id']
            esperar(h)
            hijos.append(h)
        cid = api('POST', f'{IG}/media', media_type='CAROUSEL', children=','.join(hijos), caption=cap)['id']
        esperar(cid)
    mid = api('POST', f'{IG}/media_publish', creation_id=cid)['id']
    info = api('GET', mid, fields='permalink,timestamp')
    print('Publicado:', info['permalink'])
    fila = f"| {datetime.now(timezone.utc):%Y-%m-%d %H:%M} | {num} | {tipo} | {info['permalink']} |\n"
    with open(os.path.join(BASE, 'api-estado.md'), 'a') as f:
        f.write(fila)


if __name__ == '__main__':
    main()
