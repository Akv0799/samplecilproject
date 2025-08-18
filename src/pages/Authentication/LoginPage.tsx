import React, { useRef } from "react";
import { Button, Stack } from "@chakra-ui/react";
import InputField from "../../components/ui/custom/InputField/InputField";
import { Form, Formik } from "formik";

export interface LoginPageProps {
  checkAuth?: boolean;
  setCheckAuth?: (value: boolean) => void;
}
//  model comp generik modal ,,,
//
//
const LoginPage: React.FC<LoginPageProps> = ({ checkAuth, setCheckAuth }) => {
  const firstnameRef = useRef<HTMLInputElement>(null);
  return (
    <Formik
      initialValues={{
        firstName: "",
        lastName: "",
      }}
      validate={(values) => {
        const errors: { firstName?: string } = {};

        if (!values.firstName.trim()) {
          errors.firstName = "First name is required";
        } else if (values.firstName.length < 3) {
          errors.firstName = "First name must be at least 3 characters";
        }

        return errors;
      }}
      onSubmit={(values) => {
        console.log("Submitted:", values);
        if (true) {
        }
      }}
    >
      {({ values, handleChange, errors, touched, handleBlur }) => (
        <Form>
          <Stack>
            <InputField
              name={"firstName"}
              id={"firstName"}
              type={"text"}
              label={"Enter Full Name"}
              isRequired={true}
              className={""}
              ref={null}
              placeholder={"Example: ankit"}
              value={values.firstName}
              fieldError={touched.firstName ? errors.firstName : undefined}
              onChange={handleChange}
              onBlur={handleBlur}
              onClick={function (
                event: React.MouseEvent<HTMLInputElement>
              ): void {
                console.log("LoginPage parent onclick", event, event.target);
              }}
            />

            <InputField
              name={"lastName"}
              id={"lastName"}
              type={"text"}
              label={"Enter Last Name"}
              isRequired={false}
              className={""}
              ref={null}
              placeholder={"Example: tomar"}
              value={values.lastName}
              fieldError={touched.lastName ? errors.lastName : undefined}
              onChange={handleChange}
              onBlur={handleBlur}
              onClick={function (
                event: React.MouseEvent<HTMLInputElement>
              ): void {
                console.log(" LoginPage parent onclick", event, event.target);
              }}
            />
            <Button type="submit" colorScheme="teal">
              Submit
            </Button>
          </Stack>
        </Form>
      )}
    </Formik>
  );
};

export default LoginPage;
