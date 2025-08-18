import { Box, Input, Text } from "@chakra-ui/react";
import React, {  } from "react";

interface InputFieldProps {
  name: string;
  id: string;
  type: string;
  label: string;
  isRequired: boolean;
  ref?: React.RefObject<HTMLInputElement> | null;
  className: string;
  placeholder: string;
  value?: string;
  fieldError: string | undefined;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  onClick?: (event: React.MouseEvent<HTMLInputElement>) => void;

  onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;
  onKeyDown?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
  onKeyUp?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
  onPaste?: (event: React.ClipboardEvent<HTMLInputElement>) => void;
}

const InputField: React.FC<InputFieldProps> = ({
  name,
  id,
  type = "text",
  label,
  isRequired = false,
  ref,
  className,
  placeholder,
  value,
  fieldError,
  onChange,
  onBlur,
  onClick,
  onFocus,
  onKeyDown,
  onKeyUp,
  onPaste,
}) => {
  //--------------------------------------------------------------
  const hasError = Boolean(fieldError);
  // const [iInputValue, setInputValue] = useState("");
  // const [ierror, setIerror] = useState(fieldError);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange?.(event);
  };
  const handleBlur = (event: React.FocusEvent<HTMLInputElement>) => {
    onBlur?.(event);
  };
  const handleClick = (event: React.MouseEvent<HTMLInputElement>) => {
    onClick?.(event);
  };

  //--------------------------------------------------------------

  return (
    <Box
      className={`${className} "bg-600"`}
      // required={isRequired}
      // invalid={hasError}
    >
      {label ? (
        <Box >
          {label}
          {isRequired ? (
            // <Field.RequiredIndicator />
            <Text style={{ color: "red" }}>*</Text>
          ) : undefined}
        </Box>
      ) : undefined}
      <Input
        type={type}
        id={id}
        name={name}
        // value={value}
        ref={ref}
        placeholder={placeholder}
        onClick={handleClick}
        onChange={handleChange}
        onBlur={handleBlur}
        onFocus={onFocus}
        onKeyDown={onKeyDown}
        onKeyUp={onKeyUp}
        onPaste={onPaste}
      />
      {value && <Box> <Text>{value}</Text></Box>}
      {hasError ? <Box> <Text style={{ color: "red" }} >{fieldError}</Text></Box> : undefined }
    </Box>
  );
};

export default InputField;
