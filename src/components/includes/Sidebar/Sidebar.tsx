import React from "react";
import LinkGenerator from "../../reuseComponent/LinkGenerator/LinkGenerator";
import { levels } from "../../reuseComponent/LinkGenerator/type";
import { routeConfig } from "../../../routers/routeConfig";
import { showInOptionsEnum } from "../../../routers/types";


export const sidebarRoutes = () => {
  
};

const Sidebar = () => {
  return (
    <div>
      <div>Sidebar</div>
      <LinkGenerator
        level={levels.three}
        linkData={routeConfig}
        ShowIn={showInOptionsEnum.showInSidebar}
      />
    </div>
  );
};


export default Sidebar;
