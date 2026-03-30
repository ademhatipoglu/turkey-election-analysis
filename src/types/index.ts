export interface PartyResult {
  party: string;
  votes: number;
  percentage: number;
  seats?: number;
}

export interface ProvinceElectionData {
  provinceId: number;
  provinceName: string;
  winner: string;
  winnerPercentage: number;
  turnout: number;
  results: PartyResult[];
}

export interface ElectionYear {
  year: number;
  date: string;
  type: string;
  totalVoters: number;
  nationalTurnout: number;
  provinces: ProvinceElectionData[];
}

export interface Party {
  id: string;
  name: string;
  shortName: string;
  color: string;
  ideology: string;
}

export const PARTIES: Record<string, Party> = {
  AKP: { id: 'AKP', name: 'Adalet ve Kalkınma Partisi', shortName: 'AKP', color: '#FFA500', ideology: 'Muhafazakar' },
  CHP: { id: 'CHP', name: 'Cumhuriyet Halk Partisi', shortName: 'CHP', color: '#E30A17', ideology: 'Sosyal Demokrat' },
  MHP: { id: 'MHP', name: 'Milliyetçi Hareket Partisi', shortName: 'MHP', color: '#8B0000', ideology: 'Milliyetçi' },
  HDP: { id: 'HDP', name: 'Halkların Demokratik Partisi', shortName: 'HDP', color: '#6A0DAD', ideology: 'Kürt Siyasi Hareketi' },
  DEHAP: { id: 'DEHAP', name: 'Demokratik Halk Partisi', shortName: 'DEHAP', color: '#7B68EE', ideology: 'Kürt Siyasi Hareketi' },
  DSP: { id: 'DSP', name: 'Demokratik Sol Parti', shortName: 'DSP', color: '#008000', ideology: 'Sosyal Demokrat' },
  DYP: { id: 'DYP', name: 'Doğru Yol Partisi', shortName: 'DYP', color: '#1E90FF', ideology: 'Muhafazakar Liberal' },
  ANAP: { id: 'ANAP', name: 'Anavatan Partisi', shortName: 'ANAP', color: '#FF69B4', ideology: 'Liberal Muhafazakar' },
  SP: { id: 'SP', name: 'Saadet Partisi', shortName: 'SP', color: '#2F4F4F', ideology: 'İslamcı' },
  IYIP: { id: 'IYIP', name: 'İYİ Parti', shortName: 'İYİ', color: '#4169E1', ideology: 'Milliyetçi Liberal' },
};
