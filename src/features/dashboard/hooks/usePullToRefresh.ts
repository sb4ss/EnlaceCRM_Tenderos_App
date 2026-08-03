import { useRef, useCallback, type RefObject } from 'react';

interface PullToRefreshOptions {
  /** Cuántos px hay que jalar hacia abajo para disparar el refresco. Default: 80 */
  threshold?: number;
  /** Función async que se ejecuta al soltar. Debe resolver cuando termine el refresco. */
  onRefresh: () => Promise<void>;
  /** Altura base del header (la que tiene normalmente, sin jalar), en px. Default: 0 */
  headerBaseHeight?: number;
  /** Cuánto crece el header como máximo por encima de su altura base, en px. Default: 40 */
  maxHeaderStretch?: number;
}

interface PullToRefreshReturn {
  /** Callback ref: ponlo en el contenedor que tiene el scroll vertical (el que hace pull-to-refresh). */
  containerRef: (node: HTMLDivElement | null) => void;

  /** Ref para el elemento indicador visual (spinner / ícono de flecha). */
  indicatorRef: RefObject<HTMLDivElement | null>;

  /** Ref para el header (ej. app-header-banner). Crece de altura mientras se jala. */
  headerRef: RefObject<HTMLDivElement | null>;
}

/**
 * usePullToRefresh
 *
 * @example
 * const { containerRef, indicatorRef, headerRef } = usePullToRefresh({ onRefresh: handleRefresh });
 * return (
 *   <>
 *     <div ref={headerRef} className="app-header-banner">...</div>
 *     <div ref={containerRef} style={{ overflowY: 'auto' }}>
 *       <div ref={indicatorRef} className="ptr-indicator" />
 *       ...contenido scrollable...
 *     </div>
 *   </>
 * );
 */ 
export const usePullToRefresh = ({
  threshold = 250,
  onRefresh,
  headerBaseHeight = 0,
  maxHeaderStretch = 120,
}: PullToRefreshOptions): PullToRefreshReturn => {
  // Ref interno real del nodo DOM con scroll (usado por los handlers de touch)
  const containerNodeRef = useRef<HTMLDivElement | null>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  // Referencias internas que no necesitan re-render
  const startYRef = useRef<number>(0);
  const currentPullRef = useRef<number>(0);
  const isRefreshingRef = useRef<boolean>(false);
  const isPullingRef = useRef<boolean>(false);

  const setIndicator = useCallback((pull: number, refreshing: boolean) => {
    const el = indicatorRef.current;
    if (!el) return;

    if (refreshing) {
      el.style.transform = 'translateY(60px) rotate(0deg)';
      el.style.opacity = '1';
      el.classList.add('ptr-spinning');
    } else if (pull > 0) {
      const clamped = Math.min(pull, threshold);
      const progress = clamped / threshold;
      const translateY = clamped * 0.6; // El indicador sigue al dedo pero más lento
      const rotation = progress * 180;
      el.style.transform = `translateY(${translateY}px) rotate(${rotation}deg)`;
      el.style.opacity = `${Math.min(progress * 1.2, 1)}`;
      el.classList.remove('ptr-spinning');
    } else {
      el.style.transform = 'translateY(0px) rotate(0deg)';
      el.style.opacity = '0';
      el.classList.remove('ptr-spinning');
    }
  }, [threshold]);

  // Hace crecer el HEADER mientras se jala (ej. app-header-banner).
  // `animated` agrega transición suave al soltar / terminar el refresco.
  const setContainerStretch = useCallback((pull: number, refreshing: boolean, animated: boolean) => {
    const el = headerRef.current;
    if (!el) return;

    el.style.transition = animated ? 'height 0.15s ease-out' : 'none';

    if (refreshing) {
      el.style.height = `${headerBaseHeight + maxHeaderStretch}px`;
      return;
    }

    if (pull > 0) {
      const clamped = Math.min(pull, threshold);
      const progress = clamped / threshold;
      el.style.height = `${headerBaseHeight + progress * maxHeaderStretch}px`;
    } else {
      el.style.height = headerBaseHeight ? `${headerBaseHeight}px` : '';
    }
  }, [threshold, headerBaseHeight, maxHeaderStretch]);

  const handleTouchStart = useCallback((e: TouchEvent) => {
    const container = containerNodeRef.current;
    if (!container || isRefreshingRef.current) return;

    // Solo activamos si el scroll está en el tope (scrollTop === 0)
    if (container.scrollTop > 0) return;

    startYRef.current = e.touches[0].clientY;
    isPullingRef.current = true;
  }, []);

  const handleTouchMove = useCallback((e: TouchEvent) => {
    if (!isPullingRef.current || isRefreshingRef.current) return;
    const container = containerNodeRef.current;
    if (!container || container.scrollTop > 0) {
      isPullingRef.current = false;
      return;
    }

    const currentY = e.touches[0].clientY;
    const pull = currentY - startYRef.current;

    if (pull <= 0) {
      currentPullRef.current = 0;
      setIndicator(0, false);
      setContainerStretch(0, false, false);
      return;
    }

    // Aplicamos resistencia: jalar se vuelve progresivamente más difícil
    const resistance = 0.3;
    currentPullRef.current = pull * resistance;
    setIndicator(currentPullRef.current, false);
    setContainerStretch(currentPullRef.current, false, false); // sin transición: sigue al dedo en tiempo real

    // Prevenimos el scroll nativo mientras jalamos hacia abajo
    if (pull > 5) {
      e.preventDefault();
    }
  }, [setIndicator, setContainerStretch]);

  const handleTouchEnd = useCallback(async () => {
    if (!isPullingRef.current) return;
    isPullingRef.current = false;

    const pulled = currentPullRef.current;
    currentPullRef.current = 0;

    if (pulled < threshold) {
      // No alcanzó el umbral: devolver todo a su tamaño normal
      setIndicator(0, false);
      setContainerStretch(0, false, true);
      return;
    }

    // ¡Umbral alcanzado! Disparar refresco
    isRefreshingRef.current = true;
    setIndicator(0, true); // Muestra el spinner
    setContainerStretch(0, true, true); // Mantiene el header estirado mientras refresca

    try {
      await onRefresh();
    } finally {
      isRefreshingRef.current = false;
      setIndicator(0, false);
      setContainerStretch(0, false, true); // Vuelve a su tamaño normal con transición suave
    }
  }, [threshold, onRefresh, setIndicator, setContainerStretch]);

  // Callback ref: se llama cuando el DOM del contenedor aparece/desaparece.
  // Aquí es donde realmente se registran y limpian los listeners.
  const setContainerRef = useCallback((node: HTMLDivElement | null) => {
    const prev = containerNodeRef.current;

    // Remover listeners del nodo anterior si existía
    if (prev) {
      prev.removeEventListener('touchstart', handleTouchStart);
      prev.removeEventListener('touchmove', handleTouchMove);
      prev.removeEventListener('touchend', handleTouchEnd);
    }

    containerNodeRef.current = node;

    if (node) {
      node.addEventListener('touchstart', handleTouchStart, { passive: true });
      node.addEventListener('touchmove', handleTouchMove, { passive: false });
      node.addEventListener('touchend', handleTouchEnd, { passive: true });
    }
  }, [handleTouchStart, handleTouchMove, handleTouchEnd]);

  return {
    containerRef: setContainerRef,
    indicatorRef,
    headerRef,
  };
};