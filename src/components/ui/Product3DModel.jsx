import React, { useEffect, useRef, useState } from 'react';
import { ImageOff } from 'lucide-react';
import './Product3DModel.css';

export function Product3DModel({
  image,
  name = 'Product',
  size = 'card',
  interactive = false,
  zoomed = false,
  presetAngle = null,
  className = ''
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const [dragAngles, setDragAngles] = useState(null);
  const dragStateRef = useRef({ dragging: false, startX: 0, startY: 0, baseY: -22, baseX: 7 });

  useEffect(() => {
    setDragAngles(null);
    setImgFailed(false);
  }, [image, presetAngle?.x, presetAngle?.y]);

  const baseAngle = presetAngle || { x: 7, y: -22 };
  const activeX = dragAngles ? dragAngles.x : baseAngle.x;
  const activeY = dragAngles ? dragAngles.y : baseAngle.y;

  const handlePointerDown = (e) => {
    if (!interactive) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    dragStateRef.current = {
      dragging: true,
      startX: e.clientX,
      startY: e.clientY,
      baseY: activeY,
      baseX: activeX
    };
  };

  const handlePointerMove = (e) => {
    if (!interactive || !dragStateRef.current.dragging) return;
    const dx = e.clientX - dragStateRef.current.startX;
    const dy = e.clientY - dragStateRef.current.startY;
    const nextY = dragStateRef.current.baseY + dx * 0.45;
    const nextX = Math.max(-24, Math.min(24, dragStateRef.current.baseX - dy * 0.25));
    setDragAngles({ x: nextX, y: nextY });
  };

  const handlePointerUp = () => {
    if (!interactive) return;
    dragStateRef.current.dragging = false;
  };

  if (imgFailed || !image) {
    return (
      <div className={`fl-3d-wrap is-${size} ${className}`}>
        <div className="fl-3d-fallback">
          <ImageOff size={size === 'lg' ? 28 : 18} />
        </div>
      </div>
    );
  }

  const boxStyle = interactive
    ? {
        transform: `scale(${zoomed ? 1.24 : 1}) rotateX(${activeX}deg) rotateY(${activeY}deg)`
      }
    : undefined;

  return (
    <div
      className={`fl-3d-wrap is-${size} ${interactive ? 'is-interactive' : ''} ${zoomed ? 'is-zoomed' : ''} ${className}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      title={interactive ? 'Drag to rotate 3D product' : undefined}
    >
      <div className="fl-3d-scene">
        <div className="fl-3d-cuboid" style={boxStyle}>
          {/* Front Face */}
          <div className="fl-3d-face fl-3d-front">
            <img
              src={image}
              alt={name}
              decoding="async"
              draggable={false}
              onError={() => setImgFailed(true)}
            />
            <span className="fl-3d-sheen" aria-hidden="true" />
          </div>

          {/* Back Face */}
          <div className="fl-3d-face fl-3d-back" aria-hidden="true">
            <img src={image} alt="" decoding="async" draggable={false} />
          </div>

          {/* Left Spine */}
          <div className="fl-3d-face fl-3d-left" aria-hidden="true">
            <img src={image} alt="" decoding="async" draggable={false} />
            <span className="fl-3d-spine-shade" />
          </div>

          {/* Right Spine */}
          <div className="fl-3d-face fl-3d-right" aria-hidden="true">
            <img src={image} alt="" decoding="async" draggable={false} />
            <span className="fl-3d-spine-shade is-deep" />
          </div>

          {/* Top Lid */}
          <div className="fl-3d-face fl-3d-top" aria-hidden="true">
            <img src={image} alt="" decoding="async" draggable={false} />
            <span className="fl-3d-top-light" />
          </div>

          {/* Bottom Base */}
          <div className="fl-3d-face fl-3d-bottom" aria-hidden="true" />
        </div>
      </div>

      {/* Soft Contact Floor Shadow (zero outer frame) */}
      <span className="fl-3d-floor-shadow" aria-hidden="true" />
    </div>
  );
}
