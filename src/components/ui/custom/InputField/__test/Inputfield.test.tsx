// src/components/ui/custom/InputField/__test/Inputfield.test.tsx
import React from "react";
import { screen, fireEvent } from "@testing-library/react";
import { renderWithChakra } from "../../../../../test-utils/renderWithChakra"; // adjust path
import InputField from "../InputField";

describe("InputField Component", () => {
  const defaultProps = {
    name: "email",
    id: "email",
    type: "text",
    label: "Email",
    isRequired: true,
    className: "input-class",
    placeholder: "Enter email",
    fieldError: "",
  };

  // it("renders input with label", () => {
  //   renderWithChakra(<InputField {...defaultProps} />);
  //   expect(screen.getByText("Email")).toBeInTheDocument();
  //   expect(screen.getByPlaceholderText("Enter email")).toBeInTheDocument();
  // });

  // it("calls onChange when input value changes", () => {
  //   renderWithChakra(<InputField {...defaultProps} />);
  //   const input = screen.getByPlaceholderText("Enter email");
  //   fireEvent.change(input, { target: { value: "test@example.com" } });
  //   expect(defaultProps.onChange).toHaveBeenCalled();
  // });

  // it("displays error message when fieldError is set", () => {
  //   renderWithChakra(
  //     <InputField {...defaultProps} fieldError="Invalid email" />
  //   );
  //   expect(screen.getByText("Invalid email")).toBeInTheDocument();
  // });
});
