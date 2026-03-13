import {
  MdDashboard,
  MdInventory2,
  MdFavoriteBorder,
  MdInbox,
  MdListAlt,
  MdWarehouse,
  MdAttachMoney,
  MdCalendarMonth,
  MdCheckCircleOutline,
  MdContactMail,
  MdReceiptLong,
  MdWidgets,
  MdGroup,
  MdTableChart,
  MdSettings,
  MdLogout,
} from "react-icons/md";

export const SIDEBAR_SECTIONS = [
  {
    key: "main",
    items: [
      { key: "dashboard", label: "Dashboard", path: "/dashboard", icon: MdDashboard },
      { key: "products", label: "Products", path: "/products", icon: MdInventory2 },
      { key: "favourites", label: "Favourites", path: "/favourites", icon: MdFavoriteBorder },
      { key: "inbox", label: "Inbox", path: "/inbox", icon: MdInbox },
      { key: "order-lists", label: "Order Lists", path: "/order-lists", icon: MdListAlt },
      { key: "product-stock", label: "Product Stock", path: "/product-stock", icon: MdWarehouse },
    ],
  },
  {
    key: "pages",
    heading: "Pages",
    items: [
      { key: "pricing", label: "Pricing", path: "/pricing", icon: MdAttachMoney },
      { key: "calendar", label: "Calendar", path: "/calendar", icon: MdCalendarMonth },
      { key: "to-do", label: "To-Do", path: "/to-do", icon: MdCheckCircleOutline },
      { key: "contact", label: "Contact", path: "/contact", icon: MdContactMail },
      { key: "invoice", label: "Invoice", path: "/invoice", icon: MdReceiptLong },
      { key: "ui-elements", label: "UI Elements", path: "/ui-elements", icon: MdWidgets },
      { key: "team", label: "Team", path: "/team", icon: MdGroup },
      { key: "table", label: "Table", path: "/table", icon: MdTableChart },
    ],
  },
  {
    key: "account",
    items: [
      { key: "settings", label: "Settings", path: "/settings", icon: MdSettings },
      { key: "logout", label: "Logout", path: "/logout", icon: MdLogout },
    ],
  },
];

export const monthOptions = [
  { name: "January" },
  { name: "February" },
  { name: "March" },
  { name: "April" },
  { name: "May" },
  { name: "June" },
  { name: "July" },
  { name: "August" },
  { name: "September" },
  { name: "October" },
  { name: "November" },
  { name: "December" },
];

export const dashboardCard = [
  {
    heading: "total user",
    icon: "users",
    iconColor: "",
    iconBgColor: "rgba(130, 128, 255, 0.3)",
    count: "40,689",
    up: true,
    percent: "8.5",
    footer: "Up from yesterday",
  },
  {
    heading: "total order",
    icon: "box",
    iconColor: "",
    iconBgColor: "rgba(254, 197, 61, 0.3)",
    count: "10,293",
    up: true,
    percent: "1.3",
    footer: "Up from past week",
  },
  {
    heading: "total sales",
    icon: "graph",
    iconColor: "",
    iconBgColor: "rgba(74, 217, 145, 0.3)",
    count: "$89,000",
    up: false,
    percent: "4.3",
    footer: "Down from yesterday",
  },
  {
    heading: "total pending",
    icon: "timer",
    iconColor: "",
    iconBgColor: "rgba(255, 144, 102, 0.3)",
    count: "2,040",
    up: false,
    percent: "1.8",
    footer: "Up from yesterday",
  },
];

export const AUTH_SESSION_KEY = "auth_session";
export const DARK_MODE_KEY = "dark_mode_enabled";
