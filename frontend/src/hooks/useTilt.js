import { useSpring } from 'framer-motion';

/* 3D tilt toward the mouse pointer */
export default function useTilt(max = 10) {
  const rx = useSpring(0, { stiffness: 180, damping: 18 });
  const ry = useSpring(0, { stiffness: 180, damping: 18 });
  return {
    style: { rotateX: rx, rotateY: ry },
    onPointerMove: e => {
      if (e.pointerType !== 'mouse') return;
      const r = e.currentTarget.getBoundingClientRect();
      ry.set(((e.clientX - r.left) / r.width - 0.5) * max * 2);
      rx.set(-((e.clientY - r.top) / r.height - 0.5) * max * 2);
    },
    onPointerLeave: () => { rx.set(0); ry.set(0); }
  };
}
