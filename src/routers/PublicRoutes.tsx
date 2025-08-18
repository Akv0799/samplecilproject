import React, { useEffect, useState } from "react";
import LoginPage from "../pages/Authentication/LoginPage";
import ModalLayout from "../components/ui/ModalLayout/ModalLayout";

interface PublicRoutesProps {
  Component: React.ComponentType<object>;
}

const PublicRoutes: React.FC<PublicRoutesProps> = ({ Component }) => {

  return (
    <div className="wrapper">
      <div>PublicRoutes</div>
      <Component />
    </div>
  );
};

export default PublicRoutes;
