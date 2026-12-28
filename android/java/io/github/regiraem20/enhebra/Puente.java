package io.github.regiraem20.enhebra;

import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.ContentValues;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.print.PrintAttributes;
import android.print.PrintManager;
import android.provider.MediaStore;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import android.util.Base64;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import java.io.IOException;
import java.io.OutputStream;
import java.util.Locale;
import org.json.JSONArray;
import org.json.JSONObject;

/** Lo que un navegador normal ofrece y el WebView de Android no: descargas, impresión, voz y pantalla encendida. */
final class Puente {
    private final MainActivity a;
    private final WebView web;
    private byte[] pendiente;
    private TextToSpeech tts;
    private boolean ttsListo, ttsFallo, avisado;
    private final java.util.List<Runnable> espera = new java.util.ArrayList<>();

    Puente(MainActivity a, WebView web) { this.a = a; this.web = web; }

    /* ---------- Archivos ---------- */
    @JavascriptInterface public void guardar(final String nombre, final String tipo, String base64) {
        final byte[] b = Base64.decode(base64, Base64.DEFAULT);
        final String n = nombre.replaceAll("[\\\\/:*?\"<>|\\p{Cntrl}]", "-"), t = tipo.isEmpty() ? "application/octet-stream" : tipo.split(";")[0];
        if (Build.VERSION.SDK_INT >= 29) {
            ContentValues v = new ContentValues();
            v.put(MediaStore.MediaColumns.DISPLAY_NAME, n);
            v.put(MediaStore.MediaColumns.MIME_TYPE, t);
            v.put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS + "/Enhebra");
            v.put(MediaStore.MediaColumns.IS_PENDING, 1);
            Uri u = null;
            try {
                u = a.getContentResolver().insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, v);
                if (u == null) throw new IOException("sin destino");
                escribe(u, b);
                v.clear();
                v.put(MediaStore.MediaColumns.IS_PENDING, 0);
                a.getContentResolver().update(u, v, null, null);
                a.aviso("Guardado en Descargas, carpeta Enhebra");
            } catch (Exception e) {
                if (u != null) a.getContentResolver().delete(u, null, null);
                a.aviso("No se pudo guardar el archivo");
            }
        } else a.runOnUiThread(new Runnable() {
            @Override public void run() {
                pendiente = b;
                try {
                    a.startActivityForResult(new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                            .setType(t).putExtra(Intent.EXTRA_TITLE, n), MainActivity.GUARDAR);
                } catch (ActivityNotFoundException e) { pendiente = null; a.aviso("No se pudo guardar el archivo"); }
            }
        });
    }

    void guardaEn(Uri u) {
        byte[] b = pendiente;
        pendiente = null;
        if (u == null || b == null) { a.aviso("No se guardó el archivo"); return; }
        try { escribe(u, b); a.aviso("Archivo guardado"); } catch (IOException e) { a.aviso("No se pudo guardar el archivo"); }
    }

    private void escribe(Uri u, byte[] b) throws IOException {
        try (OutputStream o = a.getContentResolver().openOutputStream(u)) {
            if (o == null) throw new IOException("sin destino");
            o.write(b);
        }
    }

    /* ---------- Imprimir o guardar como PDF ---------- */
    @JavascriptInterface public void imprimir(final String titulo) {
        a.runOnUiThread(new Runnable() {
            @Override public void run() {
                String t = titulo.isEmpty() ? "Enhebra" : titulo;
                try {
                    ((PrintManager) a.getSystemService(Context.PRINT_SERVICE)).print(t, web.createPrintDocumentAdapter(t),
                            new PrintAttributes.Builder().setMediaSize(PrintAttributes.MediaSize.ISO_A4).build());
                } catch (RuntimeException e) { a.aviso("Este móvil no permite imprimir"); }
            }
        });
    }

    /* ---------- Portapapeles y pantalla ---------- */
    @JavascriptInterface public void copiar(final String t) {
        a.runOnUiThread(new Runnable() {
            @Override public void run() { ((ClipboardManager) a.getSystemService(Context.CLIPBOARD_SERVICE)).setPrimaryClip(ClipData.newPlainText("Enhebra", t)); }
        });
    }

    @JavascriptInterface public void pantalla(final boolean encendida) {
        a.runOnUiThread(new Runnable() {
            @Override public void run() {
                if (encendida) a.getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
                else a.getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            }
        });
    }

    /* ---------- Voz ---------- */
    @JavascriptInterface public void hablar(final String id, final String texto, final String idioma, final float ritmo, final float tono, final String voz) {
        conVoz(new Runnable() {
            @Override public void run() {
                if (ttsFallo) { evento(id, "error"); return; }
                int r = tts.setLanguage(Locale.forLanguageTag(idioma.isEmpty() ? "es-ES" : idioma));
                if (r < 0) {
                    if (!avisado) { avisado = true; a.aviso("Falta la voz en español. Se instala en Ajustes, en «Salida de síntesis de voz»."); }
                    evento(id, "error");
                    return;
                }
                if (!voz.isEmpty()) try { for (Voice v : tts.getVoices()) if (v.getName().equals(voz)) tts.setVoice(v); } catch (RuntimeException ignored) { }
                tts.setSpeechRate(ritmo);
                tts.setPitch(tono);
                if (tts.speak(texto, TextToSpeech.QUEUE_ADD, new Bundle(), id) != TextToSpeech.SUCCESS) evento(id, "error");
            }
        });
    }

    @JavascriptInterface public void callar() {
        a.runOnUiThread(new Runnable() { @Override public void run() { espera.clear(); if (ttsListo) tts.stop(); } });
    }

    /** Pide la lista de voces; llega a la página con EnhebraApp.voces(). */
    @JavascriptInterface public void pideVoces() {
        conVoz(new Runnable() {
            @Override public void run() {
                JSONArray l = new JSONArray();
                if (!ttsFallo) try {
                    for (Voice v : tts.getVoices()) if (!v.getFeatures().contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED))
                        l.put(new JSONObject().put("name", v.getName()).put("lang", v.getLocale().toLanguageTag()).put("localService", !v.isNetworkConnectionRequired()));
                } catch (Exception ignored) { }
                js("EnhebraApp.voces(" + l + ")");
            }
        });
    }

    private void conVoz(final Runnable r) {
        a.runOnUiThread(new Runnable() {
            @Override public void run() {
                if (ttsListo || ttsFallo) { r.run(); return; }
                espera.add(r);
                if (tts != null) return;
                tts = new TextToSpeech(a.getApplicationContext(), new TextToSpeech.OnInitListener() {
                    @Override public void onInit(final int estado) {
                        a.runOnUiThread(new Runnable() {
                            @Override public void run() {
                                if (tts == null) return;
                                ttsListo = estado == TextToSpeech.SUCCESS;
                                ttsFallo = !ttsListo;
                                if (ttsListo) tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                                    @Override public void onStart(String id) { evento(id, "start"); }
                                    @Override public void onDone(String id) { evento(id, "end"); }
                                    @Override public void onError(String id) { evento(id, "error"); }
                                });
                                java.util.List<Runnable> l = new java.util.ArrayList<>(espera);
                                espera.clear();
                                for (Runnable x : l) x.run();
                            }
                        });
                    }
                });
            }
        });
    }

    private void evento(String id, String que) { js("EnhebraApp.voz(" + JSONObject.quote(id) + "," + JSONObject.quote(que) + ")"); }

    private void js(final String codigo) {
        a.runOnUiThread(new Runnable() { @Override public void run() { if (!a.isDestroyed()) web.evaluateJavascript("window.EnhebraApp&&" + codigo, null); } });
    }

    void reinicia() { pantalla(false); callar(); }

    void cierra() { if (tts != null) { tts.shutdown(); tts = null; ttsListo = false; } }
}
