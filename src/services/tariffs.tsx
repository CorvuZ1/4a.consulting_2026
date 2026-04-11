export interface TariffResponse {
  id: string;
  period: string;
  price: number;
  full_price: number;
  is_best: boolean;
  text: string;
}

export const getAllTariffs = async (): Promise<TariffResponse[]> => {
  const res = await fetch(process.env.NEXT_PUBLIC_API_URL + "/Test/GetTariffs");

  if (!res.ok) {
    throw new Error("Failed to fetch data in getAllTariffs");
  }

  const data = await res.json();

  return data;
};
