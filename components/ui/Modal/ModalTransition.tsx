"use client";

import { forwardRef } from "react";
import Fade from "@mui/material/Fade";
import Slide from "@mui/material/Slide";
import type { TransitionProps } from "@mui/material/transitions";
import type { TransitionVariant } from "./types";

interface ModalTransitionProps extends TransitionProps {
  children: React.ReactElement;
  variant?: TransitionVariant;
  duration?: number;
}

const ModalTransition = forwardRef<unknown, ModalTransitionProps>(
  function ModalTransition({ variant = "fade", duration = 300, children, ...props }, ref) {
    if (variant === "slide") {
      return (
        <Slide direction="up" ref={ref} timeout={duration} {...props}>
          {children}
        </Slide>
      );
    }
    return (
      <Fade ref={ref} timeout={duration} {...props}>
        {children}
      </Fade>
    );
  }
);

export default ModalTransition;
