package expo.modules.basanovabackgroundlistener

import android.content.Intent
import android.os.Build
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

class BasaNovaBackgroundListenerModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("BasaNovaBackgroundListener")

    Function("start") {
      val context = appContext.reactContext
        ?: throw IllegalStateException("BasaNova is not ready to start background listening.")
      val intent = Intent(context, BasaNovaMicrophoneService::class.java)

      if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
        context.startForegroundService(intent)
      } else {
        context.startService(intent)
      }
      true
    }

    Function("stop") {
      val context = appContext.reactContext
      if (context != null) {
        context.stopService(Intent(context, BasaNovaMicrophoneService::class.java))
      }
      true
    }
  }
}
