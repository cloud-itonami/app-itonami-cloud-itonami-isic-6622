import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { QuoteComparison } from './QuoteComparison.js';
import type { CommissionDisclosure } from './CommissionDisclosure.js';
import type { ProducerLicense } from './ProducerLicense.js';
import type { GovernorDecision } from './GovernorDecision.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace PlacementIntake {
  export type PropertyKeys =
    | 'coverageType'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'intakeTimestamp'
    | 'isComplete'
    | 'jurisdictionCode'
    | 'riskProfile'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly commissionDisclosures: CommissionDisclosure.ObjectSet;
    readonly governorDecision: $SingleLinkAccessor<GovernorDecision>;
    readonly producerLicense: $SingleLinkAccessor<ProducerLicense>;
    readonly quoteComparisons: QuoteComparison.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CoverageType'
     */
    readonly coverageType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IntakeTimestamp'
     */
    readonly intakeTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsComplete'
     */
    readonly isComplete: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JurisdictionCode'
     */
    readonly jurisdictionCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RiskProfile'
     */
    readonly riskProfile: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PlacementIntake, PlacementIntake.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PlacementIntake.Props = keyof PlacementIntake.Props,
  > = $Osdk.Instance<PlacementIntake, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PlacementIntake.Props = keyof PlacementIntake.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PlacementIntake extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PlacementIntake';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PlacementIntake.ObjectSet;
    props: PlacementIntake.Props;
    linksType: PlacementIntake.Links;
    strictProps: PlacementIntake.StrictProps;
    requiredProps: 'entityId';
    apiName: 'PlacementIntake';
    description: "A normalized record of a customer's insurance needs captured during the initial placement phase, including coverage type, risk profile, and jurisdiction.";
    displayName: 'Placement Intake';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      commissionDisclosures: $ObjectMetadata.Link<CommissionDisclosure, true>;
      governorDecision: $ObjectMetadata.Link<GovernorDecision, false>;
      producerLicense: $ObjectMetadata.Link<ProducerLicense, false>;
      quoteComparisons: $ObjectMetadata.Link<QuoteComparison, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CoverageType'
       */
      coverageType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IntakeTimestamp'
       */
      intakeTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsComplete'
       */
      isComplete: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JurisdictionCode'
       */
      jurisdictionCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RiskProfile'
       */
      riskProfile: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.PlacementIntake';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const PlacementIntake = {
  type: 'object',
  apiName: 'PlacementIntake',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PlacementIntake',
  },
} satisfies PlacementIntake & { internalDoNotUseMetadata: { rid: string } } as PlacementIntake;
