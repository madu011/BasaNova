import { Platform } from "react-native";
import { requireNativeModule } from "expo-modules-core";

let backgroundListenerModule;

function getBackgroundListenerModule() {
  if (Platform.OS !== "android") return null;
  if (!backgroundListenerModule) {
    backgroundListenerModule = requireNativeModule("BasaNovaBackgroundListener");
  }
  return backgroundListenerModule;
}

export function startBackgroundListening() {
  const module = getBackgroundListenerModule();
  if (!module) return false;
  module.start();
  return true;
}

export function stopBackgroundListening() {
  const module = getBackgroundListenerModule();
  if (!module) return false;
  module.stop();
  return true;
}
