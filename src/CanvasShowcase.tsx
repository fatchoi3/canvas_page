import React, { useRef, useEffect, useState } from 'react';
import { initEngine } from 'canvas-core';

interface Shape {
  type: 'circle' | 'rect';
  x: number;
  y: number;
  velocity: number;
}

const CanvasShowcase = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [engine, setEngine] = useState<any>(null);
  
  // 리액트 State는 UI 갱신용으로만 쓰고, 
  // 실제 애니메이션 계산은 실시간 참조가 가능한 Ref를 사용합니다.
  const shapesRef = useRef<Shape[]>([]);

  useEffect(() => {
    initEngine().then(setEngine);
  }, []);

  useEffect(() => {
    if (!engine || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const animate = () => {
      // 1. 화면 초기화
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // 2. 엔진에게 격자 그리라고 시키기
      engine.renderGrid(ctx, canvas.width, canvas.height);

      // 3. 엔진에게 도형들 업데이트하고 그리라고 시키기
      // Ref에 저장된 현재 도형 리스트를 넘겨주고, 업데이트된 리스트를 다시 Ref에 저장합니다.
      shapesRef.current = engine.renderShapes(ctx, shapesRef.current, canvas.width);

      requestAnimationFrame(animate);
    };

    const animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, [engine]);

  const addShape = (type: 'circle' | 'rect') => {
    const newShape: Shape = {
      type,
      x: 50,
      y: Math.random() * 300 + 50,
      velocity: (Math.random() + 1) * 2
    };
    // Ref를 직접 업데이트하여 애니메이션 루프가 즉시 인식하게 합니다.
    shapesRef.current = [...shapesRef.current, newShape];
  };

  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ marginBottom: '10px', display: 'flex', justifyContent: 'center', gap: '10px' }}>
        <button onClick={() => addShape('circle')}>원 추가</button>
        <button onClick={() => addShape('rect')}>사각형 추가</button>
        <button onClick={() => shapesRef.current = []} style={{ background: '#ff7675' }}>초기화</button>
      </div>
      <canvas 
        ref={canvasRef} 
        width={800} 
        height={400} 
        style={{ border: '2px solid #333', background: '#fff', borderRadius: '8px' }} 
      />
    </div>
  );
};

export default CanvasShowcase;