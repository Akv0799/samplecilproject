import React, { Fragment, JSX, ReactNode, useEffect, useMemo } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import PublicRoutes from "./PublicRoutes";
import PrivateRoutes from "./PrivateRoutes";
import { RouteConfig } from "./types";
import { routeConfig } from "./routeConfig";
import { Provider as ReduxProvider, useDispatch, useSelector } from "react-redux";
import { RootState, store } from "../redux/store";
import { Provider as ChakraProvider } from "../components/ui/provider";
import { Center, Spinner } from "@chakra-ui/react";
import { checkAuthRequest } from "../redux/actions/authCheckActions";
import { removeToken, setToken } from "../lib/cookie";
import { getAnalytics } from "firebase/analytics";


interface RenderRoutesProps {
  routes: RouteConfig[];
  isAuthenticated: boolean;
}

export const RenderRoutes = ({ routes, isAuthenticated }: RenderRoutesProps): React.ReactElement[] => {
  const filteredRoutes = routes.filter((route) => {
    if (route.type === "public") return true;
    if (route.type === "private" && isAuthenticated) return true;
    return false;
  });

  return filteredRoutes.map((route) => {
    const Wrapper = route.type === "public" ? PublicRoutes : PrivateRoutes;
    const Element = <Wrapper Component={route.component} />;

    return (
      <Route key={route.path} path={route.path} element={Element}>
        {route.children?.length
          ? RenderRoutes({ routes: route.children, isAuthenticated })
          : null}
      </Route>
    );
  });
};


const AppRoutes = () => {
   const dispatch = useDispatch();
  const { isAuthenticated, loading  } = useSelector((state: RootState) => state.auth); // reactive

  useEffect(() => {
    // setToken("xyz12fskdfhsdlsASDWERWURUWEjw8e728qe83yeiufgeufdss3")
    // removeToken()
    dispatch(checkAuthRequest()); 
  }, [dispatch]);

    const routeElements = useMemo(() => {
    return <>{RenderRoutes({ routes: routeConfig , isAuthenticated })}</>;
  }, [isAuthenticated]);


  
  if (loading) {
    return (
      <Center minH="100vh">
        <Spinner size="xl" />
      </Center>
    );
  }
  // return <Routes>{RenderRoutes({ routes: routeConfig, isAuthenticated })}</Routes>;
  return <Routes>{routeElements}</Routes>;
};
const SingleRouting = () => {

  return (
    <ChakraProvider>
      <ReduxProvider store={store}>
        <BrowserRouter>
          {/* <Routes>{RenderRoutes({ routes: routeConfig })}</Routes> */}
            <AppRoutes />
        </BrowserRouter>
      </ReduxProvider>
    </ChakraProvider>
  );
};

export default SingleRouting;




function initializeApp(firebaseConfig: { apiKey: string; authDomain: string; projectId: string; storageBucket: string; messagingSenderId: string; appId: string; measurementId: string; }) {
  throw new Error("Function not implemented.");
}

function getFirestore(app: void) {
  throw new Error("Function not implemented.");
}

function collection(db: any, arg1: string) {
  throw new Error("Function not implemented.");
}

function getDocs(citiesCol: void) {
  throw new Error("Function not implemented.");
}
// export interface RenderRoutesProps {
//   routes: RouteConfig[];
//   // isAuthenticated: boolean;
// }

// export const RenderRoutes = ({ routes }: RenderRoutesProps) => {
//    const { isAuthenticated } = store.getState().auth;
//    console.log("RenderRoutes", isAuthenticated );
   
//   return routes?.map((route) => {
//     const WrapperRoute = route.type === "public" ? PublicRoutes : PrivateRoutes;
//     // const checkAuthRoute = route.type === "private" ? "private" : "public";
//     const Element = <WrapperRoute Component={route.component} />;

//     // if (route?.type === checkAuthRoute) {
//     if (route?.children?.length) {
//       return (
//         <Route key={route.path} path={route.path} element={Element}>
//           {RenderRoutes({ routes: route.children })}
//         </Route>
//       );
//     }
//     return <Route key={route.path} path={route.path} element={Element} />;
//     // }
//   });
// };


// export const RenderRoutes = ({ routes }: RenderRoutesProps): React.ReactElement[] => {
//   const { isAuthenticated } = store.getState().auth;
// console.log("RenderRoutes", isAuthenticated );
//   // Filter based on auth
//   const filteredRoutes = routes.filter((route) => {
//     if (route.type === "public") return true;
//     if (route.type === "private" && isAuthenticated) return true;
//     return false;
//   });

//   return filteredRoutes.map((route) => {
//     const WrapperRoute = route.type === "public" ? PublicRoutes : PrivateRoutes;
//     const Element = <WrapperRoute Component={route.component} />;

//     return (
//       <Route key={route.path} path={route.path} element={Element}>
//         {route.children?.length ? RenderRoutes({routes: route.children}) : null}
//       </Route>
//     );
//   });
// };
