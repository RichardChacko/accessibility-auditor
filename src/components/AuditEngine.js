import axe from 'axe-core';

// Run axe-core audit on HTML content via a hidden iframe
export async function runAudit(htmlContent) {
  return new Promise((resolve, reject) => {
    // Create a hidden iframe to render the HTML
    const iframe = document.createElement('iframe');
    iframe.style.cssText = 'position:fixed;top:-9999px;left:-9999px;width:1024px;height:768px;border:none;';
    iframe.sandbox = 'allow-same-origin';
    document.body.appendChild(iframe);

    iframe.onload = async () => {
      try {
        const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;

        // Run axe-core on the iframe content
        const results = await axe.run(iframeDoc, {
          runOnly: {
            type: 'tag',
            values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'],
          },
        });

        document.body.removeChild(iframe);
        resolve(processResults(results));
      } catch (err) {
        document.body.removeChild(iframe);
        reject(err);
      }
    };

    iframe.onerror = () => {
      document.body.removeChild(iframe);
      reject(new Error('Failed to load content'));
    };

    // Write HTML content to iframe
    const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
    iframeDoc.open();
    iframeDoc.write(htmlContent);
    iframeDoc.close();
  });
}

function processResults(axeResults) {
  const violations = axeResults.violations.map((v) => ({
    id: v.id,
    impact: v.impact, // 'critical', 'serious', 'moderate', 'minor'
    description: v.description,
    help: v.help,
    helpUrl: v.helpUrl,
    wcagTags: v.tags.filter((t) => t.startsWith('wcag')),
    nodes: v.nodes.map((n) => ({
      html: n.html,
      target: n.target.join(', '),
      failureSummary: n.failureSummary,
    })),
    count: v.nodes.length,
  }));

  const passes = axeResults.passes.length;
  const incomplete = axeResults.incomplete.length;

  // Calculate score (0-100)
  const totalChecks = violations.length + passes + incomplete;
  const score = totalChecks > 0
    ? Math.round((passes / totalChecks) * 100)
    : 100;

  // Count by impact
  const bySeverity = {
    critical: violations.filter((v) => v.impact === 'critical').length,
    serious: violations.filter((v) => v.impact === 'serious').length,
    moderate: violations.filter((v) => v.impact === 'moderate').length,
    minor: violations.filter((v) => v.impact === 'minor').length,
  };

  // Count by WCAG category
  const byCategory = {};
  violations.forEach((v) => {
    v.wcagTags.forEach((tag) => {
      byCategory[tag] = (byCategory[tag] || 0) + 1;
    });
  });

  // Total affected elements
  const totalAffectedElements = violations.reduce((sum, v) => sum + v.count, 0);

  return {
    score,
    totalViolations: violations.length,
    totalPasses: passes,
    totalIncomplete: incomplete,
    totalAffectedElements,
    bySeverity,
    byCategory,
    violations: violations.sort((a, b) => {
      const order = { critical: 0, serious: 1, moderate: 2, minor: 3 };
      return (order[a.impact] || 4) - (order[b.impact] || 4);
    }),
  };
}
