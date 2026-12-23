package org.gameqa.ramayan.phone;

public final class AssetRouteTest {
    private static final String ORIGIN = "https://appassets.androidplatform.net";

    public static void main(String[] args) {
        equal(null, AssetRoute.asset(null));
        equal("game/index.html", AssetRoute.asset(AssetRoute.ENTRY));
        equal("game/src/missions/mission-15.js", AssetRoute.asset(ORIGIN + "/assets/src/missions/mission-15.js"));
        equal("game/vendor/three-r128.min.js", AssetRoute.asset(ORIGIN + "/assets/vendor/three-r128.min.js"));
        equal("game/src/styles/game.css", AssetRoute.asset(ORIGIN + "/assets/src/styles/game.css"));
        equal("game/vendor/three-r128.LICENSE.txt", AssetRoute.asset(ORIGIN + "/assets/vendor/three-r128.LICENSE.txt"));
        for (String rejected : new String[] {
                "http://appassets.androidplatform.net/assets/index.html",
                "https://evil.test/assets/index.html",
                "https://appassets.androidplatform.net.evil.test/assets/index.html",
                "https://evil@appassets.androidplatform.net/assets/index.html",
                ORIGIN + ":443/assets/index.html", ORIGIN + "/index.html",
                ORIGIN + "/assets/../index.html", ORIGIN + "/assets/%2e%2e/index.html",
                ORIGIN + "/assets/js%2fmissions.js", ORIGIN + "/assets/js//missions.js",
                ORIGIN + "/assets/.hidden.js", ORIGIN + "/assets/index.html?q=1",
                ORIGIN + "/assets/secret.db", "file:///android_asset/game/index.html",
                "content://private/assets/index.html", "javascript:alert(1)"
        }) equal(null, AssetRoute.asset(rejected));
        if (!AssetRoute.isEntry(AssetRoute.ENTRY + "#anchor")
                || AssetRoute.isEntry(ORIGIN + "/assets/js/world.js"))
            throw new AssertionError("Main-frame routing");
        equal("text/plain", AssetRoute.mime("vendor/three-r128.LICENSE.txt"));
        equal("game/vendor/fonts/TiroDevanagariHindi-Regular.ttf", AssetRoute.asset(ORIGIN + "/assets/vendor/fonts/TiroDevanagariHindi-Regular.ttf"));
        equal("font/ttf", AssetRoute.mime("vendor/fonts/TiroDevanagariHindi-Regular.ttf"));
        equal(null, AssetRoute.encoding("font/ttf"));
        equal(null, AssetRoute.mime("unexpected.png"));
        equal("UTF-8", AssetRoute.encoding("text/plain"));
        equal("UTF-8", AssetRoute.encoding("application/javascript"));
        System.out.println("Offline asset origin, traversal, navigation and MIME tests passed.");
    }

    private static void equal(String expected, String actual) {
        if (expected == null ? actual != null : !expected.equals(actual))
            throw new AssertionError("Expected " + expected + " but got " + actual);
    }
}
