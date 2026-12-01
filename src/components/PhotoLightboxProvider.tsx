"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useState,
} from "react";
import Lightbox from "yet-another-react-lightbox";
import Captions from "yet-another-react-lightbox/plugins/captions";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/captions.css";
import type { LightboxSlide } from "@/lib/invitation-data";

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

  const openLightbox = useCallback(
    (nextSlides: LightboxSlide[], startIndex = 0) => {
      if (nextSlides.length === 0) return;
      setSlides(nextSlides);
      setIndex(startIndex);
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
      <Lightbox
        open={isOpen}
        close={handleClose}
        index={index}
        slides={slides}
        plugins={[Captions, Zoom]}
        captions={{ descriptionTextAlign: "center" }}
        styles={{
          container: { backgroundColor: "rgba(6, 14, 9, 0.94)" },
        }}
      />
    </PhotoLightboxContext.Provider>
  );
}
