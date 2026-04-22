// @ts-check
const { readFileSync, writeFileSync } = require('fs');

/**
 * Analyze HAR entries
 * @param {string} harFilePath 
 * @param {string} htmlOututPath 
 */
const analyzeHAR = async (harFilePath, htmlOututPath) => {
  const findings = {
    slowRequests: [],
    largePayloads: [],
    errorResponses: [],
  };

  const harData = JSON.parse(readFileSync(harFilePath, 'utf-8'));
  harData.log.entries.forEach((entry) => {
    const { request, response, timings, startedDateTime } = entry;
    const { method, url } = request;
    const { status, statusText, headersSize, bodySize } = response;

    if (timings.wait > 1000) {
      findings.slowRequests.push({ url, method, waitTime: timings.wait, timestamp: startedDateTime });
    }

    const totalSize = headersSize + bodySize;
    if (totalSize > 1024 * 1024) {
      findings.largePayloads.push({ url, method, totalSize: `${(totalSize / 1024 / 1024).toFixed(2)} MB`, timestamp: startedDateTime });
    }

    if (status !== 200) {
      findings.errorResponses.push({ url, method, status, errorMessage: statusText || 'N/A', timestamp: startedDateTime });
    }
  });

  const generateHTML = (data) => `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8"><title>Analysis Report</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body class="bg-light">
    <header class="bg-primary text-white py-4 text-center"><h1>API Data Analysis Report</h1></header>
    <main class="container my-5">
        <h2>Slow Requests</h2>
        <table class="table">
            <thead><tr><th>URL</th><th>Method</th><th>Wait (ms)</th></tr></thead>
            <tbody>${data.slowRequests.map(r => `<tr><td>${r.url}</td><td>${r.method}</td><td>${r.waitTime}</td></tr>`).join('')}</tbody>
        </table>
    </main>
</body>
</html>`;

  writeFileSync(htmlOututPath, generateHTML(findings), 'utf-8');
};

module.exports = { analyzeHAR };
