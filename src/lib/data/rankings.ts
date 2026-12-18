import type { Vehicle } from './vehicles';

export type RankingId = 'original' | 'long-term' | 'gemini';
type Entry = { id: string; reason: string };
type Perspective = { id: RankingId; label: string; description: string; entries: Entry[] };
export const rankings: Perspective[] = [
  {
    "id": "original",
    "label": "Main shortlist · Hybrid",
    "description": "Updated October 28, 2026 using Gemini’s second opinion plus ChatGPT’s affordability and evidence corrections. Provisional purchase priorities; J$1.4M planning deposit / J$1.5M maximum.",
    "entries": [
      {
        "id": "frontier-2023",
        "reason": "Best overall starting point: newer automatic diesel 4WD at J$5.5M. Inspect records and condition; the commercial-rate scenario is tighter than the staff payment."
      },
      {
        "id": "maxus-t60-auto-2026",
        "reason": "Best new automatic to investigate. Compare a written on-road quote, warranty and service costs; do not choose solely for the low payment over 8.5 years."
      },
      {
        "id": "gwm-pseries-2023-2514157",
        "reason": "High inspection priority at J$3.99M: newer than the budget Rangers with substantial payment headroom. Promotion depends on condition, history and practical parts support. Dec 4: original JaCars advertisement expired; matching direct JusDrive stock page 102658 remains reachable at the same price with 87,647 km. Dealer stock and 4WD remain unconfirmed; no viewing recommendation until stock is confirmed."
      },
      {
        "id": "ranger-2019-2529367",
        "reason": "Budget alternative at J$3.8M, with an established model/service route. Higher mileage needs records and a repair reserve; confirm 2019 loan eligibility before committing. Nov 28: current ad mileage field is an implausible 1 km; retain historical 130,109 km from seller photo sheet until independently verified."
      },
      {
        "id": "ranger-top-2019",
        "reason": "NOT RECOMMENDED: user-reported mechanic inspection found probable front-left collision repair evidence and significant transmission delay engaging Drive; mechanic advised walking away. Kept in original rank position for historical continuity, not as a buying option."
      },
      {
        "id": "dealer-serviced-2529403",
        "reason": "J$5.2M alternative if the servicing claim is documented. The newer J$5.5M Frontier has much lower advertised mileage. Individual JaCars advertisement explicitly expired November 26, 2026; historical rank retained, not a current purchase recommendation unless freshly re-listed or seller-confirmed."
      },
      {
        "id": "navara-pro4x-2022-2530201",
        "reason": "Worth inspecting, but J$6M and modifications need justification. Differential-lock equipment alone does not earn priority for a paved hill commute. Individual JaCars advertisement explicitly expired November 26, 2026; historical rank retained, not a current purchase recommendation unless freshly re-listed or seller-confirmed."
      },
      {
        "id": "triton-2025",
        "reason": "Low-mileage, newer used alternative at J$7M. Staff payments fit narrowly in 2026; a shorter age-band term in 2027 and commercial rates weaken affordability."
      },
      {
        "id": "rely-r8-new",
        "reason": "New automatic comparison around J$7M; it is within the staff loan-payment target under the supplied new-vehicle term. Written warranty, support and resale evidence must justify the commitment."
      },
      {
        "id": "maxus-t60-max-2026",
        "reason": "Higher-budget new benchmark. Extra performance/equipment must justify J$1.61M over the standard automatic; the commercial-rate payment exceeds target."
      }
    ]
  },
  {
    "id": "long-term",
    "label": "Long-Term Ownership",
    "description": "Prioritizes ownership beyond a 4–6 year loan. Higher ranks may cost more; availability remains unconfirmed.",
    "entries": [
      {
        "id": "frontier-2023",
        "reason": ""
      },
      {
        "id": "ranger-xlt-2023-autoads-11g4",
        "reason": "Dec 18 conditional inspection priority: JaCars individual ad twice shows J$5.3M (reduced from J$5.7M), 55,342 km, 2023 white RHD automatic 3.2L diesel, seller-described 4WD/KIG purchase. With J$1.1M down over 72 months, J$63.8k at 3% and J$73.6k at 8%; J$1.2M down J$62.3k/J$71.9k. Five-year term exceeds 8% ceiling. Loan only; six-year eligibility and separate liquidity for insurance/repairs required. Established local Ford servicing and relatively young maturity age favor long-term ownership versus older or high-mileage pickups; maintenance, warranty, actual configuration, private/work history and condition still unverified. Confirm seller price/availability, KIG records, VIN and independent inspection. AutoAds snapshots conflict; rely on current JaCars ad only. Provisional rank #2, not purchase-ready; prior order preserved."
      },
      {
        "id": "maxus-t60-auto-2026",
        "reason": ""
      },
      {
        "id": "triton-2025",
        "reason": ""
      },
      {
        "id": "ranger-xlt-2022-2527799",
        "reason": "2022 2.2L diesel automatic 4WD with 32,000 km advertised. Individual JaCars ad 2527799 shows J$5.6M (previous J$5.8M discrepancy resolved; rechecked Nov 13, 2026). Seller claims dealer servicing but written service records, VIN, accident history and mechanical condition remain unverified. At J$1.2M down over 72 months, estimated loan-only payment is around J$66.9k at 3% and J$77.1k at 8%; the stress scenario exceeds the J$75k ceiling. JaCars individual advertisement explicitly marked expired on November 21, 2026. Preserve this historical rank only for comparison; no active purchase or viewing recommendation without fresh seller confirmation/re-listing, full mechanical inspection and loan eligibility. This is not evidence it was sold."
      },
      {
        "id": "dealer-serviced-2529403",
        "reason": "Individual JaCars advertisement explicitly expired November 26, 2026; historical rank retained, not a current purchase recommendation unless freshly re-listed or seller-confirmed."
      },
      {
        "id": "wildtrak-2021",
        "reason": ""
      },
      {
        "id": "ranger-top-2019",
        "reason": "NOT RECOMMENDED: independent mechanic found front-left repair evidence and significant transmission engagement delay. Preserved in existing order pending ranking overhaul; do not buy."
      },
      {
        "id": "frontier-np300-2020-facebook",
        "reason": ""
      },
      {
        "id": "l200-2021-facebook",
        "reason": ""
      },
      {
        "id": "hilux-2021-facebook",
        "reason": ""
      },
     ]
  },
  {
    "id": "gemini",
    "label": "Gemini second opinion",
    "description": "Gemini’s supplied top ten, recorded October 28, 2026. Order preserved; its unverified specifications and incorrect financing claims are not adopted. The calculator uses the tracker’s planning terms.",
    "entries": [
      {
        "id": "frontier-2023",
        "reason": "Gemini’s overall balance of model year, price and advertised configuration. History and condition remain unverified."
      },
      {
        "id": "maxus-t60-auto-2026",
        "reason": "Gemini’s preferred new automatic for cash flow. The 102-month term, final price, stock and warranty need confirmation."
      },
      {
        "id": "ranger-top-2019",
        "reason": "NOT RECOMMENDED after user-reported independent inspection: front-left repair evidence and major delay engaging Drive; mechanic advised walking away. Historical ranking retained for comparison."
      },
      {
        "id": "navara-pro4x-2022-2530201",
        "reason": "Gemini values its advertised equipment and low displayed mileage. Exact trim, engine and gear count are not established. Individual JaCars advertisement explicitly expired November 26, 2026; historical rank retained, not a current purchase recommendation unless freshly re-listed or seller-confirmed."
      },
      {
        "id": "ranger-2019-2529367",
        "reason": "Lower-price established-model option; Historical seller photo sheet shows 130,109 km; current ad displays an implausible 1 km. Missing service documentation requires a repair reserve."
      },
      {
        "id": "gwm-pseries-2023-2514157",
        "reason": "Strong price/year proposition. Confirm history, modification scope, local parts costs and support."
      },
      {
        "id": "dealer-serviced-2529403",
        "reason": "Mid-price alternative whose dealer-servicing claim needs actual records. Individual JaCars advertisement explicitly expired November 26, 2026; historical rank retained, not a current purchase recommendation unless freshly re-listed or seller-confirmed."
      },
      {
        "id": "frontier-np300-2020-facebook",
        "reason": "Low photographed mileage reading and manual gearbox. Engine/fuel details, history and actual 4WD operation need confirmation."
      },
      {
        "id": "maxus-t60-max-2026",
        "reason": "Premium new alternative; warranty and local specification need confirmation. Longer financing does not erase the higher price."
      },
      {
        "id": "wildtrak-2021",
        "reason": "Well-equipped backup at a premium. Correct planning term is five years in 2026: about J$77,265/month at 3% with J$1.4M down, before fees and insurance."
      }
    ]
  }
];
export const rankingById = (id: RankingId) => rankings.find(r => r.id === id)!;
export const rankFor = (vehicle: Vehicle, id: RankingId): number | undefined => {
  if (id === 'original') return vehicle.rank;
  const index = rankingById(id).entries.findIndex(entry => entry.id === vehicle.id);
  return index < 0 ? undefined : index + 1;
};
export const reasonFor = (vehicle: Vehicle, id: RankingId) => rankingById(id).entries.find(entry => entry.id === vehicle.id)?.reason;

