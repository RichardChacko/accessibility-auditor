import { useState } from 'react';
import ScoreGauge from './components/ScoreGauge';
import StatsCards from './components/StatsCards';
import SeverityBar from './components/SeverityBar';
import ViolationCard from './components/ViolationCard';
import { runAudit } from './components/AuditEngine';
import { demoSites } from './data/demoAudits';
import './App.css';

function App() {
  const [htmlInput, setHtmlInput] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const [siteName, setSiteName] = useState('');

  const handleAudit = async (html, name) => {
    setLoading(true);
    setResults(null);
    setSiteName(name || 'Custom HTML');
    try {
      const auditResults = await runAudit(html);
      setResults(auditResults);
    } catch (err) {
      console.error('Audit failed:', err);
    }
    setLoading(false);
  };

  const handleCustomAudit = () => {
    if (htmlInput.trim()) {
      handleAudit(htmlInput, 'Custom HTML');
    }
  };

  const filteredViolations = results
    ? activeFilter === 'all'
      ? results.violations
      : results.violations.filter((v) => v.impact === activeFilter)
    : [];

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-left">
          <div className="logo">
            <span className="logo-icon">&#9881;</span>
            <h1>A11y Auditor</h1>
          </div>
          <span className="header-tag">WCAG Accessibility Scanner</span>
        </div>
        <div className="header-right">
          <span className="header-badge">WCAG 2.1 AA</span>
          <a
            href="https://richardchacko.github.io"
            target="_blank"
            rel="noopener noreferrer"
            className="portfolio-link"
          >
            By Richard Chacko
          </a>
        </div>
      </header>

      <main className="dashboard">
        {/* Intro */}
        <section className="intro-banner">
          <div className="intro-text">
            <h2>Accessibility Audit Tool</h2>
            <p>
              Scan HTML for WCAG 2.1 accessibility violations using axe-core, the industry-standard
              accessibility engine. Identify issues by severity, get WCAG guideline references, and
              learn how to fix them.
            </p>
          </div>
          <div className="intro-tips">
            <div className="tip">
              <span className="tip-icon">&#128161;</span>
              <span>Try a demo site below or paste your own HTML to scan</span>
            </div>
            <div className="tip">
              <span className="tip-icon">&#128736;</span>
              <span>Powered by axe-core — the same engine used by Google, Microsoft, and Deque</span>
            </div>
          </div>
        </section>

        {/* Input Section */}
        <section className="input-section">
          <div className="demo-sites">
            <h3>Quick Demo — Scan a Sample Site</h3>
            <div className="demo-buttons">
              {demoSites.map((site, i) => (
                <button
                  key={i}
                  className="demo-btn"
                  onClick={() => {
                    setHtmlInput(site.html);
                    handleAudit(site.html, site.name);
                  }}
                  disabled={loading}
                >
                  <span className="demo-btn-icon">
                    {i === 0 ? '🛒' : i === 1 ? '📝' : '💼'}
                  </span>
                  <span className="demo-btn-text">
                    <strong>{site.name}</strong>
                    <small>{site.url}</small>
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="custom-input">
            <h3>Or Paste Your Own HTML</h3>
            <textarea
              className="html-input"
              placeholder="Paste HTML here to scan for accessibility issues..."
              value={htmlInput}
              onChange={(e) => setHtmlInput(e.target.value)}
              rows={6}
            />
            <button
              className="scan-btn"
              onClick={handleCustomAudit}
              disabled={loading || !htmlInput.trim()}
            >
              {loading ? 'Scanning...' : 'Run Accessibility Scan'}
            </button>
          </div>
        </section>

        {/* Loading State */}
        {loading && (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Running accessibility audit...</p>
          </div>
        )}

        {/* Results */}
        {results && !loading && (
          <>
            <section className="results-header">
              <h2>Audit Results — {siteName}</h2>
            </section>

            <section className="results-overview">
              <ScoreGauge score={results.score} />
              <StatsCards results={results} />
              <SeverityBar bySeverity={results.bySeverity} total={results.totalViolations} />
            </section>

            {/* Violations List */}
            <section className="violations-section">
              <div className="violations-header">
                <h3>Issues Found ({filteredViolations.length})</h3>
                <div className="filter-tabs">
                  {['all', 'critical', 'serious', 'moderate', 'minor'].map((f) => (
                    <button
                      key={f}
                      className={`filter-tab ${activeFilter === f ? 'active' : ''}`}
                      onClick={() => setActiveFilter(f)}
                    >
                      {f.charAt(0).toUpperCase() + f.slice(1)}
                      {f !== 'all' && results.bySeverity[f] > 0 && (
                        <span className="filter-count">{results.bySeverity[f]}</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {filteredViolations.length === 0 ? (
                <div className="no-issues">
                  <span className="no-issues-icon">&#10004;</span>
                  <p>No {activeFilter !== 'all' ? activeFilter : ''} issues found!</p>
                </div>
              ) : (
                <div className="violations-list">
                  {filteredViolations.map((violation, i) => (
                    <ViolationCard key={i} violation={violation} />
                  ))}
                </div>
              )}
            </section>
          </>
        )}

        {/* Footer */}
        <footer className="app-footer">
          <p>
            A11y Auditor — WCAG Accessibility Scanner · Built by{' '}
            <a href="https://richardchacko.github.io" target="_blank" rel="noopener noreferrer">
              Richard Chacko
            </a>
          </p>
          <p className="footer-note">
            Powered by axe-core. For demonstration purposes — always perform comprehensive testing for production sites.
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;
