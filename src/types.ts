export interface Deal {
  id: string;
  target: string;
  acquirer: string;
  value: string;
  status: "Completed" | "Terminated" | "Pending" | "Rumored" | string;
  date: string;
  sector: string;
  strategicRationale: string;
  aiImpactScore: number;
  details: string;
}

export interface BankIndicator {
  name: string;
  profit: number; // in $ Billions
  cuts: number;   // number of jobs cut
}

export interface MarketSummary {
  quarter: string;
  totalProfit: string;
  profitYoY: string;
  jobsCut: string;
  citiHeadcountTarget: string;
  layoffExpectationPct: string;
  banks: BankIndicator[];
}

export interface TeamMember {
  name: string;
  role: string;
  location: string;
  bio: string;
  focusArea: string;
}

export interface Partnership {
  partnerName: string;
  partnerType: string;
  description: string;
  location: string;
  bullets: string[];
}
