import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { KarmaGraphNode } from './KarmaGraphNode.js';
import type { KarmaLedgerEntry } from './KarmaLedgerEntry.js';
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

export namespace KarmaAnchorRecord {
  export type PropertyKeys =
    | 'anchorId'
    | 'anchorTimestamp'
    | 'anchorTxHash'
    | 'createdAt'
    | 'egressPermitted'
    | 'entryId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isImmutable'
    | 'karmaScore'
    | 'subjectAddress'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly graphNodes: KarmaGraphNode.ObjectSet;
    readonly ledgerEntry: $SingleLinkAccessor<KarmaLedgerEntry>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AnchorId'
     */
    readonly anchorId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AnchorTimestamp'
     */
    readonly anchorTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AnchorTxHash'
     */
    readonly anchorTxHash: $PropType['string'] | undefined;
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
     *   display name: 'EntryId'
     */
    readonly entryId: $PropType['string'] | undefined;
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
     *   display name: 'IsImmutable'
     */
    readonly isImmutable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'KarmaScore'
     */
    readonly karmaScore: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubjectAddress'
     */
    readonly subjectAddress: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<KarmaAnchorRecord, KarmaAnchorRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KarmaAnchorRecord.Props = keyof KarmaAnchorRecord.Props,
  > = $Osdk.Instance<KarmaAnchorRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KarmaAnchorRecord.Props = keyof KarmaAnchorRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface KarmaAnchorRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'KarmaAnchorRecord';
  primaryKeyApiName: 'anchorId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: KarmaAnchorRecord.ObjectSet;
    props: KarmaAnchorRecord.Props;
    linksType: KarmaAnchorRecord.Links;
    strictProps: KarmaAnchorRecord.StrictProps;
    requiredProps: 'anchorId';
    apiName: 'KarmaAnchorRecord';
    description: 'An on-chain anchor entry that immutably records a karma event tied to a specific address and timestamp.';
    displayName: 'Karma Anchor Record';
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
      graphNodes: $ObjectMetadata.Link<KarmaGraphNode, true>;
      ledgerEntry: $ObjectMetadata.Link<KarmaLedgerEntry, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'anchorId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AnchorId'
       */
      anchorId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AnchorTimestamp'
       */
      anchorTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AnchorTxHash'
       */
      anchorTxHash: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EntryId'
       */
      entryId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsImmutable'
       */
      isImmutable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'KarmaScore'
       */
      karmaScore: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubjectAddress'
       */
      subjectAddress: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.KarmaAnchorRecord';
    status: 'ACTIVE';
    titleProperty: 'anchorId';
    type: 'object';
    visibility: undefined;
  };
}

export const KarmaAnchorRecord = {
  type: 'object',
  apiName: 'KarmaAnchorRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'anchorId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.KarmaAnchorRecord',
  },
} satisfies KarmaAnchorRecord & { internalDoNotUseMetadata: { rid: string } } as KarmaAnchorRecord;
