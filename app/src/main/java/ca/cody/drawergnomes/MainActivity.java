package ca.cody.drawergnomes;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.os.Build;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.view.View;
import android.view.WindowInsets;
import android.widget.FrameLayout;
import android.widget.Toast;
import java.io.ByteArrayInputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.HashMap;
import java.util.Map;

/** Offline game assets, with native billing and consent-gated native advertising. */
public final class MainActivity extends Activity {
    private static final String ORIGIN = "https://appassets.androidplatform.net";
    private static final int EXPORT_SAVE = 101, IMPORT_SAVE = 102;
    private WebView web;
    private WorkshopBilling billing;
    private AdsController ads;
    boolean gameResumed=false;
    boolean noAds(){return billing!=null&&billing.has(WorkshopBilling.REMOVE_ADS);}
    void pauseForAd(Runnable show){if(web!=null)web.evaluateJavascript("window.setNativeAdVisible&&window.setNativeAdVisible(true);",ignored->{if(gameResumed&&!isFinishing())show.run();else{adVisible(false);adResult(false);}});}
    void adVisible(boolean visible){if(web!=null)web.evaluateJavascript("window.setNativeAdVisible&&window.setNativeAdVisible("+visible+");",null);}
    void adResult(boolean shown){if(web!=null)web.evaluateJavascript("window.nativeAdResult&&window.nativeAdResult("+shown+");",null);}
    void jarUpdate(String json){if(web!=null)web.evaluateJavascript("window.receiveJarSpend&&window.receiveJarSpend("+json+");",null);}
    void storeUpdate(String json){if(web!=null)web.evaluateJavascript("window.receiveWorkshopStore&&window.receiveWorkshopStore("+json+");",null);}
    private byte[] pendingSave;
    private ValueCallback<Uri[]> fileCallback;
    private static final int MAX_SAVE_BYTES = 4 * 1024 * 1024;

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(Color.rgb(222,247,255));
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            root.setOnApplyWindowInsetsListener((v, insets) -> {
                android.graphics.Insets bars = insets.getInsets(WindowInsets.Type.displayCutout());
                v.setPadding(bars.left,bars.top,bars.right,bars.bottom);
                return WindowInsets.CONSUMED;
            });
        } else root.setFitsSystemWindows(false);
        web = new WebView(this);
        web.setBackgroundColor(Color.rgb(222,247,255));
        root.addView(web,new FrameLayout.LayoutParams(-1,-1));
        setContentView(root);
        // The decor must exist and be attached before asking Android for its insets controller.
        root.post(this::enableImmersive);
        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(true);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setBlockNetworkLoads(true);
        settings.setSupportMultipleWindows(false);
        settings.setJavaScriptCanOpenWindowsAutomatically(false);
        settings.setTextZoom(100);
        WebView.setWebContentsDebuggingEnabled(false);
        web.addJavascriptInterface(new SaveBridge(),"DrawerGnomesNative");
        web.setWebViewClient(new WebViewClient() {
            @Override public void onPageFinished(WebView view,String url){if(billing!=null)billing.push();}
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return !isGameUrl(request.getUrl());
            }
            @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                Uri uri=request.getUrl();
                if(!isGameUrl(uri))return blocked();
                String path=uri.getPath();
                if(path==null||!path.startsWith("/assets/game/")||path.contains("..")||path.contains("\\"))return blocked();
                String asset=path.substring("/assets/".length());
                try {
                    InputStream in=getAssets().open(asset);
                    Map<String,String> headers=new HashMap<>();
                    headers.put("Cache-Control","no-store");
                    headers.put("Content-Security-Policy","default-src 'self' data: blob:; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; media-src 'self' data: blob:; connect-src 'none'; frame-src 'none'; object-src 'none'");
                    return new WebResourceResponse(mime(asset),"UTF-8",200,"OK",headers,in);
                } catch(Exception e){return blocked();}
            }
        });
        web.setWebChromeClient(new WebChromeClient(){
            @Override public boolean onShowFileChooser(WebView view,ValueCallback<Uri[]> callback,FileChooserParams params){
                if(fileCallback!=null)fileCallback.onReceiveValue(null);
                fileCallback=callback;
                Intent intent=new Intent(Intent.ACTION_OPEN_DOCUMENT);
                intent.addCategory(Intent.CATEGORY_OPENABLE);
                intent.setType("*/*");
                intent.putExtra(Intent.EXTRA_MIME_TYPES,new String[]{"application/json","text/plain","application/octet-stream"});
                try {startActivityForResult(intent,IMPORT_SAVE);}catch(Exception e){fileCallback.onReceiveValue(null);fileCallback=null;toast("No file picker is available.");}
                return true;
            }
        });
        billing=new WorkshopBilling(this);ads=new AdsController(this);
        web.loadUrl(ORIGIN+"/assets/game/index.html");
    }
    private void enableImmersive(){
        View decor = getWindow().getDecorView();
        if (Build.VERSION.SDK_INT >= 30) {
            // On first creation there may not be an attached controller yet. Focus retries it.
            if (!decor.isAttachedToWindow()) return;
            android.view.WindowInsetsController controller = decor.getWindowInsetsController();
            if (controller == null) return;
            controller.setSystemBarsBehavior(android.view.WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            controller.hide(WindowInsets.Type.systemBars());
        } else {
            decor.setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN
                | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN);
        }
    }
    @Override public void onWindowFocusChanged(boolean focus){super.onWindowFocusChanged(focus);if(focus)enableImmersive();}
    private static boolean isGameUrl(Uri uri){return "https".equals(uri.getScheme())&&"appassets.androidplatform.net".equals(uri.getHost());}
    private static WebResourceResponse blocked(){return new WebResourceResponse("text/plain","UTF-8",403,"Blocked",new HashMap<String,String>(),new ByteArrayInputStream(new byte[0]));}
    private static String mime(String path){if(path.endsWith(".html"))return "text/html";if(path.endsWith(".js"))return "application/javascript";if(path.endsWith(".css"))return "text/css";if(path.endsWith(".svg"))return "image/svg+xml";if(path.endsWith(".png"))return "image/png";if(path.endsWith(".woff2"))return "font/woff2";if(path.endsWith(".ttf"))return "font/ttf";if(path.endsWith(".json"))return "application/json";return "application/octet-stream";}
    private void toast(String message){Toast.makeText(this,message,Toast.LENGTH_LONG).show();}
    public final class SaveBridge {
        @JavascriptInterface public void preloadAd(){runOnUiThread(()->{if(ads!=null)ads.prepare();});}
        @JavascriptInterface public void showTimedAd(){runOnUiThread(()->{if(ads!=null)ads.show();});}
        @JavascriptInterface public void adPrivacy(){runOnUiThread(()->{if(ads!=null)ads.privacy();});}
        @JavascriptInterface public void spendJar(String request){runOnUiThread(()->{if(billing!=null)billing.spendJar(request);});}
        @JavascriptInterface public void refundJar(String request){runOnUiThread(()->{if(billing!=null)billing.refundJar(request);});}
        @JavascriptInterface public void storeState(){runOnUiThread(()->{if(billing!=null)billing.push();});}
        @JavascriptInterface public void purchase(String id){runOnUiThread(()->{if(billing!=null)billing.purchase(id);});}
        @JavascriptInterface public void restorePurchases(){runOnUiThread(()->{if(billing!=null)billing.restore();});}
        @JavascriptInterface public void resetTestPurchases(){runOnUiThread(()->{if(billing!=null)billing.resetTest();});}
        @JavascriptInterface public void exportSave(String json){
            if(json==null)return;
            final byte[] bytes=json.getBytes(StandardCharsets.UTF_8);
            if(bytes.length>MAX_SAVE_BYTES){runOnUiThread(()->toast("Save is too large to export."));return;}
            runOnUiThread(()->{
                if(pendingSave!=null){toast("Finish the current export first.");return;}
                pendingSave=bytes;
                Intent intent=new Intent(Intent.ACTION_CREATE_DOCUMENT);
                intent.addCategory(Intent.CATEGORY_OPENABLE);
                intent.setType("application/json");
                intent.putExtra(Intent.EXTRA_TITLE,"drawer-gnomes-save.json");
                try{startActivityForResult(intent,EXPORT_SAVE);}catch(Exception e){pendingSave=null;toast("No file picker is available.");}
            });
        }
    }
    @Override protected void onActivityResult(int request,int result,Intent data){
        super.onActivityResult(request,result,data);
        if(request==IMPORT_SAVE){if(fileCallback!=null){fileCallback.onReceiveValue(result==RESULT_OK&&data!=null&&data.getData()!=null?new Uri[]{data.getData()}:null);fileCallback=null;}return;}
        if(request==EXPORT_SAVE){byte[] bytes=pendingSave;pendingSave=null;if(result!=RESULT_OK||data==null||data.getData()==null||bytes==null)return;try(OutputStream out=getContentResolver().openOutputStream(data.getData())){if(out==null)throw new java.io.IOException();out.write(bytes);toast("Save exported.");}catch(Exception e){toast("Could not export the save. Please try again.");}}
    }
    @Override public void onBackPressed(){
        if(web==null){finish();return;}
        web.evaluateJavascript("(function(){var m=document.getElementById('modal');if(m&&m.open){m.close();return true;}if(typeof activeSheet!=='undefined'&&activeSheet){closeGameSheet();return true;}var w=document.getElementById('workshop');if(w&&!w.classList.contains('show')){page('workshop',document.querySelector('nav button'));return true;}return false;})()",handled->{if(!"true".equals(handled))finish();});
    }
    @Override protected void onPause(){gameResumed=false;if(web!=null){web.evaluateJavascript("window.dispatchEvent(new Event('pagehide'));",null);web.onPause();}super.onPause();}
    @Override protected void onResume(){gameResumed=true;super.onResume();if(billing!=null)billing.restore();if(web!=null){web.onResume();web.evaluateJavascript("window.dispatchEvent(new Event('pageshow'));",null);}}
    @Override protected void onDestroy(){if(ads!=null)ads.close();if(billing!=null)billing.close();if(fileCallback!=null)fileCallback.onReceiveValue(null);if(web!=null){web.removeJavascriptInterface("DrawerGnomesNative");web.destroy();web=null;}super.onDestroy();}
}
