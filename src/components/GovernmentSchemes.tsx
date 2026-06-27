import React, { useState } from "react";
import { GovScheme } from "../types";
import { ShieldAlert, CheckCircle, Award, FileText, Send, UserCheck, HelpCircle } from "lucide-react";

export default function GovernmentSchemes() {
  const [selectedScheme, setSelectedScheme] = useState<GovScheme | null>(null);
  
  // Interactive Eligibility Checker State
  const [landHolding, setLandHolding] = useState<number>(1.2); // Acres
  const [isSmallFarmer, setIsSmallFarmer] = useState<boolean>(true);
  const [income, setIncome] = useState<number>(150000); // INR
  const [hasSoilCard, setHasSoilCard] = useState<boolean>(false);

  const schemes: GovScheme[] = [
    {
      id: "pmkisan",
      name: "PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)",
      sponsor: "Central",
      description: "Direct income support of ₹6,000 per year in three equal installments of ₹2,000 each directly into the bank accounts of small and marginal landholding farmer families across India.",
      benefits: "₹6,000 yearly financial assistance, divided into 3 equal installments (every 4 months). Direct Benefit Transfer (DBT) bypasses middlemen.",
      eligibility: [
        "Small and marginal landholder farmer families.",
        "Must hold cultivable agricultural land in their name.",
        "Excludes institutional landholders, tax-payers, or retired government pensioners."
      ],
      applicationProcess: "Register online on the PM-KISAN portal (pmkisan.gov.in) using your Aadhaar Card, land registration patta documents, active bank passbook, and phone number linked to Aadhaar.",
      link: "https://pmkisan.gov.in"
    },
    {
      id: "pmfby",
      name: "PMFBY (Pradhan Mantri Fasal Bima Yojana)",
      sponsor: "Central",
      description: "Comprehensive agricultural crop insurance scheme protecting farmers against crop failures due to natural calamities, pest attacks, droughts, or severe monsoon rainstorms.",
      benefits: "Very low premium caps for farmers (2.0% for Kharif crops, 1.5% for Rabi, and 5% for horticultural cash crops). Complete financial payout covering localized crop destruction.",
      eligibility: [
        "All food, oilseed, and horticultural/cash crops.",
        "Sharecroppers, tenant farmers, and standard smallholders are eligible.",
        "Compulsory for crop-loan borrowers (KCC holders), optional for non-loanee farmers."
      ],
      applicationProcess: "Apply through your primary crop-loanee bank, authorized insurance agents, or directly online on the National Crop Insurance Portal (pmfby.gov.in) within 15 days of sowing.",
      link: "https://pmfby.gov.in"
    },
    {
      id: "soilcard",
      name: "Soil Health Card Scheme",
      sponsor: "Central",
      description: "Provides state-sponsored soil nutrient checkups every 2 years, highlighting nitrogen, phosphorus, potash, micronutrient levels, and pH balances for individual farm fields.",
      benefits: "Free printed soil report card prescribing fertilizer dosage targets, gypsum/lime balancing, and recommended crops. Prevents soil over-fertilization, saving up to ₹25,000/acre.",
      eligibility: [
        "All operational agricultural landholders in all Indian villages.",
        "Soil samples collected directly from fields by state agriculture officers."
      ],
      applicationProcess: "Contact your local Gram Panchayat (village council), local Krishi Vigyan Kendra (KVK) center, or Block Agriculture Officer to schedule free soil collection.",
      link: "https://soilhealth.dac.gov.in"
    },
    {
      id: "kcc",
      name: "KCC (Kisan Credit Card Loan)",
      sponsor: "Joint",
      description: "Access short-term, low-interest agricultural loans from commercial banks to purchase premium seeds, fertilizers, tractor repairs, weeding labor, or emergency farming costs.",
      benefits: "Credit line up to ₹3,00,000 at a highly concessional interest rate of 4% per annum (with timely repayment subsidy). No collateral required for loans up to ₹1.6 Lakhs.",
      eligibility: [
        "All cultivating owner-farmers, joint borrowers, tenant farmers, and sharecroppers.",
        "Self-Help Groups (SHGs) or Joint Liability Groups (JLGs) of agricultural workers."
      ],
      applicationProcess: "Submit KCC application to any rural or commercial bank branch along with Patta land record sheets, Aadhaar card, crop details, and a declaration of no other outstanding crop loan.",
      link: "https://www.india.gov.in"
    },
    {
      id: "pmksy",
      name: "PMKSY (Solar Pump & Micro Irrigation Subsidy)",
      sponsor: "Central",
      description: "Provides substantial subsidies of 60% to 90% for installing solar water pumps (PM-KUSUM) and modern drip/sprinkler irrigation systems to encourage sustainable groundwater use.",
      benefits: "Free or highly subsidized grid-free solar water pumps (up to 7.5 HP) and complete micro-irrigation layout kits. Drastically reduces monthly electricity and diesel costs.",
      eligibility: [
        "Must own agricultural land with an active water source (well, borewell, or pond).",
        "Drip subsidies prioritize small/marginal, female, and tribal farmers first."
      ],
      applicationProcess: "Apply online at your State Agriculture/Irrigation department website, providing borewell feasibility certificate, electricity bill (if any), patta land records, and Aadhaar.",
      link: "https://pmksy.gov.in"
    }
  ];

  // Helper to check scheme eligibility instantly
  const getEligibilityVerdict = (schemeId: string) => {
    if (schemeId === "pmkisan") {
      if (landHolding <= 5.0 && income <= 300000) return { eligible: true, note: "Perfect Match! Sized fits standard marginal land boundaries." };
      return { eligible: false, note: "Check limitations: PM-KISAN targets primary family landholdings below large industrial sizes." };
    }
    if (schemeId === "pmfby") {
      return { eligible: true, note: "Eligible! PM Fasal Bima accommodates all crop fields regardless of size." };
    }
    if (schemeId === "soilcard") {
      return { eligible: true, note: "Eligible! Soil Health Cards are distributed free of cost to all village plots." };
    }
    if (schemeId === "kcc") {
      if (landHolding > 0.1) return { eligible: true, note: "Eligible! Concessional credit available matching Patta records." };
      return { eligible: false, note: "Requires active agricultural land patta listing in your name." };
    }
    if (schemeId === "pmksy") {
      if (landHolding >= 0.5) return { eligible: true, note: "Eligible! Solar pumps and drip lines highly subsidized for your plot." };
      return { eligible: false, note: "Mini-plots below 0.5 acres may need small manual drip layout programs instead of subsidized solar pumps." };
    }
    return { eligible: true, note: "Eligible to apply" };
  };

  const currentScheme = selectedScheme || schemes[0];
  const eligibility = getEligibilityVerdict(currentScheme.id);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="schemes-section">
      {/* Schemes Selector Column */}
      <div className="lg:col-span-5 flex flex-col gap-6">
        {/* Interactive Eligibility Widget */}
        <div className="bg-gradient-to-br from-emerald-600 to-teal-800 text-white p-6 rounded-3xl shadow-lg shadow-emerald-800/15 flex flex-col gap-4">
          <div>
            <h4 className="font-sans font-bold text-base flex items-center gap-1.5">
              <UserCheck className="w-5 h-5" />
              Instant Eligibility Checker
            </h4>
            <p className="text-[11px] text-emerald-100/90 mt-1">
              Provide your farm metrics to instantly audit government scheme approvals.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {/* Sizing Slider */}
            <div className="flex flex-col gap-1">
              <div className="flex justify-between text-xs">
                <span className="text-emerald-100 font-medium">Your Landholding</span>
                <span className="font-bold">{landHolding} Acres</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="10.0"
                step="0.1"
                value={landHolding}
                onChange={(e) => setLandHolding(parseFloat(e.target.value))}
                className="w-full h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-white"
              />
            </div>

            {/* Income Input */}
            <div className="flex flex-col gap-1">
              <div className="flex justify-between text-xs">
                <span className="text-emerald-100 font-medium">Annual Household Income</span>
                <span className="font-bold">₹{income.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min="50000"
                max="600000"
                step="10000"
                value={income}
                onChange={(e) => setIncome(parseInt(e.target.value))}
                className="w-full h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-white"
              />
            </div>

            {/* Has Soil card toggle */}
            <div className="flex items-center justify-between bg-white/10 p-2.5 rounded-xl border border-white/15">
              <span className="text-[11px] text-emerald-100 font-medium">Already own Soil Health Card?</span>
              <button
                onClick={() => setHasSoilCard(!hasSoilCard)}
                className={`px-3 py-1 rounded-lg text-[10px] font-extrabold uppercase transition-all ${
                  hasSoilCard ? "bg-white text-emerald-800" : "bg-white/10 text-white"
                }`}
              >
                {hasSoilCard ? "Yes" : "No"}
              </button>
            </div>
          </div>
        </div>

        {/* Schemes List Stack */}
        <div className="bg-white/80 backdrop-blur-md p-4 rounded-3xl border border-emerald-100 shadow-sm">
          <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider mb-3 block">Indian Agricultural Schemes</span>
          <div className="flex flex-col gap-2.5 max-h-[350px] overflow-y-auto pr-1">
            {schemes.map((sch) => {
              const el = getEligibilityVerdict(sch.id);
              return (
                <button
                  key={sch.id}
                  onClick={() => setSelectedScheme(sch)}
                  className={`p-3.5 text-left rounded-2xl border transition-all flex items-start gap-3 ${
                    currentScheme.id === sch.id
                      ? "bg-emerald-50 border-emerald-300 shadow-sm"
                      : "bg-stone-50/50 border-stone-100/50 hover:bg-stone-50"
                  }`}
                >
                  <div className="w-9 h-9 rounded-xl bg-white border border-stone-100 flex items-center justify-center text-lg shadow-inner shrink-0">
                    {sch.id === "pmkisan" && "💵"}
                    {sch.id === "pmfby" && "🛡️"}
                    {sch.id === "soilcard" && "📋"}
                    {sch.id === "kcc" && "💳"}
                    {sch.id === "pmksy" && "☀️"}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-stone-800 truncate">{sch.name}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[9px] font-bold text-stone-400 uppercase">{sch.sponsor} Sponsored</span>
                      <span className={`text-[8px] font-extrabold uppercase px-1.5 py-0.5 rounded ${
                        el.eligible ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-850"
                      }`}>
                        {el.eligible ? "Eligible" : "Check Caps"}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Details view panel */}
      <div className="lg:col-span-7">
        <div className="bg-white/85 backdrop-blur-md rounded-3xl border border-emerald-100 shadow-md p-6 flex flex-col gap-5 relative overflow-hidden">
          {/* Header */}
          <div className="flex items-start gap-4 pb-3 border-b border-stone-100">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100/35 flex items-center justify-center text-2xl border border-emerald-200/50 shrink-0">
              {currentScheme.id === "pmkisan" && "💵"}
              {currentScheme.id === "pmfby" && "🛡️"}
              {currentScheme.id === "soilcard" && "📋"}
              {currentScheme.id === "kcc" && "💳"}
              {currentScheme.id === "pmksy" && "☀️"}
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100 inline-block">
                {currentScheme.sponsor} Scheme
              </span>
              <h3 className="font-sans font-bold text-xl text-stone-850 mt-1 leading-tight">{currentScheme.name}</h3>
            </div>
          </div>

          {/* Scheme Overview */}
          <div className="flex flex-col gap-1.5">
            <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider flex items-center gap-1">
              <FileText className="w-3.5 h-3.5 text-emerald-600" /> Scheme Overview
            </span>
            <p className="text-xs text-stone-650 leading-relaxed bg-stone-50/50 p-4 rounded-2xl border border-stone-100">
              {currentScheme.description}
            </p>
          </div>

          {/* Eligibility Verdict Banner */}
          <div className={`p-4 rounded-2xl border flex items-start gap-2.5 ${
            eligibility.eligible 
              ? "bg-emerald-50/55 border-emerald-100 text-emerald-950" 
              : "bg-amber-50/40 border-amber-100 text-amber-950"
          }`}>
            <div className={`p-1.5 rounded-lg mt-0.5 ${eligibility.eligible ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-850"}`}>
              {eligibility.eligible ? <CheckCircle className="w-4 h-4" /> : <ShieldAlert className="w-4 h-4" />}
            </div>
            <div>
              <p className="text-xs font-bold">
                Your Eligibility: {eligibility.eligible ? "Approved Match!" : "Condition Match Needed"}
              </p>
              <p className="text-[11px] text-stone-500 mt-0.5 leading-relaxed">{eligibility.note}</p>
            </div>
          </div>

          {/* Key Payout / Benefits */}
          <div className="flex flex-col gap-1.5">
            <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider flex items-center gap-1">
              <Award className="w-3.5 h-3.5 text-emerald-600" /> Benefits & Payout Pointers
            </span>
            <p className="text-xs text-stone-700 leading-relaxed font-semibold">
              💰 {currentScheme.benefits}
            </p>
          </div>

          {/* Full Eligibility criteria */}
          <div className="flex flex-col gap-1.5">
            <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">Required Sowing / Family Criteria</span>
            <ul className="list-disc pl-4 space-y-1 text-xs text-stone-650 leading-relaxed">
              {currentScheme.eligibility.map((el, idx) => (
                <li key={idx}>{el}</li>
              ))}
            </ul>
          </div>

          {/* Application Process instructions */}
          <div className="bg-emerald-50/10 p-4 rounded-2xl border border-emerald-100/40 flex flex-col gap-2">
            <span className="text-[10px] uppercase font-bold text-emerald-800 tracking-wider flex items-center gap-1">
              <Send className="w-3.5 h-3.5 text-emerald-600" /> How to Apply
            </span>
            <p className="text-xs text-stone-700 leading-relaxed">{currentScheme.applicationProcess}</p>
            <a
              href={currentScheme.link}
              target="_blank"
              rel="noreferrer"
              className="mt-2 text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 focus:outline-none focus:underline"
            >
              Open official Portal link &rarr;
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
