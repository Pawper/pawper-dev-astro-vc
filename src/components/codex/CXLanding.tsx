import React from "react";
import { PROJECTS, LOGS, PROFILE } from "../../data/content";
import Tap from "../shared/Tap";
import { soundClick, soundHover } from "../../context/SoundContext";
import CXQuickLink from "./CXQuickLink";
import { SubscribePopover } from "./SubscribePopover";
import { SharePopover } from "./CXModal";
import CXScrollable from "../shared/CXScrollable";

interface CXLandingProps {
  onCategory: (catId: string) => void;
  onEntry: (catId: string, entryId: string) => void;
}

export default function CXLanding({ onCategory, onEntry }: CXLandingProps) {
  return (
    <div className="pw-page" style={{ position: "relative", height: "100%" }}>
      <CXScrollable
        className="cx-landing-scroll"
        style={{
          position: "absolute", inset: 0,
          "--scroll-mask": "linear-gradient(to bottom, black calc(100% - 160px), transparent calc(100% - 80px))",
        } as React.CSSProperties}
      >
        <div style={{ padding: "30px 40px 160px 40px", display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ paddingBottom: 14, borderBottom: "1px solid rgba(255,255,255,0.3)" }}>
            <div className="pw-eyebrow cx-glass-label" style={{ color: "white" }}>Welcome</div>
            <h2 className="cx-section-title" style={{ fontSize: 26, fontWeight: 500, margin: "6px 0 0", letterSpacing: -0.4 }}>
              Browse the database — pick a category.
            </h2>
          </div>

          {/* Availability strip: the one thing a hiring visitor should see first. */}
          <div className="pw-glass-dim cx-avail-strip" style={{
            borderRadius: 14, padding: "14px 18px",
            display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap",
            borderLeft: "4px solid #f5c130",
          }}>
            <span aria-hidden="true" style={{ width: 9, height: 9, borderRadius: 999, background: "var(--acc-green)", boxShadow: "0 0 8px var(--acc-green)", flexShrink: 0 }} />
            <div style={{ flex: 1, minWidth: 220 }}>
              <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: -0.2 }}>Available for freelance web development.</div>
              <div style={{ fontSize: 13, color: "var(--ink-soft)", lineHeight: 1.5, marginTop: 2 }}>
                Sites, CMS builds, API integrations and custom web apps, with agentic workflows and real craft behind them. Based in San Francisco, remote-friendly.
              </div>
            </div>
            <div className="cx-avail-actions" style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
              <a href={`mailto:${PROFILE.email}`} className="pw-mono" onClick={soundClick} onMouseEnter={soundHover}
                style={{ fontSize: 12, letterSpacing: "0.04em", color: "var(--ink)", textDecoration: "underline", textUnderlineOffset: 3 }}>
                {PROFILE.email}
              </a>
              <Tap as="button" onClick={() => { soundClick(); onEntry("contact", "all"); }} onMouseEnter={soundHover}
                className="pw-mono"
                style={{
                  border: "none", cursor: "pointer", borderRadius: 999, padding: "8px 14px",
                  background: "#f5c130", color: "rgba(0,0,0,0.85)",
                  fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase",
                }}>
                Contact ↗
              </Tap>
              <Tap as="button" onClick={() => { soundClick(); onEntry("services", "contracting"); }} onMouseEnter={soundHover}
                className="pw-mono"
                style={{
                  border: "1px solid rgba(255,255,255,0.35)", cursor: "pointer", borderRadius: 999, padding: "7px 14px",
                  background: "transparent", color: "var(--ink)",
                  fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase",
                }}>
                Services
              </Tap>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 14 }}>
            <CXQuickLink
              code="001" title="Personnel" icon="◉" accent="#e35b6d"
              desc="Bio, skills, training, résumé."
              onClick={() => onCategory("personnel")}
            />
            <CXQuickLink
              code="002" title="Services" icon="◈" accent="#9055e8"
              desc="Employment, contracting, consulting, coaching."
              onClick={() => onCategory("services")}
            />
            <CXQuickLink
              code="003" title="Projects" icon="◧" accent="#2b8bff"
              desc="Recent case-files & experiments."
              count={`${PROJECTS.length} files`}
              onClick={() => onCategory("projects")}
            />
            <CXQuickLink
              code="004" title="Logs" icon="✎" flipIcon accent="#3fbf7a"
              desc="Short writings on craft & process."
              count={`${LOGS.length} entries`}
              onClick={() => onCategory("logs")}
            />
            <CXQuickLink
              code="005" title="Contact" icon="↗" accent="#f5c130"
              desc="Open an encrypted channel."
              onClick={() => onCategory("contact")}
            />
            <CXQuickLink
              code="006" title="Agenda" icon="▦" accent="#f55a28"
              desc="Schedule, events & speaking."
              onClick={() => onCategory("calendar")}
            />
          </div>
        </div>
      </CXScrollable>

      <div className="cx-btn-row" style={{ position: "absolute", bottom: 48, right: 7, display: "flex", gap: 8 }}>
        <SubscribePopover
          rssUrl="https://pawper.dev/feed.xml"
          devtoUrl="https://dev.to/pawper"
          title="pawper.dev"
          num="01"
          primaryHex="#c8d4e4"
          secondaryHex="#c8d4e4"
          isDark={true}
          hasPrimary={false}
        />
        <SharePopover
          shareUrl="https://pawper.dev"
          title="pawper.dev"
          num="02"
          primaryHex="#c8d4e4"
          secondaryHex="#c8d4e4"
          isDark={true}
          hasPrimary={true}
        />
      </div>
    </div>
  );
}
