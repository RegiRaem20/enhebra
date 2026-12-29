package io.github.regiraem20.enhebra;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.SystemClock;
import android.util.Log;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.webkit.*;
import android.widget.FrameLayout;
import android.widget.Toast;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.util.Collections;

public final class MainActivity extends Activity {
    /** Dirección fija: las clases guardadas van ligadas a ella. No cambiarla en versiones posteriores. */
    private static final String SITIO = "regiraem20.github.io", CARPETA = "/enhebra/", BASE = "https://" + SITIO + CARPETA;
    private static final int ABRIR = 1;
    static final int GUARDAR = 2;
    private static final long HORA = 3600_000L;

    private static Contenido contenido;
    private static long ultimaBusqueda;

    private WebView web;
    private Puente puente;
    private ValueCallback<Uri[]> elegido;
    private long oculta;

    @Override protected void onCreate(Bundle estado) {
        super.onCreate(estado);
        if (contenido == null) {
            final android.content.res.AssetManager am = getApplicationContext().getAssets();
            contenido = new Contenido(new java.io.File(getFilesDir(), "web"), new Contenido.Paquete() {
                @Override public InputStream abre(String ruta) throws IOException { return am.open("web/" + ruta); }
            }, versionApk());
        } else contenido.aplica();

        FrameLayout marco = new FrameLayout(this);
        marco.setBackgroundColor(getColor(R.color.fondo));
        web = new WebView(this);
        marco.addView(web, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        setContentView(marco);
        if (Build.VERSION.SDK_INT >= 35) {
            // Desde Android 15 la ventana ocupa toda la pantalla: se deja libre el sitio de las barras y del teclado.
            marco.setOnApplyWindowInsetsListener(new View.OnApplyWindowInsetsListener() {
                @Override public WindowInsets onApplyWindowInsets(View v, WindowInsets w) {
                    Insets i = w.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                    v.setPadding(i.left, i.top, i.right, i.bottom);
                    return WindowInsets.CONSUMED;
                }
            });
        }

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        web.setBackgroundColor(getColor(R.color.fondo));
        puente = new Puente(this, web);
        web.addJavascriptInterface(puente, "EnhebraAndroid");
        web.setWebViewClient(new Cliente());
        web.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> r, FileChooserParams p) {
                if (elegido != null) elegido.onReceiveValue(null);
                elegido = r;
                try {
                    startActivityForResult(new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*")
                            // Empieza en la carpeta donde se guardan las copias.
                            .putExtra(android.provider.DocumentsContract.EXTRA_INITIAL_URI, Uri.parse("content://com.android.externalstorage.documents/document/primary%3ADownload%2FEnhebra")), ABRIR);
                } catch (ActivityNotFoundException e) {
                    elegido = null;
                    r.onReceiveValue(null);
                    aviso("Este móvil no tiene una app para elegir archivos");
                }
                return true;
            }
        });
        ServiceWorkerController.getInstance().setServiceWorkerClient(new ServiceWorkerClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebResourceRequest r) { return noEsta(); }
        });
        web.loadUrl(BASE);
    }

    private final class Cliente extends WebViewClient {
        @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
            Uri u = r.getUrl();
            if (!SITIO.equals(u.getHost())) return null;
            String ruta = u.getPath() == null ? "" : u.getPath();
            if (!ruta.startsWith(CARPETA)) return noEsta();
            ruta = ruta.substring(CARPETA.length());
            if (ruta.isEmpty()) ruta = "index.html";
            // La copia sin conexión del navegador sobra: la app ya guarda sus propios archivos.
            if (ruta.equals("sw.js")) return noEsta();
            try {
                InputStream in = ruta.equals("android.js") ? getAssets().open(ruta) : contenido.abre(ruta);
                if (ruta.equals("index.html")) {
                    String h = new String(Contenido.todo(in, 8 << 20), StandardCharsets.UTF_8);
                    in.close();
                    in = new ByteArrayInputStream(h.replaceFirst("(?i)<head>", "<head><script src=\"android.js\"></script>").getBytes(StandardCharsets.UTF_8));
                }
                return new WebResourceResponse(tipo(ruta), "utf-8", 200, "OK", Collections.singletonMap("Cache-Control", "no-store"), in);
            } catch (IOException e) { return noEsta(); }
        }

        @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
            Uri u = r.getUrl();
            if (SITIO.equals(u.getHost()) && u.getPath() != null && u.getPath().startsWith(CARPETA)) return false;
            String e = String.valueOf(u.getScheme());
            if (e.matches("https?|mailto|tel|whatsapp")) {
                try { startActivity(new Intent(Intent.ACTION_VIEW, u)); }
                catch (ActivityNotFoundException x) { aviso("No hay una app para abrir ese enlace"); }
            }
            return true;
        }

        @Override public void onPageStarted(WebView v, String url, android.graphics.Bitmap i) { puente.reinicia(); }

        @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
            ((ViewGroup) v.getParent()).removeView(v);
            v.destroy();
            web = null;
            recreate();
            return true;
        }
    }

    @Override protected void onStart() {
        super.onStart();
        long ahora = SystemClock.elapsedRealtime();
        if (oculta > 0 && ahora - oculta > HORA / 2 && web != null) {
            // Vuelve después de un rato: si no está dando una clase ni con una ventana abierta, estrena lo descargado.
            web.evaluateJavascript("!!(window.EnhebraApp&&EnhebraApp.libre())", new ValueCallback<String>() {
                @Override public void onReceiveValue(String r) { if ("true".equals(r) && web != null && contenido.aplica()) web.reload(); }
            });
        }
        oculta = 0;
        if (ultimaBusqueda == 0 || ahora - ultimaBusqueda > HORA) {
            ultimaBusqueda = ahora;
            new Thread("actualizar") {
                @Override public void run() {
                    try { Log.i("Enhebra", contenido.busca(BASE) ? "Versión nueva preparada" : "Al día"); }
                    catch (Exception e) { ultimaBusqueda = 0; Log.i("Enhebra", "Sin actualizar: " + e.getMessage()); }
                }
            }.start();
        }
    }

    @Override protected void onStop() {
        oculta = SystemClock.elapsedRealtime();
        super.onStop();
    }

    @Override protected void onDestroy() {
        puente.cierra();
        if (web != null) web.destroy();
        super.onDestroy();
    }

    @Override public void onBackPressed() {
        if (web == null) return;
        web.evaluateJavascript("!!(window.EnhebraApp&&EnhebraApp.atras())", new ValueCallback<String>() {
            @Override public void onReceiveValue(String r) {
                if ("true".equals(r)) return;
                if (web != null && web.canGoBack()) web.goBack(); else moveTaskToBack(true);
            }
        });
    }

    @Override protected void onActivityResult(int que, int resultado, Intent datos) {
        Uri u = resultado == RESULT_OK && datos != null ? datos.getData() : null;
        if (que == ABRIR && elegido != null) {
            elegido.onReceiveValue(u == null ? null : new Uri[]{u});
            elegido = null;
        } else if (que == GUARDAR) puente.guardaEn(u);
    }

    void aviso(final String t) {
        runOnUiThread(new Runnable() { @Override public void run() { Toast.makeText(MainActivity.this, t, Toast.LENGTH_LONG).show(); } });
    }

    private long versionApk() {
        try {
            android.content.pm.PackageInfo p = getPackageManager().getPackageInfo(getPackageName(), 0);
            // La fecha también cambia al reinstalar con el mismo número de versión.
            return p.lastUpdateTime;
        } catch (android.content.pm.PackageManager.NameNotFoundException e) { return 0; }
    }

    private static WebResourceResponse noEsta() {
        return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", Collections.<String, String>emptyMap(), new ByteArrayInputStream(new byte[0]));
    }

    private static String tipo(String r) {
        String e = r.substring(r.lastIndexOf('.') + 1);
        switch (e) {
            case "html": return "text/html";
            case "js": case "mjs": return "text/javascript";
            case "css": return "text/css";
            case "json": case "webmanifest": return "application/json";
            case "woff2": return "font/woff2";
            case "svg": return "image/svg+xml";
            case "png": return "image/png";
            case "jpg": case "jpeg": return "image/jpeg";
            case "webp": return "image/webp";
            case "mp3": return "audio/mpeg";
            default: return "application/octet-stream";
        }
    }
}
