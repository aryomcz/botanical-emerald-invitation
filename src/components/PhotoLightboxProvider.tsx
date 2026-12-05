"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useState,
} from "react";
import dynamic from "next/dynamic";
import type { LightboxSlide } from "@/lib/invitation-data";

const LightboxModal = dynamic(
  () => import("@/components/LightboxModal").then((mod) => mod.LightboxModal),
  { ssr: false }
);

interface PhotoLightboxContextValue {
  openLightbox: (slides: LightboxSlide[], startIndex?: number) => void;
}

const PhotoLightboxContext = createContext<PhotoLightboxContextValue>({
  openLightbox: () => {},
});

export function usePhotoLightbox() {
  return useContext(PhotoLightboxContext);
}

interface PhotoLightboxProviderProps {
  children: ReactNode;
  onOpenChange?: (open: boolean) => void;
}

export function PhotoLightboxProvider({
  children,
  onOpenChange,
}: PhotoLightboxProviderProps) {
  const [slides, setSlides] = useState<LightboxSlide[]>([]);
  const [index, setIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);

  const openLightbox = useCallback(
    (nextSlides: LightboxSlide[], startIndex = 0) => {
      if (nextSlides.length === 0) return;
      setSlides(nextSlides);
      setIndex(startIndex);
      setHasOpened(true);
      setIsOpen(true);
      onOpenChange?.(true);
    },
    [onOpenChange]
  );

  const handleClose = useCallback(() => {
    setIsOpen(false);
    onOpenChange?.(false);
  }, [onOpenChange]);

  return (
    <PhotoLightboxContext.Provider value={{ openLightbox }}>
      {children}
      {hasOpened ? (
        <LightboxModal
          open={isOpen}
          index={index}
          slides={slides}
          onClose={handleClose}
        />
      ) : null}
    </PhotoLightboxContext.Provider>
  );
}
