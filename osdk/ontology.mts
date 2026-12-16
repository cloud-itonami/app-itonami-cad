import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objKamiProject = defineObject({
  apiName: "KamiProject",
  displayName: "Kami Project",
  pluralDisplayName: "Kami Projects",
  description: "Top-level CAD project document in :kami/version 5 format, owning loft sections, sketches, and extruded solids.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectVersion: int(),
    projectName: str(),
    isPublished: bool(),
    bundleCid: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDimensionalSketch = defineObject({
  apiName: "DimensionalSketch",
  displayName: "Dimensional Sketch",
  pluralDisplayName: "Dimensional Sketchs",
  description: "A dimensionally-constrained 2D sketch used as a profile for lofting or extrusion.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sketchName: str(),
    constraintCount: int(),
    isSolved: bool(),
    solverIterations: int(),
    lastSolvedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLoftSection = defineObject({
  apiName: "LoftSection",
  displayName: "Loft Section",
  pluralDisplayName: "Loft Sections",
  description: "A NURBS cross-section profile used in loft operations between sections.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sectionIndex: int(),
    controlPointCount: int(),
    degree: int(),
    isClosed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExtrudedSolid = defineObject({
  apiName: "ExtrudedSolid",
  displayName: "Extruded Solid",
  pluralDisplayName: "Extruded Solids",
  description: "A solid body produced by extruding a sketch profile or lofting between sections.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    extrusionDepth: dbl(),
    volume: dbl(),
    surfaceArea: dbl(),
    isManifold: bool(),
    booleanOperation: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFeatureHistoryEntry = defineObject({
  apiName: "FeatureHistoryEntry",
  displayName: "Feature History Entry",
  pluralDisplayName: "Feature History Entrys",
  description: "An immutable record of a parametric modeling operation in the feature tree.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationType: str(),
    sequenceIndex: int(),
    recordedAt: ts(),
    isSuppressed: bool(),
    parameterDigest: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPrecisionSnap = defineObject({
  apiName: "PrecisionSnap",
  displayName: "Precision Snap",
  pluralDisplayName: "Precision Snaps",
  description: "A recorded snap event that constrains a point or edge to a geometric reference.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    snapType: str(),
    tolerance: dbl(),
    snapCount: int(),
    lastSnapAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProjectContainsSketch = defineLink({
  apiName: "projectContainsSketch",
  one: {
    object: objKamiProject,
    metadata: {
      apiName: "sketches",
      displayName: "sketches",
      pluralDisplayName: "sketches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDimensionalSketch,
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
      apiName: "loftSections",
      displayName: "loftSections",
      pluralDisplayName: "loftSections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLoftSection,
    metadata: {
      apiName: "sourceSketch",
      displayName: "sourceSketch",
      pluralDisplayName: "sourceSketch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLoftSectionFormsSolid = defineLink({
  apiName: "loftSectionFormsSolid",
  one: {
    object: objLoftSection,
    metadata: {
      apiName: "solids",
      displayName: "solids",
      pluralDisplayName: "solids",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExtrudedSolid,
    metadata: {
      apiName: "contributingSection",
      displayName: "contributingSection",
      pluralDisplayName: "contributingSection",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSolidHasHistoryEntry = defineLink({
  apiName: "solidHasHistoryEntry",
  one: {
    object: objExtrudedSolid,
    metadata: {
      apiName: "historyEntries",
      displayName: "historyEntries",
      pluralDisplayName: "historyEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFeatureHistoryEntry,
    metadata: {
      apiName: "parentSolid",
      displayName: "parentSolid",
      pluralDisplayName: "parentSolid",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectUsesPrecisionSnap = defineLink({
  apiName: "projectUsesPrecisionSnap",
  one: {
    object: objKamiProject,
    metadata: {
      apiName: "precisionSnaps",
      displayName: "precisionSnaps",
      pluralDisplayName: "precisionSnaps",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPrecisionSnap,
    metadata: {
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kamiCadAuthoringToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kamiCadAuthoringGovernedRecords",
      displayName: "kamiCadAuthoringGovernedRecords",
      pluralDisplayName: "kamiCadAuthoringGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKamiProject,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kamiCadAuthoringToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kamiCadAuthoringDomainItems",
      displayName: "kamiCadAuthoringDomainItems",
      pluralDisplayName: "kamiCadAuthoringDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKamiProject,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCapturePrecisionSnap = defineCreateObjectAction({
  objectType: objPrecisionSnap,
  apiName: "capture-precision-snap",
  displayName: "Capture Precision Snap",
  description: "Records a new snap event when a user snaps a point to a geometric reference during sketch editing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    snapType: reqStr(),
    tolerance: reqDbl(),
    snapCount: reqInt(),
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
  description: "Creates a new extruded solid from the selected loft section profile at the specified depth.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    extrusionDepth: reqDbl(),
    volume: reqDbl(),
    surfaceArea: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMigrateProjectDocument = defineCreateObjectAction({
  objectType: objKamiProject,
  apiName: "migrate-project-document",
  displayName: "Migrate Project Document",
  description: "Upgrades a project document from an older :kami/version format to the current version 5 schema.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    projectVersion: reqInt(),
    projectName: reqStr(),
    isPublished: reqBool(),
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
  description: "Appends an immutable entry to the parametric feature tree capturing the current modeling operation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationType: reqStr(),
    sequenceIndex: reqInt(),
    recordedAt: reqTs(),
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
  description: "Invokes the kami-engine-cad solver to converge the dimensionally-constrained sketch.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sketchName: reqStr(),
    constraintCount: reqInt(),
    isSolved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
