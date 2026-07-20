import { ref, onMounted, onUnmounted } from 'vue';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const deferredPrompt = ref<BeforeInstallPromptEvent | null>(null);
const canInstall = ref(false);

export function usePwaInstall() {
  const handler = (e: Event) => {
    e.preventDefault();
    deferredPrompt.value = e as BeforeInstallPromptEvent;
    canInstall.value = true;
  };

  onMounted(() => {
    window.addEventListener('beforeinstallprompt', handler);
    window.addEventListener('appinstalled', () => {
      canInstall.value = false;
      deferredPrompt.value = null;
    });
  });

  onUnmounted(() => {
    window.removeEventListener('beforeinstallprompt', handler);
  });

  const install = async () => {
    if (!deferredPrompt.value) return;
    await deferredPrompt.value.prompt();
    await deferredPrompt.value.userChoice;
    deferredPrompt.value = null;
    canInstall.value = false;
  };

  return { canInstall, install };
}
