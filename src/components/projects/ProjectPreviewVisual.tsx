import React from 'react';
import { Camera, CheckCircle2, Cpu, Database, Scale, ShieldCheck, Sparkles } from 'lucide-react';
import type { ProjectVisualKind } from '../../data/projects';
import './ProjectPreviewVisual.css';

interface ProjectPreviewVisualProps {
  kind: ProjectVisualKind;
  caption: string;
}

export const ProjectPreviewVisual: React.FC<ProjectPreviewVisualProps> = ({ kind, caption }) => {
  return (
    <figure className="mockup-frame" style={{ margin: 0 }}>
      <div className="mockup-frame__header">
        <div className="mockup-frame__dots" aria-hidden="true">
          <span className="mockup-frame__dot mockup-frame__dot--accent" />
          <span className="mockup-frame__dot" />
          <span className="mockup-frame__dot" />
        </div>
        <span className="mockup-frame__label">Representative Concept Mockup</span>
      </div>

      {kind === 'rmcs' && (
        <div className="rmcs-visual" aria-label="Conceptual RMCS database and role-based console illustration">
          <div className="rmcs-visual__roles">
            <span className="rmcs-role-pill rmcs-role-pill--active">
              <ShieldCheck size={13} aria-hidden="true" />
              RBAC: Coordinator
            </span>
            <span className="rmcs-role-pill">
              <Database size={13} aria-hidden="true" />
              MySQL Connected
            </span>
            <span className="rmcs-role-pill">C++ CLI / Core</span>
          </div>

          <div className="rmcs-table">
            <div className="rmcs-table__row rmcs-table__row--head">
              <span>Material Stream</span>
              <span>Contributor</span>
              <span>Export Log</span>
            </div>
            <div className="rmcs-table__row">
              <span>Paper &amp; Cardboard</span>
              <span>Batch #C-104</span>
              <span>Verified</span>
            </div>
            <div className="rmcs-table__row">
              <span>HDPE / PET Plastic</span>
              <span>Batch #C-105</span>
              <span>Queued</span>
            </div>
            <div className="rmcs-table__row">
              <span>Aluminium Cans</span>
              <span>Batch #C-106</span>
              <span>Exported</span>
            </div>
          </div>

          <div className="rmcs-schema-strip">
            <div className="rmcs-schema-node">tbl_users</div>
            <div className="rmcs-schema-node">tbl_collections</div>
            <div className="rmcs-schema-node">tbl_exports</div>
          </div>
        </div>
      )}

      {kind === 'shelfsense' && (
        <div className="shelf-visual" aria-label="Conceptual ShelfSense IoT smart shelf telemetry illustration">
          <div className="shelf-nodes">
            <div className="shelf-node">
              <span className="shelf-node__title">
                <Scale size={13} aria-hidden="true" />
                HX711 Load
              </span>
              <span className="shelf-node__meta">Weight delta sensing per shelf bay</span>
            </div>
            <div className="shelf-node">
              <span className="shelf-node__title">
                <Camera size={13} aria-hidden="true" />
                ESP32-CAM
              </span>
              <span className="shelf-node__meta">Barcode &amp; QR item scan capture</span>
            </div>
            <div className="shelf-node">
              <span className="shelf-node__title">
                <Cpu size={13} aria-hidden="true" />
                Arduino Node
              </span>
              <span className="shelf-node__meta">Embedded C/C++ telemetry bridge</span>
            </div>
          </div>

          <div className="shelf-bars">
            <div className="shelf-slot">
              <span>Bay A1</span>
              <div className="shelf-slot__track">
                <div className="shelf-slot__fill" style={{ width: '78%' }} />
              </div>
              <span className="shelf-slot__status">In Stock</span>
            </div>
            <div className="shelf-slot">
              <span>Bay A2</span>
              <div className="shelf-slot__track">
                <div className="shelf-slot__fill shelf-slot__fill--sage" style={{ width: '34%' }} />
              </div>
              <span className="shelf-slot__status shelf-slot__status--warn">Near Expiry</span>
            </div>
          </div>
        </div>
      )}

      {kind === 'questism' && (
        <div className="quest-visual" aria-label="Conceptual Questism RPG productivity and skill progression illustration">
          <div className="quest-hud">
            <div className="quest-hud__top">
              <span>Focus Progression</span>
              <span className="quest-level-badge">
                <Sparkles size={12} aria-hidden="true" />
                Lv. 04 · Explorer
              </span>
            </div>
            <div className="quest-xp-bar" aria-hidden="true">
              <div className="quest-xp-bar__fill" />
            </div>
          </div>

          <div className="quest-cards">
            <div className="quest-list">
              <div className="quest-item">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                  <CheckCircle2 size={13} color="var(--color-primary)" aria-hidden="true" />
                  Daily Study Quest
                </span>
                <span className="quest-item__xp">+40 XP</span>
              </div>
              <div className="quest-item">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                  <CheckCircle2 size={13} color="var(--color-secondary-sage)" aria-hidden="true" />
                  Refactor Sprint
                </span>
                <span className="quest-item__xp">+65 XP</span>
              </div>
            </div>

            <div className="quest-tree">
              <span className="type-label" style={{ fontSize: '0.7rem', color: 'var(--color-text-secondary)' }}>
                Skill Mastery
              </span>
              <div className="quest-tree__nodes">
                <div className="quest-node">Consistency</div>
                <div className="quest-node">Deep Work</div>
              </div>
            </div>
          </div>
        </div>
      )}

      <figcaption className="mockup-frame__caption">{caption}</figcaption>
    </figure>
  );
};
