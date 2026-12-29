package io.github.regiraem20.enhebra;

import org.json.JSONObject;
import java.io.*;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.Iterator;

/**
 * Archivos de la web que muestra la app. Parte de los que van dentro de la APK y, si la web publicada
 * tiene otros (según su version.json), los descarga completos y comprobados para la siguiente apertura.
 */
final class Contenido {
    interface Paquete { InputStream abre(String ruta) throws IOException; }

    private static final int MAX_TOTAL = 80 << 20;
    private final File raiz;
    private final Paquete paquete;
    /** Carpeta en uso; null = los archivos de la APK. */
    private volatile File activa;
    private volatile boolean buscando;

    Contenido(File raiz, Paquete paquete, long versionApk) {
        this.raiz = raiz;
        this.paquete = paquete;
        raiz.mkdirs();
        // Una APK nueva trae contenido más reciente que lo descargado con la anterior.
        String marca = String.valueOf(versionApk);
        if (!marca.equals(lee(new File(raiz, "apk")))) {
            borraContenido(raiz);
            try { escribe(new File(raiz, "apk"), marca.getBytes(StandardCharsets.UTF_8)); } catch (IOException ignored) { }
        }
        aplica();
    }

    /** Pasa a la última versión descargada, si la hay. Devuelve true si ha cambiado. */
    synchronized boolean aplica() {
        if (buscando) return false;
        String id = lee(new File(raiz, "activa"));
        File d = id.matches("[0-9a-f]{64}") ? new File(raiz, "v-" + id) : null;
        if (d != null && !new File(d, "version.json").isFile()) d = null;
        boolean cambia = d == null ? activa != null : !d.equals(activa);
        activa = d;
        File[] fs = raiz.listFiles();
        if (fs != null) for (File f : fs) if (f.isDirectory() && !f.equals(d) && !f.getName().equals("tmp")) borra(f);
        return cambia;
    }

    InputStream abre(String ruta) throws IOException {
        if (!valida(ruta)) throw new FileNotFoundException(ruta);
        File d = activa;
        return d == null ? paquete.abre(ruta) : new FileInputStream(new File(d, ruta));
    }

    /** Descarga la versión publicada si es distinta. Devuelve true si queda una nueva preparada. */
    boolean busca(String base) throws Exception {
        synchronized (this) {
            if (buscando) return false;
            buscando = true;
        }
        File tmp = new File(raiz, "tmp");
        try {
            byte[] indice = descarga(base + "version.json?t=" + System.currentTimeMillis(), 1 << 20);
            String id = sha(indice);
            if (id.equals(idActual()) || id.equals(lee(new File(raiz, "activa")))) return false;
            JSONObject nuevos = new JSONObject(new String(indice, StandardCharsets.UTF_8)).getJSONObject("files");
            if (!nuevos.has("index.html")) throw new IOException("version.json sin index.html");
            JSONObject viejos = archivosActuales();
            int total = 0;
            for (Iterator<String> it = nuevos.keys(); it.hasNext(); ) {
                String ruta = it.next(), h = nuevos.getString(ruta);
                if (!valida(ruta) || !h.matches("[0-9a-f]{64}")) throw new IOException("Entrada no válida: " + ruta);
                byte[] b = null;
                if (h.equals(viejos.optString(ruta))) {
                    try (InputStream in = abre(ruta)) { b = todo(in, MAX_TOTAL); } catch (IOException ignored) { }
                }
                // Lo que ya bajó en un intento anterior que se cortó.
                if (b == null || !h.equals(sha(b))) try (InputStream in = new FileInputStream(new File(tmp, ruta))) { b = todo(in, MAX_TOTAL); } catch (IOException ignored) { }
                if (b == null || !h.equals(sha(b))) b = descarga(base + ruta + "?v=" + h.substring(0, 12), MAX_TOTAL);
                if (!h.equals(sha(b))) throw new IOException("No coincide: " + ruta);
                if ((total += b.length) > MAX_TOTAL) throw new IOException("Demasiado grande");
                escribe(new File(tmp, ruta), b);
            }
            limpia(tmp, "", nuevos);
            escribe(new File(tmp, "version.json"), indice);
            File destino = new File(raiz, "v-" + id);
            borra(destino);
            if (!tmp.renameTo(destino)) throw new IOException("No se pudo guardar la versión");
            File puntero = new File(raiz, "activa.tmp");
            escribe(puntero, id.getBytes(StandardCharsets.UTF_8));
            if (!puntero.renameTo(new File(raiz, "activa"))) throw new IOException("No se pudo activar la versión");
            return true;
        } finally {
            buscando = false;
        }
    }

    private String idActual() {
        try (InputStream in = abre("version.json")) { return sha(todo(in, 1 << 20)); } catch (Exception e) { return ""; }
    }

    private JSONObject archivosActuales() {
        try (InputStream in = abre("version.json")) {
            return new JSONObject(new String(todo(in, 1 << 20), StandardCharsets.UTF_8)).getJSONObject("files");
        } catch (Exception e) { return new JSONObject(); }
    }

    static boolean valida(String r) {
        return r.matches("[A-Za-z0-9_-][A-Za-z0-9._-]*(/[A-Za-z0-9_-][A-Za-z0-9._-]*)*");
    }

    private static byte[] descarga(String url, int max) throws IOException {
        HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
        c.setConnectTimeout(15000);
        c.setReadTimeout(20000);
        c.setUseCaches(false);
        try {
            if (c.getResponseCode() != 200) throw new IOException(c.getResponseCode() + " " + url);
            try (InputStream in = c.getInputStream()) { return todo(in, max); }
        } finally { c.disconnect(); }
    }

    static byte[] todo(InputStream in, int max) throws IOException {
        ByteArrayOutputStream o = new ByteArrayOutputStream();
        byte[] b = new byte[16384];
        for (int n; (n = in.read(b)) > 0; ) {
            o.write(b, 0, n);
            if (o.size() > max) throw new IOException("Demasiado grande");
        }
        return o.toByteArray();
    }

    static String sha(byte[] b) throws IOException {
        try {
            StringBuilder s = new StringBuilder();
            for (byte x : MessageDigest.getInstance("SHA-256").digest(b)) s.append(String.format("%02x", x & 255));
            return s.toString();
        } catch (java.security.NoSuchAlgorithmException e) { throw new IOException(e); }
    }

    private static void escribe(File f, byte[] b) throws IOException {
        f.getParentFile().mkdirs();
        try (FileOutputStream o = new FileOutputStream(f)) { o.write(b); o.getFD().sync(); }
    }

    private static String lee(File f) {
        try (InputStream in = new FileInputStream(f)) { return new String(todo(in, 4096), StandardCharsets.UTF_8).trim(); }
        catch (IOException e) { return ""; }
    }

    /** Quita de un intento anterior lo que ya no forma parte de la versión. */
    private static void limpia(File d, String base, JSONObject quedan) {
        File[] fs = d.listFiles();
        if (fs != null) for (File f : fs) {
            if (f.isDirectory()) limpia(f, base + f.getName() + "/", quedan);
            else if (!quedan.has(base + f.getName())) f.delete();
        }
    }

    private static void borraContenido(File d) {
        File[] fs = d.listFiles();
        if (fs != null) for (File f : fs) borra(f);
    }

    private static void borra(File f) {
        if (f.isDirectory()) borraContenido(f);
        f.delete();
    }
}
