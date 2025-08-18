// import LoginPage from "../pages/Authentication/LoginPage";
// import { DynamicRoutesProps } from "./types";
// import Dashboard from "../pages/Dashboard/Dashboard";
// import Profile from "../components/Profile/Profile";
// import ErrorRoutes from "./AuthRoutes/ErrorRoutes";
// import Sidebar from "../components/includes/Sidebar/Sidebar";
// import Feedback from "../components/Feedback/Feedback";

export {}
// const DynamicRoutes = (): DynamicRoutesProps[] => {
//     return [
//         {
//             path: "/",
//             component: Dashboard,
//             type: "public",
//             isShowOnSidebar: false,
//             isHedeader: false,
//             children: [],
//         },
//         {
//             path: "/dashboard",
//             component: Dashboard,
//             type: "private",
//             isShowOnSidebar: true,
//             isHedeader: true,
//             children: [],
//         },
//         {
//             path: "/sidebar",
//             component: Sidebar,
//             type: "private",
//             isShowOnSidebar: true,
//             isHedeader: true,
//             children: [
//                 {
//                     path: "sidebar/profile",
//                     component: Profile,
//                     type: "private",
//                     isShowOnSidebar: true,
//                     isHedeader: true,
//                     children: [],
//                 },
//                 {
//                     path: "sidebar/dashboard",
//                     component: Profile,
//                     type: "private",
//                     isShowOnSidebar: true,
//                     isHedeader: true,
//                     children: [],
//                 },
//                 {
//                     path: "sidebar/feedback",
//                     component: Feedback,
//                     type: "private",
//                     isShowOnSidebar: true,
//                     isHedeader: true,
//                     children: [],
//                 },
//             ],
//         },

//         {
//             path: "/*",
//             component: ErrorRoutes,
//             type: "public",
//             isShowOnSidebar: false,
//             isHedeader: false,
//             children: [],
//         },

//         // {
//         //     path: "/*",
//         //     component: ErrorRoutes,
//         //     type: "private",
//         //     isShowOnSidebar: false,
//         //     isHedeader: false,
//         //     children: [],
//         // },
//     ];
// };

// export default DynamicRoutes;
