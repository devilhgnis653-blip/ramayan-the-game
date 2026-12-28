package org.gameqa.ramayan.phone;

import android.app.Activity;
import android.graphics.Color;
import android.os.Bundle;
import android.content.pm.PackageInfo;
import android.webkit.CookieManager;
import android.webkit.PermissionRequest;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.view.Gravity;
import android.widget.Button;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.util.Log;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.Collections;

/** Offline, single-WebView QA host. No Internet permission or native JS bridge. */
public final class GameActivity extends Activity {
    private FrameLayout root;
    private WebView game;

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        if (android.os.Build.VERSION.SDK_INT >= 30) getWindow().setDecorFitsSystemWindows(false);
        root = new FrameLayout(this);
        root.setBackgroundColor(Color.BLACK);
        if (android.os.Build.VERSION.SDK_INT >= 28) {
            WindowManager.LayoutParams params = getWindow().getAttributes();
            params.layoutInDisplayCutoutMode =
                    WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            getWindow().setAttributes(params);
            root.setOnApplyWindowInsetsListener(new View.OnApplyWindowInsetsListener() {
                @Override public WindowInsets onApplyWindowInsets(View v, WindowInsets insets) {
                android.view.DisplayCutout cutout = insets.getDisplayCutout();
                int l = cutout == null ? 0 : cutout.getSafeInsetLeft();
                int t = cutout == null ? 0 : cutout.getSafeInsetTop();
                int r = cutout == null ? 0 : cutout.getSafeInsetRight();
                int b = cutout == null ? 0 : cutout.getSafeInsetBottom();
                if (android.os.Build.VERSION.SDK_INT >= 30) {
                    android.graphics.Insets ime = insets.getInsets(WindowInsets.Type.ime());
                    b = Math.max(b, ime.bottom);
                }
                v.setPadding(l, t, r, b);
                return insets;
                }
            });
        }
        setContentView(root);
        fullscreen();
        PackageInfo provider = WebView.getCurrentWebViewPackage();
        Log.i("RamayanQA", "WebView provider: " + (provider == null ? "unknown" : provider.versionName));
        startGame();
    }

    private void fullscreen() {
        if (android.os.Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController controller = getWindow().getInsetsController();
            if (controller != null) {
                controller.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
                controller.hide(WindowInsets.Type.systemBars());
            }
            return;
        }
        getWindow().getDecorView().setSystemUiVisibility(
                View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN
                | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
    }

    @Override public void onWindowFocusChanged(boolean focused) {
        super.onWindowFocusChanged(focused);
        if (focused) fullscreen();
    }

    private void startGame() {
        detachGame();
        root.removeAllViews();
        try {
            WebView web = new WebView(this);
            game = web;
            web.setBackgroundColor(Color.BLACK);
            web.setOverScrollMode(View.OVER_SCROLL_NEVER);
            WebSettings settings = web.getSettings();
            settings.setJavaScriptEnabled(true);
            settings.setSupportZoom(false);
            settings.setBuiltInZoomControls(false);
            settings.setDisplayZoomControls(false);
            settings.setBlockNetworkLoads(true);
            settings.setDomStorageEnabled(true);
            settings.setAllowFileAccess(false);
            settings.setAllowContentAccess(false);
            settings.setAllowFileAccessFromFileURLs(false);
            settings.setAllowUniversalAccessFromFileURLs(false);
            settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
            settings.setJavaScriptCanOpenWindowsAutomatically(false);
            settings.setSupportMultipleWindows(false);
            settings.setMediaPlaybackRequiresUserGesture(true);
            CookieManager.getInstance().setAcceptCookie(false);
            CookieManager.getInstance().setAcceptThirdPartyCookies(web, false);
            WebView.setWebContentsDebuggingEnabled(true);
            web.setWebChromeClient(new WebChromeClient() {
                @Override public void onPermissionRequest(PermissionRequest request) {
                    request.deny();
                }
                @Override public void onGeolocationPermissionsShowPrompt(String origin,
                        android.webkit.GeolocationPermissions.Callback callback) {
                    callback.invoke(origin, false, false);
                }
            });
            web.setWebViewClient(new WebViewClient() {
                @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                    return !request.isForMainFrame() || !AssetRoute.isEntry(request.getUrl().toString());
                }

                @Override public boolean shouldOverrideUrlLoading(WebView view, String url) {
                    return !AssetRoute.isEntry(url);
                }

                @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                    if (!"GET".equals(request.getMethod())) return error(403, "Forbidden");
                    String name = AssetRoute.asset(request.getUrl().toString());
                    if (name == null) return error(403, "Forbidden");
                    if (request.isForMainFrame() && !AssetRoute.isEntry(request.getUrl().toString()))
                        return error(403, "Forbidden");
                    try {
                        String mime = AssetRoute.mime(name);
                        return new WebResourceResponse(mime, AssetRoute.encoding(mime),
                                200, "OK", Collections.singletonMap("X-Content-Type-Options", "nosniff"),
                                getAssets().open(name));
                    } catch (IOException missing) {
                        return error(404, "Not Found");
                    }
                }

                @Override public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
                    if (request.isForMainFrame() && game == view) {
                        view.post(new Runnable() {
                            @Override public void run() { if (game == view) showRetry("The packaged game could not start. Retry the offline QA app."); }
                        });
                    }
                }

                @Override public void onReceivedHttpError(WebView view, WebResourceRequest request, WebResourceResponse error) {
                    if (request.isForMainFrame() && game == view) {
                        view.post(new Runnable() {
                            @Override public void run() { if (game == view) showRetry("Packaged entry could not be read. Retry the offline QA app."); }
                        });
                    }
                }

                @Override public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
                    Log.w("RamayanQA", "WebView renderer exited, crashed=" + detail.didCrash());
                    if (game == view) showRetry("Graphics renderer stopped. Retry preserves previously completed Atithi and named-profile missions; the active mission restarts.");
                    return true;
                }
            });
            root.addView(web, new FrameLayout.LayoutParams(-1, -1));
            web.resumeTimers();
            web.loadUrl(AssetRoute.ENTRY);
        } catch (RuntimeException unavailable) {
            Log.e("RamayanQA", "WebView unavailable", unavailable);
            showRetry("Cannot open Android System WebView. Update WebView/Chrome, then retry.");
        }
    }

    private static WebResourceResponse error(int status, String reason) {
        return new WebResourceResponse("text/plain", "UTF-8", status, reason,
                Collections.singletonMap("Cache-Control", "no-store"),
                new ByteArrayInputStream(reason.getBytes(StandardCharsets.UTF_8)));
    }

    private void showRetry(String message) {
        detachGame();
        root.removeAllViews();
        LinearLayout panel = new LinearLayout(this);
        panel.setPadding(24, 24, 24, 24);
        panel.setOrientation(LinearLayout.VERTICAL);
        panel.setGravity(Gravity.CENTER);
        TextView text = new TextView(this);
        text.setTextColor(Color.WHITE);
        text.setTextSize(18);
        text.setGravity(Gravity.CENTER);
        text.setText(message);
        panel.addView(text);
        Button retry = new Button(this);
        retry.setText("Retry");
        retry.setOnClickListener(new View.OnClickListener() {
            @Override public void onClick(View v) { startGame(); }
        });
        panel.addView(retry);
        root.addView(panel, new FrameLayout.LayoutParams(-1, -1));
    }

    private void detachGame() {
        WebView old = game;
        game = null;
        if (old != null) {
            root.removeView(old);
            old.destroy();
        }
    }

    @Override protected void onPause() {
        if (game != null) {
            game.onPause();
            game.pauseTimers();
        }
        super.onPause();
    }

    @Override protected void onResume() {
        super.onResume();
        if (game != null) {
            game.resumeTimers();
            game.onResume();
        }
        fullscreen();
    }

    @Override protected void onDestroy() {
        detachGame();
        super.onDestroy();
    }
}
