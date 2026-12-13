#!/usr/bin/env python3
"""Genera la narración de los reels con Piper (voz neuronal libre, sin conexión).

Uso: python3 narrar.py [NN ...]   (sin argumentos: todos los reels de reels-escenas.json)
Salida: png/reels/_voz/<NN>/escena-XX.wav y duraciones.json
Las voces se alternan por reel: posición par → femenina (claude), impar → masculina (ald).
"""
import json, os, re, subprocess, sys, urllib.request

BASE = os.path.dirname(os.path.abspath(__file__))
VOCES_DIR = os.environ.get('PIPER_VOCES', '/home/user/piper-voces')
VOCES = ['es_MX-claude-high', 'es_MX-ald-medium']
HF = 'https://huggingface.co/rhasspy/piper-voices/resolve/main/es/es_MX/{n}/{q}/{v}.{e}'

UNI = 'cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte veintiuno veintidós veintitrés veinticuatro veinticinco veintiséis veintisiete veintiocho veintinueve'.split()
DEC = {30: 'treinta', 40: 'cuarenta', 50: 'cincuenta', 60: 'sesenta', 70: 'setenta', 80: 'ochenta', 90: 'noventa'}
CEN = {100: 'ciento', 200: 'doscientos'}
ORD = {1: 'Primera', 2: 'Segunda', 3: 'Tercera'}


def num(n):
    n = int(n)
    if n < 30:
        return UNI[n]
    if n < 100:
        d, u = divmod(n, 10)
        return DEC[d * 10] + ('' if u == 0 else ' y ' + UNI[u])
    if n == 100:
        return 'cien'
    c, r = divmod(n, 100)
    return CEN[c * 100] + ('' if r == 0 else ' ' + num(r))


def ref_hablada(m):
    pre, libro, cap, v1, v2 = m.group(1), m.group(2), m.group(3), m.group(4), m.group(5)
    libro_h = (ORD[int(pre)] + ' de ' if pre else '') + libro
    if libro.startswith('Salmo'):
        libro_h = libro
    s = f'{libro_h}, capítulo {num(cap)}, versículo{"s" if v2 else ""} {num(v1)}'
    return s + (f' al {num(v2)}' if v2 else '')


def para_voz(t):
    t = t.replace('RVR1960', '')
    t = re.sub(r'(?:\b([123]) )?([A-ZÁÉÍÓÚ][a-záéíóúñ]+) (\d+):(\d+)(?:-(\d+))?', ref_hablada, t)
    t = re.sub(r'^(\d+)\.\s', lambda m: num(m.group(1)).capitalize() + '. ', t)
    t = re.sub(r'\b(\d+)\b', lambda m: num(m.group(1)), t)
    t = t.replace('·', '.').replace('“', '').replace('”', '').replace('"', '').replace('…', ', ')
    t = t.replace('(', '').replace(')', '')
    t = re.sub(r'\s*,\s*,', ',', t)
    t = re.sub(r'\.\s*\.', '.', t)
    t = re.sub(r'^[,\s]+', '', t)
    return re.sub(r'\s+', ' ', t).strip()


def asegurar_voz(v):
    os.makedirs(VOCES_DIR, exist_ok=True)
    n, q = v.split('-')[1], v.split('-')[2]
    for e in ('onnx', 'onnx.json'):
        p = os.path.join(VOCES_DIR, f'{v}.{e}')
        if not os.path.exists(p):
            urllib.request.urlretrieve(HF.format(n=n, q=q, v=v, e=e), p)
    return os.path.join(VOCES_DIR, f'{v}.onnx')


def dur(wav):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', wav]))


def main():
    escenas = json.load(open(os.path.join(BASE, 'reels-escenas.json')))
    orden = sorted(escenas)  # posición del reel → alternancia de voces
    pedidos = sys.argv[1:] or orden
    for num_reel in pedidos:
        voz = VOCES[orden.index(num_reel) % 2]
        modelo = asegurar_voz(voz)
        out = os.path.join(BASE, 'png', 'reels', '_voz', num_reel)
        os.makedirs(out, exist_ok=True)
        durs = []
        for i, e in enumerate(escenas[num_reel]['escenas']):
            texto = para_voz(e.get('voz') or e['texto'])
            wav = os.path.join(out, f'escena-{i:02d}.wav')
            subprocess.run([sys.executable, '-m', 'piper', '-m', modelo, '-f', wav, '--length-scale', '1.0', '--sentence-silence', '0.15'],
                           input=texto.encode(), check=True, capture_output=True)
            durs.append(round(dur(wav), 2))
            print(num_reel, i, f'{durs[-1]}s', texto)
        json.dump({'voz': voz, 'duraciones': durs}, open(os.path.join(out, 'duraciones.json'), 'w'))


if __name__ == '__main__':
    main()
