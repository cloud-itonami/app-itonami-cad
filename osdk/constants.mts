export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cad" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cad-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kamicadauthoring" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCad" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kami CAD Authoring Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the kami-app-cad browser NURBS/CAD workspace, covering project documents, dimensional sketches, loft sections, extruded solids, feature history, and precision snaps." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kamiCadAuthoringToRepositoryAnchor",
    "fromObject": "KamiProject",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kamiCadAuthoringToCanonicalParent",
    "fromObject": "KamiProject",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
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
  "DimensionalSketch": "entityId",
  "LoftSection": "entityId",
  "ExtrudedSolid": "entityId",
  "FeatureHistoryEntry": "entityId",
  "PrecisionSnap": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "capture-precision-snap": {
    "objectType": "PrecisionSnap",
    "primaryKey": "entityId"
  },
  "extrude-loft-section": {
    "objectType": "ExtrudedSolid",
    "primaryKey": "entityId"
  },
  "migrate-project-document": {
    "objectType": "KamiProject",
    "primaryKey": "entityId"
  },
  "record-feature-history": {
    "objectType": "FeatureHistoryEntry",
    "primaryKey": "entityId"
  },
  "solve-dimensional-sketch": {
    "objectType": "DimensionalSketch",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
