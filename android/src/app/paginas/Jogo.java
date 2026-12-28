package app.paginas;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.view.View;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.OutputStream;

/** Abre o jogo, que vem dentro do app, numa WebView. Nenhum servidor nosso participa. */
public class Jogo extends Activity {
    // Endereço reservado pelo Android para arquivos do próprio app; nunca vai à internet.
    private static final String HOST = "appassets.androidplatform.net";
    private static final int ABRIR = 1, SALVAR = 2;
    private WebView web;
    private ValueCallback<Uri[]> escolha;
    private String copia;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        web = new WebView(this);
        web.setBackgroundColor(0xff1a1830);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        web.addJavascriptInterface(new Ponte(), "Android");
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                return HOST.equals(u.getHost()) ? arquivo(u.getPath()) : null;
            }

            @Override
            @SuppressWarnings("deprecation")
            public boolean shouldOverrideUrlLoading(WebView v, String url) {
                Uri u = Uri.parse(url);
                if (HOST.equals(u.getHost())) return false;
                if ("https".equals(u.getScheme())) {
                    try {
                        startActivity(new Intent(Intent.ACTION_VIEW, u).addCategory(Intent.CATEGORY_BROWSABLE));
                    } catch (ActivityNotFoundException e) {
                        avisar("Nenhum navegador encontrado.");
                    }
                }
                return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (escolha != null) escolha.onReceiveValue(null);
                escolha = cb;
                try {
                    startActivityForResult(new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*"), ABRIR);
                    return true;
                } catch (ActivityNotFoundException e) {
                    escolha = null;
                    return false;
                }
            }
        });
        setContentView(web);
        web.loadUrl("https://" + HOST + "/index.html");
    }

    /** Tela cheia durante o jogo; as barras voltam ao deslizar a borda. */
    @Override
    @SuppressWarnings("deprecation")
    public void onWindowFocusChanged(boolean foco) {
        super.onWindowFocusChanged(foco);
        if (foco) getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN
                | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
    }

    private WebResourceResponse arquivo(String caminho) {
        String n = caminho == null || caminho.length() < 2 ? "index.html" : caminho.substring(1);
        String tipo = n.endsWith(".html") ? "text/html" : n.endsWith(".js") ? "text/javascript" : n.endsWith(".css") ? "text/css"
                : n.endsWith(".png") ? "image/png" : n.endsWith(".woff2") ? "font/woff2" : "application/json";
        try {
            return new WebResourceResponse(tipo, "utf-8", getAssets().open("jogo/" + n));
        } catch (IOException e) {
            return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", null, new ByteArrayInputStream(new byte[0]));
        }
    }

    private void avisar(String m) {
        web.evaluateJavascript("window.jogoApp&&jogoApp.aviso('" + m + "')", null);
    }

    /** O que a página pode pedir ao app: só guardar a cópia do jogo onde a pessoa escolher. */
    private class Ponte {
        @JavascriptInterface
        public void salvar(final String nome, final String texto) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    copia = texto;
                    try {
                        startActivityForResult(new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                                .setType("application/json").putExtra(Intent.EXTRA_TITLE, nome), SALVAR);
                    } catch (ActivityNotFoundException e) {
                        avisar("Este aparelho não deixou salvar o arquivo.");
                    }
                }
            });
        }
    }

    @Override
    protected void onActivityResult(int pedido, int res, Intent d) {
        Uri u = res == RESULT_OK && d != null ? d.getData() : null;
        if (pedido == ABRIR && escolha != null) {
            escolha.onReceiveValue(u == null ? null : new Uri[] {u});
            escolha = null;
        } else if (pedido == SALVAR && u != null && copia != null) {
            try {
                OutputStream o = getContentResolver().openOutputStream(u);
                try {
                    o.write(copia.getBytes("UTF-8"));
                } finally {
                    o.close();
                }
                avisar("Cópia salva.");
            } catch (Exception e) {
                avisar("Não consegui salvar a cópia.");
            }
            copia = null;
        }
    }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript("!!(window.jogoApp&&jogoApp.voltar())", new ValueCallback<String>() {
            @Override
            public void onReceiveValue(String v) {
                if (!"true".equals(v)) moveTaskToBack(true);
            }
        });
    }

    @Override
    protected void onDestroy() {
        web.destroy();
        super.onDestroy();
    }
}
