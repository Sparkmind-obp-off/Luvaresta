const number = (value, fallback = 0) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

export function calculateProfit(input = {}) {
  const materials = number(input.materials);
  const packaging = number(input.packaging);
  const production = number(input.production);
  const batchYield = number(input.batchYield);
  const sellingPrice = number(input.sellingPrice);
  const marketplacePercent = number(input.marketplacePercent);
  const marketplaceFixed = number(input.marketplaceFixed);

  if (batchYield <= 0) throw new Error('Hasil produksi per batch harus lebih dari 0.');
  if ([materials, packaging, production, sellingPrice, marketplacePercent, marketplaceFixed].some(v => v < 0)) {
    throw new Error('Nilai biaya dan harga tidak boleh negatif.');
  }
  if (marketplacePercent > 100) throw new Error('Persentase biaya marketplace harus di antara 0–100.');

  const hpp = (materials + packaging + production) / batchYield;
  const marketplaceFee = sellingPrice * marketplacePercent / 100 + marketplaceFixed;
  const grossProfit = sellingPrice - hpp;
  const netProfit = grossProfit - marketplaceFee;
  return {
    totalBatchCost: materials + packaging + production,
    hpp, marketplaceFee, grossProfit, netProfit,
    grossMargin: sellingPrice > 0 ? Number((grossProfit / sellingPrice * 100).toFixed(2)) : 0,
    netMargin: sellingPrice > 0 ? Number((netProfit / sellingPrice * 100).toFixed(2)) : 0,
    breakEvenPrice: marketplacePercent < 100 ? (hpp + marketplaceFixed) / (1 - marketplacePercent / 100) : Infinity,
    sellingPrice,
  };
}

export function formatRupiah(value) {
  return new Intl.NumberFormat('id-ID', { style:'currency', currency:'IDR', maximumFractionDigits:0 }).format(number(value));
}
