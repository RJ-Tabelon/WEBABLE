import { z } from 'zod';

import { OP_IDS, type OpId } from '../ops/catalog';

/**
 * Messages from the WebAble web app to the extension over
 * chrome.runtime.sendMessage(EXTENSION_ID, message), allowed by the
 * extension's `externally_connectable` origin list.
 *
 * Site data (a list of domains is browsing history) never goes to the server;
 * the web app can only read it from this device's extension while open.
 */

const opId = z.enum(OP_IDS);

export const bridgeRequestSchema = z.discriminatedUnion('type', [
  /** Is the extension installed, connected, and allowed on all sites? */
  z.object({ type: z.literal('wa:ping') }),
  /**
   * Sign-in handoff: a single-use token hash minted server-side for the signed-in
   * user. The extension exchanges it for its own session (verifyOtp), so the web
   * app's refresh token is never shared.
   */
  z.object({
    type: z.literal('wa:connect'),
    tokenHash: z.string().min(16).max(256),
    email: z.email(),
  }),
  z.object({ type: z.literal('wa:disconnect') }),
  /** The fit profile or account settings changed; pull them now. */
  z.object({ type: z.literal('wa:refresh') }),
  z.object({ type: z.literal('wa:sites') }),
  z.object({
    type: z.literal('wa:site-update'),
    domain: z.string().min(1).max(253),
    change: z.discriminatedUnion('kind', [
      z.object({ kind: z.literal('pause'), paused: z.boolean() }),
      z.object({ kind: z.literal('block'), op: opId, blocked: z.boolean() }),
      z.object({ kind: z.literal('forget') }),
      /** Drop every rule for the site (pause, pins, blocks, levels). */
      z.object({ kind: z.literal('reset') }),
      /** Always apply (on) or stop always applying (off) an op on this site. */
      z.object({ kind: z.literal('pin'), op: opId, on: z.boolean() }),
    ]),
  }),
  z.object({ type: z.literal('wa:receipts') }),
  /**
   * Wipe everything WebAble keeps in this browser: sites, events, receipts,
   * learning, the fit profile (back to the basic fit), activity and pending
   * learning deltas.
   */
  z.object({ type: z.literal('wa:clear-local') }),
  /** Focus the welcome page (or open it); `allow` focuses its Allow button. */
  z.object({
    type: z.literal('wa:open-welcome'),
    focus: z.literal('allow').optional(),
  }),
]);
export type BridgeRequest = z.infer<typeof bridgeRequestSchema>;

export interface BridgeStatus {
  version: string;
  installId: string;
  connected: boolean;
  email: string | null;
  allSites: boolean;
  enabled: boolean;
}

export interface LocalSite {
  domain: string;
  paused: boolean;
  blocked: string[];
  pinned: string[];
  /** Ladder levels set for this site, by op (absent from older extension builds). */
  levels?: Partial<Record<OpId, number>>;
  /** Changes currently in effect on the last visit. */
  lastChanges: number;
  lastVisit: number;
}

export const RECEIPT_DESTINATIONS = [
  'page_analysis',
  'layout_planning',
] as const;
export type ReceiptDestination = (typeof RECEIPT_DESTINATIONS)[number];

export interface SentReceipt {
  id: string;
  at: number;
  /** Shown locally only; never part of what was sent. */
  domain: string;
  /** page_analysis: Jev via `decide`. layout_planning: OpenAI via `compose`. */
  destination: ReceiptDestination;
  bytes: number;
  /** The exact request body that left the device. */
  body: unknown;
}

export type BridgeResponse<T = unknown> =
  | { ok: true; data: T }
  | { ok: false; error: { code: BridgeErrorCode; message: string } };

export type BridgeErrorCode =
  | 'bad_request'
  | 'not_connected'
  | 'auth_failed'
  | 'forbidden_origin'
  | 'internal';

export interface BridgeResponses {
  'wa:ping': BridgeStatus;
  'wa:connect': BridgeStatus;
  'wa:disconnect': BridgeStatus;
  'wa:refresh': BridgeStatus;
  'wa:sites': LocalSite[];
  'wa:site-update': LocalSite[];
  'wa:receipts': SentReceipt[];
  'wa:clear-local': BridgeStatus;
  'wa:open-welcome': { ok: true };
}
