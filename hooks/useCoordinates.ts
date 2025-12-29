'use client';

import useSWRMutation from 'swr/mutation';

export interface Coordinates {
  lat: number;
  lon: number;
}

// 日本語の都市名を英語に変換する辞書
const cityNameMap: { [key: string]: string } = {
  '札幌': 'Sapporo',
  '仙台': 'Sendai',
  '東京': 'Tokyo',
  '横浜': 'Yokohama',
  '名古屋': 'Nagoya',
  '京都': 'Kyoto',
  '大阪': 'Osaka',
  '神戸': 'Kobe',
  '広島': 'Hiroshima',
  '福岡': 'Fukuoka',
  '那覇': 'Naha',
  '沖縄': 'Okinawa',
  '金沢': 'Kanazawa',
  '新潟': 'Niigata',
  '静岡': 'Shizuoka',
  '浜松': 'Hamamatsu',
  '岡山': 'Okayama',
  '熊本': 'Kumamoto',
  '鹿児島': 'Kagoshima',
  '長崎': 'Nagasaki',
  '高松': 'Takamatsu',
  '松山': 'Matsuyama',
  '富山': 'Toyama',
  '岐阜': 'Gifu',
  '奈良': 'Nara',
  '和歌山': 'Wakayama',
  '大分': 'Oita',
  '宮崎': 'Miyazaki',
  '青森': 'Aomori',
  '盛岡': 'Morioka',
  '秋田': 'Akita',
  '山形': 'Yamagata',
  '福島': 'Fukushima',
  '水戸': 'Mito',
  '宇都宮': 'Utsunomiya',
  '前橋': 'Maebashi',
  'さいたま': 'Saitama',
  '千葉': 'Chiba',
  '甲府': 'Kofu',
  '長野': 'Nagano',
  '津': 'Tsu',
  '大津': 'Otsu',
  '鳥取': 'Tottori',
  '松江': 'Matsue',
  '山口': 'Yamaguchi',
  '徳島': 'Tokushima',
  '高知': 'Kochi',
  '佐賀': 'Saga',
  '銀座': 'Ginza,Tokyo',
  '渋谷': 'Shibuya,Tokyo',
  '新宿': 'Shinjuku,Tokyo',
  '池袋': 'Ikebukuro,Tokyo',
  '品川': 'Shinagawa,Tokyo',
  '秋葉原': 'Akihabara,Tokyo',
};

async function fetchCoordinates(
  key: string,
  { arg: city }: { arg: string }
): Promise<Coordinates> {
  const apiKey = process.env.NEXT_PUBLIC_API_KEY;

  // 日本語都市名を英語に変換
  let searchCity = cityNameMap[city] || city;

  // まず都市名そのままで検索
  let res = await fetch(
    `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(searchCity)}&limit=5&appid=${apiKey}`
  );
  let data = await res.json();

  console.log("ジオコーディングAPIレスポンス (1回目):", data);

  // 結果がない場合、,JPを追加して再検索
  if (!res.ok || !Array.isArray(data) || data.length === 0) {
    if (!city.includes(',')) {
      const searchQuery = `${city},JP`;
      res = await fetch(
        `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(searchQuery)}&limit=5&appid=${apiKey}`
      );
      data = await res.json();
      console.log("ジオコーディングAPIレスポンス (2回目):", data);
    }
  }

  if (!res.ok || !Array.isArray(data) || data.length === 0) {
    throw new Error("都市が見つかりません");
  }

  // 日本国内の結果を優先的に選択
  const jpResult = data.find((item: any) => item.country === 'JP');
  const result = jpResult || data[0];

  return {
    lat: result.lat,
    lon: result.lon,
  };
}

export function useCoordinates() {
  return useSWRMutation('fetchCoordinates', fetchCoordinates);
}
