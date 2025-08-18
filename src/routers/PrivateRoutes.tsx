import React from "react";

interface PrivateRoutesProps {
  Component: React.ComponentType<any>;
}

const PrivateRoutes: React.FC<PrivateRoutesProps> = ({ Component }) => {
  console.log("PrivateRoutes Component:", Component);
  
  return (
    <div className="wrapper">
      <div>PrivateRoutes</div>
      <Component />
    </div>
  );
};

export default PrivateRoutes;
