import { useCallback, useEffect, useState } from 'react';
import { LocaleCode } from '../types/cms';

function urlBase64ToUint8Array(base64String: string): Uint8Array<ArrayBuffer> {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = window.atob(base64);
  const buffer = new ArrayBuffer(rawData.length);
  const outputArray = new Uint8Array(buffer);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

export type PushState = 'unsupported' | 'prompt' | 'subscribed' | 'denied';

export function usePushNotifications(locale: LocaleCode) {
  const [pushState, setPushState] = useState<PushState>('prompt');
  const [busy, setBusy] = useState(false);
  const [subscriberCount, setSubscriberCount] = useState<number>(0);

  const refreshStats = useCallback(async () => {
    try {
      const resp = await fetch('/api/push/stats');
      if (resp.ok) {
        const data = (await resp.json()) as { totalSubscribers?: number };
        setSubscriberCount(data.totalSubscribers ?? 0);
      }
    } catch {
      // ignore offline
    }
  }, []);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      !('Notification' in window) ||
      !('serviceWorker' in navigator) ||
      !('PushManager' in window)
    ) {
      setPushState('unsupported');
      return;
    }

    if (Notification.permission === 'denied') {
      setPushState('denied');
    } else {
      navigator.serviceWorker.ready
        .then((reg) => reg.pushManager.getSubscription())
        .then((sub) => {
          setPushState(sub ? 'subscribed' : 'prompt');
        })
        .catch(() => {
          setPushState('prompt');
        });
    }

    void refreshStats();
  }, [refreshStats]);

  const subscribe = async (): Promise<boolean> => {
    if (pushState === 'unsupported') return false;
    setBusy(true);
    try {
      const permission = await Notification.requestPermission();
      if (permission !== 'granted') {
        setPushState(permission === 'denied' ? 'denied' : 'prompt');
        return false;
      }

      const keyResp = await fetch('/api/push/vapid-public-key');
      if (!keyResp.ok) throw new Error('Could not load VAPID public key');
      const { publicKey } = (await keyResp.json()) as { publicKey: string };

      const registration = await navigator.serviceWorker.ready;
      const existingSub = await registration.pushManager.getSubscription();
      const subscription =
        existingSub ||
        (await registration.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: urlBase64ToUint8Array(publicKey),
        }));

      const subResp = await fetch('/api/push/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subscription: subscription.toJSON(), language: locale }),
      });

      if (subResp.ok) {
        const data = (await subResp.json()) as { totalSubscribers?: number };
        if (typeof data.totalSubscribers === 'number') {
          setSubscriberCount(data.totalSubscribers);
        }
        setPushState('subscribed');
        return true;
      }
      return false;
    } catch (err) {
      console.warn('Web Push subscription error:', err);
      return false;
    } finally {
      setBusy(false);
    }
  };

  const unsubscribe = async (): Promise<void> => {
    if (!('serviceWorker' in navigator)) return;
    setBusy(true);
    try {
      const registration = await navigator.serviceWorker.ready;
      const sub = await registration.pushManager.getSubscription();
      if (sub) {
        await fetch('/api/push/unsubscribe', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ endpoint: sub.endpoint }),
        });
        await sub.unsubscribe();
      }
      setPushState('prompt');
      await refreshStats();
    } catch (err) {
      console.warn('Unsubscribe error:', err);
    } finally {
      setBusy(false);
    }
  };

  return {
    pushState,
    busy,
    subscriberCount,
    subscribe,
    unsubscribe,
    refreshStats,
  };
}
