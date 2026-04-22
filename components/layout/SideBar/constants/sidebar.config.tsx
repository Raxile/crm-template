import type { ReactNode } from "react";

import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import GroupWorkIcon from "@mui/icons-material/GroupWork";
import CampaignIcon from "@mui/icons-material/Campaign";
import CardGiftcardIcon from "@mui/icons-material/CardGiftcard";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import DescriptionIcon from "@mui/icons-material/Description";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import SecurityIcon from "@mui/icons-material/Security";
import GavelIcon from "@mui/icons-material/Gavel";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import AnalyticsIcon from "@mui/icons-material/Analytics";
import ShowChartIcon from "@mui/icons-material/ShowChart";
import InsightsIcon from "@mui/icons-material/Insights";
import SettingsIcon from "@mui/icons-material/Settings";

// ─── TYPES ─────────────────────────────
export interface SidebarItem {
  id: string;
  label: string;
  icon: ReactNode;
  path: string;
  children?: SidebarItem[];
}

export interface SidebarSection {
  id: string;
  title?: string;
  items: SidebarItem[];
}

// ─── CONFIG ────────────────────────────
export const SIDEBAR_CONFIG: SidebarSection[] = [
  {
    id: "dashboard",
    items: [
      {
        id: "dashboard",
        label: "Dashboard",
        icon: <DashboardIcon />,
        path: "/",
      },
    ],
  },

  {
    id: "players",
    title: "Player Intelligence",
    items: [
      {
        id: "players",
        label: "Players",
        icon: <PeopleIcon />,
        path: "/players",
      },
    ],
  },

  {
    id: "segment-engine",
    title: "Segmentation",
    items: [
      {
        id: "segment-engine",
        label: "Segment Engine",
        icon: <GroupWorkIcon />,
        path: "/segment-engine",
      },
    ],
  },

  {
    id: "campaigns",
    title: "Campaigns",
    items: [
      {
        id: "campaign-engine",
        label: "Campaign Engine",
        icon: <CampaignIcon />,
        path: "/campaign-engine",
      },
    ],
  },

  {
    id: "bonuses",
    title: "Bonus Management",
    items: [
      {
        id: "bonuses",
        label: "Bonuses",
        icon: <CardGiftcardIcon />,
        path: "/bonuses",
      },
      // {
      //   id: "bonus-abuse",
      //   label: "Abuse Queue",
      //   icon: <WarningAmberIcon />,
      //   path: "/bonuses/abuse-queue",
      // },
    ],
  },

  {
    id: "templates",
    title: "Templates",
    items: [
      {
        id: "templates",
        label: "Templates Management",
        icon: <DescriptionIcon />,
        path: "/template-management",
      },
    ],
  },

  {
    id: "finance",
    title: "FinTech",
    items: [
      {
        id: "transactions",
        label: "Transactions",
        icon: <AccountBalanceWalletIcon />,
        path: "/transactions",
      },
      {
        id: "ledger",
        label: "Ledger",
        icon: <ReceiptLongIcon />,
        path: "/ledger",
      },
    ],
  },

  {
    id: "compliance",
    title: "Compliance",
    items: [
      {
        id: "kyc",
        label: "KYC",
        icon: <VerifiedUserIcon />,
        path: "/compliance/kyc",
      },
      {
        id: "aml",
        label: "AML Alerts",
        icon: <SecurityIcon />,
        path: "/compliance/aml",
      },
      {
        id: "audit",
        label: "Audit Logs",
        icon: <GavelIcon />,
        path: "/compliance/audit-logs",
      },
    ],
  },

  {
    id: "analytics",
    title: "Analytics",
    items: [
      {
        id: "analytics",
        label: "Overview",
        icon: <AnalyticsIcon />,
        path: "/analytics",
      },
      {
        id: "revenue",
        label: "Revenue",
        icon: <ShowChartIcon />,
        path: "/analytics/revenue",
      },
      {
        id: "cohorts",
        label: "Cohorts",
        icon: <InsightsIcon />,
        path: "/analytics/cohorts",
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
        icon: <SettingsIcon />,
        path: "/settings",
      },
    ],
  },
];
