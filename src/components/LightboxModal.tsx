"use client";

import Lightbox from "yet-another-react-lightbox";
import Captions from "yet-another-react-lightbox/plugins/captions";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/captions.css";
import type { LightboxSlide } from "@/lib/invitation-data";

interface LightboxModalProps {
  open: boolean;
  index: number;
  slides: LightboxSlide[];
  onClose: () => void;
}

export function LightboxModal({ open, index, slides, onClose }: LightboxModalProps) {
  return (
    <Lightbox
      open={open}
      close={onClose}
      index={index}
      slides={slides}
      plugins={[Captions, Zoom]}
      captions={{ descriptionTextAlign: "center" }}
      styles={{
        container: { backgroundColor: "rgba(6, 14, 9, 0.94)" },
      }}
    />
  );
}
