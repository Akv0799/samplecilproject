"use client";
import React, { PropsWithChildren, useMemo, useRef } from "react";
import {
  Box,
  BoxProps,
  Button,
  CloseButton,
  CloseButtonProps,
  Dialog,
  Portal,
} from "@chakra-ui/react";
import Loading from "../../Loading/Loading";

type sizes = "xs" | "sm" | "md" | "lg" | "xl" | "full" | "cover" | undefined;
type motionPresets =
  | "scale"
  | "slide-in-bottom"
  | "slide-in-top"
  | "slide-in-left"
  | "slide-in-right"
  | "none"
  | undefined;
type placements = "bottom" | "top" | "center" | undefined;

interface ModalLayoutPros {
  heading: string;
  buttonName: string;
  loading?: boolean;
  size?: sizes;
  open?: boolean;
  onOpenChange?: (e: { open: boolean }) => void;
  placement?: placements;
  lazyMount?: boolean;
  preventScroll?: boolean;
  closeOnEscape?: boolean;
  motionPreset?: motionPresets;
  scrollBehavior?: "inside" | "outside";
  initialFocusRef?: React.RefObject<HTMLElement>;
  closeOnInteractOutside?: boolean;
  backdropProps?: BoxProps; // For Dialog.Backdrop customization
  closeButtonProps?: CloseButtonProps; // prop for <CloseButton />
  contentStyleProps?: BoxProps; // custom style for Dialog.Content

  // Responsive additions:
  width?: string | number | (string | number)[];
  maxWidth?: string | number | (string | number)[];
  padding?: string | number | (string | number)[];
}

//conatent buton

const ModalLayout: React.FC<PropsWithChildren<ModalLayoutPros>> = ({
  heading,
  buttonName = "Open Modal",
  loading = false,
  size = "md",
  open,
  onOpenChange,
  lazyMount = false,
  preventScroll = true,
  closeOnEscape = true,
  motionPreset = "scale",
  scrollBehavior = "inside",
  initialFocusRef,
  closeOnInteractOutside = true, //false => Whether to close the dialog when the outside is clicked
  backdropProps,
  closeButtonProps, //closeButtonProps={{ size: "md", color: "red.500", position: "absolute", top: 2, right: 2, _hover: { bg: "red.600" color: "white" }, }}
  contentStyleProps,
  width,
  maxWidth,
  padding,
  children,
}) => {
  //-------------------------------------------------------
  const fallbackRef = useRef<HTMLInputElement>(null);

  const content = useMemo(() => {
    return loading ? (
      <Box>
        <Loading />
      </Box>
    ) : (
      children
    );
  }, [loading, children]);

  return (
    <Dialog.Root
      size={size}
      open={open}
      onOpenChange={onOpenChange}
      placement="top"
      lazyMount={lazyMount}
      preventScroll={preventScroll}
      closeOnEscape={closeOnEscape}
      motionPreset={motionPreset}
      scrollBehavior={scrollBehavior}
      initialFocusEl={() => initialFocusRef?.current || fallbackRef.current}
      closeOnInteractOutside={closeOnInteractOutside}
    >
      <Dialog.Trigger asChild>
        <Button variant="outline" size="sm">
          {buttonName}
        </Button>
      </Dialog.Trigger>
      <Portal>
        <Dialog.Backdrop
          bg="rgba(0, 0, 0, 0.4)" // dark transparent overlay
          backdropFilter="blur(1px)" // blur effect
          zIndex={1000} // optional: in case layering needed
          {...backdropProps}
        />
        <Dialog.Positioner>
          <Dialog.Content
            {...{
              border: "1px solid",
              borderColor: "red.300",
              borderRadius: "sm",
              boxShadow: "lg",
              ...contentStyleProps
            }}
            {...contentStyleProps}
          >
            <Dialog.Header>
              <Dialog.Title>{heading}</Dialog.Title>
            </Dialog.Header>
            <Dialog.Body>{content}</Dialog.Body>
            <Dialog.CloseTrigger asChild>
              <CloseButton size="sm" {...closeButtonProps} />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
};

export default ModalLayout;
