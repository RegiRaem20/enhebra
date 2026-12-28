package io.github.regiraem20.enhebra;

import com.sun.net.httpserver.HttpServer;
import java.io.*;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.util.*;

/** Comprueba la actualización automática contra un servidor local. */
public class PruebaContenido {
    static Map<String, byte[]> sitio = new HashMap<>();
    static List<String> pedidos = new ArrayList<>();
    static byte[] b(String s) { return s.getBytes(StandardCharsets.UTF_8); }
    static void ok(boolean c, String que) { if (!c) throw new AssertionError(que); System.out.println("bien: " + que); }
    static String lee(Contenido c, String r) throws IOException { try (InputStream i = c.abre(r)) { return new String(Contenido.todo(i, 1 << 20), StandardCharsets.UTF_8); } }
    static byte[] indice(Map<String, byte[]> m) throws IOException {
        StringJoiner j = new StringJoiner(",", "{\"files\":{", "}}");
        for (String k : new TreeSet<>(m.keySet())) if (!k.equals("version.json")) j.add("\"" + k + "\":\"" + Contenido.sha(m.get(k)) + "\"");
        return b(j.toString());
    }
    static boolean falla(Contenido c, String base) { try { c.busca(base); return false; } catch (Exception e) { return true; } }

    public static void main(String[] a) throws Exception {
        Map<String, byte[]> apk = new HashMap<>();
        apk.put("index.html", b("uno")); apk.put("app.js", b("igual"));
        apk.put("version.json", indice(apk));
        Contenido.Paquete p = r -> { byte[] x = apk.get(r); if (x == null) throw new FileNotFoundException(r); return new ByteArrayInputStream(x); };
        HttpServer s = HttpServer.create(new InetSocketAddress("127.0.0.1", 0), 0);
        s.createContext("/", e -> {
            String r = e.getRequestURI().getPath().substring(1);
            byte[] x = sitio.get(r);
            pedidos.add(r);
            e.sendResponseHeaders(x == null ? 404 : 200, x == null ? -1 : x.length);
            if (x != null) e.getResponseBody().write(x);
            e.close();
        });
        s.start();
        String base = "http://127.0.0.1:" + s.getAddress().getPort() + "/";
        File d = Files.createTempDirectory("contenido").toFile();
        Contenido c = new Contenido(d, p, 1);
        ok(lee(c, "index.html").equals("uno"), "sin nada descargado usa lo de la APK");
        ok(falla(c, base) && lee(c, "index.html").equals("uno"), "si la web no está publicada sigue igual");
        sitio.putAll(apk);
        ok(!c.busca(base) && pedidos.stream().noneMatch(x -> x.equals("index.html")), "si la web es la misma no descarga nada");
        sitio.put("index.html", b("dos")); sitio.put("fonts/f.css", b("nuevo")); sitio.put("version.json", indice(sitio));
        pedidos.clear();
        ok(c.busca(base) && !pedidos.contains("app.js"), "descarga solo lo que cambia");
        ok(lee(c, "index.html").equals("uno"), "no cambia nada con la app abierta");
        ok(!c.busca(base), "no repite la descarga");
        c = new Contenido(d, p, 1);
        ok(lee(c, "index.html").equals("dos") && lee(c, "app.js").equals("igual") && lee(c, "fonts/f.css").equals("nuevo"), "en la siguiente apertura usa la versión nueva");
        sitio.put("index.html", b("tres"));
        byte[] bueno = sitio.get("version.json");
        sitio.put("version.json", indice(sitio)); sitio.put("index.html", b("a medias"));
        ok(falla(c, base) && !c.aplica() && lee(c, "index.html").equals("dos"), "una descarga a medias se descarta");
        sitio.put("index.html", b("tres")); sitio.put("z.js", b("z")); sitio.put("version.json", indice(sitio)); sitio.remove("z.js"); pedidos.clear();
        ok(falla(c, base), "se corta a mitad");
        sitio.put("z.js", b("z"));
        Contenido otra = new Contenido(d, p, 1);
        ok(otra.busca(base) && Collections.frequency(pedidos, "index.html") == 1 && Collections.frequency(pedidos, "z.js") == 2, "al reintentar sigue donde se quedó");
        ok(otra.aplica() && lee(otra, "index.html").equals("tres"), "y usa la versión completa");
        sitio.put("version.json", b("{\"files\":{\"index.html\":\"" + Contenido.sha(b("a medias")) + "\",\"../fuera\":\"" + Contenido.sha(b("x")) + "\"}}"));
        ok(falla(c, base), "rechaza rutas fuera de su carpeta");
        sitio.put("version.json", b("<html>"));
        ok(falla(c, base) && lee(new Contenido(d, p, 1), "index.html").equals("tres"), "un índice roto no estropea la app");
        ok(lee(new Contenido(d, p, 2), "index.html").equals("uno"), "una APK nueva usa su propio contenido");
        s.stop(0);
    }
}
