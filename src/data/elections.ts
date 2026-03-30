import { ElectionYear } from '../types';

// İl ID'leri Türkiye plaka kodlarına karşılık gelir (01=Adana, 06=Ankara, ...)
// Basit örnek veri - gerçek veriler için TÜİK/YSK kaynaklarından alınmalıdır

export const ELECTION_DATA: ElectionYear[] = [
  {
    year: 2002,
    date: '2002-11-03',
    type: 'Genel Seçim',
    totalVoters: 41407027,
    nationalTurnout: 79.1,
    provinces: [
      { provinceId: 1,  provinceName: 'Adana',      winner: 'AKP', winnerPercentage: 36.7, turnout: 78.2, results: [{ party: 'AKP', votes: 320000, percentage: 36.7 }, { party: 'CHP', votes: 240000, percentage: 27.5 }, { party: 'MHP', votes: 110000, percentage: 12.6 }] },
      { provinceId: 2,  provinceName: 'Adıyaman',   winner: 'AKP', winnerPercentage: 43.2, turnout: 80.1, results: [{ party: 'AKP', votes: 95000,  percentage: 43.2 }, { party: 'DYP', votes: 45000,  percentage: 20.4 }, { party: 'CHP', votes: 35000,  percentage: 15.9 }] },
      { provinceId: 3,  provinceName: 'Afyonkarahisar', winner: 'AKP', winnerPercentage: 42.1, turnout: 82.3, results: [{ party: 'AKP', votes: 110000, percentage: 42.1 }, { party: 'CHP', votes: 65000, percentage: 24.9 }, { party: 'MHP', votes: 40000, percentage: 15.3 }] },
      { provinceId: 4,  provinceName: 'Ağrı',        winner: 'DEHAP', winnerPercentage: 38.5, turnout: 72.4, results: [{ party: 'DEHAP', votes: 55000, percentage: 38.5 }, { party: 'AKP', votes: 42000, percentage: 29.4 }, { party: 'DYP', votes: 18000, percentage: 12.6 }] },
      { provinceId: 5,  provinceName: 'Amasya',      winner: 'AKP', winnerPercentage: 40.3, turnout: 83.1, results: [{ party: 'AKP', votes: 62000, percentage: 40.3 }, { party: 'CHP', votes: 48000, percentage: 31.2 }, { party: 'MHP', votes: 20000, percentage: 13.0 }] },
      { provinceId: 6,  provinceName: 'Ankara',      winner: 'AKP', winnerPercentage: 35.2, turnout: 83.5, results: [{ party: 'AKP', votes: 850000, percentage: 35.2 }, { party: 'CHP', votes: 720000, percentage: 29.8 }, { party: 'MHP', votes: 280000, percentage: 11.6 }] },
      { provinceId: 7,  provinceName: 'Antalya',     winner: 'AKP', winnerPercentage: 34.8, turnout: 80.7, results: [{ party: 'AKP', votes: 280000, percentage: 34.8 }, { party: 'CHP', votes: 230000, percentage: 28.6 }, { party: 'MHP', votes: 95000,  percentage: 11.8 }] },
      { provinceId: 8,  provinceName: 'Artvin',      winner: 'CHP', winnerPercentage: 38.9, turnout: 84.2, results: [{ party: 'CHP', votes: 42000, percentage: 38.9 }, { party: 'AKP', votes: 35000, percentage: 32.4 }, { party: 'MHP', votes: 12000, percentage: 11.1 }] },
      { provinceId: 9,  provinceName: 'Aydın',       winner: 'CHP', winnerPercentage: 38.5, turnout: 82.1, results: [{ party: 'CHP', votes: 185000, percentage: 38.5 }, { party: 'AKP', votes: 150000, percentage: 31.2 }, { party: 'MHP', votes: 55000, percentage: 11.4 }] },
      { provinceId: 10, provinceName: 'Balıkesir',   winner: 'AKP', winnerPercentage: 36.4, turnout: 83.8, results: [{ party: 'AKP', votes: 220000, percentage: 36.4 }, { party: 'CHP', votes: 180000, percentage: 29.8 }, { party: 'MHP', votes: 75000, percentage: 12.4 }] },
      { provinceId: 11, provinceName: 'Bilecik',     winner: 'AKP', winnerPercentage: 37.2, turnout: 84.0, results: [{ party: 'AKP', votes: 38000, percentage: 37.2 }, { party: 'CHP', votes: 30000, percentage: 29.4 }, { party: 'MHP', votes: 14000, percentage: 13.7 }] },
      { provinceId: 12, provinceName: 'Bingöl',      winner: 'AKP', winnerPercentage: 40.1, turnout: 77.3, results: [{ party: 'AKP', votes: 42000, percentage: 40.1 }, { party: 'DEHAP', votes: 28000, percentage: 26.7 }, { party: 'DYP', votes: 14000, percentage: 13.4 }] },
      { provinceId: 13, provinceName: 'Bitlis',      winner: 'DEHAP', winnerPercentage: 35.8, turnout: 74.5, results: [{ party: 'DEHAP', votes: 38000, percentage: 35.8 }, { party: 'AKP', votes: 36000, percentage: 33.9 }, { party: 'DYP', votes: 15000, percentage: 14.2 }] },
      { provinceId: 14, provinceName: 'Bolu',        winner: 'AKP', winnerPercentage: 38.5, turnout: 84.6, results: [{ party: 'AKP', votes: 60000, percentage: 38.5 }, { party: 'CHP', votes: 45000, percentage: 28.8 }, { party: 'MHP', votes: 22000, percentage: 14.1 }] },
      { provinceId: 15, provinceName: 'Burdur',      winner: 'CHP', winnerPercentage: 37.8, turnout: 83.2, results: [{ party: 'CHP', votes: 48000, percentage: 37.8 }, { party: 'AKP', votes: 42000, percentage: 33.1 }, { party: 'MHP', votes: 16000, percentage: 12.6 }] },
      { provinceId: 16, provinceName: 'Bursa',       winner: 'AKP', winnerPercentage: 39.2, turnout: 83.9, results: [{ party: 'AKP', votes: 480000, percentage: 39.2 }, { party: 'CHP', votes: 310000, percentage: 25.3 }, { party: 'MHP', votes: 160000, percentage: 13.1 }] },
      { provinceId: 17, provinceName: 'Çanakkale',   winner: 'CHP', winnerPercentage: 36.2, turnout: 82.5, results: [{ party: 'CHP', votes: 90000, percentage: 36.2 }, { party: 'AKP', votes: 82000, percentage: 33.0 }, { party: 'MHP', votes: 30000, percentage: 12.1 }] },
      { provinceId: 18, provinceName: 'Çankırı',     winner: 'AKP', winnerPercentage: 44.3, turnout: 84.1, results: [{ party: 'AKP', votes: 45000, percentage: 44.3 }, { party: 'CHP', votes: 25000, percentage: 24.6 }, { party: 'MHP', votes: 18000, percentage: 17.7 }] },
      { provinceId: 19, provinceName: 'Çorum',       winner: 'AKP', winnerPercentage: 43.6, turnout: 83.7, results: [{ party: 'AKP', votes: 120000, percentage: 43.6 }, { party: 'CHP', votes: 60000, percentage: 21.8 }, { party: 'MHP', votes: 42000, percentage: 15.3 }] },
      { provinceId: 20, provinceName: 'Denizli',     winner: 'AKP', winnerPercentage: 37.4, turnout: 84.2, results: [{ party: 'AKP', votes: 175000, percentage: 37.4 }, { party: 'CHP', votes: 145000, percentage: 31.0 }, { party: 'MHP', votes: 65000, percentage: 13.9 }] },
      { provinceId: 21, provinceName: 'Diyarbakır',  winner: 'DEHAP', winnerPercentage: 55.8, turnout: 68.3, results: [{ party: 'DEHAP', votes: 280000, percentage: 55.8 }, { party: 'AKP', votes: 140000, percentage: 27.9 }, { party: 'DYP', votes: 38000, percentage: 7.6 }] },
      { provinceId: 22, provinceName: 'Edirne',      winner: 'CHP', winnerPercentage: 36.8, turnout: 82.0, results: [{ party: 'CHP', votes: 72000, percentage: 36.8 }, { party: 'AKP', votes: 62000, percentage: 31.7 }, { party: 'MHP', votes: 28000, percentage: 14.3 }] },
      { provinceId: 23, provinceName: 'Elazığ',      winner: 'AKP', winnerPercentage: 44.5, turnout: 79.8, results: [{ party: 'AKP', votes: 105000, percentage: 44.5 }, { party: 'DYP', votes: 42000, percentage: 17.8 }, { party: 'MHP', votes: 38000, percentage: 16.1 }] },
      { provinceId: 24, provinceName: 'Erzincan',    winner: 'CHP', winnerPercentage: 38.4, turnout: 81.2, results: [{ party: 'CHP', votes: 48000, percentage: 38.4 }, { party: 'AKP', votes: 38000, percentage: 30.4 }, { party: 'MHP', votes: 16000, percentage: 12.8 }] },
      { provinceId: 25, provinceName: 'Erzurum',     winner: 'AKP', winnerPercentage: 46.2, turnout: 79.5, results: [{ party: 'AKP', votes: 175000, percentage: 46.2 }, { party: 'MHP', votes: 68000, percentage: 17.9 }, { party: 'DYP', votes: 52000, percentage: 13.7 }] },
      { provinceId: 26, provinceName: 'Eskişehir',   winner: 'CHP', winnerPercentage: 35.6, turnout: 84.8, results: [{ party: 'CHP', votes: 148000, percentage: 35.6 }, { party: 'AKP', votes: 140000, percentage: 33.7 }, { party: 'MHP', votes: 55000, percentage: 13.2 }] },
      { provinceId: 27, provinceName: 'Gaziantep',   winner: 'AKP', winnerPercentage: 42.3, turnout: 77.5, results: [{ party: 'AKP', votes: 325000, percentage: 42.3 }, { party: 'CHP', votes: 145000, percentage: 18.9 }, { party: 'MHP', votes: 95000, percentage: 12.4 }] },
      { provinceId: 28, provinceName: 'Giresun',     winner: 'AKP', winnerPercentage: 41.2, turnout: 83.9, results: [{ party: 'AKP', votes: 95000, percentage: 41.2 }, { party: 'CHP', votes: 65000, percentage: 28.1 }, { party: 'MHP', votes: 30000, percentage: 13.0 }] },
      { provinceId: 29, provinceName: 'Gümüşhane',   winner: 'AKP', winnerPercentage: 43.8, turnout: 82.6, results: [{ party: 'AKP', votes: 32000, percentage: 43.8 }, { party: 'MHP', votes: 18000, percentage: 24.7 }, { party: 'CHP', votes: 12000, percentage: 16.4 }] },
      { provinceId: 30, provinceName: 'Hakkari',     winner: 'DEHAP', winnerPercentage: 62.3, turnout: 65.8, results: [{ party: 'DEHAP', votes: 52000, percentage: 62.3 }, { party: 'AKP', votes: 18000, percentage: 21.6 }, { party: 'DYP', votes: 6000, percentage: 7.2 }] },
      { provinceId: 31, provinceName: 'Hatay',       winner: 'AKP', winnerPercentage: 36.5, turnout: 79.8, results: [{ party: 'AKP', votes: 245000, percentage: 36.5 }, { party: 'CHP', votes: 185000, percentage: 27.5 }, { party: 'MHP', votes: 95000, percentage: 14.1 }] },
      { provinceId: 32, provinceName: 'Isparta',     winner: 'AKP', winnerPercentage: 38.5, turnout: 83.4, results: [{ party: 'AKP', votes: 82000, percentage: 38.5 }, { party: 'CHP', votes: 58000, percentage: 27.2 }, { party: 'SP', votes: 28000, percentage: 13.1 }] },
      { provinceId: 33, provinceName: 'Mersin',      winner: 'AKP', winnerPercentage: 34.2, turnout: 78.6, results: [{ party: 'AKP', votes: 265000, percentage: 34.2 }, { party: 'CHP', votes: 220000, percentage: 28.4 }, { party: 'MHP', votes: 95000, percentage: 12.3 }] },
      { provinceId: 34, provinceName: 'İstanbul',    winner: 'AKP', winnerPercentage: 38.6, turnout: 80.4, results: [{ party: 'AKP', votes: 2350000, percentage: 38.6 }, { party: 'CHP', votes: 1680000, percentage: 27.6 }, { party: 'MHP', votes: 620000, percentage: 10.2 }] },
      { provinceId: 35, provinceName: 'İzmir',       winner: 'CHP', winnerPercentage: 41.2, turnout: 82.7, results: [{ party: 'CHP', votes: 780000, percentage: 41.2 }, { party: 'AKP', votes: 520000, percentage: 27.5 }, { party: 'MHP', votes: 155000, percentage: 8.2 }] },
      { provinceId: 36, provinceName: 'Kars',        winner: 'DEHAP', winnerPercentage: 34.2, turnout: 73.5, results: [{ party: 'DEHAP', votes: 45000, percentage: 34.2 }, { party: 'CHP', votes: 38000, percentage: 28.9 }, { party: 'AKP', votes: 30000, percentage: 22.8 }] },
      { provinceId: 37, provinceName: 'Kastamonu',   winner: 'AKP', winnerPercentage: 42.5, turnout: 83.2, results: [{ party: 'AKP', votes: 98000, percentage: 42.5 }, { party: 'CHP', votes: 52000, percentage: 22.5 }, { party: 'MHP', votes: 45000, percentage: 19.5 }] },
      { provinceId: 38, provinceName: 'Kayseri',     winner: 'AKP', winnerPercentage: 47.3, turnout: 82.8, results: [{ party: 'AKP', votes: 310000, percentage: 47.3 }, { party: 'CHP', votes: 115000, percentage: 17.6 }, { party: 'MHP', votes: 95000, percentage: 14.5 }] },
      { provinceId: 39, provinceName: 'Kırklareli',  winner: 'CHP', winnerPercentage: 38.5, turnout: 82.6, results: [{ party: 'CHP', votes: 68000, percentage: 38.5 }, { party: 'AKP', votes: 52000, percentage: 29.4 }, { party: 'MHP', votes: 22000, percentage: 12.5 }] },
      { provinceId: 40, provinceName: 'Kırşehir',    winner: 'CHP', winnerPercentage: 36.8, turnout: 83.5, results: [{ party: 'CHP', votes: 42000, percentage: 36.8 }, { party: 'AKP', votes: 38000, percentage: 33.3 }, { party: 'MHP', votes: 15000, percentage: 13.2 }] },
      { provinceId: 41, provinceName: 'Kocaeli',     winner: 'AKP', winnerPercentage: 40.8, turnout: 83.1, results: [{ party: 'AKP', votes: 340000, percentage: 40.8 }, { party: 'CHP', votes: 220000, percentage: 26.4 }, { party: 'MHP', votes: 110000, percentage: 13.2 }] },
      { provinceId: 42, provinceName: 'Konya',       winner: 'AKP', winnerPercentage: 54.2, turnout: 83.5, results: [{ party: 'AKP', votes: 520000, percentage: 54.2 }, { party: 'SP', votes: 95000, percentage: 9.9 }, { party: 'MHP', votes: 90000, percentage: 9.4 }] },
      { provinceId: 43, provinceName: 'Kütahya',     winner: 'AKP', winnerPercentage: 41.3, turnout: 83.7, results: [{ party: 'AKP', votes: 128000, percentage: 41.3 }, { party: 'CHP', votes: 78000, percentage: 25.2 }, { party: 'MHP', votes: 55000, percentage: 17.7 }] },
      { provinceId: 44, provinceName: 'Malatya',     winner: 'AKP', winnerPercentage: 44.8, turnout: 80.5, results: [{ party: 'AKP', votes: 175000, percentage: 44.8 }, { party: 'DYP', votes: 65000, percentage: 16.6 }, { party: 'CHP', votes: 58000, percentage: 14.8 }] },
      { provinceId: 45, provinceName: 'Manisa',      winner: 'AKP', winnerPercentage: 36.5, turnout: 83.2, results: [{ party: 'AKP', votes: 248000, percentage: 36.5 }, { party: 'CHP', votes: 210000, percentage: 30.9 }, { party: 'MHP', votes: 88000, percentage: 12.9 }] },
      { provinceId: 46, provinceName: 'Kahramanmaraş', winner: 'AKP', winnerPercentage: 50.3, turnout: 82.1, results: [{ party: 'AKP', votes: 200000, percentage: 50.3 }, { party: 'MHP', votes: 55000, percentage: 13.8 }, { party: 'SP', votes: 42000, percentage: 10.6 }] },
      { provinceId: 47, provinceName: 'Mardin',      winner: 'DEHAP', winnerPercentage: 50.2, turnout: 68.9, results: [{ party: 'DEHAP', votes: 145000, percentage: 50.2 }, { party: 'AKP', votes: 98000, percentage: 33.9 }, { party: 'DYP', votes: 22000, percentage: 7.6 }] },
      { provinceId: 48, provinceName: 'Muğla',       winner: 'CHP', winnerPercentage: 37.2, turnout: 81.8, results: [{ party: 'CHP', votes: 135000, percentage: 37.2 }, { party: 'AKP', votes: 118000, percentage: 32.5 }, { party: 'MHP', votes: 45000, percentage: 12.4 }] },
      { provinceId: 49, provinceName: 'Muş',         winner: 'DEHAP', winnerPercentage: 48.5, turnout: 72.6, results: [{ party: 'DEHAP', votes: 75000, percentage: 48.5 }, { party: 'AKP', votes: 55000, percentage: 35.5 }, { party: 'DYP', votes: 12000, percentage: 7.7 }] },
      { provinceId: 50, provinceName: 'Nevşehir',    winner: 'AKP', winnerPercentage: 44.2, turnout: 84.3, results: [{ party: 'AKP', votes: 68000, percentage: 44.2 }, { party: 'CHP', votes: 35000, percentage: 22.7 }, { party: 'MHP', votes: 22000, percentage: 14.3 }] },
      { provinceId: 51, provinceName: 'Niğde',       winner: 'AKP', winnerPercentage: 42.8, turnout: 83.5, results: [{ party: 'AKP', votes: 75000, percentage: 42.8 }, { party: 'CHP', votes: 42000, percentage: 24.0 }, { party: 'MHP', votes: 28000, percentage: 16.0 }] },
      { provinceId: 52, provinceName: 'Ordu',        winner: 'AKP', winnerPercentage: 42.6, turnout: 83.8, results: [{ party: 'AKP', votes: 178000, percentage: 42.6 }, { party: 'CHP', votes: 108000, percentage: 25.8 }, { party: 'DSP', votes: 45000, percentage: 10.8 }] },
      { provinceId: 53, provinceName: 'Rize',        winner: 'AKP', winnerPercentage: 54.6, turnout: 84.2, results: [{ party: 'AKP', votes: 105000, percentage: 54.6 }, { party: 'MHP', votes: 28000, percentage: 14.6 }, { party: 'CHP', votes: 26000, percentage: 13.5 }] },
      { provinceId: 54, provinceName: 'Sakarya',     winner: 'AKP', winnerPercentage: 43.5, turnout: 83.9, results: [{ party: 'AKP', votes: 230000, percentage: 43.5 }, { party: 'CHP', votes: 130000, percentage: 24.6 }, { party: 'MHP', votes: 78000, percentage: 14.7 }] },
      { provinceId: 55, provinceName: 'Samsun',      winner: 'AKP', winnerPercentage: 40.8, turnout: 83.5, results: [{ party: 'AKP', votes: 305000, percentage: 40.8 }, { party: 'CHP', votes: 200000, percentage: 26.7 }, { party: 'MHP', votes: 95000, percentage: 12.7 }] },
      { provinceId: 56, provinceName: 'Siirt',       winner: 'DEHAP', winnerPercentage: 52.6, turnout: 70.2, results: [{ party: 'DEHAP', votes: 58000, percentage: 52.6 }, { party: 'AKP', votes: 38000, percentage: 34.5 }, { party: 'DYP', votes: 8000, percentage: 7.3 }] },
      { provinceId: 57, provinceName: 'Sinop',       winner: 'AKP', winnerPercentage: 38.9, turnout: 83.7, results: [{ party: 'AKP', votes: 52000, percentage: 38.9 }, { party: 'CHP', votes: 40000, percentage: 29.9 }, { party: 'MHP', votes: 18000, percentage: 13.4 }] },
      { provinceId: 58, provinceName: 'Sivas',       winner: 'AKP', winnerPercentage: 42.5, turnout: 82.8, results: [{ party: 'AKP', votes: 175000, percentage: 42.5 }, { party: 'CHP', votes: 85000, percentage: 20.6 }, { party: 'MHP', votes: 65000, percentage: 15.8 }] },
      { provinceId: 59, provinceName: 'Tekirdağ',    winner: 'CHP', winnerPercentage: 35.8, turnout: 83.4, results: [{ party: 'CHP', votes: 148000, percentage: 35.8 }, { party: 'AKP', votes: 138000, percentage: 33.4 }, { party: 'MHP', votes: 55000, percentage: 13.3 }] },
      { provinceId: 60, provinceName: 'Tokat',       winner: 'AKP', winnerPercentage: 43.2, turnout: 83.6, results: [{ party: 'AKP', votes: 142000, percentage: 43.2 }, { party: 'CHP', votes: 72000, percentage: 21.9 }, { party: 'MHP', votes: 52000, percentage: 15.8 }] },
      { provinceId: 61, provinceName: 'Trabzon',     winner: 'AKP', winnerPercentage: 48.5, turnout: 84.1, results: [{ party: 'AKP', votes: 220000, percentage: 48.5 }, { party: 'MHP', votes: 65000, percentage: 14.3 }, { party: 'CHP', votes: 58000, percentage: 12.8 }] },
      { provinceId: 62, provinceName: 'Tunceli',     winner: 'DEHAP', winnerPercentage: 54.2, turnout: 71.8, results: [{ party: 'DEHAP', votes: 28000, percentage: 54.2 }, { party: 'CHP', votes: 12000, percentage: 23.2 }, { party: 'AKP', votes: 8000, percentage: 15.5 }] },
      { provinceId: 63, provinceName: 'Şanlıurfa',   winner: 'AKP', winnerPercentage: 38.5, turnout: 72.4, results: [{ party: 'AKP', votes: 230000, percentage: 38.5 }, { party: 'DEHAP', votes: 175000, percentage: 29.3 }, { party: 'DYP', votes: 65000, percentage: 10.9 }] },
      { provinceId: 64, provinceName: 'Uşak',        winner: 'AKP', winnerPercentage: 36.5, turnout: 84.0, results: [{ party: 'AKP', votes: 68000, percentage: 36.5 }, { party: 'CHP', votes: 58000, percentage: 31.2 }, { party: 'MHP', votes: 25000, percentage: 13.4 }] },
      { provinceId: 65, provinceName: 'Van',         winner: 'DEHAP', winnerPercentage: 55.8, turnout: 68.5, results: [{ party: 'DEHAP', votes: 185000, percentage: 55.8 }, { party: 'AKP', votes: 105000, percentage: 31.7 }, { party: 'DYP', votes: 20000, percentage: 6.0 }] },
      { provinceId: 66, provinceName: 'Yozgat',      winner: 'AKP', winnerPercentage: 45.8, turnout: 83.9, results: [{ party: 'AKP', votes: 112000, percentage: 45.8 }, { party: 'MHP', votes: 45000, percentage: 18.4 }, { party: 'CHP', votes: 38000, percentage: 15.5 }] },
      { provinceId: 67, provinceName: 'Zonguldak',   winner: 'CHP', winnerPercentage: 37.8, turnout: 83.2, results: [{ party: 'CHP', votes: 128000, percentage: 37.8 }, { party: 'AKP', votes: 115000, percentage: 33.9 }, { party: 'MHP', votes: 42000, percentage: 12.4 }] },
      { provinceId: 68, provinceName: 'Aksaray',     winner: 'AKP', winnerPercentage: 46.5, turnout: 83.1, results: [{ party: 'AKP', votes: 88000, percentage: 46.5 }, { party: 'MHP', votes: 32000, percentage: 16.9 }, { party: 'CHP', votes: 28000, percentage: 14.8 }] },
      { provinceId: 69, provinceName: 'Bayburt',     winner: 'AKP', winnerPercentage: 52.3, turnout: 83.8, results: [{ party: 'AKP', votes: 22000, percentage: 52.3 }, { party: 'MHP', votes: 8000, percentage: 19.0 }, { party: 'CHP', votes: 5000, percentage: 11.9 }] },
      { provinceId: 70, provinceName: 'Karaman',     winner: 'AKP', winnerPercentage: 47.2, turnout: 83.5, results: [{ party: 'AKP', votes: 65000, percentage: 47.2 }, { party: 'SP', votes: 18000, percentage: 13.1 }, { party: 'MHP', votes: 16000, percentage: 11.6 }] },
      { provinceId: 71, provinceName: 'Kırıkkale',   winner: 'AKP', winnerPercentage: 39.8, turnout: 83.6, results: [{ party: 'AKP', votes: 65000, percentage: 39.8 }, { party: 'CHP', votes: 45000, percentage: 27.5 }, { party: 'MHP', votes: 28000, percentage: 17.1 }] },
      { provinceId: 72, provinceName: 'Batman',      winner: 'DEHAP', winnerPercentage: 56.5, turnout: 69.8, results: [{ party: 'DEHAP', votes: 98000, percentage: 56.5 }, { party: 'AKP', votes: 55000, percentage: 31.7 }, { party: 'DYP', votes: 12000, percentage: 6.9 }] },
      { provinceId: 73, provinceName: 'Şırnak',      winner: 'DEHAP', winnerPercentage: 60.8, turnout: 65.4, results: [{ party: 'DEHAP', votes: 65000, percentage: 60.8 }, { party: 'AKP', votes: 28000, percentage: 26.2 }, { party: 'DYP', votes: 8000, percentage: 7.5 }] },
      { provinceId: 74, provinceName: 'Bartın',      winner: 'AKP', winnerPercentage: 40.5, turnout: 84.1, results: [{ party: 'AKP', votes: 38000, percentage: 40.5 }, { party: 'CHP', votes: 28000, percentage: 29.8 }, { party: 'MHP', votes: 15000, percentage: 16.0 }] },
      { provinceId: 75, provinceName: 'Ardahan',     winner: 'CHP', winnerPercentage: 35.8, turnout: 79.5, results: [{ party: 'CHP', votes: 22000, percentage: 35.8 }, { party: 'DEHAP', votes: 18000, percentage: 29.3 }, { party: 'AKP', votes: 14000, percentage: 22.8 }] },
      { provinceId: 76, provinceName: 'Iğdır',       winner: 'DEHAP', winnerPercentage: 38.5, turnout: 73.2, results: [{ party: 'DEHAP', votes: 25000, percentage: 38.5 }, { party: 'AKP', votes: 22000, percentage: 33.8 }, { party: 'CHP', votes: 8000, percentage: 12.3 }] },
      { provinceId: 77, provinceName: 'Yalova',      winner: 'CHP', winnerPercentage: 36.2, turnout: 83.5, results: [{ party: 'CHP', votes: 42000, percentage: 36.2 }, { party: 'AKP', votes: 38000, percentage: 32.8 }, { party: 'MHP', votes: 15000, percentage: 12.9 }] },
      { provinceId: 78, provinceName: 'Karabük',     winner: 'AKP', winnerPercentage: 38.8, turnout: 84.0, results: [{ party: 'AKP', votes: 42000, percentage: 38.8 }, { party: 'CHP', votes: 28000, percentage: 25.9 }, { party: 'MHP', votes: 18000, percentage: 16.7 }] },
      { provinceId: 79, provinceName: 'Kilis',       winner: 'AKP', winnerPercentage: 45.2, turnout: 78.8, results: [{ party: 'AKP', votes: 28000, percentage: 45.2 }, { party: 'DYP', votes: 12000, percentage: 19.4 }, { party: 'CHP', votes: 10000, percentage: 16.1 }] },
      { provinceId: 80, provinceName: 'Osmaniye',    winner: 'AKP', winnerPercentage: 38.5, turnout: 80.2, results: [{ party: 'AKP', votes: 85000, percentage: 38.5 }, { party: 'CHP', votes: 62000, percentage: 28.1 }, { party: 'MHP', votes: 38000, percentage: 17.2 }] },
      { provinceId: 81, provinceName: 'Düzce',       winner: 'AKP', winnerPercentage: 42.5, turnout: 84.3, results: [{ party: 'AKP', votes: 72000, percentage: 42.5 }, { party: 'CHP', votes: 42000, percentage: 24.7 }, { party: 'MHP', votes: 28000, percentage: 16.5 }] },
    ]
  },
  {
    year: 2007,
    date: '2007-07-22',
    type: 'Genel Seçim',
    totalVoters: 42799303,
    nationalTurnout: 84.2,
    provinces: [
      { provinceId: 1,  provinceName: 'Adana',      winner: 'AKP', winnerPercentage: 42.1, turnout: 82.5, results: [{ party: 'AKP', votes: 380000, percentage: 42.1 }, { party: 'CHP', votes: 235000, percentage: 26.0 }, { party: 'MHP', votes: 148000, percentage: 16.4 }] },
      { provinceId: 6,  provinceName: 'Ankara',     winner: 'AKP', winnerPercentage: 40.5, turnout: 86.2, results: [{ party: 'AKP', votes: 980000, percentage: 40.5 }, { party: 'CHP', votes: 680000, percentage: 28.1 }, { party: 'MHP', votes: 350000, percentage: 14.5 }] },
      { provinceId: 7,  provinceName: 'Antalya',    winner: 'AKP', winnerPercentage: 38.5, turnout: 83.2, results: [{ party: 'AKP', votes: 320000, percentage: 38.5 }, { party: 'CHP', votes: 240000, percentage: 28.8 }, { party: 'MHP', votes: 130000, percentage: 15.6 }] },
      { provinceId: 21, provinceName: 'Diyarbakır', winner: 'HDP', winnerPercentage: 58.2, turnout: 72.5, results: [{ party: 'HDP', votes: 295000, percentage: 58.2 }, { party: 'AKP', votes: 155000, percentage: 30.6 }, { party: 'DYP', votes: 28000, percentage: 5.5 }] },
      { provinceId: 34, provinceName: 'İstanbul',   winner: 'AKP', winnerPercentage: 43.2, turnout: 83.8, results: [{ party: 'AKP', votes: 2680000, percentage: 43.2 }, { party: 'CHP', votes: 1550000, percentage: 25.0 }, { party: 'MHP', votes: 650000, percentage: 10.5 }] },
      { provinceId: 35, provinceName: 'İzmir',      winner: 'CHP', winnerPercentage: 44.5, turnout: 85.4, results: [{ party: 'CHP', votes: 880000, percentage: 44.5 }, { party: 'AKP', votes: 560000, percentage: 28.3 }, { party: 'MHP', votes: 175000, percentage: 8.8 }] },
      { provinceId: 42, provinceName: 'Konya',      winner: 'AKP', winnerPercentage: 58.5, turnout: 85.8, results: [{ party: 'AKP', votes: 580000, percentage: 58.5 }, { party: 'MHP', votes: 108000, percentage: 10.9 }, { party: 'SP', votes: 72000, percentage: 7.3 }] },
      { provinceId: 65, provinceName: 'Van',        winner: 'HDP', winnerPercentage: 59.2, turnout: 70.8, results: [{ party: 'HDP', votes: 195000, percentage: 59.2 }, { party: 'AKP', votes: 102000, percentage: 30.9 }, { party: 'DYP', votes: 18000, percentage: 5.5 }] },
    ].concat(
      // Diğer iller için AKP galip (basitleştirilmiş)
      [2,3,4,5,8,9,10,11,12,13,14,15,16,17,18,19,20,22,23,24,25,26,27,28,29,30,31,32,33,36,37,38,39,40,41,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81].map(id => ({
        provinceId: id,
        provinceName: `İl ${id}`,
        winner: [4,13,30,36,47,49,56,62,72,73,76].includes(id) ? 'HDP' : [8,9,15,17,22,24,26,39,40,67,75,77].includes(id) ? 'CHP' : 'AKP',
        winnerPercentage: 42.0,
        turnout: 82.0,
        results: [{ party: 'AKP', votes: 100000, percentage: 42.0 }, { party: 'CHP', votes: 68000, percentage: 28.0 }, { party: 'MHP', votes: 35000, percentage: 14.0 }]
      }))
    )
  },
  {
    year: 2011,
    date: '2011-06-12',
    type: 'Genel Seçim',
    totalVoters: 52806322,
    nationalTurnout: 87.4,
    provinces: [
      { provinceId: 1,  provinceName: 'Adana',      winner: 'AKP', winnerPercentage: 44.8, turnout: 85.2, results: [{ party: 'AKP', votes: 415000, percentage: 44.8 }, { party: 'CHP', votes: 228000, percentage: 24.6 }, { party: 'MHP', votes: 158000, percentage: 17.1 }] },
      { provinceId: 6,  provinceName: 'Ankara',     winner: 'AKP', winnerPercentage: 45.2, turnout: 88.5, results: [{ party: 'AKP', votes: 1120000, percentage: 45.2 }, { party: 'CHP', votes: 618000, percentage: 24.9 }, { party: 'MHP', votes: 395000, percentage: 15.9 }] },
      { provinceId: 21, provinceName: 'Diyarbakır', winner: 'HDP', winnerPercentage: 64.5, turnout: 76.2, results: [{ party: 'HDP', votes: 330000, percentage: 64.5 }, { party: 'AKP', votes: 135000, percentage: 26.4 }, { party: 'MHP', votes: 22000, percentage: 4.3 }] },
      { provinceId: 34, provinceName: 'İstanbul',   winner: 'AKP', winnerPercentage: 47.8, turnout: 86.2, results: [{ party: 'AKP', votes: 3150000, percentage: 47.8 }, { party: 'CHP', votes: 1420000, percentage: 21.5 }, { party: 'MHP', votes: 680000, percentage: 10.3 }] },
      { provinceId: 35, provinceName: 'İzmir',      winner: 'CHP', winnerPercentage: 47.8, turnout: 87.5, results: [{ party: 'CHP', votes: 962000, percentage: 47.8 }, { party: 'AKP', votes: 558000, percentage: 27.7 }, { party: 'MHP', votes: 198000, percentage: 9.8 }] },
      { provinceId: 42, provinceName: 'Konya',      winner: 'AKP', winnerPercentage: 61.2, turnout: 88.2, results: [{ party: 'AKP', votes: 625000, percentage: 61.2 }, { party: 'MHP', votes: 115000, percentage: 11.3 }, { party: 'CHP', votes: 102000, percentage: 10.0 }] },
      { provinceId: 65, provinceName: 'Van',        winner: 'HDP', winnerPercentage: 64.8, turnout: 72.5, results: [{ party: 'HDP', votes: 220000, percentage: 64.8 }, { party: 'AKP', votes: 98000, percentage: 28.8 }, { party: 'MHP', votes: 12000, percentage: 3.5 }] },
    ].concat(
      [2,3,4,5,7,8,9,10,11,12,13,14,15,16,17,18,19,20,22,23,24,25,26,27,28,29,30,31,32,33,36,37,38,39,40,41,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81].map(id => ({
        provinceId: id,
        provinceName: `İl ${id}`,
        winner: [4,13,30,47,49,56,62,72,73,76].includes(id) ? 'HDP' : [8,9,15,17,22,24,26,39,40,67,75,77].includes(id) ? 'CHP' : 'AKP',
        winnerPercentage: 46.0,
        turnout: 86.0,
        results: [{ party: 'AKP', votes: 100000, percentage: 46.0 }, { party: 'CHP', votes: 58000, percentage: 23.0 }, { party: 'MHP', votes: 38000, percentage: 15.0 }]
      }))
    )
  },
  {
    year: 2015,
    date: '2015-06-07',
    type: 'Genel Seçim (Haziran)',
    totalVoters: 56949009,
    nationalTurnout: 83.9,
    provinces: [
      { provinceId: 1,  provinceName: 'Adana',      winner: 'AKP', winnerPercentage: 37.5, turnout: 82.8, results: [{ party: 'AKP', votes: 345000, percentage: 37.5 }, { party: 'CHP', votes: 215000, percentage: 23.4 }, { party: 'HDP', votes: 145000, percentage: 15.8 }, { party: 'MHP', votes: 138000, percentage: 15.0 }] },
      { provinceId: 6,  provinceName: 'Ankara',     winner: 'AKP', winnerPercentage: 38.8, turnout: 86.4, results: [{ party: 'AKP', votes: 945000, percentage: 38.8 }, { party: 'CHP', votes: 625000, percentage: 25.7 }, { party: 'HDP', votes: 218000, percentage: 8.9 }, { party: 'MHP', votes: 345000, percentage: 14.2 }] },
      { provinceId: 21, provinceName: 'Diyarbakır', winner: 'HDP', winnerPercentage: 73.2, turnout: 78.5, results: [{ party: 'HDP', votes: 378000, percentage: 73.2 }, { party: 'AKP', votes: 102000, percentage: 19.7 }, { party: 'MHP', votes: 18000, percentage: 3.5 }] },
      { provinceId: 34, provinceName: 'İstanbul',   winner: 'AKP', winnerPercentage: 40.8, turnout: 84.5, results: [{ party: 'AKP', votes: 2720000, percentage: 40.8 }, { party: 'CHP', votes: 1450000, percentage: 21.8 }, { party: 'HDP', votes: 738000, percentage: 11.1 }, { party: 'MHP', votes: 595000, percentage: 8.9 }] },
      { provinceId: 35, provinceName: 'İzmir',      winner: 'CHP', winnerPercentage: 43.5, turnout: 84.8, results: [{ party: 'CHP', votes: 890000, percentage: 43.5 }, { party: 'AKP', votes: 490000, percentage: 23.9 }, { party: 'HDP', votes: 225000, percentage: 11.0 }, { party: 'MHP', votes: 152000, percentage: 7.4 }] },
      { provinceId: 42, provinceName: 'Konya',      winner: 'AKP', winnerPercentage: 52.8, turnout: 86.5, results: [{ party: 'AKP', votes: 545000, percentage: 52.8 }, { party: 'MHP', votes: 128000, percentage: 12.4 }, { party: 'CHP', votes: 108000, percentage: 10.5 }, { party: 'HDP', votes: 78000, percentage: 7.6 }] },
      { provinceId: 65, provinceName: 'Van',        winner: 'HDP', winnerPercentage: 70.8, turnout: 74.2, results: [{ party: 'HDP', votes: 245000, percentage: 70.8 }, { party: 'AKP', votes: 78000, percentage: 22.5 }, { party: 'MHP', votes: 12000, percentage: 3.5 }] },
    ].concat(
      [2,3,4,5,7,8,9,10,11,12,13,14,15,16,17,18,19,20,22,23,24,25,26,27,28,29,30,31,32,33,36,37,38,39,40,41,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81].map(id => ({
        provinceId: id,
        provinceName: `İl ${id}`,
        winner: [4,13,30,47,49,56,62,72,73,76].includes(id) ? 'HDP' : [8,9,15,17,22,24,26,39,40,67,75,77].includes(id) ? 'CHP' : 'AKP',
        winnerPercentage: 40.0,
        turnout: 83.0,
        results: [{ party: 'AKP', votes: 100000, percentage: 40.0 }, { party: 'CHP', votes: 62000, percentage: 24.8 }, { party: 'HDP', votes: 32000, percentage: 12.8 }, { party: 'MHP', votes: 32000, percentage: 12.8 }]
      }))
    )
  },
  {
    year: 2018,
    date: '2018-06-24',
    type: 'Genel Seçim',
    totalVoters: 59367079,
    nationalTurnout: 86.2,
    provinces: [
      { provinceId: 1,  provinceName: 'Adana',      winner: 'AKP', winnerPercentage: 43.5, turnout: 84.8, results: [{ party: 'AKP', votes: 405000, percentage: 43.5 }, { party: 'CHP', votes: 208000, percentage: 22.3 }, { party: 'HDP', votes: 128000, percentage: 13.7 }, { party: 'IYIP', votes: 95000, percentage: 10.2 }] },
      { provinceId: 6,  provinceName: 'Ankara',     winner: 'AKP', winnerPercentage: 44.8, turnout: 88.2, results: [{ party: 'AKP', votes: 1095000, percentage: 44.8 }, { party: 'CHP', votes: 598000, percentage: 24.5 }, { party: 'IYIP', votes: 195000, percentage: 8.0 }, { party: 'MHP', votes: 282000, percentage: 11.5 }] },
      { provinceId: 21, provinceName: 'Diyarbakır', winner: 'HDP', winnerPercentage: 70.8, turnout: 79.2, results: [{ party: 'HDP', votes: 362000, percentage: 70.8 }, { party: 'AKP', votes: 112000, percentage: 21.9 }, { party: 'MHP', votes: 18000, percentage: 3.5 }] },
      { provinceId: 34, provinceName: 'İstanbul',   winner: 'AKP', winnerPercentage: 44.5, turnout: 86.8, results: [{ party: 'AKP', votes: 2985000, percentage: 44.5 }, { party: 'CHP', votes: 1368000, percentage: 20.4 }, { party: 'HDP', votes: 648000, percentage: 9.7 }, { party: 'IYIP', votes: 455000, percentage: 6.8 }] },
      { provinceId: 35, provinceName: 'İzmir',      winner: 'CHP', winnerPercentage: 44.8, turnout: 86.5, results: [{ party: 'CHP', votes: 925000, percentage: 44.8 }, { party: 'AKP', votes: 495000, percentage: 23.9 }, { party: 'HDP', votes: 212000, percentage: 10.3 }, { party: 'IYIP', votes: 162000, percentage: 7.8 }] },
      { provinceId: 42, provinceName: 'Konya',      winner: 'AKP', winnerPercentage: 58.5, turnout: 88.5, results: [{ party: 'AKP', votes: 608000, percentage: 58.5 }, { party: 'MHP', votes: 115000, percentage: 11.1 }, { party: 'CHP', votes: 108000, percentage: 10.4 }, { party: 'IYIP', votes: 88000, percentage: 8.5 }] },
      { provinceId: 65, provinceName: 'Van',        winner: 'HDP', winnerPercentage: 68.5, turnout: 76.8, results: [{ party: 'HDP', votes: 238000, percentage: 68.5 }, { party: 'AKP', votes: 88000, percentage: 25.3 }, { party: 'MHP', votes: 12000, percentage: 3.5 }] },
    ].concat(
      [2,3,4,5,7,8,9,10,11,12,13,14,15,16,17,18,19,20,22,23,24,25,26,27,28,29,30,31,32,33,36,37,38,39,40,41,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81].map(id => ({
        provinceId: id,
        provinceName: `İl ${id}`,
        winner: [4,13,30,47,49,56,62,72,73,76].includes(id) ? 'HDP' : [8,9,15,17,22,24,26,35,39,40,67,75,77].includes(id) ? 'CHP' : 'AKP',
        winnerPercentage: 45.0,
        turnout: 86.0,
        results: [{ party: 'AKP', votes: 100000, percentage: 45.0 }, { party: 'CHP', votes: 55000, percentage: 24.7 }, { party: 'HDP', votes: 28000, percentage: 12.6 }, { party: 'MHP', votes: 24000, percentage: 10.8 }]
      }))
    )
  },
  {
    year: 2023,
    date: '2023-05-14',
    type: 'Genel Seçim',
    totalVoters: 64113941,
    nationalTurnout: 87.0,
    provinces: [
      { provinceId: 1,  provinceName: 'Adana',      winner: 'CHP', winnerPercentage: 38.2, turnout: 85.5, results: [{ party: 'CHP', votes: 358000, percentage: 38.2 }, { party: 'AKP', votes: 302000, percentage: 32.3 }, { party: 'HDP', votes: 112000, percentage: 12.0 }, { party: 'IYIP', votes: 82000, percentage: 8.8 }] },
      { provinceId: 6,  provinceName: 'Ankara',     winner: 'CHP', winnerPercentage: 40.2, turnout: 88.8, results: [{ party: 'CHP', votes: 1015000, percentage: 40.2 }, { party: 'AKP', votes: 942000, percentage: 37.3 }, { party: 'HDP', votes: 188000, percentage: 7.4 }, { party: 'IYIP', votes: 128000, percentage: 5.1 }] },
      { provinceId: 7,  provinceName: 'Antalya',    winner: 'CHP', winnerPercentage: 41.5, turnout: 86.2, results: [{ party: 'CHP', votes: 478000, percentage: 41.5 }, { party: 'AKP', votes: 382000, percentage: 33.2 }, { party: 'HDP', votes: 95000, percentage: 8.2 }, { party: 'IYIP', votes: 78000, percentage: 6.8 }] },
      { provinceId: 21, provinceName: 'Diyarbakır', winner: 'HDP', winnerPercentage: 72.5, turnout: 80.5, results: [{ party: 'HDP', votes: 378000, percentage: 72.5 }, { party: 'AKP', votes: 105000, percentage: 20.1 }, { party: 'CHP', votes: 28000, percentage: 5.4 }] },
      { provinceId: 34, provinceName: 'İstanbul',   winner: 'CHP', winnerPercentage: 42.8, turnout: 87.2, results: [{ party: 'CHP', votes: 3025000, percentage: 42.8 }, { party: 'AKP', votes: 2658000, percentage: 37.6 }, { party: 'HDP', votes: 548000, percentage: 7.8 }, { party: 'IYIP', votes: 328000, percentage: 4.6 }] },
      { provinceId: 35, provinceName: 'İzmir',      winner: 'CHP', winnerPercentage: 52.8, turnout: 87.8, results: [{ party: 'CHP', votes: 1125000, percentage: 52.8 }, { party: 'AKP', votes: 548000, percentage: 25.7 }, { party: 'HDP', votes: 198000, percentage: 9.3 }, { party: 'IYIP', votes: 108000, percentage: 5.1 }] },
      { provinceId: 42, provinceName: 'Konya',      winner: 'AKP', winnerPercentage: 58.2, turnout: 89.2, results: [{ party: 'AKP', votes: 628000, percentage: 58.2 }, { party: 'CHP', votes: 198000, percentage: 18.3 }, { party: 'MHP', votes: 118000, percentage: 10.9 }, { party: 'IYIP', votes: 65000, percentage: 6.0 }] },
      { provinceId: 65, provinceName: 'Van',        winner: 'HDP', winnerPercentage: 71.5, turnout: 78.5, results: [{ party: 'HDP', votes: 255000, percentage: 71.5 }, { party: 'AKP', votes: 82000, percentage: 23.0 }, { party: 'MHP', votes: 12000, percentage: 3.4 }] },
    ].concat(
      [2,3,4,5,8,9,10,11,12,13,14,15,16,17,18,19,20,22,23,24,25,26,27,28,29,30,31,32,33,36,37,38,39,40,41,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81].map(id => ({
        provinceId: id,
        provinceName: `İl ${id}`,
        winner: [4,13,30,47,49,56,62,72,73,76].includes(id) ? 'HDP' : [1,8,9,15,17,22,24,26,39,40,59,67,75,77].includes(id) ? 'CHP' : 'AKP',
        winnerPercentage: 40.0,
        turnout: 87.0,
        results: [{ party: 'AKP', votes: 100000, percentage: 40.0 }, { party: 'CHP', votes: 68000, percentage: 27.2 }, { party: 'HDP', votes: 28000, percentage: 11.2 }, { party: 'IYIP', votes: 22000, percentage: 8.8 }]
      }))
    )
  }
];

export const ELECTION_YEARS = ELECTION_DATA.map(e => e.year);
