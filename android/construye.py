#!/usr/bin/env python3
"""Construye la APK sin Gradle.

  python3 android/construye.py --web CARPETA --android-jar android.jar --salida Enhebra.apk
      [--clave clave.p12 --pass-file clave.txt] [--depurable]

Herramientas: aapt2, dalvik-exchange (o d8), zipalign, apksigner y javac.
En Ubuntu: apt-get install aapt dalvik-exchange zipalign apksigner openjdk-21-jdk-headless
Sin --clave firma con una clave de prueba: esa APK no sirve para actualizar la de los usuarios.
"""
import argparse, glob, hashlib, json, os, re, shutil, subprocess, tempfile, zipfile

VERSION, NOMBRE = 1, '1.0'   # subir VERSION en cada APK que se entregue
A = os.path.dirname(os.path.abspath(__file__))

def corre(*c): subprocess.run([str(x) for x in c], check=True)

def web(origen, destino):
    """Copia lo que carga la web. Si trae version.json, comprueba que coincide."""
    v = os.path.join(origen, 'version.json')
    if os.path.exists(v):
        crudo = open(v, 'rb').read()
        archivos = json.loads(crudo)['files']
    else:
        h = open(os.path.join(origen, 'index.html'), encoding='utf8').read()
        rutas = ['index.html', 'comunidad.json'] + re.findall(r'(?:src|href)="([^":#]+)"', h)
        rutas += ['fonts/' + os.path.basename(f) for f in glob.glob(origen + '/fonts/*.woff2')]
        archivos = {r: hashlib.sha256(open(os.path.join(origen, r), 'rb').read()).hexdigest() for r in sorted(set(rutas))}
        crudo = json.dumps({'files': archivos}, indent=1).encode()
    for r, h in archivos.items():
        b = open(os.path.join(origen, r), 'rb').read()
        assert hashlib.sha256(b).hexdigest() == h, f'{r} no coincide con version.json'
        os.makedirs(os.path.dirname(os.path.join(destino, r)), exist_ok=True)
        open(os.path.join(destino, r), 'wb').write(b)
    open(os.path.join(destino, 'version.json'), 'wb').write(crudo)

p = argparse.ArgumentParser()
p.add_argument('--web', default=os.path.join(A, '..')); p.add_argument('--android-jar', required=True)
p.add_argument('--recursos-jar', help='android.jar para aapt2, si el otro es demasiado nuevo para tu aapt2')
p.add_argument('--salida', required=True); p.add_argument('--clave'); p.add_argument('--pass-file')
p.add_argument('--depurable', action='store_true')
o = p.parse_args()

with tempfile.TemporaryDirectory() as T:
    os.makedirs(T + '/res/drawable-nodpi'); os.makedirs(T + '/clases'); os.makedirs(T + '/assets/web')
    shutil.copytree(A + '/res', T + '/res', dirs_exist_ok=True)
    shutil.copy(os.path.join(o.web, 'icon-512.png'), T + '/res/drawable-nodpi/icono_web.png')
    shutil.copy(A + '/assets/android.js', T + '/assets/')
    web(o.web, T + '/assets/web')
    corre('aapt2', 'compile', '--dir', T + '/res', '-o', T + '/res.zip')
    corre('aapt2', 'link', '-I', o.recursos_jar or o.android_jar, '--manifest', A + '/AndroidManifest.xml', '-A', T + '/assets', '--java', T + '/gen',
          '--min-sdk-version', 26, '--target-sdk-version', 35, '--version-code', VERSION, '--version-name', NOMBRE,
          *(['--debug-mode'] if o.depurable else []), '-o', T + '/base.apk', T + '/res.zip')
    fuentes = glob.glob(A + '/java/**/*.java', recursive=True) + glob.glob(T + '/gen/**/*.java', recursive=True)
    corre('javac', '-nowarn', '-Xlint:-options', '-encoding', 'utf8', '--release', 8, '-classpath', o.android_jar, '-d', T + '/clases', *fuentes)
    if shutil.which('d8'):
        corre('d8', '--release', '--min-api', 26, '--lib', o.android_jar, '--output', T, *glob.glob(T + '/clases/**/*.class', recursive=True))
    else:
        corre('dalvik-exchange', '--dex', '--min-sdk-version=26', '--output=' + T + '/classes.dex', T + '/clases')
    with zipfile.ZipFile(T + '/base.apk', 'a', zipfile.ZIP_DEFLATED) as z: z.write(T + '/classes.dex', 'classes.dex')
    corre('zipalign', '-f', 4, T + '/base.apk', T + '/alineada.apk')
    if o.clave: firma = ['--ks', o.clave, '--ks-pass', 'file:' + o.pass_file]
    else:
        corre('keytool', '-genkeypair', '-keystore', T + '/prueba.p12', '-storetype', 'PKCS12', '-storepass', 'prueba', '-alias', 'prueba',
              '-keyalg', 'RSA', '-keysize', 2048, '-validity', 365, '-dname', 'CN=Prueba')
        firma = ['--ks', T + '/prueba.p12', '--ks-pass', 'pass:prueba']
    corre('apksigner', 'sign', *firma, '--out', o.salida, T + '/alineada.apk')
    corre('apksigner', 'verify', '--min-sdk-version', 26, '--print-certs', o.salida)
print(o.salida, os.path.getsize(o.salida), 'bytes')
