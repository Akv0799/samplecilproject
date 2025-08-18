import React, { Fragment, JSX, ReactNode } from "react";
import { Link } from "react-router-dom";
import { LinkgeneratorProps, linkData } from "./type";
import { RouteConfig } from "../../../routers/types";

const renderLinks = (
  links: RouteConfig[],
  currentDepth: number,
  maxDepth: number
): JSX.Element => {
  if ( links.length === 0 || currentDepth > maxDepth) return <Fragment></Fragment>;

  console.log(links.length === 0, !links, links);
  
  return (
     <ul>
      {links.map((item) => {
        const childrenLinks =
          item.children && currentDepth < maxDepth
            ? renderLinks(item.children, currentDepth + 1, maxDepth)
            : null;

        return (
          <li key={item.path}>
            <Link to={item.path}>{item.text}</Link>
            {childrenLinks}
          </li>
        );
      })}
    </ul>
    // <ul>
    //   {links?.map((item) => (
    //     <li key={item.path}>
    //       <Link to={item.path}>{item.text}</Link>
    //       {item.children && currentDepth < maxDepth
    //         ? renderLinks(item.children, currentDepth + 1, maxDepth)
    //         : null}
    //     </li>
    //   ))}
    // </ul>
  );
};

const LinkGenerator: React.FC<LinkgeneratorProps> = ({
  level,
  linkData,
  ShowIn,
}) => {
  const testshow = linkData.filter((item) => item?.options?.[ShowIn] === true);
  return <>{renderLinks(testshow, 1, level)}</>;
};

export default React.memo(LinkGenerator);
