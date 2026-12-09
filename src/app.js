import { calculateProfit, formatRupiah } from './profit.js';

const fields = ['productName','materials','packaging','production','batchYield','sellingPrice','marketplacePercent','marketplaceFixed'];
const $ = id => document.getElementById(id);
const storageKey = 'luvaresta-profit-system-v1';

function readInput() {
  return Object.fromEntries(fields.map(id => [id, id === 'productName' ? $(id).value : Number($(id).value || 0)]));
}
function render() {
  const input = readInput();
  try {
    const result = calculateProfit(input);
    $('errorMessage').textContent = '';
    $('resultTitle').textContent = input.productName.trim() || 'Produk Anda';
    $('netProfit').textContent = formatRupiah(result.netProfit);
    $('netMargin').textContent = `${result.netMargin.toFixed(1).replace('.', ',')}% margin bersih`;
    $('profitStatus').textContent = result.netProfit >= 0 ? '● Menguntungkan' : '● Perlu evaluasi';
    $('profitStatus').style.color = result.netProfit >= 0 ? '#d8bd8b' : '#f0aaaa';
    $('hpp').textContent = formatRupiah(result.hpp);
    $('marketplaceFee').textContent = formatRupiah(result.marketplaceFee);
    $('grossProfit').textContent = formatRupiah(result.grossProfit);
    $('grossMargin').textContent = `${result.grossMargin.toFixed(1).replace('.', ',')}%`;
    $('breakEven').textContent = Number.isFinite(result.breakEvenPrice) ? formatRupiah(result.breakEvenPrice) : 'Tidak tersedia';
    const revenue = result.sellingPrice;
    const costPct = revenue > 0 ? Math.max(0, result.hpp / revenue * 100) : 0;
    const feePct = revenue > 0 ? Math.max(0, result.marketplaceFee / revenue * 100) : 0;
    const profitPct = revenue > 0 ? Math.max(0, result.netProfit / revenue * 100) : 0;
    $('costBar').style.width = `${Math.min(costPct,100)}%`;
    $('feeBar').style.width = `${Math.min(feePct,Math.max(0,100-costPct))}%`;
    $('profitBar').style.width = `${Math.min(profitPct,Math.max(0,100-costPct-feePct))}%`;
    $('legendCost').textContent = `${costPct.toFixed(1)}%`;
    $('legendFee').textContent = `${feePct.toFixed(1)}%`;
    $('legendProfit').textContent = `${profitPct.toFixed(1)}%`;
    try { localStorage.setItem(storageKey, JSON.stringify(input)); $('saveState').textContent = '● Tersimpan di perangkat ini'; }
    catch { $('saveState').textContent = '● Sesi sementara'; }
  } catch (error) { $('errorMessage').textContent = error.message; }
}
function load(input) {
  for (const id of fields) if (input[id] !== undefined) $(id).value = input[id];
  render();
}
for (const id of fields) $(id).addEventListener('input', render);
$('calculateBtn').addEventListener('click', render);
$('resetBtn').addEventListener('click', () => {
  load({ productName:'Produk pertama', materials:0, packaging:0, production:0, batchYield:1, sellingPrice:0, marketplacePercent:0, marketplaceFixed:0 });
});
$('exampleBtn').addEventListener('click', () => load({ productName:'Keripik pisang original', materials:120000, packaging:20000, production:10000, batchYield:10, sellingPrice:25000, marketplacePercent:8, marketplaceFixed:1000 }));
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || 'null');
  if (saved) load(saved); else render();
} catch { render(); }
