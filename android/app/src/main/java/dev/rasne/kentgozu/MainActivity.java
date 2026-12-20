package dev.rasne.kentgozu;

import android.os.Bundle;
import android.webkit.WebView;
import androidx.activity.OnBackPressedCallback;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        registerPlugin(KentGozuNativePlugin.class);
        super.onCreate(savedInstanceState);

        WebView webView = getBridge() != null ? getBridge().getWebView() : null;
        if (webView != null) {
            // Sistem yazı boyutu büyütüldüğünde WebView metni de büyütür ve dar ekranda
            // menüler/kartlar taşar. Düzen rem tabanlı olduğundan yazı ölçeği sabitlenir.
            webView.getSettings().setTextZoom(100);
        }

        // Açık pencereler geçmişe kayıt ekler (useBackToClose); geri tuşu önce onları kapatır,
        // geçmiş boşsa uygulama normal şekilde kapanır.
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                WebView wv = getBridge() != null ? getBridge().getWebView() : null;
                if (wv != null && wv.canGoBack()) {
                    wv.goBack();
                    return;
                }
                setEnabled(false);
                getOnBackPressedDispatcher().onBackPressed();
            }
        });
    }
}
