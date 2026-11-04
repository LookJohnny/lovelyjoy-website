/**
 * Public company facts used across metadata, JSON-LD and buyer-facing pages.
 *
 * Keep quantitative company claims here so new pages do not introduce a second
 * version of the truth. Supporting documents (business registration, factory
 * records, audit reports and certificates) remain business-controlled and are
 * shared with qualified buyers where publication is permitted.
 */
const SAMPLE_WORKING_DAYS = { min: 7, max: 15 };
const PRODUCTION_DAYS = { min: 30, max: 45 };

export const COMPANY_FACTS = {
  foundedYear: 2003,
  factoryAreaSqm: 20_000,
  skilledWorkers: 300,
  designTeam: 50,
  monthlyCapacity: 800_000,
  exportMarkets: 70,
  /** Size-tiered MOQ (pieces per design, by finished product size). */
  moqTiers: [
    { size: "under 20 cm", pcs: 3600 },
    { size: "20–35 cm", pcs: 2400 },
    { size: "35–50 cm", pcs: 1200 },
    { size: "over 50 cm", pcs: 800 },
  ],
  sampleLeadTime: `${SAMPLE_WORKING_DAYS.min}–${SAMPLE_WORKING_DAYS.max} working days`,
  sampleLeadTimeZh: `${SAMPLE_WORKING_DAYS.min}–${SAMPLE_WORKING_DAYS.max} 个工作日`,
  sampleLeadTimeEs: `${SAMPLE_WORKING_DAYS.min} a ${SAMPLE_WORKING_DAYS.max} días laborables`,
  sampleLeadTimePt: `${SAMPLE_WORKING_DAYS.min} a ${SAMPLE_WORKING_DAYS.max} dias úteis`,
  productionLeadTime: `${PRODUCTION_DAYS.min}–${PRODUCTION_DAYS.max} days after sample approval`,
  productionLeadTimeZh: `确认样品后 ${PRODUCTION_DAYS.min}–${PRODUCTION_DAYS.max} 天`,
  productionLeadTimeEs: `${PRODUCTION_DAYS.min} a ${PRODUCTION_DAYS.max} días después de aprobar la muestra`,
  productionLeadTimePt: `${PRODUCTION_DAYS.min} a ${PRODUCTION_DAYS.max} dias após a aprovação da amostra`,
} as const;
