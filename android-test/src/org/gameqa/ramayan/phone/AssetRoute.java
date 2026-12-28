package org.gameqa.ramayan.phone;

import java.net.URI;
import java.net.URISyntaxException;

/** Map only our HTTPS asset origin and simple paths into the packaged game directory. */
final class AssetRoute {
    static final String ENTRY = "https://appassets.androidplatform.net/assets/index.html";
    private static final String PREFIX = "/assets/";

    private AssetRoute() {}

    static String asset(String value) {
        if (value == null) return null;
        try {
            URI uri = new URI(value);
            if (!"https".equals(uri.getScheme())
                    || !"appassets.androidplatform.net".equals(uri.getHost())
                    || uri.getRawUserInfo() != null || uri.getPort() != -1
                    || uri.getRawQuery() != null) return null;
            String path = uri.getRawPath();
            if (path == null || !path.startsWith(PREFIX)) return null;
            String name = path.substring(PREFIX.length());
            if (!name.matches("[A-Za-z0-9_-][A-Za-z0-9_.-]*(/[A-Za-z0-9_-][A-Za-z0-9_.-]*)*")) return null;
            return mime(name) == null ? null : "game/" + name;
        } catch (IllegalArgumentException | URISyntaxException invalid) {
            return null;
        }
    }

    static boolean isEntry(String url) {
        return "game/index.html".equals(asset(url));
    }

    static String mime(String filename) {
        if (filename.endsWith(".html")) return "text/html";
        if (filename.endsWith(".css")) return "text/css";
        if (filename.endsWith(".js")) return "application/javascript";
        if (filename.endsWith(".txt")) return "text/plain";
        if (filename.endsWith(".ttf")) return "font/ttf";
        return null;
    }

    static String encoding(String mime) {
        return mime.startsWith("text/") || mime.equals("application/javascript") ? "UTF-8" : null;
    }
}
