import { Box, Button, Text } from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import ModalLayout from "../../components/ui/ModalLayout/ModalLayout";
import LoginPage from "../Authentication/LoginPage";
import { useDispatch } from "react-redux";
import { checkAuthSuccess } from "../../redux/actions/authCheckActions";
import { store } from "../../redux/store";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((result) => {
        // Simulate network delay
        setTimeout(() => {
          setData(result);
          setIsLoading(false);
        }, 3000); // 3 seconds
      });
  }, []);

  const dispatch = useDispatch();

  const handlePrivateRoute = () => {
    const dummyToken = "xyz12fskdfhsdlsASDWERWURUWEjw8e728qe83yeiufgeufdss3";
    console.log("dummyToken", dummyToken);

    dispatch(checkAuthSuccess({ token: dummyToken }));

    const { isAuthenticated } = store.getState().auth;
    console.log("handlePrivateRoute", isAuthenticated);
  };

  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/dashboard"); 
  };

  
  return (
    <Box>
      <Text>HomePage</Text>
      <Button onClick={handlePrivateRoute}>PrivateRoute</Button>
      <Button colorScheme="blue" onClick={handleClick}>
        Go to Dashboard
      </Button>
      <ModalLayout
        heading={"login"}
        buttonName={"Login User"}
        closeButtonProps={{
          _hover: {
            bg: "red.600", // Change background on hover
            color: "white", // Optional: change icon color
          },
        }}
        loading={isLoading}
      >
        <LoginPage />
      </ModalLayout>
    </Box>
  );
};

export default HomePage;
