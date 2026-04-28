export type KycStatus = "Verified" | "Pending" | "Rejected" | "Not Started";
export type AmlRisk = "Low" | "Medium" | "High";
export type AccountStatus = "Active" | "Suspended" | "Self-Excluded" | "Dormant";

export interface Player {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  nationality: string;
  dob: string;
  brand: string;
  language: string;
  currency: string;
  registeredAt: string;
  kycStatus: KycStatus;
  pepFlag: boolean;
  realBalance: number;
  bonusBalance: number;
  fraudScore: number;
  amlRisk: AmlRisk;
  accountStatus: AccountStatus;
}

export const DUMMY_PLAYERS: Player[] = [
  {
    id: "PLR-001",
    fullName: "James Hartwell",
    email: "james.hartwell@mail.com",
    phone: "+44 7911 123456",
    nationality: "British",
    dob: "1988-04-12",
    brand: "Casino Royal",
    language: "EN",
    currency: "GBP",
    registeredAt: "2023-06-15T10:22:00Z",
    kycStatus: "Verified",
    pepFlag: false,
    realBalance: 1240.5,
    bonusBalance: 50,
    fraudScore: 12,
    amlRisk: "Low",
    accountStatus: "Active",
  },
  {
    id: "PLR-002",
    fullName: "Sofia Delgado",
    email: "sofia.delgado@webmail.es",
    phone: "+34 612 345678",
    nationality: "Spanish",
    dob: "1995-09-23",
    brand: "Sports Hub",
    language: "ES",
    currency: "EUR",
    registeredAt: "2024-01-08T14:05:00Z",
    kycStatus: "Pending",
    pepFlag: false,
    realBalance: 320,
    bonusBalance: 100,
    fraudScore: 34,
    amlRisk: "Medium",
    accountStatus: "Active",
  },
  {
    id: "PLR-003",
    fullName: "Yuki Nakamura",
    email: "yuki.n@domain.jp",
    phone: "+81 90 1234 5678",
    nationality: "Japanese",
    dob: "1991-12-01",
    brand: "Casino Royal",
    language: "JA",
    currency: "JPY",
    registeredAt: "2022-11-30T09:00:00Z",
    kycStatus: "Verified",
    pepFlag: false,
    realBalance: 85400,
    bonusBalance: 0,
    fraudScore: 5,
    amlRisk: "Low",
    accountStatus: "Active",
  },
  {
    id: "PLR-004",
    fullName: "Andrei Popescu",
    email: "andrei.pop@ro-mail.com",
    phone: "+40 721 000 111",
    nationality: "Romanian",
    dob: "1983-07-19",
    brand: "Sports Hub",
    language: "RO",
    currency: "EUR",
    registeredAt: "2023-03-22T08:30:00Z",
    kycStatus: "Verified",
    pepFlag: true,
    realBalance: 4780,
    bonusBalance: 200,
    fraudScore: 67,
    amlRisk: "High",
    accountStatus: "Suspended",
  },
  {
    id: "PLR-005",
    fullName: "Amina Kowalski",
    email: "amina.k@globalnet.de",
    phone: "+49 151 23456789",
    nationality: "German",
    dob: "1997-02-14",
    brand: "Casino Royal",
    language: "DE",
    currency: "EUR",
    registeredAt: "2024-05-10T16:45:00Z",
    kycStatus: "Not Started",
    pepFlag: false,
    realBalance: 0,
    bonusBalance: 25,
    fraudScore: 22,
    amlRisk: "Low",
    accountStatus: "Active",
  },
  {
    id: "PLR-006",
    fullName: "Marcus Thompson",
    email: "m.thompson@fastnet.ca",
    phone: "+1 416 555 0192",
    nationality: "Canadian",
    dob: "1979-08-05",
    brand: "Poker Pro",
    language: "EN",
    currency: "CAD",
    registeredAt: "2021-09-01T11:00:00Z",
    kycStatus: "Verified",
    pepFlag: false,
    realBalance: 22300,
    bonusBalance: 0,
    fraudScore: 8,
    amlRisk: "Low",
    accountStatus: "Active",
  },
  {
    id: "PLR-007",
    fullName: "Leila Ahmadi",
    email: "leila.a@quickmail.ae",
    phone: "+971 50 123 4567",
    nationality: "Emirati",
    dob: "1990-11-28",
    brand: "Casino Royal",
    language: "AR",
    currency: "AED",
    registeredAt: "2023-12-01T07:20:00Z",
    kycStatus: "Rejected",
    pepFlag: false,
    realBalance: 150,
    bonusBalance: 0,
    fraudScore: 55,
    amlRisk: "Medium",
    accountStatus: "Suspended",
  },
  {
    id: "PLR-008",
    fullName: "Carlos Mendes",
    email: "carlos.m@ptmail.pt",
    phone: "+351 912 345 678",
    nationality: "Portuguese",
    dob: "1986-06-17",
    brand: "Sports Hub",
    language: "PT",
    currency: "EUR",
    registeredAt: "2020-04-15T13:10:00Z",
    kycStatus: "Verified",
    pepFlag: false,
    realBalance: 0,
    bonusBalance: 0,
    fraudScore: 3,
    amlRisk: "Low",
    accountStatus: "Dormant",
  },
  {
    id: "PLR-009",
    fullName: "Nina Volkov",
    email: "nina.v@mbox.ru",
    phone: "+7 916 123 4567",
    nationality: "Russian",
    dob: "1993-03-09",
    brand: "Poker Pro",
    language: "RU",
    currency: "USD",
    registeredAt: "2022-07-20T10:00:00Z",
    kycStatus: "Verified",
    pepFlag: true,
    realBalance: 9800,
    bonusBalance: 500,
    fraudScore: 71,
    amlRisk: "High",
    accountStatus: "Active",
  },
  {
    id: "PLR-010",
    fullName: "Ethan O'Brien",
    email: "ethan.ob@irishnet.ie",
    phone: "+353 87 123 4567",
    nationality: "Irish",
    dob: "2001-01-30",
    brand: "Casino Royal",
    language: "EN",
    currency: "EUR",
    registeredAt: "2024-08-05T09:30:00Z",
    kycStatus: "Pending",
    pepFlag: false,
    realBalance: 75,
    bonusBalance: 50,
    fraudScore: 18,
    amlRisk: "Low",
    accountStatus: "Self-Excluded",
  },
  {
    id: "PLR-011",
    fullName: "Priya Sharma",
    email: "priya.s@inmail.in",
    phone: "+91 98765 43210",
    nationality: "Indian",
    dob: "1992-05-21",
    brand: "Sports Hub",
    language: "EN",
    currency: "USD",
    registeredAt: "2023-10-11T12:00:00Z",
    kycStatus: "Verified",
    pepFlag: false,
    realBalance: 540,
    bonusBalance: 0,
    fraudScore: 10,
    amlRisk: "Low",
    accountStatus: "Active",
  },
  {
    id: "PLR-012",
    fullName: "Lukas Bauer",
    email: "lukas.b@mailhaus.at",
    phone: "+43 664 1234567",
    nationality: "Austrian",
    dob: "1985-10-04",
    brand: "Poker Pro",
    language: "DE",
    currency: "EUR",
    registeredAt: "2022-02-28T15:00:00Z",
    kycStatus: "Verified",
    pepFlag: false,
    realBalance: 3100,
    bonusBalance: 75,
    fraudScore: 29,
    amlRisk: "Medium",
    accountStatus: "Active",
  },
];

export const KYC_COLOR_MAP: Record<
  KycStatus,
  "success" | "warning" | "error" | "default"
> = {
  Verified: "success",
  Pending: "warning",
  Rejected: "error",
  "Not Started": "default",
};

export const AML_COLOR_MAP: Record<AmlRisk, "success" | "warning" | "error"> =
  {
    Low: "success",
    Medium: "warning",
    High: "error",
  };

export const STATUS_COLOR_MAP: Record<
  AccountStatus,
  "success" | "warning" | "error" | "default"
> = {
  Active: "success",
  Suspended: "error",
  "Self-Excluded": "warning",
  Dormant: "default",
};

export const fraudScoreColor = (
  score: number,
): "success" | "warning" | "error" => {
  if (score <= 30) return "success";
  if (score <= 60) return "warning";
  return "error";
};
