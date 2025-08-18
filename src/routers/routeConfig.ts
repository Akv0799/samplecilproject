import React from "react";
import LoginPage from "../pages/Authentication/LoginPage";
import Dashboard from "../pages/Dashboard/Dashboard";
import Profile from "../components/Profile/Profile";
import ErrorRoutes from "./AuthRoutes/ErrorRoutes";
import Sidebar from "../components/includes/Sidebar/Sidebar";
import Feedback from "../components/Feedback/Feedback";
import AboutUs from "../components/includes/AboutUs/AboutUs";
import ContactUs from "../components/includes/ContactUs/ContactUs";
import { routeTypeEnum, RouteConfig, } from "./types";
import TestCom from "../components/TestCom/TestCom";
import HomePage from "../pages/HomePage/HomePage";


export const routeConfig: RouteConfig[] = [
    {
        path: "/",
        component: HomePage,
        type: routeTypeEnum.public,
        text: "HomePage",
        data: {},
        options: {
            showInHeader: false,
            showInFooter: false,
            showInSidebar: false,
        },
        children: [],
    },
    {
        path: "/dashboard",
        component: Dashboard,
        type: routeTypeEnum.private,
        text: "Dashboard",
        data: {},
        options: {
            showInHeader: true,
            showInFooter: false,
            showInSidebar: true,
        },
        children: [],
    },
    {
        path: "/AboutUs",
        component: AboutUs,
        type: routeTypeEnum.private,
        text: "AboutUs",
        data: {},
        options: {
            showInHeader: true,
            showInFooter: true,
            showInSidebar: true,
        },
        children: [ ],
    },
    {
        path: "/Feedback",
        component: Feedback,
        type: routeTypeEnum.private,
        text: "Feedback",
        data: {},
        options: {
            showInHeader: false,
            showInFooter: true,
            showInSidebar: true,
        },
        children: [],
    },
    {
        path: "/sidebar",
        component: Sidebar,
        type: routeTypeEnum.private,
        text: "Sidebar",
        data: {},
        options: {
            showInHeader: false,
            showInFooter: false,
            showInSidebar: false,
        },
        children: []
    },
    {
        path: "/profile",
        component: Profile,
        type: routeTypeEnum.private,
        text: "Profile",
        data: {},
        options: {
            showInHeader: true,
            showInFooter: false,
            showInSidebar: true,
        },
        children: [],
    },
    {
        path: "/ContactUs",
        component: ContactUs,
        type: routeTypeEnum.public,
        text: "Contact Us",
        data: {},
        options: {
            showInHeader: false,
            showInFooter: false,
            showInSidebar: true,
        },
        children: [],
    },
    {
        path: "/*",
        component: ErrorRoutes,
        type: routeTypeEnum.public,
        text: "404 Not Found",
        data: {},
        options: {
            showInHeader: false,
            showInFooter: false,
            showInSidebar: false,
        },
        children: [],
    },
];
