package io.algovista.app;

import android.os.Bundle;
import android.webkit.WebView;
import androidx.activity.EdgeToEdge;
import androidx.activity.OnBackPressedCallback;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    private final OnBackPressedCallback backCallback = new OnBackPressedCallback(true) {
        @Override
        public void handleOnBackPressed() {
            if (getBridge() == null) {
                fallbackBackPress();
                return;
            }
            WebView webView = getBridge().getWebView();
            if (webView == null) {
                fallbackBackPress();
                return;
            }
            webView.evaluateJavascript(
                "window.__avHandleHardwareBack ? window.__avHandleHardwareBack() : null",
                result -> {
                    if ("true".equals(result)) {
                        return;
                    }
                    if ("false".equals(result)) {
                        fallbackBackPress();
                        return;
                    }
                    if (webView.canGoBack()) {
                        webView.goBack();
                    } else {
                        fallbackBackPress();
                    }
                }
            );
        }
    };

    private void fallbackBackPress() {
        backCallback.setEnabled(false);
        getOnBackPressedDispatcher().onBackPressed();
        backCallback.setEnabled(true);
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        getOnBackPressedDispatcher().addCallback(this, backCallback);
    }
}
