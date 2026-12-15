import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cad under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objKamiProject = defineObject({
  apiName: "KamiProject",
  displayName: "CAD Project Document",
  pluralDisplayName: "CAD Project Documents",
  description: "A versioned project document (:kami/version 5) containing loft sections, control points, and the full authoring state for a CAD design.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    documentVersion: int(),
    projectName: str(),
    lastModifiedAt: ts(),
    isMigrated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLoftSection = defineObject({
  apiName: "LoftSection",
  displayName: "Loft Section",
  pluralDisplayName: "Loft Sections",
  description: "A single cross-section profile within a loft, defined by control points and driven by the constrained construction sketch.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sectionIndex: int(),
    controlPointCount: int(),
    isClosed: bool(),
    sketchConstraintCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDimensionalSketch = defineObject({
  apiName: "DimensionalSketch",
  displayName: "Constrained Construction Sketch",
  pluralDisplayName: "Constrained Construction Sketchs",
  description: "The constrained 2D construction sketch (3 lines, 6 constraints) that drives every loft section's geometry through the kami-engine-cad solver.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lineCount: int(),
    constraintCount: int(),
    isSolved: bool(),
    solverIterations: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExtrudedSolid = defineObject({
  apiName: "ExtrudedSolid",
  displayName: "Extruded Solid",
  pluralDisplayName: "Extruded Solids",
  description: "A solid body produced by extruding a loft section, potentially combined with other solids via Boolean operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    volume: dbl(),
    surfaceArea: dbl(),
    booleanOperationType: str(),
    isManifold: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFeatureHistoryEntry = defineObject({
  apiName: "FeatureHistoryEntry",
  displayName: "Feature History Entry",
  pluralDisplayName: "Feature History Entrys",
  description: "An immutable record of a single modeling operation in the parametric feature tree, enabling non-destructive editing and replay.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sequenceNumber: int(),
    operationKind: str(),
    appliedAt: ts(),
    isReplayable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPrecisionSnap = defineObject({
  apiName: "PrecisionSnap",
  displayName: "Precision Snap Event",
  pluralDisplayName: "Precision Snap Events",
  description: "A recorded snapping event during authoring, capturing the snapped coordinate and the geometric reference used for alignment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    snapX: dbl(),
    snapY: dbl(),
    snapZ: dbl(),
    referenceType: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProjectContainsLoftSection = defineLink({
  apiName: "projectContainsLoftSection",
  one: {
    object: objKamiProject,
    metadata: {
      apiName: "loftSections",
      displayName: "loftSections",
      pluralDisplayName: "loftSections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLoftSection,
    metadata: {
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSketchDrivesLoftSection = defineLink({
  apiName: "sketchDrivesLoftSection",
  one: {
    object: objDimensionalSketch,
    metadata: {
      apiName: "drivenSections",
      displayName: "drivenSections",
      pluralDisplayName: "drivenSections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLoftSection,
    metadata: {
      apiName: "drivingSketch",
      displayName: "drivingSketch",
      pluralDisplayName: "drivingSketch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLoftSectionProducesSolid = defineLink({
  apiName: "loftSectionProducesSolid",
  one: {
    object: objLoftSection,
    metadata: {
      apiName: "producedSolids",
      displayName: "producedSolids",
      pluralDisplayName: "producedSolids",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExtrudedSolid,
    metadata: {
      apiName: "sourceSection",
      displayName: "sourceSection",
      pluralDisplayName: "sourceSection",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectRecordsFeatureHistory = defineLink({
  apiName: "projectRecordsFeatureHistory",
  one: {
    object: objKamiProject,
    metadata: {
      apiName: "featureHistory",
      displayName: "featureHistory",
      pluralDisplayName: "featureHistory",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFeatureHistoryEntry,
    metadata: {
      apiName: "recordedProject",
      displayName: "recordedProject",
      pluralDisplayName: "recordedProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFeatureHistoryReferencesSnap = defineLink({
  apiName: "featureHistoryReferencesSnap",
  one: {
    object: objFeatureHistoryEntry,
    metadata: {
      apiName: "snapEvents",
      displayName: "snapEvents",
      pluralDisplayName: "snapEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPrecisionSnap,
    metadata: {
      apiName: "referencingFeature",
      displayName: "referencingFeature",
      pluralDisplayName: "referencingFeature",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionMigrateProjectDocument = defineCreateObjectAction({
  objectType: objKamiProject,
  apiName: "migrate-project-document",
  displayName: "Migrate Project Document",
  description: "Migrate a project document from an older :kami/version (1–4 or bare section vector) to the current version 5 schema.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    documentVersion: reqInt(),
    projectName: reqStr(),
    lastModifiedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSolveDimensionalSketch = defineCreateObjectAction({
  objectType: objDimensionalSketch,
  apiName: "solve-dimensional-sketch",
  displayName: "Solve Dimensional Sketch",
  description: "Invoke the kami-engine-cad solver to compute a valid solution for the constrained construction sketch.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    lineCount: reqInt(),
    constraintCount: reqInt(),
    isSolved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExtrudeLoftSection = defineCreateObjectAction({
  objectType: objExtrudedSolid,
  apiName: "extrude-loft-section",
  displayName: "Extrude Loft Section",
  description: "Extrude a loft section into a solid body via the geometry kernel, optionally applying a Boolean operation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    volume: reqDbl(),
    surfaceArea: reqDbl(),
    booleanOperationType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordFeatureHistory = defineCreateObjectAction({
  objectType: objFeatureHistoryEntry,
  apiName: "record-feature-history",
  displayName: "Record Feature History",
  description: "Append a new immutable entry to the parametric feature tree for non-destructive editing and replay.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sequenceNumber: reqInt(),
    operationKind: reqStr(),
    appliedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCapturePrecisionSnap = defineCreateObjectAction({
  objectType: objPrecisionSnap,
  apiName: "capture-precision-snap",
  displayName: "Capture Precision Snap",
  description: "Record a snapping event during authoring, capturing the snapped coordinate and geometric reference.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    snapX: reqDbl(),
    snapY: reqDbl(),
    snapZ: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
