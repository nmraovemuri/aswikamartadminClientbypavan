export const menuList = [
    { 
        id: 0,
        name: "dashboard",
        path: "/",
        icon: 'feather-airplay'
    },
    {
        id: 1,
        name: "categories",
        slug: "categories",
        path: "#",
        icon: 'feather-layers',
        dropdownMenu: [
            {
                id: 1,
                name: "Categories",
                path: "/categories/list",
                subdropdownMenu: false
            },
            {
                id: 2,
                name: "Categories Create",
                path: "/categories/create",
                subdropdownMenu: false
            }
        ]
    },
    {
        id: 2,
        name: "subcategories",
        slug: "subcategories",
        path: "#",
        icon: 'feather-grid',
        dropdownMenu: [
            {
                id: 1,
                name: "Sub Categories",
                path: "/subcategories/list",
                subdropdownMenu: false
            },
            {
                id: 3,
                name: "Sub categories Create",
                path: "/subcategories/create",
                subdropdownMenu: false
            }
        ]
    },
    {
        id: 3,
        name: "products",
        slug: "products",
        path: "#",
        icon: 'feather-package',
        dropdownMenu: [
            {
                id: 1,
                name: "Products",
                path: "/products/list",
                subdropdownMenu: false
            },
            {
                id: 2,
                name: "Products Create",
                path: "/products/create",
                subdropdownMenu: false
            },
            {
                id: 3,
                name: "Product Unit Create",
                path: "/productunit/create",
                subdropdownMenu: false
            }
        ]
    },
    {
        id: 4,
        name: "customers",
        slug: "customers",
        path: "#",
        icon: 'feather-users',
        dropdownMenu: [
            {
                id: 1,
                name: "Customers",
                path: "/customers/list",
                subdropdownMenu: false
            },
            {
                id: 3,
                name: "Customers Create",
                path: "/customers/create",
                subdropdownMenu: false
            }
        ]
    },
     {
        id: 6,
        name: "orders",
        slug: "orders",
        path: "#",
        icon: 'feather-shopping-cart',
        dropdownMenu: [
            {
                id: 1,
                name: "New Orders",
                path: "/neworders/list",
                subdropdownMenu: false
            },
            {
                id: 2,
                name: "Processing Orders",
                path: "/processingorders/list",
                subdropdownMenu: false
            },
            {
                id: 3,
                name: "Closed Orders",
                path: "/closedorders/list",
                subdropdownMenu: false
            },
            {
                id: 4,
                name: "Canceled Orders",
                path: "/canceledorders/list",
                subdropdownMenu: false
            }
        ]
    },
    {
        id: 9,
        name: "settings",
        path: "#",
        icon: 'feather-settings',
        dropdownMenu: [
            {
                id: 1,
                name: "Ganeral",
                path: "/settings/ganeral",
                subdropdownMenu: false
            },
            {
                id: 2,
                name: "SEO",
                path: "/settings/seo",
                subdropdownMenu: false
            },
            {
                id: 3,
                name: "Tags",
                path: "/settings/tags",
                subdropdownMenu: false
            },
            {
                id: 4,
                name: "Email",
                path: "/settings/email",
                subdropdownMenu: false
            },
            {
                id: 5,
                name: "Tasks",
                path: "/settings/tasks",
                subdropdownMenu: false
            },
            {
                id: 6,
                name: "Leads",
                path: "/settings/leads",
                subdropdownMenu: false
            },
            {
                id: 7,
                name: "Support",
                path: "/settings/Support",
                subdropdownMenu: false
            },
            {
                id: 8,
                name: "Finance",
                path: "/settings/finance",
                subdropdownMenu: false
            },
            {
                id: 9,
                name: "Gateways",
                path: "/settings/gateways",
                subdropdownMenu: false
            },
            {
                id: 10,
                name: "Customers",
                path: "/settings/customers",
                subdropdownMenu: false
            },
            {
                id: 11,
                name: "Localization",
                path: "/settings/localization",
                subdropdownMenu: false
            },
            {
                id: 12,
                name: "reCAPTCHA",
                path: "/settings/recaptcha",
                subdropdownMenu: false
            },
            {
                id: 13,
                name: "Miscellaneous",
                path: "/settings/miscellaneous",
                subdropdownMenu: false
            },
        ]
    },
    {
        id: 10,
        name: "authentication",
        path: "#",
        icon: 'feather-power',
        dropdownMenu: [
            {
                id: 1,
                name: "login",
                path: "#",
                subdropdownMenu: [
                    {
                        id: 1,
                        name: "Cover",
                        path: "/authentication/login/cover",
                    },
                    {
                        id: 2,
                        name: "Minimal",
                        path: "/authentication/login/minimal",
                    },
                    {
                        id: 3,
                        name: "Creative",
                        path: "/authentication/login/creative",
                    },
                ]
            },
            {
                id: 2,
                name: "register",
                path: "#",
                subdropdownMenu: [
                    {
                        id: 1,
                        name: "Cover",
                        path: "/authentication/register/cover",
                    },
                    {
                        id: 2,
                        name: "Minimal",
                        path: "/authentication/register/minimal",
                    },
                    {
                        id: 3,
                        name: "Creative",
                        path: "/authentication/register/creative",
                    },
                ]
            },
            {
                id: 3,
                name: "Error 404",
                path: "#",
                subdropdownMenu: [
                    {
                        id: 1,
                        name: "Cover",
                        path: "/authentication/404/cover",
                    },
                    {
                        id: 2,
                        name: "Minimal",
                        path: "/authentication/404/minimal",
                    },
                    {
                        id: 3,
                        name: "Creative",
                        path: "/authentication/404/creative",
                    },
                ]
            },
            {
                id: 4,
                name: "Reset Pass",
                path: "#",
                subdropdownMenu: [
                    {
                        id: 1,
                        name: "Cover",
                        path: "/authentication/reset/cover",
                    },
                    {
                        id: 2,
                        name: "Minimal",
                        path: "/authentication/reset/minimal",
                    },
                    {
                        id: 3,
                        name: "Creative",
                        path: "/authentication/reset/creative",
                    },
                ]
            },
            {
                id: 5,
                name: "Verify OTP",
                path: "#",
                subdropdownMenu: [
                    {
                        id: 1,
                        name: "Cover",
                        path: "/authentication/verify/cover",
                    },
                    {
                        id: 2,
                        name: "Minimal",
                        path: "/authentication/verify/minimal",
                    },
                    {
                        id: 3,
                        name: "Creative",
                        path: "/authentication/verify/creative",
                    },
                ]
            },
            {
                id: 6,
                name: "Maintenance",
                path: "#",
                subdropdownMenu: [
                    {
                        id: 1,
                        name: "Cover",
                        path: "/authentication/maintenance/cover",
                    },
                    {
                        id: 2,
                        name: "Minimal",
                        path: "/authentication/maintenance/minimal",
                    },
                    {
                        id: 3,
                        name: "Creative",
                        path: "/authentication/maintenance/creative",
                    },
                ]
            },
        ]
    },
    {
        id: 11,
        name: "Help Center",
        path: "#",
        icon: 'feather-life-buoy',
        dropdownMenu: [
            {
                id: 1,
                name: "Support",
                path: "https://themeforest.net/user/theme_ocean",
                subdropdownMenu: false
            },
            {
                id: 2,
                name: "KnowledgeBase",
                path: "/help/knowledgebase",
                subdropdownMenu: false
            },
            {
                id: 3,
                name: "Documentations",
                path: "/documentations",
                subdropdownMenu: false
            }
        ]
    },
]
