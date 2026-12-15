import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileCommissionDisclosure {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    commissionRate: {
      displayName: 'CommissionRate';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    disclosureRequired: {
      displayName: 'DisclosureRequired';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    disclosureTimestamp: {
      displayName: 'DisclosureTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    regulatoryBody: {
      displayName: 'RegulatoryBody';
      multiplicity: false;
      nullable: true;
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
   * Records a commission disclosure event for a placement, enforcing jurisdictional disclosure requirements and timestamping the filing.
   */
  export interface Params {
    readonly commissionRate: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disclosureRequired: ActionParam.PrimitiveType<'boolean'>;

    readonly disclosureTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly regulatoryBody?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a commission disclosure event for a placement, enforcing jurisdictional disclosure requirements and timestamping the filing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileCommissionDisclosure.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileCommissionDisclosure.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a commission disclosure event for a placement, enforcing jurisdictional disclosure requirements and timestamping the filing.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} commissionRate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} disclosureRequired
 * @param {ActionParam.PrimitiveType<"timestamp">} disclosureTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [regulatoryBody]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileCommissionDisclosure extends ActionDefinition<fileCommissionDisclosure.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileCommissionDisclosure';
    description: 'Records a commission disclosure event for a placement, enforcing jurisdictional disclosure requirements and timestamping the filing.';
    displayName: 'File Commission Disclosure';
    modifiedEntities: {
      CommissionDisclosure: {
        created: true;
        modified: false;
      };
    };
    parameters: fileCommissionDisclosure.ParamsDefinition;
    rid: 'ri.action.file-commission-disclosure';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-commission-disclosure';

    signatures: fileCommissionDisclosure.Signatures;
  };
  apiName: 'fileCommissionDisclosure';
  type: 'action';
  unsanitizedApiName: 'file-commission-disclosure';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileCommissionDisclosure: fileCommissionDisclosure = {
  apiName: 'fileCommissionDisclosure',
  type: 'action',
  unsanitizedApiName: 'file-commission-disclosure',
  osdkMetadata: $osdkMetadata,
};
