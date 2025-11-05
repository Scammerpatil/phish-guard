import { SideNavItem } from "@/Types";
import {
  IconLayoutDashboard,
  IconMailSearch,
  IconMessages,
  IconBulb,
  IconAdjustmentsAlt,
  IconChartBar,
  IconHistory,
  IconFileReport,
  IconSettings,
  IconShieldLock,
} from "@tabler/icons-react";

export const SIDENAV_ITEMS: SideNavItem[] = [
  {
    title: "Dashboard",
    path: "/user/dashboard",
    icon: <IconLayoutDashboard width="22" height="22" />,
  },
  {
    title: "Email Analysis",
    path: "/user/email-analysis",
    icon: <IconMailSearch width="22" height="22" />,
  },
  {
    title: "SMS Analysis",
    path: "/user/sms-analysis",
    icon: <IconMessages width="22" height="22" />,
  },
  {
    title: "Explainable AI",
    path: "/user/explainable-ai",
    icon: <IconBulb width="22" height="22" />,
  },
  {
    title: "History",
    path: "/user/history",
    icon: <IconHistory width="22" height="22" />,
  },
];
