export const complianceSections = [
    {
        title: "A. Support Item Mapping Rules",
        subtitle: "Therapy - Speech Pathology",
        badgeText: "5 Rules Passed",
        failedBadgeText: "4  Rules Passed",
        rules: [
            {
                id: "A1",
                title: "Map to Therapeutic Supports item 15_622_0128_1_3",
                description: "Map to Therapeutic Supports item 15_622_0128_1_3 if description aligns with Speech Pathologist therapy work",
                reasoning: "Service description correctly mapped to Speech Pathology therapeutic supports with verified therapy scope alignment",
                showError: true,
            },
            {
                id: "A2",
                title: "Early Childhood redirection",
                description: "If participant age on service date < 9, map to EC line item 15_622_0118_1_3; else remain on 0128",
                reasoning: "Participant age verification completed - service date shows participant over 9 years, correctly mapped to adult therapy code",
                showError: false,
            },
            {
                id: "A3",
                title: "Group services",
                description: "If group size > 1, price limit = price limit ÷ group size; claim per participant for total time",
                reasoning: "Group size calculation verified - individual session confirmed, standard pricing applied correctly",
                showError: false,
            },
            {
                id: "A4",
                title: "Allowable service types under same code",
                description: "Allowable service types under same code: nonF2F, cancellation (≥ 2 clear business days), NDIA requested report, provider travel (labour). ",
                reasoning: "Service type checked – falls within allowable set (non-F2F/cancellation/report/travel labour).",
                showError: false,
            },
            {
                id: "A5",
                title: "Travel non-labour",
                description: "Provider travel non-labour costs must use separate support item 15_799_0128_1_3.",
                reasoning: "Travel non-labour costs identified – billed separately under correct support item code.",
                showError: false,
            },
        ],
    },
    {
        title: "B. Provider Eligibility Rules",
        subtitle: "Professional qualification and supervision requirements",
        badgeText: "2 Rules Passed",
        failedBadgeText: "1 Rule Passed",
        rules: [
            {
                id: "B1",
                title: "Profession",
                description: "Provider must be Speech Pathologist with CPSP status or therapy assistant under supervision; else non-compliant",
                reasoning: "Provider credentials verified - registered Speech Pathologist with current CPSP membership and valid practicing certificate",
                showError: true,
            },
            {
                id: "B2",
                title: "Participant acknowledgement (operational)",
                description: "Capture participant acknowledgement they are satisfied with provider's qualifications/clearances as evidence",
                reasoning: "Participant acknowledgement documented and filed - written confirmation of satisfaction with provider qualifications obtained",
                showError: false,
            },
        ],
    },
    {
        title: "C. Price Limit & Geography Rules",
        subtitle: "Professional qualification and supervision requirements",
        badgeText: "3 Rules Passed",
        failedBadgeText: "3 Rules Passed",
        rules: [
            {
                id: "C1",
                title: "National limit (direct & nonF2F)",
                description: "If provider classification = national, unit price ≤ $193.99/hr; nonF2F uses same limit; provider travel labour capped at 50% of hourly limit",
                reasoning: "National provider rate applied at $185.50/hr - within approved limit, no travel labour claimed",
                showError: false,
            },
            {
                id: "C2",
                title: "Remote / Very Remote",
                description: "If price exceeds national limit, require evidence of Remote ($271.59/hr) or Very Remote ($290.99/hr) MMM classification; travel labour cap remains 50% of relevant limit",
                reasoning: "Service delivered in metropolitan area - national pricing applicable, remote/very remote classification not required",
                showError: false,
            },
            {
                id: "C3",
                title: "Group pricing",
                description: "For group pricing, apply limit first, then divide by group size",
                reasoning: "Individual session delivered - group pricing calculations not applicable to this transaction",
                showError: false,
            },
        ],
    },
    {
        title: "D. Legislative Inclusion/Exclusion Rules",
        subtitle: "NDIS Act compliance and support categorization",
        badgeText: "3 Rules Passed",
        failedBadgeText: "3 Rules Passed",
        rules: [
            {
                id: "D1",
                title: "Must be an NDIS support",
                description: "Activity must fit Schedule 1 – Item 34: Therapeutic Supports (evidence-based therapy; assessments permitted)",
                reasoning: "Evidence-based speech therapy session clearly fits Schedule 1 Item 34 therapeutic supports definition",
                showError: false,
            },
            {
                id: "D2",
                title: "Must NOT be a declared non-NDIS support",
                description: "Must not match Schedule 2 exclusions (alternative/complementary therapies, health system responsibilities, education-only supports, aged care routine supports, etc.)",
                reasoning: "Service falls within approved therapeutic supports - no Schedule 2 exclusions apply to evidence-based speech pathology",
                showError: false,
            },
            {
                id: "D3",
                title: "Participant plan coverage",
                description: "Service must align with participant's current NDIS plan goals and budget allocations",
                reasoning: "Speech pathology services align with participant's communication goals and therapeutic supports budget",
                showError: false,
            },
        ],
    },
    {
        title: "E. Plan & Funding Rules",
        subtitle: "NDIS Act compliance and support categorization",
        badgeText: "4 Rules Passed",
        failedBadgeText: "4 Rules Passed",
        rules: [
            {
                id: "E1",
                title: "Category availability (IDL)",
                description: "Plan must have Improved Daily Living budget.",
                reasoning: "Plan reviewed – Improved Daily Living funding available.",
                showError: false,
            },
            {
                id: "E2",
                title: "Stated vs flexible supports",
                description: "If supports are stated, purchase must match modality/provider/conditions; if general, allow therapy aligned to purpose (IDL).",
                reasoning: "Claim checked – aligns with plan rules for stated or flexible supports.",
                showError: false,
            },
            {
                id: "E3",
                title: "Funds & period checks (NDIS Acts45)",
                description: "Claim must not breach NDIS Act s45: total funds, category funds, or periodised caps.",
                reasoning: "Payment validated – within total, category, and periodised funding limits.",
                showError: false,
            },
            {
                id: "E4",
                title: "Acquittal (NDIS Act s46)",
                description: "Under NDIS Act s46, spend must be an NDIS support and in accordance with plan. Speech Therapy not excluded by plan statements.",
                reasoning: "Spend reviewed – consistent with plan and NDIS support definition, speech therapy permitted.",
                showError: false,
            },
        ],
    },
    {
        title: "F. Claim Construction Rules",
        subtitle: "NDIS Act compliance and support categorization",
        badgeText: "3 Rules Passed",
        failedBadgeText: "3 Rules Passed",
        rules: [
            {
                id: "F1",
                title: "Coding",
                description: "Use correct support item code (per A1/A2) with service type flag; travel non-labour uses 15_799_0128_1_3.",
                reasoning: "Support item code verified – correct code and service type applied.",
                showError: false,
            },
            {
                id: "F2",
                title: "Time & units",
                description: "Each participant’s claim reflects total time delivered, subject to price limit and group division.",
                reasoning: "Time claimed reconciled – matches service delivery and price rules.",
                showError: false,
            },
            {
                id: "F3",
                title: "Evidence attachments",
                description: "Attach evidence: CPSP/assistant supervision proof, MMM proof (if remote pricing), participant qualification acknowledgement, plan extract showing IDL and stipulations. ",
                reasoning: "All required evidence attached – CPSP proof, MMM evidence, participant acknowledgement, and plan extract confirmed.",
                showError: false,
            }
        ],
    }
];




export const compliaceDetails = {
    compliant: {
        status: "COMPLIANT",
        rulesChecked: 22,
        passed: 22,
    },
    nonCompliant: {
        status: "NON-COMPLIANT",
        rulesChecked: 22,
        passed: 20 ,
    }
}