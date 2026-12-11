package ca.cody.drawergnomes;
import static org.junit.Assert.*;
import android.view.ViewGroup;
import android.webkit.WebView;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.robolectric.Robolectric;
import org.robolectric.RobolectricTestRunner;
import org.robolectric.android.controller.ActivityController;
import org.robolectric.annotation.Config;

@RunWith(RobolectricTestRunner.class)
@Config(sdk={36,37})
public class StartupTest {
    @Test public void coldStartLoadsBundledGameAndSurvivesFocusChanges(){
        try(ActivityController<MainActivity> controller=Robolectric.buildActivity(MainActivity.class)){
            MainActivity activity=controller.create().start().resume().visible().get();
            ViewGroup content=activity.findViewById(android.R.id.content);
            assertNotNull(content);
            ViewGroup root=(ViewGroup)content.getChildAt(0);
            assertTrue(root.getChildAt(0) instanceof WebView);
            WebView game=(WebView)root.getChildAt(0);
            assertEquals("https://appassets.androidplatform.net/assets/game/index.html",game.getUrl());
            activity.onWindowFocusChanged(false);
            activity.onWindowFocusChanged(true);
            controller.pause().resume();
            assertEquals("https://appassets.androidplatform.net/assets/game/index.html",game.getUrl());
        }
    }
}
