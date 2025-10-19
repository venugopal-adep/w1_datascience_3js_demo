// Sample Dataset - Employee Working Hours
let originalData = [
    { id: 1, name: 'Alice', hours: 8, age: 28, salary: 65000 },
    { id: 2, name: 'Bob', hours: null, age: 35, salary: 72000 },
    { id: 3, name: 'Charlie', hours: 7, age: 42, salary: 85000 },
    { id: 4, name: 'David', hours: 9, age: 31, salary: 68000 },
    { id: 5, name: 'Eve', hours: null, age: 29, salary: 71000 },
    { id: 6, name: 'Frank', hours: 8, age: 38, salary: 95000 },
    { id: 7, name: 'Grace', hours: 6, age: 26, salary: 62000 },
    { id: 8, name: 'Henry', hours: 10, age: 45, salary: 180000 }, // Outlier
    { id: 9, name: 'Iris', hours: null, age: 33, salary: 74000 },
    { id: 10, name: 'Jack', hours: 8, age: 27, salary: 66000 },
    { id: 11, name: 'Kate', hours: 7, age: 36, salary: 78000 },
    { id: 12, name: 'Leo', hours: 9, age: 41, salary: 92000 },
    { id: 13, name: 'Mia', hours: null, age: 30, salary: 70000 },
    { id: 14, name: 'Noah', hours: 8, age: 34, salary: 76000 },
    { id: 15, name: 'Olivia', hours: 1, age: 25, salary: 15000 }, // Outlier
];

let workingData = JSON.parse(JSON.stringify(originalData));
let cleanedData = JSON.parse(JSON.stringify(originalData)); // Separate cleaned dataset

// Tab Navigation
function activateTabs() {
    const tabs = document.querySelectorAll('.tab');
    const contents = document.querySelectorAll('.content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetTab = tab.dataset.tab;
            
            // Convert hyphenated to camelCase (e.g., "missing-detect" -> "missingDetect")
            const camelCaseTab = targetTab.replace(/-([a-z])/g, (g) => g[1].toUpperCase());
            
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));
            
            tab.classList.add('active');
            const contentElement = document.getElementById(camelCaseTab + 'Content');
            if (contentElement) {
                contentElement.classList.add('active');
            }
        });
    });
}

// Introduction Section
function setupIntroSection() {
    const content = document.getElementById('introContent');
    content.innerHTML = `
        <div class="demo-card">
            <h3>🎯 What You'll Learn</h3>
            <div class="info-box">
                <h4>Missing Values</h4>
                <ul>
                    <li>What are missing values and why they occur</li>
                    <li>Visual detection using heatmaps and statistics</li>
                    <li>Strategies: Drop, Mean/Median imputation, Mode for categorical</li>
                    <li>Interactive replacement demonstrations</li>
                </ul>
            </div>
            
            <div class="info-box" style="margin-top: 20px;">
                <h4>Outliers</h4>
                <ul>
                    <li>Understanding outliers and their impact</li>
                    <li>Detection: Box plots, Scatter plots, IQR method</li>
                    <li>Handling: Drop, Cap (Percentile), IQR threshold</li>
                    <li>Visual before/after comparisons</li>
                </ul>
            </div>
        </div>

        <div class="demo-card">
            <h3>📊 Sample Dataset: Employee Records</h3>
            <p style="margin-bottom: 15px;">Our demo uses employee working hours data with intentional missing values and outliers.</p>
            <div id="introDataset"></div>
        </div>
    `;

    renderDataTable('introDataset', workingData, true);
}

// Missing Values Detection Section
function setupMissingDetectSection() {
    const content = document.getElementById('missingDetectContent');
    content.innerHTML = `
        <div class="demo-card">
            <h3>🔍 Detect Missing Values</h3>
            
            <div class="stats-box">
                <h4>📊 Missing Value Statistics</h4>
                <div id="missingStats"></div>
            </div>

            <div class="two-column">
                <div>
                    <h4 style="margin-bottom: 15px;">Dataset with Missing Values</h4>
                    <div id="missingDataset"></div>
                </div>
                <div>
                    <h4 style="margin-bottom: 15px;">Missing Values Heatmap</h4>
                    <canvas id="missingHeatmap" width="400" height="500"></canvas>
                </div>
            </div>
        </div>
    `;

    renderDataTable('missingDataset', workingData, true);
    calculateMissingStats();
    drawMissingHeatmap();
}

// Missing Values Handling Section
function setupMissingHandleSection() {
    const content = document.getElementById('missingHandleContent');
    content.innerHTML = `
        <div class="demo-card">
            <h3>🛠️ Handle Missing Values</h3>
            
            <div class="controls">
                <div class="control-group">
                    <label>Strategy:</label>
                    <select id="missingStrategy">
                        <option value="none">None (Show Original)</option>
                        <option value="drop">Drop Rows with Missing</option>
                        <option value="mean">Replace with Mean</option>
                        <option value="median">Replace with Median</option>
                        <option value="zero">Replace with 0</option>
                        <option value="forward">Forward Fill</option>
                    </select>
                </div>
                <button id="btnApplyMissing">🔄 Apply Strategy</button>
                <button id="btnResetMissing">↺ Reset Data</button>
            </div>

            <div class="stats-box">
                <div id="missingHandleStats"></div>
            </div>

            <div class="two-column">
                <div>
                    <h4 style="margin-bottom: 15px;">📋 Before (Original)</h4>
                    <div id="missingBeforeDataset"></div>
                </div>
                <div>
                    <h4 style="margin-bottom: 15px;">✨ After (Processed)</h4>
                    <div id="missingAfterDataset"></div>
                </div>
            </div>
        </div>
    `;

    document.getElementById('btnApplyMissing').addEventListener('click', applyMissingStrategy);
    document.getElementById('btnResetMissing').addEventListener('click', () => {
        workingData = JSON.parse(JSON.stringify(originalData));
        renderDataTable('missingBeforeDataset', originalData, true);
        renderDataTable('missingAfterDataset', workingData, true);
        updateMissingHandleStats();
    });

    renderDataTable('missingBeforeDataset', originalData, true);
    renderDataTable('missingAfterDataset', workingData, true);
    updateMissingHandleStats();
}

// Outlier Detection Section
function setupOutlierDetectSection() {
    const content = document.getElementById('outlierDetectContent');
    content.innerHTML = `
        <div class="demo-card">
            <h3>📊 Detect Outliers</h3>
            
            <div class="controls">
                <div class="control-group">
                    <label>Variable to Analyze:</label>
                    <select id="outlierVariable">
                        <option value="salary">Salary</option>
                        <option value="hours">Working Hours</option>
                        <option value="age">Age</option>
                    </select>
                </div>
                <button id="btnDetectOutliers">🔍 Detect Outliers</button>
            </div>

            <div class="two-column">
                <div>
                    <h4 style="margin-bottom: 15px;">Box Plot</h4>
                    <canvas id="outlierBoxPlot" width="400" height="400"></canvas>
                </div>
                <div>
                    <h4 style="margin-bottom: 15px;">Scatter Plot</h4>
                    <canvas id="outlierScatter" width="400" height="400"></canvas>
                </div>
            </div>

            <div class="stats-box">
                <h4>📊 Outlier Statistics (IQR Method)</h4>
                <div id="outlierStats"></div>
            </div>
        </div>
    `;

    document.getElementById('btnDetectOutliers').addEventListener('click', detectOutliers);
    
    detectOutliers();
}

// Outlier Handling Section
function setupOutlierHandleSection() {
    const content = document.getElementById('outlierHandleContent');
    content.innerHTML = `
        <div class="demo-card">
            <h3>⚡ Handle Outliers</h3>
            
            <div class="controls">
                <div class="control-group">
                    <label>Variable:</label>
                    <select id="outlierHandleVariable">
                        <option value="salary">Salary</option>
                        <option value="hours">Working Hours</option>
                        <option value="age">Age</option>
                    </select>
                </div>
                <div class="control-group">
                    <label>Strategy:</label>
                    <select id="outlierStrategy">
                        <option value="none">None (Show Original)</option>
                        <option value="drop">Drop Outliers</option>
                        <option value="cap_percentile">Cap at Percentiles (5th-95th)</option>
                        <option value="iqr">Remove using IQR</option>
                    </select>
                </div>
                <button id="btnApplyOutlier">🔄 Apply Strategy</button>
                <button id="btnResetOutlier">↺ Reset Data</button>
            </div>

            <div class="stats-box">
                <div id="outlierHandleStats"></div>
            </div>

            <div>
                <h4 style="margin-bottom: 15px;">Distribution Comparison</h4>
                <canvas id="outlierComparison" width="800" height="400"></canvas>
            </div>

            <div class="two-column" style="margin-top: 30px;">
                <div>
                    <h4 style="margin-bottom: 15px;">📋 Before (Original Data)</h4>
                    <div id="outlierBeforeDataset"></div>
                </div>
                <div>
                    <h4 style="margin-bottom: 15px;">✨ After (Processed Data)</h4>
                    <div id="outlierAfterDataset"></div>
                </div>
            </div>
        </div>
    `;

    document.getElementById('btnApplyOutlier').addEventListener('click', applyOutlierStrategy);
    document.getElementById('btnResetOutlier').addEventListener('click', () => {
        workingData = JSON.parse(JSON.stringify(originalData));
        updateOutlierHandleStats();
        drawOutlierComparison();
        renderDataTable('outlierBeforeDataset', originalData, true);
        renderDataTable('outlierAfterDataset', workingData, true);
    });

    updateOutlierHandleStats();
    drawOutlierComparison();
    renderDataTable('outlierBeforeDataset', originalData, true);
    renderDataTable('outlierAfterDataset', workingData, true);
}

// Comparison Section
function setupComparisonSection() {
    const content = document.getElementById('comparisonContent');
    content.innerHTML = `
        <div class="demo-card">
            <h3>📈 Before & After Comparison</h3>
            
            <div class="info-box" style="margin-bottom: 20px;">
                <h4>💡 How to Use This Tab</h4>
                <ul>
                    <li>Go to "🛠️ Handle Missing" tab and apply a strategy (e.g., Replace with Mean)</li>
                    <li>Go to "⚡ Handle Outliers" tab and apply a strategy (e.g., Remove using IQR)</li>
                    <li>Come back here to see the before/after comparison</li>
                    <li>The cleaned dataset shows all your applied transformations</li>
                </ul>
            </div>
            
            <div class="two-column">
                <div>
                    <h4 style="margin-bottom: 15px;">Original Dataset</h4>
                    <div id="originalDataset"></div>
                    <div id="originalStats" style="margin-top: 15px;"></div>
                </div>
                <div>
                    <h4 style="margin-bottom: 15px;">Cleaned Dataset</h4>
                    <div id="cleanedDataset"></div>
                    <div id="cleanedStats" style="margin-top: 15px;"></div>
                </div>
            </div>

            <div style="margin-top: 30px;">
                <h4 style="margin-bottom: 15px;">Visual Comparison: Salary Distribution</h4>
                <canvas id="comparisonChart" width="900" height="400"></canvas>
            </div>
        </div>
    `;

    renderDataTable('originalDataset', originalData, true);
    renderDataTable('cleanedDataset', cleanedData, false); // Use cleanedData instead of workingData
    calculateComparisonStats();
    drawComparisonChart();
}

// Helper Functions
function renderDataTable(elementId, data, highlightIssues = false) {
    const container = document.getElementById(elementId);
    if (!data || data.length === 0) {
        container.innerHTML = '<p>No data available</p>';
        return;
    }

    const headers = Object.keys(data[0]);
    let html = '<div class="dataset-display"><table class="dataset-table"><thead><tr>';
    
    headers.forEach(header => {
        html += `<th>${header.charAt(0).toUpperCase() + header.slice(1)}</th>`;
    });
    html += '</tr></thead><tbody>';

    // Calculate outliers for salary if highlighting
    let outliers = [];
    if (highlightIssues) {
        const salaries = data.map(d => d.salary).filter(s => s !== null);
        const q1 = percentile(salaries, 25);
        const q3 = percentile(salaries, 75);
        const iqr = q3 - q1;
        const lowerBound = q1 - 1.5 * iqr;
        const upperBound = q3 + 1.5 * iqr;
        outliers = data.filter(d => d.salary < lowerBound || d.salary > upperBound).map(d => d.id);
    }

    data.forEach(row => {
        html += '<tr>';
        headers.forEach(header => {
            const value = row[header];
            let cellClass = '';
            
            if (highlightIssues) {
                if (value === null || value === undefined) {
                    cellClass = 'missing-value';
                } else if (header === 'salary' && outliers.includes(row.id)) {
                    cellClass = 'outlier-value';
                }
            }
            
            const displayValue = (value === null || value === undefined) ? 'NaN' : value;
            html += `<td class="${cellClass}">${displayValue}</td>`;
        });
        html += '</tr>';
    });

    html += '</tbody></table></div>';
    container.innerHTML = html;
}

function calculateMissingStats() {
    const container = document.getElementById('missingStats');
    const totalRows = workingData.length;
    const hoursWithMissing = workingData.filter(d => d.hours === null).length;
    const missingPercentage = ((hoursWithMissing / totalRows) * 100).toFixed(1);

    container.innerHTML = `
        <div class="stats-grid">
            <div class="stat-item">
                <div class="stat-value">${totalRows}</div>
                <div class="stat-label">Total Records</div>
            </div>
            <div class="stat-item">
                <div class="stat-value">${hoursWithMissing}</div>
                <div class="stat-label">Missing Hours</div>
            </div>
            <div class="stat-item">
                <div class="stat-value">${missingPercentage}%</div>
                <div class="stat-label">Missing Percentage</div>
            </div>
        </div>
    `;
}

function drawMissingHeatmap() {
    const canvas = document.getElementById('missingHeatmap');
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    const cellHeight = (height - 60) / workingData.length;
    const cellWidth = (width - 100) / 3; // 3 columns: hours, age, salary

    // Draw headers
    ctx.fillStyle = '#667eea';
    ctx.font = 'bold 14px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Hours', 50 + cellWidth * 0.5, 30);
    ctx.fillText('Age', 50 + cellWidth * 1.5, 30);
    ctx.fillText('Salary', 50 + cellWidth * 2.5, 30);

    // Draw ID labels
    ctx.textAlign = 'right';
    ctx.font = '12px Arial';
    workingData.forEach((row, i) => {
        ctx.fillStyle = '#666';
        ctx.fillText(row.id, 35, 50 + i * cellHeight + cellHeight / 2 + 4);
    });

    // Draw heatmap
    workingData.forEach((row, i) => {
        ['hours', 'age', 'salary'].forEach((col, j) => {
            const x = 50 + j * cellWidth;
            const y = 50 + i * cellHeight;
            
            if (row[col] === null || row[col] === undefined) {
                ctx.fillStyle = '#ff4444';
            } else {
                ctx.fillStyle = '#4CAF50';
            }
            
            ctx.fillRect(x, y, cellWidth - 2, cellHeight - 2);
        });
    });

    // Legend
    ctx.font = '12px Arial';
    ctx.fillStyle = '#4CAF50';
    ctx.fillRect(50, height - 40, 20, 20);
    ctx.fillStyle = '#666';
    ctx.textAlign = 'left';
    ctx.fillText('Present', 75, height - 25);
    
    ctx.fillStyle = '#ff4444';
    ctx.fillRect(200, height - 40, 20, 20);
    ctx.fillStyle = '#666';
    ctx.fillText('Missing', 225, height - 25);
}

function applyMissingStrategy() {
    const strategy = document.getElementById('missingStrategy').value;
    
    if (strategy === 'none') {
        workingData = JSON.parse(JSON.stringify(originalData));
    } else if (strategy === 'drop') {
        workingData = workingData.filter(d => d.hours !== null);
    } else if (strategy === 'mean') {
        const hours = workingData.filter(d => d.hours !== null).map(d => d.hours);
        const mean = hours.reduce((a, b) => a + b, 0) / hours.length;
        workingData = workingData.map(d => ({
            ...d,
            hours: d.hours === null ? Math.round(mean * 10) / 10 : d.hours
        }));
    } else if (strategy === 'median') {
        const hours = workingData.filter(d => d.hours !== null).map(d => d.hours).sort((a, b) => a - b);
        const median = hours[Math.floor(hours.length / 2)];
        workingData = workingData.map(d => ({
            ...d,
            hours: d.hours === null ? median : d.hours
        }));
    } else if (strategy === 'zero') {
        workingData = workingData.map(d => ({
            ...d,
            hours: d.hours === null ? 0 : d.hours
        }));
    } else if (strategy === 'forward') {
        let lastValid = 8;
        workingData = workingData.map(d => {
            if (d.hours !== null) {
                lastValid = d.hours;
                return d;
            }
            return { ...d, hours: lastValid };
        });
    }

    // Update cleaned data copy
    cleanedData = JSON.parse(JSON.stringify(workingData));

    renderDataTable('missingBeforeDataset', originalData, true);
    renderDataTable('missingAfterDataset', workingData, false);
    updateMissingHandleStats();
}

function updateMissingHandleStats() {
    const container = document.getElementById('missingHandleStats');
    const totalRows = workingData.length;
    const missingHours = workingData.filter(d => d.hours === null).length;

    container.innerHTML = `
        <div class="stats-grid">
            <div class="stat-item">
                <div class="stat-value">${totalRows}</div>
                <div class="stat-label">Total Records</div>
            </div>
            <div class="stat-item">
                <div class="stat-value">${missingHours}</div>
                <div class="stat-label">Missing Values</div>
            </div>
            <div class="stat-item">
                <div class="stat-value">${missingHours === 0 ? '✓' : '✗'}</div>
                <div class="stat-label">All Complete</div>
            </div>
        </div>
    `;
}

function detectOutliers() {
    const variable = document.getElementById('outlierVariable').value;
    drawBoxPlot(variable);
    drawScatterPlot(variable);
    calculateOutlierStats(variable);
}

function drawBoxPlot(variable) {
    const canvas = document.getElementById('outlierBoxPlot');
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    const values = workingData.map(d => d[variable]).filter(v => v !== null);
    const sorted = values.sort((a, b) => a - b);
    
    const q1 = percentile(sorted, 25);
    const median = percentile(sorted, 50);
    const q3 = percentile(sorted, 75);
    const iqr = q3 - q1;
    const lowerBound = q1 - 1.5 * iqr;
    const upperBound = q3 + 1.5 * iqr;
    
    const min = Math.max(sorted[0], lowerBound);
    const max = Math.min(sorted[sorted.length - 1], upperBound);
    const outliers = sorted.filter(v => v < lowerBound || v > upperBound);

    const padding = 60;
    const plotHeight = height - 2 * padding;
    const dataRange = sorted[sorted.length - 1] - sorted[0];
    const scale = plotHeight / dataRange;

    const centerX = width / 2;
    const boxWidth = 150;

    function yPos(value) {
        return height - padding - (value - sorted[0]) * scale;
    }

    // Draw title
    ctx.fillStyle = '#333';
    ctx.font = 'bold 16px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(`Box Plot: ${variable.charAt(0).toUpperCase() + variable.slice(1)}`, centerX, 30);

    // Draw whiskers
    ctx.strokeStyle = '#666';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(centerX, yPos(min));
    ctx.lineTo(centerX, yPos(q1));
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(centerX, yPos(q3));
    ctx.lineTo(centerX, yPos(max));
    ctx.stroke();

    // Draw box
    ctx.fillStyle = 'rgba(102, 126, 234, 0.3)';
    ctx.fillRect(centerX - boxWidth / 2, yPos(q3), boxWidth, yPos(q1) - yPos(q3));
    ctx.strokeStyle = '#667eea';
    ctx.lineWidth = 2;
    ctx.strokeRect(centerX - boxWidth / 2, yPos(q3), boxWidth, yPos(q1) - yPos(q3));

    // Draw median line
    ctx.strokeStyle = '#c62828';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(centerX - boxWidth / 2, yPos(median));
    ctx.lineTo(centerX + boxWidth / 2, yPos(median));
    ctx.stroke();

    // Draw whisker ends
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#666';
    ctx.beginPath();
    ctx.moveTo(centerX - 30, yPos(min));
    ctx.lineTo(centerX + 30, yPos(min));
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(centerX - 30, yPos(max));
    ctx.lineTo(centerX + 30, yPos(max));
    ctx.stroke();

    // Draw outliers
    outliers.forEach(value => {
        ctx.fillStyle = '#ff4444';
        ctx.beginPath();
        ctx.arc(centerX, yPos(value), 6, 0, 2 * Math.PI);
        ctx.fill();
    });

    // Draw labels
    ctx.fillStyle = '#666';
    ctx.font = '12px Arial';
    ctx.textAlign = 'left';
    ctx.fillText(`Max: ${max.toFixed(0)}`, centerX + 80, yPos(max) + 5);
    ctx.fillText(`Q3: ${q3.toFixed(0)}`, centerX + 80, yPos(q3) + 5);
    ctx.fillText(`Median: ${median.toFixed(0)}`, centerX + 80, yPos(median) + 5);
    ctx.fillText(`Q1: ${q1.toFixed(0)}`, centerX + 80, yPos(q1) + 5);
    ctx.fillText(`Min: ${min.toFixed(0)}`, centerX + 80, yPos(min) + 5);

    if (outliers.length > 0) {
        ctx.fillStyle = '#ff4444';
        ctx.font = 'bold 12px Arial';
        ctx.fillText(`${outliers.length} Outliers`, 20, 50);
    }
}

function drawScatterPlot(variable) {
    const canvas = document.getElementById('outlierScatter');
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    const values = workingData.map((d, i) => ({ x: i + 1, y: d[variable] })).filter(v => v.y !== null);
    
    const sorted = values.map(v => v.y).sort((a, b) => a - b);
    const q1 = percentile(sorted, 25);
    const q3 = percentile(sorted, 75);
    const iqr = q3 - q1;
    const lowerBound = q1 - 1.5 * iqr;
    const upperBound = q3 + 1.5 * iqr;

    const padding = 60;
    const plotWidth = width - 2 * padding;
    const plotHeight = height - 2 * padding;

    const minY = Math.min(...values.map(v => v.y));
    const maxY = Math.max(...values.map(v => v.y));
    const rangeY = maxY - minY;

    function xPos(index) {
        return padding + (index / values.length) * plotWidth;
    }

    function yPos(value) {
        return height - padding - ((value - minY) / rangeY) * plotHeight;
    }

    // Draw title
    ctx.fillStyle = '#333';
    ctx.font = 'bold 16px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(`Scatter Plot: ${variable.charAt(0).toUpperCase() + variable.slice(1)}`, width / 2, 30);

    // Draw axes
    ctx.strokeStyle = '#ccc';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.stroke();

    // Draw threshold lines
    ctx.strokeStyle = 'rgba(255, 68, 68, 0.3)';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(padding, yPos(lowerBound));
    ctx.lineTo(width - padding, yPos(lowerBound));
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(padding, yPos(upperBound));
    ctx.lineTo(width - padding, yPos(upperBound));
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw points
    values.forEach((point, i) => {
        const isOutlier = point.y < lowerBound || point.y > upperBound;
        
        ctx.fillStyle = isOutlier ? '#ff4444' : '#667eea';
        ctx.beginPath();
        ctx.arc(xPos(i), yPos(point.y), isOutlier ? 8 : 5, 0, 2 * Math.PI);
        ctx.fill();

        if (isOutlier) {
            ctx.strokeStyle = '#c62828';
            ctx.lineWidth = 2;
            ctx.stroke();
        }
    });

    // Labels
    ctx.fillStyle = '#666';
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Employee Index', width / 2, height - 20);
    
    ctx.save();
    ctx.translate(20, height / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText(variable.charAt(0).toUpperCase() + variable.slice(1), 0, 0);
    ctx.restore();
}

function calculateOutlierStats(variable) {
    const container = document.getElementById('outlierStats');
    const values = workingData.map(d => d[variable]).filter(v => v !== null);
    const sorted = values.sort((a, b) => a - b);
    
    const q1 = percentile(sorted, 25);
    const q3 = percentile(sorted, 75);
    const iqr = q3 - q1;
    const lowerBound = q1 - 1.5 * iqr;
    const upperBound = q3 + 1.5 * iqr;
    const outliers = sorted.filter(v => v < lowerBound || v > upperBound);

    container.innerHTML = `
        <div class="stats-grid">
            <div class="stat-item">
                <div class="stat-value">${q1.toFixed(0)}</div>
                <div class="stat-label">Q1 (25%)</div>
            </div>
            <div class="stat-item">
                <div class="stat-value">${q3.toFixed(0)}</div>
                <div class="stat-label">Q3 (75%)</div>
            </div>
            <div class="stat-item">
                <div class="stat-value">${iqr.toFixed(0)}</div>
                <div class="stat-label">IQR</div>
            </div>
            <div class="stat-item">
                <div class="stat-value">${lowerBound.toFixed(0)}</div>
                <div class="stat-label">Lower Bound</div>
            </div>
            <div class="stat-item">
                <div class="stat-value">${upperBound.toFixed(0)}</div>
                <div class="stat-label">Upper Bound</div>
            </div>
            <div class="stat-item">
                <div class="stat-value" style="color: ${outliers.length > 0 ? '#ff4444' : '#4CAF50'}">${outliers.length}</div>
                <div class="stat-label">Outliers Found</div>
            </div>
        </div>
    `;
}

function applyOutlierStrategy() {
    const variable = document.getElementById('outlierHandleVariable').value;
    const strategy = document.getElementById('outlierStrategy').value;
    
    if (strategy === 'none') {
        workingData = JSON.parse(JSON.stringify(originalData));
    } else {
        const values = workingData.map(d => d[variable]).filter(v => v !== null);
        const sorted = values.sort((a, b) => a - b);
        
        if (strategy === 'drop') {
            const q1 = percentile(sorted, 25);
            const q3 = percentile(sorted, 75);
            const iqr = q3 - q1;
            const lowerBound = q1 - 1.5 * iqr;
            const upperBound = q3 + 1.5 * iqr;
            
            workingData = workingData.filter(d => {
                const val = d[variable];
                return val === null || (val >= lowerBound && val <= upperBound);
            });
        } else if (strategy === 'cap_percentile') {
            const p5 = percentile(sorted, 5);
            const p95 = percentile(sorted, 95);
            
            workingData = workingData.map(d => ({
                ...d,
                [variable]: d[variable] === null ? null : Math.max(p5, Math.min(p95, d[variable]))
            }));
        } else if (strategy === 'iqr') {
            const q1 = percentile(sorted, 25);
            const q3 = percentile(sorted, 75);
            const iqr = q3 - q1;
            const lowerBound = q1 - 1.5 * iqr;
            const upperBound = q3 + 1.5 * iqr;
            
            workingData = workingData.filter(d => {
                const val = d[variable];
                return val === null || (val >= lowerBound && val <= upperBound);
            });
        }
    }

    // Update cleaned data copy
    cleanedData = JSON.parse(JSON.stringify(workingData));

    updateOutlierHandleStats();
    drawOutlierComparison();
    renderDataTable('outlierBeforeDataset', originalData, true);
    renderDataTable('outlierAfterDataset', workingData, false);
}

function updateOutlierHandleStats() {
    const container = document.getElementById('outlierHandleStats');
    const variable = document.getElementById('outlierHandleVariable').value;
    
    const originalValues = originalData.map(d => d[variable]).filter(v => v !== null);
    const currentValues = workingData.map(d => d[variable]).filter(v => v !== null);
    
    const originalMean = originalValues.reduce((a, b) => a + b, 0) / originalValues.length;
    const currentMean = currentValues.reduce((a, b) => a + b, 0) / currentValues.length;
    
    const removedRows = originalData.length - workingData.length;

    container.innerHTML = `
        <div class="stats-grid">
            <div class="stat-item">
                <div class="stat-value">${originalData.length}</div>
                <div class="stat-label">Original Rows</div>
            </div>
            <div class="stat-item">
                <div class="stat-value">${workingData.length}</div>
                <div class="stat-label">Current Rows</div>
            </div>
            <div class="stat-item">
                <div class="stat-value" style="color: ${removedRows > 0 ? '#ff4444' : '#4CAF50'}">${removedRows}</div>
                <div class="stat-label">Rows Removed</div>
            </div>
            <div class="stat-item">
                <div class="stat-value">${originalMean.toFixed(0)}</div>
                <div class="stat-label">Original Mean</div>
            </div>
            <div class="stat-item">
                <div class="stat-value">${currentMean.toFixed(0)}</div>
                <div class="stat-label">Current Mean</div>
            </div>
            <div class="stat-item">
                <div class="stat-value">${((currentMean - originalMean) / originalMean * 100).toFixed(1)}%</div>
                <div class="stat-label">Mean Change</div>
            </div>
        </div>
    `;
}

function drawOutlierComparison() {
    const canvas = document.getElementById('outlierComparison');
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    const variable = document.getElementById('outlierHandleVariable').value;
    
    const originalValues = originalData.map(d => d[variable]).filter(v => v !== null).sort((a, b) => a - b);
    const currentValues = workingData.map(d => d[variable]).filter(v => v !== null).sort((a, b) => a - b);

    const padding = 60;
    const halfWidth = (width - 3 * padding) / 2;
    const plotHeight = height - 2 * padding;

    // Title
    ctx.fillStyle = '#333';
    ctx.font = 'bold 16px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Before vs After Distribution', width / 2, 30);

    // Draw original histogram
    drawHistogram(ctx, originalValues, padding, padding + 30, halfWidth, plotHeight, 'Before', '#ff9800');
    
    // Draw current histogram
    drawHistogram(ctx, currentValues, 2 * padding + halfWidth, padding + 30, halfWidth, plotHeight, 'After', '#667eea');
}

function drawHistogram(ctx, values, x, y, width, height, label, color) {
    const bins = 10;
    const min = Math.min(...values);
    const max = Math.max(...values);
    const binWidth = (max - min) / bins;
    
    const histogram = new Array(bins).fill(0);
    values.forEach(val => {
        const binIndex = Math.min(Math.floor((val - min) / binWidth), bins - 1);
        histogram[binIndex]++;
    });

    const maxCount = Math.max(...histogram);
    const barWidth = width / bins;

    // Draw bars
    histogram.forEach((count, i) => {
        const barHeight = (count / maxCount) * height;
        const barX = x + i * barWidth;
        const barY = y + height - barHeight;

        ctx.fillStyle = color;
        ctx.fillRect(barX, barY, barWidth - 2, barHeight);
        
        ctx.strokeStyle = color;
        ctx.lineWidth = 1;
        ctx.strokeRect(barX, barY, barWidth - 2, barHeight);
    });

    // Draw axes
    ctx.strokeStyle = '#666';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y + height);
    ctx.lineTo(x + width, y + height);
    ctx.stroke();

    // Label
    ctx.fillStyle = '#333';
    ctx.font = 'bold 14px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(label, x + width / 2, y - 10);

    // Stats
    const mean = values.reduce((a, b) => a + b, 0) / values.length;
    ctx.font = '12px Arial';
    ctx.fillStyle = '#666';
    ctx.fillText(`Count: ${values.length}`, x + width / 2, y + height + 20);
    ctx.fillText(`Mean: ${mean.toFixed(0)}`, x + width / 2, y + height + 35);
}

function calculateComparisonStats() {
    const originalStats = document.getElementById('originalStats');
    const cleanedStats = document.getElementById('cleanedStats');

    const origMissing = originalData.filter(d => d.hours === null).length;
    const currMissing = cleanedData.filter(d => d.hours === null).length;
    
    // Calculate outliers
    const origSalaries = originalData.map(d => d.salary).filter(s => s !== null);
    const cleanedSalaries = cleanedData.map(d => d.salary).filter(s => s !== null);
    
    const origQ1 = percentile(origSalaries, 25);
    const origQ3 = percentile(origSalaries, 75);
    const origIQR = origQ3 - origQ1;
    const origOutliers = origSalaries.filter(s => s < origQ1 - 1.5 * origIQR || s > origQ3 + 1.5 * origIQR).length;

    const cleanedQ1 = percentile(cleanedSalaries, 25);
    const cleanedQ3 = percentile(cleanedSalaries, 75);
    const cleanedIQR = cleanedQ3 - cleanedQ1;
    const cleanedOutliers = cleanedSalaries.filter(s => s < cleanedQ1 - 1.5 * cleanedIQR || s > cleanedQ3 + 1.5 * cleanedIQR).length;

    originalStats.innerHTML = `
        <div class="stats-box">
            <div class="stats-grid">
                <div class="stat-item">
                    <div class="stat-value">${originalData.length}</div>
                    <div class="stat-label">Total Records</div>
                </div>
                <div class="stat-item">
                    <div class="stat-value" style="color: #ff4444">${origMissing}</div>
                    <div class="stat-label">Missing Values</div>
                </div>
                <div class="stat-item">
                    <div class="stat-value" style="color: #ff9800">${origOutliers}</div>
                    <div class="stat-label">Outliers (Salary)</div>
                </div>
            </div>
        </div>
    `;

    cleanedStats.innerHTML = `
        <div class="stats-box">
            <div class="stats-grid">
                <div class="stat-item">
                    <div class="stat-value">${cleanedData.length}</div>
                    <div class="stat-label">Total Records</div>
                </div>
                <div class="stat-item">
                    <div class="stat-value" style="color: ${currMissing === 0 ? '#4CAF50' : '#ff4444'}">${currMissing}</div>
                    <div class="stat-label">Missing Values</div>
                </div>
                <div class="stat-item">
                    <div class="stat-value" style="color: ${cleanedOutliers === 0 ? '#4CAF50' : '#ff9800'}">${cleanedOutliers}</div>
                    <div class="stat-label">Outliers (Salary)</div>
                </div>
            </div>
        </div>
    `;
}

function drawComparisonChart() {
    const canvas = document.getElementById('comparisonChart');
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    const originalSalaries = originalData.map(d => d.salary).filter(s => s !== null).sort((a, b) => a - b);
    const cleanedSalaries = cleanedData.map(d => d.salary).filter(s => s !== null).sort((a, b) => a - b);

    const padding = 60;
    const halfWidth = (width - 3 * padding) / 2;
    const plotHeight = height - 2 * padding;

    // Title
    ctx.fillStyle = '#333';
    ctx.font = 'bold 18px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Salary Distribution Comparison', width / 2, 30);

    drawHistogram(ctx, originalSalaries, padding, padding + 30, halfWidth, plotHeight, 'Original Data', '#ff9800');
    drawHistogram(ctx, cleanedSalaries, 2 * padding + halfWidth, padding + 30, halfWidth, plotHeight, 'Cleaned Data', '#4CAF50');
}

function percentile(arr, p) {
    const sorted = arr.slice().sort((a, b) => a - b);
    const index = (p / 100) * (sorted.length - 1);
    const lower = Math.floor(index);
    const upper = Math.ceil(index);
    const weight = index % 1;
    
    if (lower === upper) {
        return sorted[lower];
    }
    
    return sorted[lower] * (1 - weight) + sorted[upper] * weight;
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    activateTabs();
    setupIntroSection();
    setupMissingDetectSection();
    setupMissingHandleSection();
    setupOutlierDetectSection();
    setupOutlierHandleSection();
    setupComparisonSection();
});
