import { useCallback, useEffect, useRef, useState } from 'react';

const defaultFallback = (text) => {
  if (typeof window !== 'undefined') {
    window.location.href = `mailto:${text}`;
  }
};

/**
 * Copies text via the Clipboard API in secure contexts and invokes a fallback
 * handler (defaulting to mailto: navigation) when unavailable or rejected.
 */
export function useClipboard({ resetMs = 2200, onFallback } = {}) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef(null);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, []);

  const copyText = useCallback(
    async (text) => {
      const canUseClipboard =
        typeof navigator !== 'undefined' &&
        typeof navigator.clipboard?.writeText === 'function' &&
        typeof window !== 'undefined' &&
        Boolean(window.isSecureContext);

      if (canUseClipboard) {
        try {
          await navigator.clipboard.writeText(text);
          if (!isMountedRef.current) {
            return true;
          }
          if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
          }
          setCopied(true);
          timeoutRef.current = setTimeout(() => {
            if (isMountedRef.current) {
              setCopied(false);
            }
            timeoutRef.current = null;
          }, resetMs);
          return true;
        } catch {
          // Fall through to fallback when clipboard write fails.
        }
      }

      if (!isMountedRef.current) {
        return false;
      }

      const fallbackHandler = onFallback ?? defaultFallback;
      fallbackHandler(text);
      return false;
    },
    [resetMs, onFallback],
  );

  return { copied, copyText };
}
