import React, { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ChevronUp, ChevronDown, ZoomIn, MoveVertical } from 'lucide-react';
import CertificateCard from './CertificateCard';
import { getWrappedOffset, getCardTransform } from '../utils/carouselMath';

const DRAG_PIXELS_PER_CARD = 150;

const CertificateVerticalCarousel = ({ certs, ownerName, onOpenLightbox }) => {
  const stageRef = useRef(null);
  const cardRefs = useRef([]);

  const playheadRef = useRef({ progress: 0 });
  const tweenRef = useRef(null);
  const dragStateRef = useRef({
    active: false,
    pointerId: null,
    startY: 0,
    startProgress: 0,
    moved: false,
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const count = certs.length;

  const renderAtProgress = useCallback(
    (progress) => {
      if (count <= 1) return;

      for (let i = 0; i < count; i += 1) {
        const el = cardRefs.current[i];
        if (!el) continue;

        const delta = getWrappedOffset(i, progress, count);
        const { yPercent, scale, opacity, zIndex, visible } =
          getCardTransform(delta);

        gsap.set(el, {
          yPercent,
          scale,
          opacity,
          zIndex,
          visibility: visible ? 'visible' : 'hidden',
          pointerEvents: visible ? 'auto' : 'none',
        });
      }
    },
    [count]
  );

  const animateToProgress = useCallback(
    (targetProgress) => {
      if (count <= 1) return;

      const snapped = Math.round(targetProgress);
      const nextActive = ((snapped % count) + count) % count;
      setActiveIndex(nextActive);

      if (tweenRef.current) {
        tweenRef.current.kill();
      }

      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      tweenRef.current = gsap.to(playheadRef.current, {
        progress: snapped,
        duration: prefersReducedMotion ? 0.01 : 0.52,
        ease: 'power3.out',
        overwrite: true,
        onUpdate: () => {
          renderAtProgress(playheadRef.current.progress);
        },
      });
    },
    [count, renderAtProgress]
  );

  const stepBy = useCallback(
    (delta) => {
      const currentTarget = Math.round(playheadRef.current.progress);
      animateToProgress(currentTarget + delta);
    },
    [animateToProgress]
  );

  const focusCard = useCallback(
    (targetIndex) => {
      if (dragStateRef.current.moved || count <= 1) return;
      const currentProgress = Math.round(playheadRef.current.progress);
      const delta = getWrappedOffset(targetIndex, currentProgress, count);
      if (delta !== 0) {
        animateToProgress(currentProgress + delta);
      }
    },
    [animateToProgress, count]
  );

  useEffect(() => {
    playheadRef.current.progress = 0;
    if (count > 1) {
      renderAtProgress(0);
    }

    return () => {
      if (tweenRef.current) {
        tweenRef.current.kill();
        tweenRef.current = null;
      }
    };
  }, [count, renderAtProgress]);

  const handlePointerDown = (event) => {
    if (count <= 1) return;
    // Allow normal clicks on links and buttons inside cards without hijacking them
    if (event.target.closest('a, button.cert-plaque__inspect-btn')) return;

    if (tweenRef.current) {
      tweenRef.current.kill();
    }

    dragStateRef.current = {
      active: true,
      pointerId: event.pointerId,
      startY: event.clientY,
      startProgress: playheadRef.current.progress,
      moved: false,
      captured: false,
    };
  };

  const handlePointerMove = (event) => {
    const drag = dragStateRef.current;
    if (!drag.active || count <= 1) return;

    const deltaY = drag.startY - event.clientY;
    if (!drag.moved && Math.abs(deltaY) > 6) {
      drag.moved = true;
      if (stageRef.current?.setPointerCapture && !drag.captured) {
        try {
          stageRef.current.setPointerCapture(event.pointerId);
          drag.captured = true;
        } catch {
          // Ignore capture failures on synthetic events
        }
      }
    }

    if (!drag.moved) return;

    const nextProgress = drag.startProgress + deltaY / DRAG_PIXELS_PER_CARD;
    playheadRef.current.progress = nextProgress;
    renderAtProgress(nextProgress);

    const liveActive = ((Math.round(nextProgress) % count) + count) % count;
    setActiveIndex(liveActive);
  };

  const finishDrag = (event) => {
    const drag = dragStateRef.current;
    if (!drag.active) return;

    drag.active = false;

    if (
      drag.captured &&
      stageRef.current?.releasePointerCapture &&
      drag.pointerId !== null &&
      event?.pointerId === drag.pointerId
    ) {
      try {
        stageRef.current.releasePointerCapture(drag.pointerId);
      } catch {
        // Ignore release errors
      }
    }
    drag.captured = false;

    if (drag.moved) {
      animateToProgress(playheadRef.current.progress);
      window.setTimeout(() => {
        dragStateRef.current.moved = false;
      }, 60);
    }
  };

  const handleKeyDown = (event) => {
    if (count <= 1) return;
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      stepBy(-1);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      stepBy(1);
    }
  };

  if (count === 0) return null;

  if (count === 1) {
    return (
      <div className="vc-single-wrap">
        <div className="vc-single-card">
          <CertificateCard
            cert={certs[0]}
            ownerName={ownerName}
            isActive
            shouldLoadThumb
            onOpen={() => onOpenLightbox(0)}
          />
        </div>
      </div>
    );
  }

  const isNearActive = (index) =>
    Math.abs(getWrappedOffset(index, activeIndex, count)) <= 3;

  return (
    <div
      className="vc-wrapper"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label="Vertical certificates carousel. Drag vertically, click cards, or use Up and Down arrow keys."
    >
      {/* Main Vertical GSAP Carousel Stage */}
      <div
        className="vc-stage"
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
      >
        <ul className="vc-cards">
          {certs.map((cert, index) => {
            const isActive = index === activeIndex;
            return (
              <li
                key={`${cert.link || cert.title}-${index}`}
                className={`vc-card-item${isActive ? ' vc-card-item--active' : ''}`}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
              >
                <CertificateCard
                  cert={cert}
                  ownerName={ownerName}
                  isActive={isActive}
                  shouldLoadThumb={isNearActive(index)}
                  onSelectCard={() => focusCard(index)}
                  onOpen={() => {
                    if (!dragStateRef.current.moved) {
                      onOpenLightbox(index);
                    }
                  }}
                />
              </li>
            );
          })}
        </ul>
      </div>

      {/* Controls Bar below the stage (Prev / Counter / Full Preview / Next) */}
      <div className="vc-controls">
        <button
          type="button"
          className="vc-btn"
          onClick={() => stepBy(-1)}
          aria-label="Previous certificate"
        >
          <ChevronUp size={19} />
          <span>Prev</span>
        </button>

        <div className="vc-status">
          <span className="vc-counter">
            <strong>{String(activeIndex + 1).padStart(2, '0')}</strong>
            <span> / {String(count).padStart(2, '0')}</span>
          </span>
          <span className="vc-hint">
            <MoveVertical size={13} aria-hidden="true" />
            <span>Drag vertically or click cards</span>
          </span>
        </div>

        <button
          type="button"
          className="vc-btn vc-btn--inspect"
          onClick={() => onOpenLightbox(activeIndex)}
        >
          <ZoomIn size={16} />
          <span>Full Preview</span>
        </button>

        <button
          type="button"
          className="vc-btn"
          onClick={() => stepBy(1)}
          aria-label="Next certificate"
        >
          <span>Next</span>
          <ChevronDown size={19} />
        </button>
      </div>
    </div>
  );
};

export default CertificateVerticalCarousel;
