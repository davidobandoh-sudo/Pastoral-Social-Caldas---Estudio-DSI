# -*- coding: utf-8 -*-
"""Arma la app a partir de la carpeta «fuente» y deja lista la página publicada.

Qué hace, en orden:
  1. Une el diseño (style.css), los contenidos (d1.js … d19.js) y la lógica (app.js) en un solo index.html.
  2. Sube un poco el número de versión, para que los celulares que ya tienen la app se actualicen solos.
  3. Escribe version.json con la nota que tú le pongas (es lo que ve la gente en «Novedades»).
  4. Pone en sw.js todas las imágenes de la carpeta img, para que funcionen sin internet.

Uso:  python fuente/publicar.py "Qué cambió en esta versión"
      (o doble clic en CONSTRUIR.bat, que te pregunta la nota)
"""
import json, os, re, sys

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(AQUI)
leer = lambda p: open(p, encoding='utf8').read()

def escribir(p, t):
    with open(p, 'w', encoding='utf8', newline='\n') as f:
        f.write(t)

# El orden importa: d5.js va al final porque usa datos de los anteriores.
CONTENIDOS = ['d1.js','d2.js','d3.js','d4.js','d6.js','d7.js','d8.js','d9.js','d10.js','d11.js','d12.js',
              'd13.js','d14.js','d15.js','d16.js','d17.js','d18.js','d19.js','d20.js','d21.js','d22.js','d5.js']

def subir_version(app):
    m = re.search(r"const VER='(\d+)\.(\d+)'", app)
    if not m:
        sys.exit("No encontré la línea  const VER='x.y'  en app.js")
    nueva = f"{m.group(1)}.{int(m.group(2)) + 1}"
    return app.replace(m.group(0), f"const VER='{nueva}'", 1), nueva

def fuentes_css():
    ff = '@font-face{font-family:"DM Serif Display";src:url(fonts/dm.woff2) format("woff2");font-weight:400;font-style:normal;font-display:swap}'
    for w in (400, 600, 700):
        ff += f'@font-face{{font-family:"Source Sans 3";src:url(fonts/sans{w}.woff2) format("woff2");font-weight:{w};font-style:normal;font-display:swap}}'
    for w in (400, 500, 600):
        ff += f'@font-face{{font-family:"Source Serif 4";src:url(fonts/serif{w}.woff2) format("woff2");font-weight:{w};font-style:normal;font-display:swap}}'
    for w in (400, 500):
        ff += f'@font-face{{font-family:"Source Serif 4";src:url(fonts/serif{w}-i.woff2) format("woff2");font-weight:{w};font-style:italic;font-display:swap}}'
    ff += '@font-face{font-family:"Cormorant Garamond";src:url(fonts/corm600-i.woff2) format("woff2");font-weight:600;font-style:italic;font-display:swap}@font-face{font-family:"Cormorant Garamond";src:url(fonts/corm600.woff2) format("woff2");font-weight:600;font-style:normal;font-display:swap}'
    return ff

def main():
    nota = sys.argv[1].strip() if len(sys.argv) > 1 else ''
    faltan = [f for f in CONTENIDOS + ['app.js', 'style.css'] if not os.path.exists(os.path.join(AQUI, f))]
    if faltan:
        sys.exit('Faltan archivos en la carpeta fuente: ' + ', '.join(faltan))

    app = leer(os.path.join(AQUI, 'app.js'))
    app, ver = subir_version(app)
    escribir(os.path.join(AQUI, 'app.js'), app)

    datos = ''.join(leer(os.path.join(AQUI, f)) for f in CONTENIDOS)
    css = leer(os.path.join(AQUI, 'style.css'))
    registro = leer(os.path.join(AQUI, 'registro-sin-conexion.html')).strip()
    html = ('<!DOCTYPE html><html lang="es"><head><meta charset="utf-8">'
            '<meta name="viewport" content="width=device-width,initial-scale=1">'
            '<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icon-192.png">'
            '<title>Cáritas Caldas</title>'
            '<script>(function(){var n=new Date(),h=n.getHours()+n.getMinutes()/60,b=h<5?"noche":h<6.75?"alba":h<9?"manana":h<16?"dia":h<18.25?"tarde":h<19.75?"ocaso":"noche";'
            'var i=new Image();i.decoding="async";window.__PA={ok:false,img:i};i.onload=i.onerror=function(){window.__PA.ok=true;window.__PA.cb&&window.__PA.cb()};i.src="img/pa-"+b+".webp"})()</script>'
            f'<style>{fuentes_css()}{css}</style></head><body><main id="app"></main>'
            '<nav class="nav" id="nav" aria-label="Principal"></nav>'
            f'<script>{datos}</script><script>{app}</script>{registro}</body></html>')
    escribir(os.path.join(RAIZ, 'index.html'), html)

    pv = os.path.join(RAIZ, 'version.json')
    j = json.load(open(pv, encoding='utf8')) if os.path.exists(pv) else {}
    j['version'] = ver
    if nota:
        j['notas'] = nota
    escribir(pv, json.dumps(j, ensure_ascii=False))

    sw = os.path.join(RAIZ, 'sw.js')
    if os.path.exists(sw):
        s = leer(sw)
        i = s.index('const A=[') + len('const A=[')
        k = s.index('];', i)
        fijos = [x for x in re.findall(r'"[^"]*"', s[i:k]) if not x.startswith('"img/')]
        imgs = ['"img/%s"' % f for f in sorted(os.listdir(os.path.join(RAIZ, 'img')))
                if f.lower().endswith(('.webp', '.png', '.jpg', '.jpeg'))]
        escribir(sw, s[:i] + ','.join(fijos + imgs) + s[k:])

    print(f'Listo: versión {ver}. Ahora publícala (commit y push en GitHub Desktop, o PUBLICAR.bat).')

if __name__ == '__main__':
    main()
