import { useEffect, useRef, useState } from 'react';

type Turnstile = {
  render(element: HTMLElement, options: {
    sitekey: string;
    action: string;
    callback: (token: string) => void;
    'expired-callback': () => void;
    'error-callback': () => void;
  }): string;
  reset(id: string): void;
  remove(id: string): void;
};

let scriptLoad: Promise<Turnstile> | undefined;

function loadTurnstile() {
  const browser = window as Window & { turnstile?: Turnstile };
  if (browser.turnstile) return Promise.resolve(browser.turnstile);
  scriptLoad ??= new Promise<Turnstile>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.async = true;
    const fail = () => {
      script.remove();
      scriptLoad = undefined;
      reject(new Error('Turnstile unavailable'));
    };
    script.onerror = fail;
    script.onload = () => browser.turnstile ? resolve(browser.turnstile) : fail();
    document.head.append(script);
  });
  return scriptLoad;
}

export default function ContactVerification({ siteKey, attempt, onToken }: {
  siteKey: string;
  attempt: number;
  onToken: (token: string) => void;
}) {
  const container = useRef<HTMLDivElement>(null);
  const widget = useRef<{ api: Turnstile; id: string }>();
  const [failed, setFailed] = useState(false);
  const [loadAttempt, setLoadAttempt] = useState(0);

  useEffect(() => {
    let disposed = false;
    loadTurnstile().then(api => {
      if (disposed || !container.current) return;
      const id = api.render(container.current, {
        sitekey: siteKey,
        action: 'contact',
        callback: token => { setFailed(false); onToken(token); },
        'expired-callback': () => onToken(''),
        'error-callback': () => { onToken(''); setFailed(true); },
      });
      widget.current = { api, id };
    }).catch(() => { if (!disposed) setFailed(true); });
    return () => {
      disposed = true;
      if (widget.current) widget.current.api.remove(widget.current.id);
      widget.current = undefined;
    };
  }, [siteKey, onToken, loadAttempt]);

  useEffect(() => {
    if (attempt && widget.current) widget.current.api.reset(widget.current.id);
  }, [attempt]);

  return (
    <div>
      <div ref={container} />
      {failed && (
        <button type="button" className="underline" onClick={() => {
          setFailed(false);
          setLoadAttempt(previous => previous + 1);
        }}>
          Retry verification
        </button>
      )}
    </div>
  );
}
