<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cad — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cad-v1`
- **Display Name**: Kami CAD Authoring Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kamiCadAuthoringToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kamiCadAuthoringToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `KamiProject` (PK: `entityId`) — Top-level CAD project document in :kami/version 5 format, owning loft sections, sketches, and extruded solids.
- `DimensionalSketch` (PK: `entityId`) — A dimensionally-constrained 2D sketch used as a profile for lofting or extrusion.
- `LoftSection` (PK: `entityId`) — A NURBS cross-section profile used in loft operations between sections.
- `ExtrudedSolid` (PK: `entityId`) — A solid body produced by extruding a sketch profile or lofting between sections.
- `FeatureHistoryEntry` (PK: `entityId`) — An immutable record of a parametric modeling operation in the feature tree.
- `PrecisionSnap` (PK: `entityId`) — A recorded snap event that constrains a point or edge to a geometric reference.
