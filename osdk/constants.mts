export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-9820" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-982-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.householdtimeusesurveyops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic9820" as const;
export const ONTOLOGY_DISPLAY_NAME = "Household Time-Use Survey Programme Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for coordinating a structured unpaid-household-work time-use survey programme (ISIC Rev.4 class 9820), modelling households, survey operations, phases, advisory proposals, and governor decisi" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/household-time-use-survey-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProgrammeHousehold": "householdId",
  "SurveyOperation": "operationId",
  "SurveyPhase": "phaseId",
  "AdvisorProposal": "proposalId",
  "GovernorDecision": "decisionId",
  "AuditLedgerEntry": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "enroll-household": {
    "objectType": "ProgrammeHousehold",
    "primaryKey": "householdId"
  },
  "schedule-operation": {
    "objectType": "SurveyOperation",
    "primaryKey": "operationId"
  },
  "submit-advisor-proposal": {
    "objectType": "AdvisorProposal",
    "primaryKey": "proposalId"
  },
  "record-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "activate-survey-phase": {
    "objectType": "SurveyPhase",
    "primaryKey": "phaseId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
