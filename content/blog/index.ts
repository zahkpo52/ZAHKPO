import type { ComponentType } from "react";

import type { BlogMeta } from "@/types/content";
import Cloud, { meta as cloudMeta } from "./why-cloud-accounting-beats-spreadsheets";
import LateAccounts, { meta as lateMeta } from "./the-real-cost-of-filing-year-end-accounts-late";
import Bookkeeping, { meta as bookkeepingMeta } from "./how-to-choose-bookkeeping-support";
import IR35, { meta as ir35Meta } from "./does-ir35-apply-to-non-uk-companies";
import OutsourceYearEnd, { meta as outsourceYearEndMeta } from "./how-to-outsource-year-end-accounts";
import IndiaGdpr, { meta as indiaGdprMeta } from "./outsourcing-accounting-to-india-uk-gdpr-checklist";
import MtdIncomeTax, { meta as mtdIncomeTaxMeta } from "./making-tax-digital-income-tax-what-practices-need-to-do";
import HiringVsOutsourcing, { meta as hiringMeta } from "./hiring-vs-outsourcing-accounting-capacity";
import CompaniesHouseIdv, { meta as idvMeta } from "./companies-house-identity-verification-guide";
import ReverseCharge, { meta as reverseChargeMeta } from "./construction-vat-domestic-reverse-charge-guide";
import VatThreshold, { meta as vatThresholdMeta } from "./vat-registration-threshold-tests-explained";
import SaJanuary, { meta as saJanuaryMeta } from "./self-assessment-31-january-practice-checklist";
import CtDeadlines, { meta as ctDeadlinesMeta } from "./corporation-tax-deadlines-pay-file-penalties";
import VatPenalties, { meta as vatPenaltiesMeta } from "./vat-penalties-late-returns-and-late-payment";
import AiRole, { meta as aiRoleMeta } from "./role-of-zah-in-ai-driven-accounting";
import PaymentsOnAccount, { meta as poaMeta } from "./self-assessment-payments-on-account";
import FlatRate, { meta as flatRateMeta } from "./vat-flat-rate-scheme-limited-cost-test";
import StaffParty, { meta as staffPartyMeta } from "./staff-christmas-party-tax-exemption";
import CashAccounting, { meta as cashAccountingMeta } from "./vat-cash-accounting-scheme-explained";

export interface BlogPost {
  meta: BlogMeta;
  Body: ComponentType;
}

export const posts: BlogPost[] = [
  { meta: cloudMeta, Body: Cloud },
  { meta: lateMeta, Body: LateAccounts },
  { meta: bookkeepingMeta, Body: Bookkeeping },
  { meta: ir35Meta, Body: IR35 },
  { meta: outsourceYearEndMeta, Body: OutsourceYearEnd },
  { meta: indiaGdprMeta, Body: IndiaGdpr },
  { meta: mtdIncomeTaxMeta, Body: MtdIncomeTax },
  { meta: hiringMeta, Body: HiringVsOutsourcing },
  { meta: idvMeta, Body: CompaniesHouseIdv },
  { meta: reverseChargeMeta, Body: ReverseCharge },
  { meta: vatThresholdMeta, Body: VatThreshold },
  { meta: saJanuaryMeta, Body: SaJanuary },
  { meta: ctDeadlinesMeta, Body: CtDeadlines },
  { meta: vatPenaltiesMeta, Body: VatPenalties },
  { meta: aiRoleMeta, Body: AiRole },
  { meta: poaMeta, Body: PaymentsOnAccount },
  { meta: flatRateMeta, Body: FlatRate },
  { meta: staffPartyMeta, Body: StaffParty },
  { meta: cashAccountingMeta, Body: CashAccounting },
].sort((a, b) => b.meta.date.localeCompare(a.meta.date));

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.meta.slug === slug);
}

export const blogCategories: string[] = Array.from(new Set(posts.map((p) => p.meta.category)));
