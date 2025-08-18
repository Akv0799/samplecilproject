type RouteType = "public" | "private";

export enum routeTypeEnum {
    public = "public",
    private = "private",
}

export enum levelsEnum {
    one = 1,
    two = 2,
    three = 3,
    four = 4,    
}

export type levels = 1 | 2 | 3 | 4;

export enum showInOptionsEnum {
    showInHeader = "showInHeader",
    showInFooter = "showInFooter",
    showInSidebar = "showInSidebar",
}

export type showInOptions = {
    showInHeader: boolean;
    showInFooter: boolean;
    showInSidebar: boolean;
};

export interface RouteConfig {
    path: string;
    component: React.ComponentType<any>;
    props?: any;
    type: RouteType;
    text: string;
    data?: object;
    options: showInOptions;
    children: RouteConfig[];
}

export interface DynamicRoutesProps {
    path: string;
    component: React.ComponentType<object>;
    type: RouteType;
    isShowOnSidebar: boolean;
    isHedeader: boolean;
    children: DynamicRoutesProps[];
}