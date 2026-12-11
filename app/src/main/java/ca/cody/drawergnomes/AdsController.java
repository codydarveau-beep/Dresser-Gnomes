package ca.cody.drawergnomes;

import android.os.SystemClock;
import com.google.android.gms.ads.AdRequest;
import com.google.android.gms.ads.AdError;
import com.google.android.gms.ads.FullScreenContentCallback;
import com.google.android.gms.ads.LoadAdError;
import com.google.android.gms.ads.MobileAds;
import com.google.android.gms.ads.interstitial.InterstitialAd;
import com.google.android.gms.ads.interstitial.InterstitialAdLoadCallback;
import com.google.android.ump.ConsentInformation;
import com.google.android.ump.ConsentRequestParameters;
import com.google.android.ump.UserMessagingPlatform;

/** Native interstitials, separate from the offline game WebView. Live IDs are build-time configuration. */
final class AdsController {
 private final MainActivity activity; private InterstitialAd ad; private boolean consentStarted=false,initialized=false,initializing=false,loading=false,destroyed=false; private long lastShown=0,loadedAt=0;
 AdsController(MainActivity activity){this.activity=activity;}
 private String unit(){return BuildConfig.SHOP_TEST_MODE?"ca-app-pub-3940256099942544/1033173712":BuildConfig.ADMOB_INTERSTITIAL_ID;}
 void prepare(){if(destroyed||activity.noAds()||unit().isEmpty())return;if(!consentStarted){consentStarted=true;ConsentInformation consent=UserMessagingPlatform.getConsentInformation(activity);consent.requestConsentInfoUpdate(activity,new ConsentRequestParameters.Builder().build(),()->UserMessagingPlatform.loadAndShowConsentFormIfRequired(activity,error->initializeIfAllowed()),error->initializeIfAllowed());initializeIfAllowed();}else initializeIfAllowed();}
 private void initializeIfAllowed(){if(destroyed||activity.noAds()||!UserMessagingPlatform.getConsentInformation(activity).canRequestAds())return;if(initialized){load();return;}if(initializing)return;initializing=true;new Thread(()->MobileAds.initialize(activity,status->activity.runOnUiThread(()->{initializing=false;initialized=true;load();}))).start();}
 private void load(){if(destroyed||activity.noAds()||loading||ad!=null||!initialized)return;loading=true;InterstitialAd.load(activity,unit(),new AdRequest.Builder().build(),new InterstitialAdLoadCallback(){@Override public void onAdLoaded(InterstitialAd result){loading=false;if(destroyed||activity.noAds())return;ad=result;loadedAt=SystemClock.elapsedRealtime();}@Override public void onAdFailedToLoad(LoadAdError error){loading=false;ad=null;}});}
 void show(){if(destroyed||!activity.gameResumed||activity.isFinishing()||activity.noAds()||SystemClock.elapsedRealtime()-lastShown<180000&&lastShown!=0){activity.adResult(false);return;}if(ad!=null&&SystemClock.elapsedRealtime()-loadedAt>3500000)ad=null;if(ad==null){prepare();activity.adResult(false);return;}InterstitialAd shown=ad;ad=null;shown.setFullScreenContentCallback(new FullScreenContentCallback(){@Override public void onAdShowedFullScreenContent(){lastShown=SystemClock.elapsedRealtime();activity.adVisible(true);}@Override public void onAdDismissedFullScreenContent(){activity.adVisible(false);activity.adResult(true);load();}@Override public void onAdFailedToShowFullScreenContent(AdError error){activity.adVisible(false);activity.adResult(false);load();}});activity.pauseForAd(()->shown.show(activity));}
 void privacy(){UserMessagingPlatform.showPrivacyOptionsForm(activity,error->{if(error==null)prepare();});}
 void close(){destroyed=true;ad=null;}
}
