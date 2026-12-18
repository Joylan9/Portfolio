'use client';

import { useScroll } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect } from "react";

// The page has two scrollers: drei's box (drives the 3D) and the page itself
// (canvas + the hire section below it). Only one may move at a time:
// the page stays locked until the 3D story reaches its end, and while the
// page is scrolled down the 3D box is frozen so scrolling up returns to it.
const setPageLock = (locked: boolean) => {
  const v = locked ? 'hidden' : '';
  document.documentElement.style.overflow = v;
  document.body.style.overflow = v;
};

const PageScrollGate = () => {
  const { el } = useScroll();

  useEffect(() => {
    setPageLock(true);
    const onPageScroll = () => {
      el.style.overflowY = window.scrollY > 0 ? 'hidden' : 'auto';
    };
    onPageScroll(); // the browser may restore a scrolled page on reload
    window.addEventListener('scroll', onPageScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onPageScroll);
      setPageLock(false);
      el.style.overflowY = 'auto';
    };
  }, [el]);

  useFrame(() => {
    const atEnd = el.scrollTop >= el.scrollHeight - el.clientHeight - 2;
    const shouldLock = !atEnd && window.scrollY === 0;
    // Read the live style (not a ref) so a remount's cleanup can't leave it wrong.
    if (shouldLock !== (document.documentElement.style.overflow === 'hidden')) {
      setPageLock(shouldLock);
    }
  });

  return null;
};

export default PageScrollGate;
