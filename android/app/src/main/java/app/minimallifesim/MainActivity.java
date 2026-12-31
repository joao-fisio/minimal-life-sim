package app.minimallifesim;

import android.Manifest;
import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.content.MutableContextWrapper;
import android.content.pm.PackageManager;
import android.os.Build;
import android.os.Bundle;
import android.view.DisplayCutout;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import java.io.ByteArrayInputStream;
import java.io.IOException;

public class MainActivity extends Activity {
    private static final String RAIZ = "https://minimallifesim.invalid/";
    private WebView tela;
    private boolean guardada;
    private boolean cheia;
    private static volatile String margens = "0,0,0,0";
    private static volatile String chamado = "";

    private static final class Aparelho {
        private final WebView dela;
        Aparelho(WebView dela) { this.dela = dela; }
        @JavascriptInterface public void acesa(final boolean sim) { dela.post(() -> dela.setKeepScreenOn(sim)); }
        @JavascriptInterface public void cheia(final boolean sim) { dela.post(() -> { MainActivity a = dona(); if (a != null) { a.cheia = sim; a.barras(); } }); }
        @JavascriptInterface public String margens() { return margens; }
        @JavascriptInterface public float letra() { return dela.getContext().getApplicationContext().getResources().getConfiguration().fontScale; }
        @JavascriptInterface public void lembrar(int n, double quando, String universo, String titulo, String texto) { if (n >= 0 && n < Aviso.QUANTOS) Aviso.marcar(contexto(), n, (long) quando, universo, titulo, texto); }
        @JavascriptInterface public void esquecer() { Aviso.esquecer(contexto()); }
        @JavascriptInterface public boolean podeAvisar() { return Build.VERSION.SDK_INT < 33 || contexto().checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED; }
        @JavascriptInterface public void pedirAviso() { dela.post(() -> { MainActivity a = dona(); if (a != null && !podeAvisar() && Build.VERSION.SDK_INT >= 33) a.requestPermissions(new String[] { Manifest.permission.POST_NOTIFICATIONS }, 1); }); }
        @JavascriptInterface public String chamado() { String u = chamado; chamado = ""; return u; }
        private Context contexto() { return dela.getContext().getApplicationContext(); }
        private MainActivity dona() { Context c = ((MutableContextWrapper) dela.getContext()).getBaseContext(); return c instanceof MainActivity ? (MainActivity) c : null; }
    }

    private final class Porta extends WebViewClient {
        @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) { return arquivo(r.getUrl().toString()); }
        @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) { return !r.getUrl().toString().startsWith(RAIZ); }
        @SuppressWarnings("deprecation")
        @Override public boolean shouldOverrideUrlLoading(WebView v, String url) { return !url.startsWith(RAIZ); }
        @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
            if (v == tela) { ((ViewGroup) v.getParent()).removeView(v); mostrar(nova()); }
            v.destroy();
            return true;
        }
    }

    @Override protected void onCreate(Bundle estado) {
        super.onCreate(estado);
        if (Build.VERSION.SDK_INT >= 28) { WindowManager.LayoutParams p = getWindow().getAttributes(); p.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES; getWindow().setAttributes(p); }
        if (Build.VERSION.SDK_INT >= 29) getWindow().setNavigationBarContrastEnforced(false);
        if (estado == null) atender(getIntent());
        WebView antes = (WebView) getLastNonConfigurationInstance();
        mostrar(antes != null ? antes : nova());
    }

    private void mostrar(WebView v) {
        tela = v;
        ((MutableContextWrapper) v.getContext()).setBaseContext(this);
        v.setWebViewClient(new Porta());
        FrameLayout raiz = new FrameLayout(this);
        raiz.addView(v, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        raiz.setOnApplyWindowInsetsListener(this::medir);
        setContentView(raiz);
        barras();
        if (v.getUrl() == null) v.loadUrl(RAIZ + "index.html");
    }

    @SuppressWarnings("deprecation")
    private WindowInsets medir(View raiz, WindowInsets i) {
        int c = i.getSystemWindowInsetTop(), d = i.getSystemWindowInsetRight(), b = i.getSystemWindowInsetBottom(), e = i.getSystemWindowInsetLeft();
        if (Build.VERSION.SDK_INT >= 28) { DisplayCutout r = i.getDisplayCutout(); if (r != null) { c = Math.max(c, r.getSafeInsetTop()); d = Math.max(d, r.getSafeInsetRight()); b = Math.max(b, r.getSafeInsetBottom()); e = Math.max(e, r.getSafeInsetLeft()); } }
        boolean teclado = b > 160 * getResources().getDisplayMetrics().density;
        raiz.setPadding(0, 0, 0, teclado ? b : 0);
        float k = getResources().getDisplayMetrics().density;
        margens = Math.round(c / k) + "," + Math.round(d / k) + "," + (teclado ? 0 : Math.round(b / k)) + "," + Math.round(e / k);
        if (tela != null) tela.evaluateJavascript("window.App && App.margens && App.margens('" + margens + "')", null);
        return i.consumeSystemWindowInsets();
    }

    @SuppressWarnings("deprecation")
    private void barras() {
        int f = View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION;
        if (cheia) f |= View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY;
        getWindow().getDecorView().setSystemUiVisibility(f);
    }
    @Override public void onWindowFocusChanged(boolean tem) { super.onWindowFocusChanged(tem); if (tem) barras(); }

    private void atender(Intent i) { String u = i == null ? null : i.getStringExtra("universo"); if (u != null && u.matches("[A-Za-z0-9_-]{1,40}")) chamado = u; }
    @Override protected void onNewIntent(Intent i) { super.onNewIntent(i); atender(i); tela.evaluateJavascript("window.App && App.chamar && App.chamar()", null); }
    @Override public void onRequestPermissionsResult(int n, String[] quais, int[] r) { tela.evaluateJavascript("window.App && App.avisou && App.avisou()", null); }

    private WebView nova() {
        WebView v = new WebView(new MutableContextWrapper(this));
        v.setBackgroundColor(getResources().getColor(R.color.chao));
        v.setOverScrollMode(WebView.OVER_SCROLL_NEVER);
        WebSettings s = v.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setTextZoom(100);
        v.addJavascriptInterface(new Aparelho(v), "Aparelho");
        return v;
    }

    @Override public Object onRetainNonConfigurationInstance() { guardada = true; return tela; }

    private WebResourceResponse arquivo(String url) {
        if (url.startsWith(RAIZ)) {
            String nome = url.substring(RAIZ.length()).split("[?#]")[0];
            try { return new WebResourceResponse(tipo(nome), "utf-8", getAssets().open(nome)); } catch (IOException e) {  }
        }
        return new WebResourceResponse("text/plain", "utf-8", 404, "Nao encontrado", null, new ByteArrayInputStream(new byte[0]));
    }

    private static String tipo(String n) {
        if (n.endsWith(".html")) return "text/html";
        if (n.endsWith(".css")) return "text/css";
        if (n.endsWith(".js")) return "text/javascript";
        if (n.endsWith(".woff2")) return "font/woff2";
        return "application/octet-stream";
    }

    @SuppressWarnings("deprecation")
    @Override public void onBackPressed() {
        tela.evaluateJavascript("!!(window.App && App.voltar())", r -> { if (!"true".equals(r)) finish(); });
    }
    @Override protected void onPause() { tela.evaluateJavascript("window.App && App.salvar()", null); tela.onPause(); super.onPause(); }
    @Override protected void onResume() { super.onResume(); tela.onResume(); }
    @Override protected void onDestroy() {
        ((ViewGroup) tela.getParent()).removeView(tela);
        if (guardada) ((MutableContextWrapper) tela.getContext()).setBaseContext(getApplicationContext());
        else tela.destroy();
        super.onDestroy();
    }
}
