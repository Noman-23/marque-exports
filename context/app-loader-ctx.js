'use client';
import { SplashScreen } from '@/components/splash-screen';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useState, useRef, createContext, useContext, useEffect } from 'react';

export const AppReadyContext = createContext(false);

export function AppLoader({ children }) {
  const [ready, setReady] = useState(false);

  // useEffect(() => {
  //   if (!ready) {
  //     console.log('not ready');
  //     document.body.style.overflowY = 'hidden';
  //     document.body.style.height = '100vh';
  //   }
  // }, [ready]);

  return (
    <AppReadyContext.Provider value={ready}>
      {/* {!ready && (
        <>
          <SplashScreen onFinish={() => setReady(true)} />
          <InitialPage />
        </>
      )} */}
      <SplashScreen onFinish={() => setReady(true)} />
      <InitialPage />

      {children}
    </AppReadyContext.Provider>
  );
}

export const useAppReadyCtx = () => {
  const context = useContext(AppReadyContext);

  if (context === undefined) {
    throw new Error('useAppReadyCtx must be used inside AppLoader');
  }

  return context;
};

function InitialPage() {
  const ref = useRef();
  useGSAP(() => {
    gsap.to(ref.current, {
      y: '-100%',
      duration: 0.75,
      delay: 3,
      ease: 'power2.inOut',
    });
  }, []);
  return (
    <div
      ref={ref}
      initial={{ y: '0%' }}
      animate={{ y: '-100%' }}
      transition={{
        duration: 0.75,
        ease: [0.76, 0, 0.24, 1],
        delay: 3,
      }}
      className='fixed inset-0 bg-neutral-400 z-40'
    />
  );
}
