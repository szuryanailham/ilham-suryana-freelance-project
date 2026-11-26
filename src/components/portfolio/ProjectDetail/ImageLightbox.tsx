"use client";

import { createContext, ReactNode, useContext, useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import Captions from "yet-another-react-lightbox/plugins/captions";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/captions.css";
import { ProjectImage } from "@/types/project";

const CLOSED_INDEX = -1;

type OpenLightbox = (src: string) => void;

const LightboxContext = createContext<OpenLightbox | null>(null);

interface ImageLightboxProviderProps {
  images: ProjectImage[];
  children: ReactNode;
}

// Collects every image on a project page into one lightbox, so a click on
// any image opens it full screen and the viewer can page through the rest.
export const ImageLightboxProvider = ({
  images,
  children,
}: ImageLightboxProviderProps) => {
  const [index, setIndex] = useState(CLOSED_INDEX);

  const open: OpenLightbox = (src) => {
    setIndex(images.findIndex((image) => image.src === src));
  };

  const slides = images.map((image) => ({
    src: image.src,
    alt: image.alt,
    description: image.caption,
  }));

  return (
    <LightboxContext.Provider value={open}>
      {children}
      <Lightbox
        open={index >= 0}
        index={index}
        close={() => setIndex(CLOSED_INDEX)}
        slides={slides}
        plugins={[Captions, Zoom]}
        controller={{ closeOnBackdropClick: true }}
      />
    </LightboxContext.Provider>
  );
};

interface LightboxTriggerProps {
  src: string;
  alt: string;
  children: ReactNode;
}

// Makes its child image clickable; falls back to plain rendering when used
// outside an ImageLightboxProvider.
export const LightboxTrigger = ({ src, alt, children }: LightboxTriggerProps) => {
  const open = useContext(LightboxContext);

  if (!open) {
    return <>{children}</>;
  }

  return (
    <button
      type="button"
      onClick={() => open(src)}
      aria-label={`View larger: ${alt}`}
      className="block w-full cursor-zoom-in transition-opacity duration-300 hover:opacity-90"
    >
      {children}
    </button>
  );
};
