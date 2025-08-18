// import { Button } from "@chakra-ui/react";
// import React from "react";

// export type colorPalettes =
//   | "gray"
//   | "red"
//   | "orange"
//   | "yellow"
//   | "green"
//   | "teal"
//   | "blue"
//   | "cyan"
//   | "purple"
//   | "pink";

export type sizes = "2xs" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl";
export type variants = "solid" | "outline" | "subtle" | "surface" | "ghost" | "plain" | undefined;

// export interface ButtonProps {
//   colorPalette?: colorPalettes;
//   size?: sizes;
//   variant?: variants;
//   loading?: boolean;
//   loadingText?: React.ReactNode;
//   children?: React.ReactNode;
//   onClick?: () => void;
// }

// const ButtonLayout: React.FC<ButtonProps> = ({
//   colorPalette = "blue",
//   size = "md",
//   variant = "solid",
//   loading = false,
//   loadingText = "Loading...",
//   children,
//   onClick,
// }) => {
//   return (
//     <Button
//       colorScheme={colorPalette}
//       size={size}
//       variant={variant}
//       loading={loading}
//       loadingText={loadingText}
//       onClick={onClick}
//     >
//       {children}
//     </Button>
//   );
// };

// export default ButtonLayout;



import { Button } from "@chakra-ui/react";
import React from "react";

export interface ButtonProps {
  colorPalette?: string;
  size?: sizes | sizes[] ;
  variant?: variants;
  loading?: boolean;
  loadingText?: React.ReactNode;
  children?: React.ReactNode;
  onClick?: () => void;
  // width?: ResponsiveValue<string>;
  width?: string | number | (string | number)[];
  //fontSize?: ResponsiveValue<string>;
  [key: string]: any; // to allow Chakra props like mt, ml, etc.
}

const ButtonLayout: React.FC<ButtonProps> = ({
  colorPalette = "blue",
  size,
  variant = "solid",
  loading = false,
  loadingText = "Loading...",
  children,
  onClick,
  width,
  fontSize,
  ...rest
}) => {
  return (
    <Button
      colorScheme={colorPalette}
      size={size ?? ["sm", "md", "lg"]} // ✅ default responsive size
      variant={variant}
      loading={loading}
      loadingText={loadingText}
      onClick={onClick}
      width={width ?? ["100%", "50%", "200px"]} // ✅ default responsive width
      fontSize={fontSize ?? ["sm", "md", "lg"]} // ✅ default font size
      {...rest}
    >
      {children}
    </Button>
  );
};

export default ButtonLayout;


// <ButtonLayout
//   width={["100%", "50%", "200px"]} // mobile, tablet, desktop
//   size={["sm", "md", "lg"]}        // responsive size
//   fontSize={["sm", "md", "lg"]}
// >
//   Responsive Button
// </ButtonLayout>

{/* <ButtonLayout width="300px" fontSize="lg" colorPalette="red">
  Custom Button
</ButtonLayout> */}



{/* <Button
  colorScheme={colorPalette}
  size={size ?? ["sm", "md", "lg"]}
  variant={variant}
  isLoading={loading}
  loadingText={loadingText}
  onClick={onClick}
  width={width ?? ["100%", "50%", "200px"]}
  fontSize={fontSize ?? ["sm", "md", "lg"]}
  leftIcon={leftIcon}
  rightIcon={rightIcon}
  isDisabled={disabled}
  borderRadius={rounded}
  _hover={{
    bg: hoverBg ?? undefined,
    color: hoverColor ?? undefined,
  }}
  {...rest}
>
  {children}
</Button> */}
