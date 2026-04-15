import type { ReactNode } from "react";
import DashboardIcon from "@mui/icons-material/Dashboard";
import AnalyticsIcon from "@mui/icons-material/Analytics";
import ShowChartIcon from "@mui/icons-material/ShowChart";
import BarChartIcon from "@mui/icons-material/BarChart";
import PieChartIcon from "@mui/icons-material/PieChart";
import CasinoIcon from "@mui/icons-material/Casino";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import LeaderboardIcon from "@mui/icons-material/Leaderboard";
import LocalAtmIcon from "@mui/icons-material/LocalAtm";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import SwapHorizIcon from "@mui/icons-material/SwapHoriz";
import ReceiptIcon from "@mui/icons-material/Receipt";
import PeopleIcon from "@mui/icons-material/People";
import ManageAccountsIcon from "@mui/icons-material/ManageAccounts";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import SecurityIcon from "@mui/icons-material/Security";
import TuneIcon from "@mui/icons-material/Tune";
import NotificationsIcon from "@mui/icons-material/Notifications";
import HelpIcon from "@mui/icons-material/Help";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface SidebarItem {
  id: string;
  label: string;
  icon: ReactNode;
  path?: string;
  badge?: number | string;
  children?: SidebarItem[];
}

export interface SidebarSection {
  id: string;
  title?: string;
  items: SidebarItem[];
}

// ─── Navigation Config ────────────────────────────────────────────────────────

export const SIDEBAR_CONFIG: SidebarSection[] = [
  {
    id: "main",
    items: [
      {
        id: "dashboard",
        label: "Dashboard",
        icon: <DashboardIcon />,
        path: "/dashboard",
      },
    ],
  },

  {
    id: "analytics",
    title: "Analytics",
    items: [
      {
        id: "analytics",
        label: "Analytics",
        icon: <AnalyticsIcon />,
        children: [
          {
            id: "analytics-overview",
            label: "Overview",
            icon: <ShowChartIcon />,
            path: "/analytics/overview",
          },
          {
            id: "analytics-revenue",
            label: "Revenue",
            icon: <BarChartIcon />,
            path: "/analytics/revenue",
          },
          {
            id: "analytics-breakdown",
            label: "Breakdown",
            icon: <PieChartIcon />,
            path: "/analytics/breakdown",
          },
        ],
      },
    ],
  },

  {
    id: "gaming",
    title: "Gaming",
    items: [
      {
        id: "games",
        label: "Games",
        icon: <CasinoIcon />,
        children: [
          {
            id: "games-all",
            label: "All Games",
            icon: <CasinoIcon />,
            path: "/games",
          },
          {
            id: "games-leaderboard",
            label: "Leaderboard",
            icon: <LeaderboardIcon />,
            path: "/games/leaderboard",
          },
          {
            id: "games-tournaments",
            label: "Tournaments",
            icon: <EmojiEventsIcon />,
            path: "/games/tournaments",
            badge: "Live",
          },
        ],
      },
    ],
  },

  {
    id: "finance",
    title: "Finance",
    items: [
      {
        id: "payments",
        label: "Payments",
        icon: <CreditCardIcon />,
        children: [
          {
            id: "payments-deposits",
            label: "Deposits",
            icon: <AccountBalanceIcon />,
            path: "/payments/deposits",
          },
          {
            id: "payments-withdrawals",
            label: "Withdrawals",
            icon: <LocalAtmIcon />,
            path: "/payments/withdrawals",
          },
          {
            id: "payments-transactions",
            label: "Transactions",
            icon: <SwapHorizIcon />,
            path: "/payments/transactions",
          },
          {
            id: "payments-reports",
            label: "Reports",
            icon: <ReceiptIcon />,
            path: "/payments/reports",
          },
        ],
      },
    ],
  },

  {
    id: "users",
    title: "Users",
    items: [
      {
        id: "players",
        label: "Players",
        icon: <PeopleIcon />,
        path: "/players",
        badge: 4,
      },
      {
        id: "user-management",
        label: "Management",
        icon: <ManageAccountsIcon />,
        children: [
          {
            id: "management-roles",
            label: "Roles & Permissions",
            icon: <AdminPanelSettingsIcon />,
            path: "/management/roles",
          },
          {
            id: "management-security",
            label: "Security",
            icon: <SecurityIcon />,
            path: "/management/security",
          },
        ],
      },
    ],
  },

  {
    id: "system",
    title: "System",
    items: [
      {
        id: "settings",
        label: "Settings",
        icon: <TuneIcon />,
        path: "/settings",
      },
      {
        id: "notifications",
        label: "Notifications",
        icon: <NotificationsIcon />,
        path: "/notifications",
        badge: 7,
      },
      {
        id: "help",
        label: "Help & Support",
        icon: <HelpIcon />,
        path: "/help",
      },
    ],
  },
];
