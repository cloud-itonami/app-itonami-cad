import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace migrateProjectDocument {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    documentVersion: {
      displayName: 'DocumentVersion';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isMigrated: {
      displayName: 'IsMigrated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastModifiedAt: {
      displayName: 'LastModifiedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    projectName: {
      displayName: 'ProjectName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Migrate a project document from an older :kami/version (1–4 or bare section vector) to the current version 5 schema.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly documentVersion: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMigrated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastModifiedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly projectName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Migrate a project document from an older :kami/version (1–4 or bare section vector) to the current version 5 schema.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: migrateProjectDocument.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<migrateProjectDocument.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Migrate a project document from an older :kami/version (1–4 or bare section vector) to the current version 5 schema.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} documentVersion
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isMigrated]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastModifiedAt
 * @param {ActionParam.PrimitiveType<"string">} projectName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface migrateProjectDocument extends ActionDefinition<migrateProjectDocument.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'migrateProjectDocument';
    description: 'Migrate a project document from an older :kami/version (1–4 or bare section vector) to the current version 5 schema.';
    displayName: 'Migrate Project Document';
    modifiedEntities: {
      KamiProject: {
        created: true;
        modified: false;
      };
    };
    parameters: migrateProjectDocument.ParamsDefinition;
    rid: 'ri.action.migrate-project-document';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'migrate-project-document';

    signatures: migrateProjectDocument.Signatures;
  };
  apiName: 'migrateProjectDocument';
  type: 'action';
  unsanitizedApiName: 'migrate-project-document';
  osdkMetadata: typeof $osdkMetadata;
}

export const migrateProjectDocument: migrateProjectDocument = {
  apiName: 'migrateProjectDocument',
  type: 'action',
  unsanitizedApiName: 'migrate-project-document',
  osdkMetadata: $osdkMetadata,
};
