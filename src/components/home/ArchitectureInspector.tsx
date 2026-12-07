import React, { useState } from 'react';
import { SectionHeading } from '../ui/SectionHeading';
import { ScrollReveal } from '../ui/ScrollReveal';
import { cn } from '../../lib/utils';

interface ArchitectureNode {
  id: string;
  step: string;
  title: string;
  role: string;
  description: string;
  technicalDetails: string[];
  samplePayload: string;
}

const KIOSK_NODES: ArchitectureNode[] = [
  {
    id: 'electron-client',
    step: '01',
    title: 'Electron Kiosk Terminal',
    role: 'Offline POS Client',
    description:
      'Runs an offline-first state machine on touch kiosk hardware. Queues transaction records to local encrypted SQLite storage with monotonic sequence IDs.',
    technicalDetails: [
      'Encrypted local SQLite database persisting carts during power or Wi-Fi loss',
      'Monotonic client UUIDs + timestamp sequences preventing replay duplicates',
      'Peripheral barcode & receipt printer IPC protocol',
    ],
    samplePayload: `{\n  "kioskId": "kiosk-surat-04",\n  "eventUuid": "evt_9f81a7b2-3c4d",\n  "sequenceId": 10482,\n  "offlineCreated": "2026-10-18T10:14:22Z",\n  "billableUnits": 1,\n  "cartTotal": 450.00\n}`,
  },
  {
    id: 'sync-gateway',
    step: '02',
    title: 'Node.js Ingestion Gateway',
    role: 'REST / WebSocket Transport',
    description:
      'Authenticates kiosk hardware via signed session tokens, validates batch checksums, and opens isolated database transactions.',
    technicalDetails: [
      'Rate-limiting and token verification per merchant kiosk ID',
      'Atomic batch chunking handling up to 500 queued offline events per payload',
      'Zero data loss guarantee with rollback on transaction conflict',
    ],
    samplePayload: `POST /api/v1/kiosks/sync/batch\nHeaders: {\n  "X-Kiosk-Signature": "sha256=a8f09c...",\n  "Content-Type": "application/json"\n}`,
  },
  {
    id: 'db-reconciler',
    step: '03',
    title: 'PostgreSQL & Drizzle ORM',
    role: 'Idempotent Reconciler',
    description:
      'Enforces ACID constraints, verifies unique event UUIDs, and commits transactional records to PostgreSQL with audit timestamps.',
    technicalDetails: [
      'Unique constraints on eventUuid ensuring idempotency across retried network packets',
      'Drizzle ORM type-safe model execution preventing runtime type mismatches',
      'Live WebSocket event broadcast to merchant central admin dashboard',
    ],
    samplePayload: `-- Idempotent commit\nINSERT INTO kiosk_events (uuid, kiosk_id, units, synced_at)\nVALUES ('evt_9f81a7b2', 'kiosk-04', 1, NOW())\nON CONFLICT (uuid) DO NOTHING;`,
  },
  {
    id: 'stripe-metering',
    step: '04',
    title: 'Stripe Usage Metering',
    role: 'Financial Billing Core',
    description:
      'Submits validated consumption units to Stripe Metered Billing API with idempotency keys matching original transaction UUIDs.',
    technicalDetails: [
      'Stripe subscriptionItem usage record creation',
      'Idempotency key binding preventing duplicate charges under webhook retries',
      'Auto-reconciliation on end-of-billing-cycle invoicing',
    ],
    samplePayload: `await stripe.subscriptionItems.createUsageRecord(\n  subscriptionItemId,\n  { quantity: 1, timestamp: Math.floor(Date.now() / 1000) },\n  { idempotencyKey: "kiosk-usage-evt_9f81a7b2" }\n);`,
  },
];

export const ArchitectureInspector: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<ArchitectureNode>(KIOSK_NODES[0]);

  return (
    <section id="architecture" className="py-16 md:py-24 bg-[var(--bg-surface)]/45 border-b border-[var(--border-subtle)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up">
          <SectionHeading
            tag="02 / System Design"
            title="Offline POS Sync & Billing Pipeline"
            subtitle="Inspect each stage of the desktop-to-cloud synchronization architecture—from local SQLite buffering to idempotent PostgreSQL commits and Stripe metered billing."
          />
        </ScrollReveal>

        <ScrollReveal direction="up" delayMs={80}>
          <div className="border border-[var(--border-subtle)] bg-[var(--bg-card)] rounded-lg overflow-hidden">
            {/* Step Tabs */}
            <div
              role="tablist"
              aria-label="Pipeline stages"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-subtle)] border-b border-[var(--border-subtle)]"
            >
              {KIOSK_NODES.map((node) => {
                const isSelected = selectedNode.id === node.id;
                return (
                  <button
                    key={node.id}
                    role="tab"
                    aria-selected={isSelected}
                    type="button"
                    onClick={() => setSelectedNode(node)}
                    className={cn(
                      'relative p-4 sm:p-5 text-left transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent)]',
                      isSelected
                        ? 'bg-[var(--bg-surface)] text-[var(--text-primary)]'
                        : 'bg-[var(--bg-card)] text-[var(--text-secondary)] hover:bg-[var(--bg-surface)]/50'
                    )}
                  >
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="absolute top-0 left-0 right-0 h-[2px] bg-[var(--accent)]"
                      />
                    )}
                    <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)] mb-1.5">
                      <span>STAGE {node.step}</span>
                      {isSelected && (
                        <span className="text-[var(--accent)] font-semibold">ACTIVE</span>
                      )}
                    </div>
                    <div className="text-sm font-semibold text-[var(--text-primary)]">
                      {node.title}
                    </div>
                    <div className="text-xs font-mono text-[var(--text-muted)] mt-0.5">
                      {node.role}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Stage Detail */}
            <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
              <div className="lg:col-span-6 space-y-5">
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[var(--accent)] mb-1">
                    Stage {selectedNode.step} · {selectedNode.role}
                  </div>
                  <h3 className="text-xl font-semibold text-[var(--text-primary)]">
                    {selectedNode.title}
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  {selectedNode.description}
                </p>

                <div className="pt-2 space-y-2.5">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                    Engineering Invariants
                  </div>
                  <ul className="space-y-2">
                    {selectedNode.technicalDetails.map((detail, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)]"
                      >
                        <span className="font-mono text-[var(--accent)] mt-0.5" aria-hidden="true">
                          —
                        </span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Payload / Schema Inspector */}
              <div className="lg:col-span-6 border border-[var(--border-subtle)] rounded-md overflow-hidden bg-[#121316] text-[#e8e6df]">
                <div className="px-4 py-2.5 border-b border-[#252830] flex items-center justify-between text-[11px] font-mono text-[#9a9890]">
                  <span>wire-format / stage-{selectedNode.step}</span>
                  <span>UTF-8</span>
                </div>
                <pre className="p-4 sm:p-5 text-xs font-mono leading-relaxed overflow-x-auto">
                  <code>{selectedNode.samplePayload}</code>
                </pre>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
