import { RouteConfig, showInOptionsEnum } from "../../../routers/types";

export enum levels {
    one = 1,
    two = 2,
    three = 3
}

export enum showInOptions {
    showInfoFooter = "showInfoFooter",
    showOnSidebar = "showOnSidebar",
    showinHeader = "showinHeader"
}

export type level = 1 | 2 | 3;

export interface linkoptions {
    showInfoFooter?: boolean;
    showOnSidebar?: boolean;
    showinHeader?: boolean;
}

export interface linkData {
    link: string;
    text: string;
    data?: object;
    options: linkoptions
    children?: linkData[]
}

export interface LinkgeneratorProps {
    level: level;
    linkData: RouteConfig[];
    ShowIn: showInOptionsEnum
}