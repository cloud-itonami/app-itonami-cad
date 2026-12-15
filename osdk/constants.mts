export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cad" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cad-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kamicadauthoring" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCad" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kami CAD Authoring Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the browser-based NURBS/CAD authoring workspace that orchestrates loft sections, constrained sketches, extruded solids, and feature history through the kami-engine-cad geometry kernel." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kami-cad-authoring-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "KamiProject": "entityId",
  "LoftSection": "entityId",
  "DimensionalSketch": "entityId",
  "ExtrudedSolid": "entityId",
  "FeatureHistoryEntry": "entityId",
  "PrecisionSnap": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "migrate-project-document": {
    "objectType": "KamiProject",
    "primaryKey": "entityId"
  },
  "solve-dimensional-sketch": {
    "objectType": "DimensionalSketch",
    "primaryKey": "entityId"
  },
  "extrude-loft-section": {
    "objectType": "ExtrudedSolid",
    "primaryKey": "entityId"
  },
  "record-feature-history": {
    "objectType": "FeatureHistoryEntry",
    "primaryKey": "entityId"
  },
  "capture-precision-snap": {
    "objectType": "PrecisionSnap",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
