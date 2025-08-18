import { linkData } from "./type";

export const testfile: linkData[] = [
    {
      link: "/",
      text: "Home",
      data: {},
      options: {
        showInfoFooter: false,
        showOnSidebar: true,
        showinHeader: true,
      },
    },
    {
      link: "/about",
      text: "About Us",
      data: {},
      options: {
        showInfoFooter: true,
        showOnSidebar: true,
        showinHeader: true,
      },
    },
    {
      link: "/products",
      text: "Products",
      data: {},
      options: {
        showInfoFooter: false,
        showOnSidebar: true,
        showinHeader: true,
      },
      children: [
        {
          link: "/products/widgets",
          text: "Widgets",
          data: {},
          options: {
            showInfoFooter: false,
            showOnSidebar: true,
            showinHeader: false,
          },
          children: [
            {
              link: "/products/widgets/premium",
              text: "Premium Widgets",
              data: {},
              options: {
                showInfoFooter: true,
                showOnSidebar: true,
                showinHeader: false,
              },
            }
          ]
        },
        {
          link: "/products/tools",
          text: "Tools",
          data: {},
          options: {
            showInfoFooter: false,
            showOnSidebar: true,
            showinHeader: false,
          },
        }
      ]
    },
    {
      link: "/contact",
      text: "Contact",
      data: {
        highlight: true,
      },
      options: {
        showInfoFooter: true,
        showOnSidebar: true,
        showinHeader: true,
      },
    },
  ]