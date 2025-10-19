const employeeData = [
            { EmployeeID: 101, Name: 'Alice Johnson', Department: 'Data Science', JobTitle: 'Senior Data Scientist', City: 'Seattle', HireDate: '2019-03-15', Salary: 132000, BonusEligible: true, PerformanceScore: 4.6, Projects: 5, HoursPerWeek: 40, Remote: true, SickDays: 2 },
            { EmployeeID: 102, Name: 'Brian Thompson', Department: 'Data Science', JobTitle: 'ML Engineer', City: 'Austin', HireDate: '2020-07-22', Salary: 118000, BonusEligible: true, PerformanceScore: 4.3, Projects: 4, HoursPerWeek: 42, Remote: false, SickDays: 1 },
            { EmployeeID: 103, Name: 'Carmen Diaz', Department: 'Marketing', JobTitle: 'Growth Analyst', City: 'Seattle', HireDate: '2018-11-04', Salary: 92000, BonusEligible: false, PerformanceScore: 4.1, Projects: 6, HoursPerWeek: 45, Remote: true, SickDays: 4 },
            { EmployeeID: 104, Name: 'Daniel Kim', Department: 'Finance', JobTitle: 'Financial Analyst', City: 'Chicago', HireDate: '2021-01-19', Salary: 84000, BonusEligible: true, PerformanceScore: 4.4, Projects: 3, HoursPerWeek: 38, Remote: false, SickDays: 0 },
            { EmployeeID: 105, Name: 'Emily Zhang', Department: 'Product', JobTitle: 'Product Manager', City: 'San Francisco', HireDate: '2017-05-28', Salary: 146000, BonusEligible: true, PerformanceScore: 4.8, Projects: 5, HoursPerWeek: 43, Remote: false, SickDays: 3 },
            { EmployeeID: 106, Name: 'Farah Ahmed', Department: 'Marketing', JobTitle: 'Content Strategist', City: 'Austin', HireDate: '2022-03-11', Salary: 76000, BonusEligible: false, PerformanceScore: 3.9, Projects: 7, HoursPerWeek: 37, Remote: true, SickDays: 2 },
            { EmployeeID: 107, Name: 'George Patel', Department: 'Finance', JobTitle: 'FP&A Lead', City: 'Chicago', HireDate: '2016-09-10', Salary: 128000, BonusEligible: true, PerformanceScore: 4.5, Projects: 4, HoursPerWeek: 41, Remote: false, SickDays: 1 },
            { EmployeeID: 108, Name: 'Harper Lee', Department: 'Product', JobTitle: 'UX Researcher', City: 'Seattle', HireDate: '2020-02-14', Salary: 99000, BonusEligible: true, PerformanceScore: 4.2, Projects: 6, HoursPerWeek: 39, Remote: true, SickDays: 2 },
            { EmployeeID: 109, Name: 'Ivan Petrov', Department: 'Engineering', JobTitle: 'Backend Engineer', City: 'Austin', HireDate: '2019-08-05', Salary: 122000, BonusEligible: true, PerformanceScore: 4.4, Projects: 5, HoursPerWeek: 44, Remote: false, SickDays: 3 },
            { EmployeeID: 110, Name: 'Jasmin Müller', Department: 'Engineering', JobTitle: 'Data Engineer', City: 'San Francisco', HireDate: '2021-10-01', Salary: 138000, BonusEligible: true, PerformanceScore: 4.5, Projects: 4, HoursPerWeek: 41, Remote: true, SickDays: 1 }
        ];

        const departmentBudget = [
            { Department: 'Data Science', Budget: 950000, HeadcountPlan: 12 },
            { Department: 'Marketing', Budget: 620000, HeadcountPlan: 9 },
            { Department: 'Engineering', Budget: 1100000, HeadcountPlan: 14 },
            { Department: 'Finance', Budget: 540000, HeadcountPlan: 6 },
            { Department: 'Product', Budget: 870000, HeadcountPlan: 8 },
            { Department: 'Customer Success', Budget: 450000, HeadcountPlan: 7 }
        ];

        const salesData = [
            { Quarter: '2023-Q1', Region: 'North America', Product: 'Analytics', Revenue: 320000, NewCustomers: 35, UpsellRate: 0.18 },
            { Quarter: '2023-Q1', Region: 'EMEA', Product: 'Analytics', Revenue: 210000, NewCustomers: 29, UpsellRate: 0.14 },
            { Quarter: '2023-Q2', Region: 'North America', Product: 'Analytics', Revenue: 342000, NewCustomers: 38, UpsellRate: 0.19 },
            { Quarter: '2023-Q2', Region: 'EMEA', Product: 'Analytics', Revenue: 226000, NewCustomers: 31, UpsellRate: 0.16 },
            { Quarter: '2023-Q3', Region: 'APAC', Product: 'Analytics', Revenue: 184000, NewCustomers: 25, UpsellRate: 0.12 },
            { Quarter: '2023-Q3', Region: 'North America', Product: 'AI Assistant', Revenue: 410000, NewCustomers: 41, UpsellRate: 0.21 },
            { Quarter: '2023-Q4', Region: 'EMEA', Product: 'AI Assistant', Revenue: 265000, NewCustomers: 34, UpsellRate: 0.2 }
        ];

        const qualityData = [
            { TicketID: 'QA-001', Channel: 'Email', CSAT: 4.5, ResolutionHours: 6, Escalated: false },
            { TicketID: 'QA-002', Channel: 'Chat', CSAT: null, ResolutionHours: 3, Escalated: false },
            { TicketID: 'QA-003', Channel: 'Phone', CSAT: 3.2, ResolutionHours: null, Escalated: true },
            { TicketID: 'QA-004', Channel: 'Email', CSAT: 4.8, ResolutionHours: 2, Escalated: false },
            { TicketID: 'QA-005', Channel: 'Chat', CSAT: null, ResolutionHours: 5, Escalated: false },
            { TicketID: 'QA-006', Channel: 'Phone', CSAT: 3.8, ResolutionHours: 8, Escalated: true }
        ];

        const signupSeries = [
            { Date: '2023-01-31', Signups: 120, Activations: 85 },
            { Date: '2023-02-28', Signups: 138, Activations: 94 },
            { Date: '2023-03-31', Signups: 150, Activations: 105 },
            { Date: '2023-04-30', Signups: 162, Activations: 118 },
            { Date: '2023-05-31', Signups: 174, Activations: 126 },
            { Date: '2023-06-30', Signups: 160, Activations: 119 },
            { Date: '2023-07-31', Signups: 182, Activations: 134 },
            { Date: '2023-08-31', Signups: 194, Activations: 142 },
            { Date: '2023-09-30', Signups: 188, Activations: 139 },
            { Date: '2023-10-31', Signups: 210, Activations: 155 },
            { Date: '2023-11-30', Signups: 224, Activations: 166 },
            { Date: '2023-12-31', Signups: 238, Activations: 178 }
        ];

        function activateTabs() {
            const tabs = document.querySelectorAll('.nav-tab');
            tabs.forEach(tab => {
                tab.addEventListener('click', () => {
                    document.querySelector('.nav-tab.active').classList.remove('active');
                    tab.classList.add('active');

                    document.querySelector('.tab-content.active').classList.remove('active');
                    document.getElementById(tab.dataset.target).classList.add('active');
                });
            });
        }

        function renderTable(data, columns) {
            if (!data || data.length === 0) {
                return '<em>No rows</em>';
            }
            const fields = columns || Object.keys(data[0]);
            const header = '<tr>' + fields.map(col => `<th>${col}</th>`).join('') + '</tr>';
            const rows = data.map(row => {
                const cells = fields.map(col => {
                    const value = row[col];
                    if (value === null || value === undefined) return '<td style="color:#a00;">NaN</td>';
                    if (typeof value === 'number') {
                        return `<td>${Number.isInteger(value) ? value : value.toFixed(2)}</td>`;
                    }
                    if (typeof value === 'boolean') {
                        return `<td>${value}</td>`;
                    }
                    return `<td>${value}</td>`;
                }).join('');
                return `<tr>${cells}</tr>`;
            }).join('');
            return `<table>${header}${rows}</table>`;
        }

        function formatNumber(value, digits = 1) {
            if (value === null || value === undefined || Number.isNaN(value)) {
                return 'N/A';
            }
            const numericValue = Number(value);
            const absValue = Math.abs(numericValue);
            const fractionDigits = absValue >= 1000 ? 0 : digits;
            return numericValue.toLocaleString('en-US', { maximumFractionDigits: fractionDigits });
        }

        function formatCode(code) {
            return code.trim();
        }

        function describeColumn(data, column) {
            const values = data.map(row => row[column]).filter(val => typeof val === 'number' && !isNaN(val));
            const count = values.length;
            if (!count) {
                return { count: 0 };
            }
            const mean = values.reduce((acc, val) => acc + val, 0) / count;
            const sorted = [...values].sort((a, b) => a - b);
            const median = count % 2 === 1 ? sorted[(count - 1) / 2] : (sorted[count / 2 - 1] + sorted[count / 2]) / 2;
            const min = sorted[0];
            const max = sorted[sorted.length - 1];
            const variance = values.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / count;
            const std = Math.sqrt(variance);
            const q1 = sorted[Math.floor((count - 1) * 0.25)];
            const q3 = sorted[Math.floor((count - 1) * 0.75)];
            return { count, mean, std, min, q1, median, q3, max };
        }

        function describeDataFrame(data) {
            const numericColumns = Object.keys(data[0]).filter(col => typeof data[0][col] === 'number');
            const summary = numericColumns.map(col => {
                const stats = describeColumn(data, col);
                return {
                    Column: col,
                    Count: stats.count,
                    Mean: stats.count ? stats.mean.toFixed(2) : 'NaN',
                    Std: stats.count ? stats.std.toFixed(2) : 'NaN',
                    Min: stats.count ? stats.min.toFixed(2) : 'NaN',
                    '25%': stats.count ? stats.q1.toFixed(2) : 'NaN',
                    '50%': stats.count ? stats.median.toFixed(2) : 'NaN',
                    '75%': stats.count ? stats.q3.toFixed(2) : 'NaN',
                    Max: stats.count ? stats.max.toFixed(2) : 'NaN'
                };
            });
            return summary;
        }

        function infoDataFrame(data) {
            const columns = Object.keys(data[0]);
            const lines = [];
            lines.push("<class 'pandas.core.frame.DataFrame'>");
            lines.push(`RangeIndex: ${data.length} entries, 0 to ${data.length - 1}`);
            lines.push('Data columns (total ' + columns.length + ' columns):');
            lines.push(' #   Column             Non-Null Count  Dtype');
            lines.push('---  ------             --------------  -----');
            columns.forEach((col, idx) => {
                const nonNull = data.filter(row => row[col] !== null && row[col] !== undefined).length;
                let dtype = 'object';
                const sample = data.find(row => row[col] !== null && row[col] !== undefined);
                if (sample) {
                    if (typeof sample[col] === 'number') dtype = Number.isInteger(sample[col]) ? 'int64' : 'float64';
                    else if (typeof sample[col] === 'boolean') dtype = 'bool';
                    else if (!isNaN(Date.parse(sample[col]))) dtype = 'datetime64[ns]';
                }
                lines.push(`${String(idx).padStart(3, ' ')}  ${col.padEnd(18, ' ')}  ${String(nonNull).padStart(12, ' ')} non-null  ${dtype}`);
            });
            lines.push(`dtypes: int64(${columns.filter(col => typeof data[0][col] === 'number').length}), bool(${columns.filter(col => typeof data[0][col] === 'boolean').length}), object(${columns.filter(col => typeof data[0][col] === 'string').length})`);
            lines.push(`memory usage: ~${(columns.length * data.length * 8 / 1024).toFixed(1)} KB`);
            return lines.join('\\n');
        }

        function head(data, n = 5) {
            return data.slice(0, n);
        }

        function tail(data, n = 5) {
            return data.slice(-n);
        }

        function valueCounts(data, column) {
            const counts = {};
            data.forEach(row => {
                const key = row[column];
                counts[key] = (counts[key] || 0) + 1;
            });
            return Object.entries(counts).map(([value, count]) => ({ Value: value, Count: count })).sort((a, b) => b.Count - a.Count);
        }

        function correlationMatrix(data, columns) {
            const matrix = [];
            columns.forEach(rowCol => {
                const row = {};
                columns.forEach(col => {
                    row[col] = correlationCoefficient(data, rowCol, col);
                });
                row.Column = rowCol;
                matrix.push(row);
            });
            return matrix;
        }

        function correlationCoefficient(data, colX, colY) {
            const valuesX = data.map(row => row[colX]);
            const valuesY = data.map(row => row[colY]);
            const meanX = valuesX.reduce((acc, val) => acc + val, 0) / valuesX.length;
            const meanY = valuesY.reduce((acc, val) => acc + val, 0) / valuesY.length;
            let numerator = 0;
            let denomX = 0;
            let denomY = 0;
            for (let i = 0; i < valuesX.length; i++) {
                const dx = valuesX[i] - meanX;
                const dy = valuesY[i] - meanY;
                numerator += dx * dy;
                denomX += dx * dx;
                denomY += dy * dy;
            }
            const denominator = Math.sqrt(denomX * denomY);
            if (denominator === 0) return 0;
            return +(numerator / denominator).toFixed(3);
        }

        function generateCreationSection() {
            const patternSelect = document.getElementById('creationPattern');
            const codeBlock = document.getElementById('creationCode');
            const outputBlock = document.getElementById('creationOutput');
            const detailsBlock = document.getElementById('creationDetails');

            function updateCreation() {
                let code = '';
                let tableHtml = '';
                let details = '';
                if (patternSelect.value === 'dict') {
                    code = `
import pandas as pd

employee_df = pd.DataFrame({
    'EmployeeID': [101, 102, 103],
    'Name': ['Alice Johnson', 'Brian Thompson', 'Carmen Diaz'],
    'Department': ['Data Science', 'Data Science', 'Marketing'],
    'Salary': [132000, 118000, 92000]
})
`;
                    tableHtml = renderTable(employeeData.slice(0, 3), ['EmployeeID', 'Name', 'Department', 'Salary']);
                    details = `Shape: (3, 4)\\nColumns: ${['EmployeeID', 'Name', 'Department', 'Salary'].join(', ')}\\nIndex: RangeIndex`;
                } else if (patternSelect.value === 'records') {
                    code = `
records = [
    {'Department': 'Product', 'Headcount': 8, 'VP': 'Sasha'},
    {'Department': 'Engineering', 'Headcount': 14, 'VP': 'Miguel'},
    {'Department': 'Marketing', 'Headcount': 9, 'VP': 'Lena'}
]

dept_df = pd.DataFrame.from_records(records)
`;
                    tableHtml = renderTable(departmentBudget.slice(0, 3), ['Department', 'HeadcountPlan', 'Budget']);
                    details = `Shape: (3, 3)\\nIndex: RangeIndex\\nDtypes: object, int64`;
                } else if (patternSelect.value === 'csv') {
                    code = `
from io import StringIO

csv_payload = StringIO(\"\"\"Quarter,Region,Revenue,NewCustomers
2023-Q1,North America,320000,35
2023-Q1,EMEA,210000,29
2023-Q2,North America,342000,38
\"\"\")

sales_df = pd.read_csv(csv_payload)
`;
                    tableHtml = renderTable(salesData.slice(0, 4), ['Quarter', 'Region', 'Revenue', 'NewCustomers']);
                    details = `Shape: (4, 4)\\nColumns: Quarter, Region, Revenue, NewCustomers\\nDtypes: object, int64`;
                } else {
                    code = `
excel_df = (
    pd.read_excel(
        'workforce_planning.xlsx',
        sheet_name='Forecast',
        usecols='A:G',
        skiprows=1,
        dtype={'Dept': 'category'}
    )
)
`;
                    tableHtml = renderTable(employeeData.slice(0, 5), ['EmployeeID', 'Name', 'Department', 'HireDate', 'Salary']);
                    details = `Example parameters:\\n- usecols='A:G' to limit columns\\n- skiprows=1 to skip headers\\n- dtype={'Dept': 'category'} to optimize memory`;
                }
                codeBlock.textContent = formatCode(code);
                outputBlock.innerHTML = tableHtml;
                detailsBlock.textContent = details;
            }

            patternSelect.addEventListener('change', updateCreation);
            updateCreation();
        }

        function generateInspectionSection() {
            const actionSelect = document.getElementById('inspectAction');
            const codeBlock = document.getElementById('inspectCode');
            const tableBlock = document.getElementById('inspectTable');
            const chartCanvas = document.getElementById('inspectChart');
            const chartCtx = chartCanvas ? chartCanvas.getContext('2d') : null;

            function updateInspection() {
                const action = actionSelect.value;
                let code = '';
                let output = '';
                let showChart = false;
                let chartData = null;

                if (action === 'head') {
                    code = 'employee_df.head(5)';
                    output = renderTable(head(employeeData, 5));
                } else if (action === 'tail') {
                    code = 'employee_df.tail(5)';
                    output = renderTable(tail(employeeData, 5));
                } else if (action === 'info') {
                    code = 'employee_df.info()';
                    output = infoDataFrame(employeeData);
                } else if (action === 'describe') {
                    code = "employee_df.describe(include='all')";
                    const summary = describeDataFrame(employeeData);
                    output = renderTable(summary);
                } else if (action === 'value_counts') {
                    code = "employee_df['Department'].value_counts()";
                    const vcData = valueCounts(employeeData, 'Department');
                    output = renderTable(vcData);
                    showChart = true;
                    chartData = vcData;
                } else if (action === 'corr') {
                    code = "employee_df[['Salary', 'PerformanceScore', 'Projects']].corr()";
                    const corr = correlationMatrix(employeeData, ['Salary', 'PerformanceScore', 'Projects']);
                    output = renderTable(corr, ['Column', 'Salary', 'PerformanceScore', 'Projects']);
                }

                codeBlock.textContent = code;
                tableBlock.innerHTML = output;
                
                // Show/hide chart
                if (chartCanvas) {
                    chartCanvas.style.display = showChart ? 'block' : 'none';
                    
                    if (showChart && chartData && chartCtx) {
                        chartCtx.clearRect(0, 0, chartCanvas.width, chartCanvas.height);
                        const padding = 50;
                        const chartHeight = chartCanvas.height - padding * 2;
                        const chartWidth = chartCanvas.width - padding * 2;
                        const values = chartData.map(d => d.Count);
                        const labels = chartData.map(d => d.Department);
                        const maxValue = Math.max(...values);
                        const barWidth = chartWidth / values.length * 0.7;
                        const barGap = chartWidth / values.length * 0.3;
                        
                        // Title
                        chartCtx.fillStyle = '#0A3D62';
                        chartCtx.font = 'bold 13px Segoe UI';
                        chartCtx.textAlign = 'center';
                        chartCtx.fillText('Department Distribution', chartCanvas.width / 2, 20);
                        
                        // Draw bars
                        values.forEach((value, idx) => {
                            const barHeight = (value / maxValue) * chartHeight;
                            const x = padding + idx * (barWidth + barGap) + barGap / 2;
                            const y = chartCanvas.height - padding - barHeight;
                            
                            const gradient = chartCtx.createLinearGradient(x, y, x, y + barHeight);
                            gradient.addColorStop(0, '#1B9CFC');
                            gradient.addColorStop(1, '#82C4FA');
                            chartCtx.fillStyle = gradient;
                            chartCtx.fillRect(x, y, barWidth, barHeight);
                            
                            // Label
                            chartCtx.fillStyle = '#0A3D62';
                            chartCtx.font = '10px Segoe UI';
                            chartCtx.textAlign = 'center';
                            chartCtx.fillText(labels[idx], x + barWidth / 2, chartCanvas.height - padding + 15);
                            
                            // Value
                            chartCtx.font = 'bold 10px Segoe UI';
                            chartCtx.fillText(value, x + barWidth / 2, y - 5);
                        });
                        
                        // Axes
                        chartCtx.strokeStyle = '#0A3D62';
                        chartCtx.lineWidth = 2;
                        chartCtx.beginPath();
                        chartCtx.moveTo(padding, padding);
                        chartCtx.lineTo(padding, chartCanvas.height - padding);
                        chartCtx.lineTo(chartCanvas.width - padding, chartCanvas.height - padding);
                        chartCtx.stroke();
                    }
                }
            }

            actionSelect.addEventListener('change', updateInspection);
            updateInspection();
        }

        function setupSelectionSection() {
            const modeSelect = document.getElementById('selectionMode');
            const locControls = document.getElementById('locControls');
            const ilocControls = document.getElementById('ilocControls');
            const queryControls = document.getElementById('queryControls');
            const runButton = document.getElementById('runSelection');
            const codeBlock = document.getElementById('selectionCode');
            const resultBlock = document.getElementById('selectionTable');
            const summaryBlock = document.getElementById('selectionSummary');
            const checkboxes = document.getElementById('columnCheckboxes');
            const columns = Object.keys(employeeData[0]);

            columns.forEach(col => {
                const label = document.createElement('label');
                label.style.display = 'flex';
                label.style.alignItems = 'center';
                label.innerHTML = `<input type="checkbox" value="${col}" checked>${col}`;
                checkboxes.appendChild(label);
            });

            function toggleControls() {
                locControls.style.display = modeSelect.value === 'loc' ? 'block' : 'none';
                ilocControls.style.display = modeSelect.value === 'iloc' ? 'block' : 'none';
                queryControls.style.display = modeSelect.value === 'query' ? 'block' : 'none';
            }

            function runSelection() {
                const mode = modeSelect.value;
                let output = [];
                let code = '';
                if (mode === 'loc') {
                    const rows = document.getElementById('locRows').value
                        .split(',')
                        .map(id => parseInt(id.trim(), 10))
                        .filter(id => !isNaN(id));
                    const selectedColumns = Array.from(checkboxes.querySelectorAll('input[type="checkbox"]:checked')).map(cb => cb.value);
                    output = employeeData.filter(row => rows.length ? rows.includes(row.EmployeeID) : true)
                        .map(row => {
                            const subset = {};
                            selectedColumns.forEach(col => subset[col] = row[col]);
                            return subset;
                        });
                    const rowSlice = rows.length ? rows.join(', ') : ':';
                    const colSlice = selectedColumns.length ? `[${selectedColumns.map(c => `'${c}'`).join(', ')}]` : ':';
                    code = `employee_df.loc[${rowSlice === ':' ? ':' : '[' + rowSlice + ']'}, ${colSlice === ':' ? ':' : colSlice}]`;
                } else if (mode === 'iloc') {
                    const start = parseInt(document.getElementById('ilocStart').value, 10) || 0;
                    const stop = parseInt(document.getElementById('ilocStop').value, 10) || employeeData.length;
                    const colIndices = document.getElementById('ilocColumns').value
                        .split(',')
                        .map(idx => parseInt(idx.trim(), 10))
                        .filter(idx => !isNaN(idx));
                    const subset = employeeData.slice(start, stop);
                    if (colIndices.length) {
                        output = subset.map(row => {
                            const selected = {};
                            colIndices.forEach(idx => {
                                const colName = columns[idx];
                                selected[colName] = row[colName];
                            });
                            return selected;
                        });
                    } else {
                        output = subset;
                    }
                    const colSlice = colIndices.length ? `[${colIndices.join(', ')}]` : ':';
                    code = `employee_df.iloc[${start}:${stop}, ${colSlice}]`;
                } else {
                    const expression = document.getElementById('queryExpression').value || 'Salary > 120000';
                    code = `employee_df.query("${expression}")`;
                    try {
                        const filtered = employeeData.filter(row => evaluateQuery(row, expression));
                        output = filtered;
                    } catch (error) {
                        output = [];
                    }
                }
                codeBlock.textContent = code;
                resultBlock.innerHTML = output.length ? renderTable(output) : '<em>No rows matched</em>';
                
                // Update summary
                if (summaryBlock) {
                    const totalRows = employeeData.length;
                    const selectedRows = output.length;
                    const selectedCols = output.length > 0 ? Object.keys(output[0]).length : 0;
                    const percentage = ((selectedRows / totalRows) * 100).toFixed(1);
                    summaryBlock.innerHTML = `📊 Selected ${selectedRows} of ${totalRows} rows (${percentage}%) × ${selectedCols} columns`;
                }
            }

            function evaluateQuery(row, expression) {
                const safeExpr = expression
                    .replace(/and/g, '&&')
                    .replace(/or/g, '||')
                    .replace(/==/g, '===');
                const context = { ...row };
                const func = new Function(...Object.keys(context), `return ${safeExpr};`);
                return func(...Object.values(context));
            }

            modeSelect.addEventListener('change', () => {
                toggleControls();
                runSelection();
            });
            runButton.addEventListener('click', runSelection);
            toggleControls();
            runSelection();
        }

        function setupAggregationSection() {
            const numericColumns = Object.keys(employeeData[0]).filter(col => typeof employeeData[0][col] === 'number');
            const summarySelect = document.getElementById('summaryColumn');
            numericColumns.forEach(col => {
                const option = document.createElement('option');
                option.value = col;
                option.textContent = col;
                summarySelect.appendChild(option);
            });

            const summaryCode = document.getElementById('summaryCode');
            const summaryOutput = document.getElementById('summaryOutput');
            const groupCode = document.getElementById('groupCode');
            const groupOutput = document.getElementById('groupOutput');
            const pivotCode = document.getElementById('pivotCode');
            const pivotOutput = document.getElementById('pivotOutput');
            const groupByCanvas = document.getElementById('groupByChart');
            const groupByCtx = groupByCanvas ? groupByCanvas.getContext('2d') : null;

            function updateSummary() {
                const col = summarySelect.value;
                const stats = describeColumn(employeeData, col);
                summaryCode.textContent = `employee_df['${col}'].agg(['count', 'mean', 'std', 'min', 'median', 'max'])`;
                summaryOutput.innerHTML = renderTable([{
                    Metric: 'count',
                    Value: stats.count
                }, {
                    Metric: 'mean',
                    Value: stats.count ? stats.mean.toFixed(2) : 'NaN'
                }, {
                    Metric: 'std',
                    Value: stats.count ? stats.std.toFixed(2) : 'NaN'
                }, {
                    Metric: 'min',
                    Value: stats.count ? stats.min.toFixed(2) : 'NaN'
                }, {
                    Metric: 'median',
                    Value: stats.count ? stats.median.toFixed(2) : 'NaN'
                }, {
                    Metric: 'max',
                    Value: stats.count ? stats.max.toFixed(2) : 'NaN'
                }], ['Metric', 'Value']);
            }

            function updateGroup() {
                const groupCol = document.getElementById('groupByColumn').value;
                const metric = document.getElementById('groupMetric').value;
                const agg = document.getElementById('groupAgg').value;
                groupCode.textContent = `employee_df.groupby('${groupCol}')['${metric}'].${agg}()`;
                const grouped = {};
                employeeData.forEach(row => {
                    const key = row[groupCol];
                    if (!grouped[key]) grouped[key] = [];
                    grouped[key].push(row[metric]);
                });
                const rows = Object.entries(grouped).map(([key, values]) => {
                    let value = 0;
                    if (agg === 'mean') {
                        value = values.reduce((acc, val) => acc + val, 0) / values.length;
                    } else if (agg === 'sum') {
                        value = values.reduce((acc, val) => acc + val, 0);
                    } else if (agg === 'count') {
                        value = values.length;
                    } else if (agg === 'median') {
                        const sorted = [...values].sort((a, b) => a - b);
                        const mid = Math.floor(sorted.length / 2);
                        value = sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
                    }
                    return { [groupCol]: key, [`${agg}_${metric}`]: typeof value === 'number' ? +value.toFixed(2) : value };
                });
                groupOutput.innerHTML = renderTable(rows);
                
                // Draw bar chart
                if (groupByCtx && groupByCanvas) {
                    groupByCtx.clearRect(0, 0, groupByCanvas.width, groupByCanvas.height);
                    const padding = 50;
                    const chartHeight = groupByCanvas.height - padding * 2;
                    const chartWidth = groupByCanvas.width - padding * 2;
                    const values = rows.map(r => r[`${agg}_${metric}`]);
                    const labels = rows.map(r => r[groupCol]);
                    const maxValue = Math.max(...values);
                    const barWidth = chartWidth / values.length * 0.7;
                    const barGap = chartWidth / values.length * 0.3;
                    
                    // Title
                    groupByCtx.fillStyle = '#0A3D62';
                    groupByCtx.font = 'bold 13px Segoe UI';
                    groupByCtx.textAlign = 'center';
                    groupByCtx.fillText(`${agg.toUpperCase()} of ${metric} by ${groupCol}`, groupByCanvas.width / 2, 20);
                    
                    // Draw bars
                    values.forEach((value, idx) => {
                        const barHeight = (value / maxValue) * chartHeight;
                        const x = padding + idx * (barWidth + barGap) + barGap / 2;
                        const y = groupByCanvas.height - padding - barHeight;
                        
                        const gradient = groupByCtx.createLinearGradient(x, y, x, y + barHeight);
                        gradient.addColorStop(0, '#1B9CFC');
                        gradient.addColorStop(1, '#82C4FA');
                        groupByCtx.fillStyle = gradient;
                        groupByCtx.fillRect(x, y, barWidth, barHeight);
                        
                        // Label
                        groupByCtx.fillStyle = '#0A3D62';
                        groupByCtx.font = '10px Segoe UI';
                        groupByCtx.textAlign = 'center';
                        groupByCtx.fillText(labels[idx], x + barWidth / 2, groupByCanvas.height - padding + 15);
                        
                        // Value
                        groupByCtx.font = 'bold 10px Segoe UI';
                        groupByCtx.fillText(formatNumber(value, value >= 1000 ? 0 : 1), x + barWidth / 2, y - 5);
                    });
                    
                    // Y-axis
                    groupByCtx.strokeStyle = '#0A3D62';
                    groupByCtx.lineWidth = 2;
                    groupByCtx.beginPath();
                    groupByCtx.moveTo(padding, padding);
                    groupByCtx.lineTo(padding, groupByCanvas.height - padding);
                    groupByCtx.lineTo(groupByCanvas.width - padding, groupByCanvas.height - padding);
                    groupByCtx.stroke();
                }
            }

            function updatePivot() {
                const index = document.getElementById('pivotIndex').value;
                const columns = document.getElementById('pivotColumns').value;
                const values = document.getElementById('pivotValues').value;
                pivotCode.textContent = `employee_df.pivot_table(index='${index}', columns='${columns}', values='${values}', aggfunc='mean')`;
                const pivotMap = {};
                const colValues = new Set();
                employeeData.forEach(row => {
                    const idxValue = row[index];
                    const colValue = row[columns];
                    const val = row[values];
                    colValues.add(colValue);
                    if (!pivotMap[idxValue]) {
                        pivotMap[idxValue] = {};
                    }
                    if (!pivotMap[idxValue][colValue]) {
                        pivotMap[idxValue][colValue] = [];
                    }
                    pivotMap[idxValue][colValue].push(val);
                });
                const columnList = Array.from(colValues);
                const rows = Object.entries(pivotMap).map(([idx, valueMap]) => {
                    const row = { [index]: idx };
                    columnList.forEach(col => {
                        const arr = valueMap[col];
                        if (!arr) {
                            row[col] = null;
                        } else {
                            const avg = arr.reduce((acc, val) => acc + val, 0) / arr.length;
                            row[col] = +avg.toFixed(2);
                        }
                    });
                    return row;
                });
                pivotOutput.innerHTML = renderTable(rows, [index, ...columnList]);
            }

            summarySelect.addEventListener('change', updateSummary);
            document.getElementById('groupByColumn').addEventListener('change', updateGroup);
            document.getElementById('groupMetric').addEventListener('change', updateGroup);
            document.getElementById('groupAgg').addEventListener('change', updateGroup);
            document.getElementById('pivotIndex').addEventListener('change', updatePivot);
            document.getElementById('pivotColumns').addEventListener('change', updatePivot);
            document.getElementById('pivotValues').addEventListener('change', updatePivot);

            updateSummary();
            updateGroup();
            updatePivot();
        }

        function setupReshapingSection() {
            const mergeSelect = document.getElementById('mergeHow');
            const mergeCode = document.getElementById('mergeCode');
            const mergeOutput = document.getElementById('mergeOutput');
            const reshapeSelect = document.getElementById('reshapeMode');
            const reshapeCode = document.getElementById('reshapeCode');
            const reshapeOutput = document.getElementById('reshapeOutput');
            const missingSelect = document.getElementById('missingMethod');
            const missingCode = document.getElementById('missingCode');
            const missingOutput = document.getElementById('missingOutput');

            function updateMerge() {
                const how = mergeSelect.value;
                mergeCode.textContent = `employee_df.merge(dept_budget_df, on='Department', how='${how}')`;
                const mergedMap = {};
                employeeData.forEach(row => {
                    if (!mergedMap[row.Department]) mergedMap[row.Department] = [];
                    mergedMap[row.Department].push(row);
                });
                const rows = [];
                if (how === 'inner' || how === 'left') {
                    employeeData.forEach(emp => {
                        const dept = departmentBudget.find(d => d.Department === emp.Department);
                        if (dept) {
                            rows.push({ ...emp, Budget: dept.Budget, HeadcountPlan: dept.HeadcountPlan });
                        } else if (how === 'left') {
                            rows.push({ ...emp, Budget: null, HeadcountPlan: null });
                        }
                    });
                } else {
                    const deptMap = {};
                    departmentBudget.forEach(dept => {
                        deptMap[dept.Department] = dept;
                    });
                    const seen = new Set();
                    employeeData.forEach(emp => {
                        const dept = deptMap[emp.Department];
                        rows.push({ ...emp, Budget: dept ? dept.Budget : null, HeadcountPlan: dept ? dept.HeadcountPlan : null });
                        seen.add(emp.Department);
                    });
                    departmentBudget.forEach(dept => {
                        if (!seen.has(dept.Department)) {
                            rows.push({
                                EmployeeID: null,
                                Name: null,
                                Department: dept.Department,
                                JobTitle: null,
                                City: null,
                                HireDate: null,
                                Salary: null,
                                BonusEligible: null,
                                PerformanceScore: null,
                                Projects: null,
                                HoursPerWeek: null,
                                Remote: null,
                                SickDays: null,
                                Budget: dept.Budget,
                                HeadcountPlan: dept.HeadcountPlan
                            });
                        }
                    });
                }
                mergeOutput.innerHTML = renderTable(rows.slice(0, 8), ['EmployeeID', 'Name', 'Department', 'Salary', 'Budget', 'HeadcountPlan']);
            }

            function updateReshape() {
                const mode = reshapeSelect.value;
                if (mode === 'melt') {
                    reshapeCode.textContent = "pd.melt(sales_df, id_vars=['Quarter', 'Region'], value_vars=['Revenue', 'NewCustomers'])";
                    const melted = [];
                    salesData.forEach(row => {
                        ['Revenue', 'NewCustomers'].forEach(col => {
                            melted.push({
                                Quarter: row.Quarter,
                                Region: row.Region,
                                variable: col,
                                value: row[col]
                            });
                        });
                    });
                    reshapeOutput.innerHTML = renderTable(melted.slice(0, 8));
                } else if (mode === 'stack') {
                    reshapeCode.textContent = "employee_df.set_index('Department')[['Salary', 'Projects']].stack()";
                    const stacked = [];
                    employeeData.forEach(row => {
                        ['Salary', 'Projects'].forEach(col => {
                            stacked.push({
                                Department: row.Department,
                                Metric: col,
                                value: row[col]
                            });
                        });
                    });
                    reshapeOutput.innerHTML = renderTable(stacked.slice(0, 8));
                } else {
                    reshapeCode.textContent = "pd.wide_to_long(scores_df, stubnames='Q', i='EmployeeID', j='quarter')";
                    const wide = employeeData.slice(0, 3).map(row => ({
                        EmployeeID: row.EmployeeID,
                        Q1: +(row.PerformanceScore - 0.3).toFixed(1),
                        Q2: +(row.PerformanceScore - 0.1).toFixed(1),
                        Q3: +(row.PerformanceScore + 0.2).toFixed(1),
                        Q4: +(row.PerformanceScore + 0.3).toFixed(1)
                    }));
                    const long = [];
                    wide.forEach(row => {
                        ['Q1', 'Q2', 'Q3', 'Q4'].forEach(quarter => {
                            long.push({
                                EmployeeID: row.EmployeeID,
                                quarter: quarter,
                                Performance: row[quarter]
                            });
                        });
                    });
                    reshapeOutput.innerHTML = renderTable(long);
                }
            }

            function updateMissing() {
                const method = missingSelect.value;
                let transformed = [];
                if (method === 'mean') {
                    missingCode.textContent = "quality_df.fillna(quality_df.mean(numeric_only=True))";
                    const csatMean = qualityData.filter(row => row.CSAT !== null).reduce((acc, row) => acc + row.CSAT, 0) / qualityData.filter(row => row.CSAT !== null).length;
                    const resMean = qualityData.filter(row => row.ResolutionHours !== null).reduce((acc, row) => acc + row.ResolutionHours, 0) / qualityData.filter(row => row.ResolutionHours !== null).length;
                    transformed = qualityData.map(row => ({
                        ...row,
                        CSAT: row.CSAT === null ? +csatMean.toFixed(2) : row.CSAT,
                        ResolutionHours: row.ResolutionHours === null ? +resMean.toFixed(1) : row.ResolutionHours
                    }));
                } else if (method === 'ffill') {
                    missingCode.textContent = "quality_df.sort_values('TicketID').fillna(method='ffill')";
                    let lastCsat = null;
                    let lastResolution = null;
                    transformed = qualityData.map(row => {
                        if (row.CSAT !== null) lastCsat = row.CSAT;
                        if (row.ResolutionHours !== null) lastResolution = row.ResolutionHours;
                        return {
                            ...row,
                            CSAT: row.CSAT === null ? lastCsat : row.CSAT,
                            ResolutionHours: row.ResolutionHours === null ? lastResolution : row.ResolutionHours
                        };
                    });
                } else if (method === 'drop') {
                    missingCode.textContent = "quality_df.dropna()";
                    transformed = qualityData.filter(row => row.CSAT !== null && row.ResolutionHours !== null);
                } else {
                    missingCode.textContent = "quality_df.fillna({'CSAT': 3.5, 'ResolutionHours': 6})";
                    transformed = qualityData.map(row => ({
                        ...row,
                        CSAT: row.CSAT === null ? 3.5 : row.CSAT,
                        ResolutionHours: row.ResolutionHours === null ? 6 : row.ResolutionHours
                    }));
                }
                missingOutput.innerHTML = renderTable(transformed);
            }

            mergeSelect.addEventListener('change', updateMerge);
            reshapeSelect.addEventListener('change', updateReshape);
            missingSelect.addEventListener('change', updateMissing);

            updateMerge();
            updateReshape();
            updateMissing();
        }

        function setupSortingSection() {
            const sortColumn = document.getElementById('sortColumn');
            const sortOrder = document.getElementById('sortOrder');
            const sortCode = document.getElementById('sortCode');
            const sortOutput = document.getElementById('sortOutput');
            
            const sortPrimary = document.getElementById('sortPrimary');
            const sortSecondary = document.getElementById('sortSecondary');
            const multiSortCode = document.getElementById('multiSortCode');
            const multiSortOutput = document.getElementById('multiSortOutput');
            
            const rankColumn = document.getElementById('rankColumn');
            const topN = document.getElementById('topN');
            const rankCode = document.getElementById('rankCode');
            const rankOutput = document.getElementById('rankOutput');

            function updateSort() {
                const col = sortColumn.value;
                const ascending = sortOrder.value === 'ascending';
                sortCode.textContent = `employee_df.sort_values('${col}', ascending=${ascending})`;
                
                const sorted = [...employeeData].sort((a, b) => {
                    const valA = a[col];
                    const valB = b[col];
                    if (typeof valA === 'string') {
                        return ascending ? valA.localeCompare(valB) : valB.localeCompare(valA);
                    }
                    return ascending ? valA - valB : valB - valA;
                });
                
                sortOutput.innerHTML = renderTable(sorted, ['EmployeeID', 'Name', col, 'Department', 'Salary']);
            }

            function updateMultiSort() {
                const primary = sortPrimary.value;
                const secondary = sortSecondary.value;
                multiSortCode.textContent = `employee_df.sort_values(['${primary}', '${secondary}'], ascending=[True, False])`;
                
                const sorted = [...employeeData].sort((a, b) => {
                    // Sort by primary first
                    const primaryA = a[primary];
                    const primaryB = b[primary];
                    if (typeof primaryA === 'string') {
                        const primaryCompare = primaryA.localeCompare(primaryB);
                        if (primaryCompare !== 0) return primaryCompare;
                    } else {
                        if (primaryA !== primaryB) return primaryA - primaryB;
                    }
                    // Then by secondary (descending)
                    return b[secondary] - a[secondary];
                });
                
                multiSortOutput.innerHTML = renderTable(sorted, ['EmployeeID', 'Name', primary, secondary]);
            }

            function updateRank() {
                const col = rankColumn.value;
                const n = parseInt(topN.value, 10) || 5;
                rankCode.textContent = `# Get top ${n}\\ntop_${n} = employee_df.nlargest(${n}, '${col}')\\n\\n# Add rank column\\nemployee_df['Rank'] = employee_df['${col}'].rank(ascending=False, method='min')`;
                
                const sorted = [...employeeData].sort((a, b) => b[col] - a[col]);
                const topEmployees = sorted.slice(0, n).map((emp, idx) => ({
                    Rank: idx + 1,
                    Name: emp.Name,
                    Department: emp.Department,
                    [col]: emp[col]
                }));
                
                rankOutput.innerHTML = renderTable(topEmployees);
            }

            sortColumn.addEventListener('change', updateSort);
            sortOrder.addEventListener('change', updateSort);
            sortPrimary.addEventListener('change', updateMultiSort);
            sortSecondary.addEventListener('change', updateMultiSort);
            rankColumn.addEventListener('change', updateRank);
            topN.addEventListener('input', updateRank);

            updateSort();
            updateMultiSort();
            updateRank();
        }

        function setupStringOperationsSection() {
            const caseOp = document.getElementById('caseOperation');
            const caseCode = document.getElementById('caseCode');
            const caseOutput = document.getElementById('caseOutput');
            
            const patternOp = document.getElementById('patternOperation');
            const patternText = document.getElementById('patternText');
            const patternCode = document.getElementById('patternCode');
            const patternOutput = document.getElementById('patternOutput');
            
            const splitOp = document.getElementById('splitOperation');
            const splitCode = document.getElementById('splitCode');
            const splitOutput = document.getElementById('splitOutput');

            function updateCase() {
                const op = caseOp.value;
                let code = '';
                let result = [];
                
                if (op === 'upper') {
                    code = "employee_df['Name'].str.upper()";
                    result = employeeData.map(emp => ({ Name: emp.Name, Transformed: emp.Name.toUpperCase() }));
                } else if (op === 'lower') {
                    code = "employee_df['Department'].str.lower()";
                    result = employeeData.map(emp => ({ Department: emp.Department, Transformed: emp.Department.toLowerCase() }));
                } else if (op === 'title') {
                    code = "employee_df['JobTitle'].str.title()";
                    result = employeeData.map(emp => ({ JobTitle: emp.JobTitle, Transformed: emp.JobTitle }));
                } else {
                    code = "employee_df['City'].str.strip()";
                    result = employeeData.map(emp => ({ City: emp.City, Transformed: emp.City.trim() }));
                }
                
                caseCode.textContent = code;
                caseOutput.innerHTML = renderTable(result.slice(0, 8));
            }

            function updatePattern() {
                const op = patternOp.value;
                const pattern = patternText.value || 'Data';
                let code = '';
                let result = [];
                
                if (op === 'contains') {
                    code = `employee_df[employee_df['Department'].str.contains('${pattern}')]`;
                    result = employeeData.filter(emp => emp.Department.includes(pattern))
                        .map(emp => ({ Name: emp.Name, Department: emp.Department, Matches: 'True' }));
                } else if (op === 'startswith') {
                    code = `employee_df[employee_df['Name'].str.startswith('${pattern[0] || 'A'}')]`;
                    result = employeeData.filter(emp => emp.Name.startsWith(pattern[0] || 'A'))
                        .map(emp => ({ Name: emp.Name, Department: emp.Department }));
                } else if (op === 'endswith') {
                    code = `employee_df[employee_df['JobTitle'].str.endswith('${pattern}')]`;
                    result = employeeData.filter(emp => emp.JobTitle.endsWith(pattern))
                        .map(emp => ({ Name: emp.Name, JobTitle: emp.JobTitle }));
                } else {
                    code = `employee_df['Department'].str.extract(r'(\\w+)')`;
                    result = employeeData.map(emp => ({ Department: emp.Department, Extracted: emp.Department.split(' ')[0] }));
                }
                
                patternCode.textContent = code;
                patternOutput.innerHTML = result.length ? renderTable(result.slice(0, 8)) : '<em>No matches found</em>';
            }

            function updateSplit() {
                const op = splitOp.value;
                let code = '';
                let result = [];
                
                if (op === 'split') {
                    code = "employee_df['Name'].str.split(' ')";
                    result = employeeData.map(emp => ({ 
                        Name: emp.Name, 
                        FirstName: emp.Name.split(' ')[0],
                        LastName: emp.Name.split(' ')[1] 
                    }));
                } else if (op === 'splitComma') {
                    code = "employee_df['Skills'].str.split(',')";
                    result = employeeData.map(emp => ({ 
                        Name: emp.Name, 
                        Example: 'Python, SQL, AWS' 
                    }));
                } else if (op === 'slice') {
                    code = "employee_df['EmployeeID'].astype(str).str.slice(0, 2)";
                    result = employeeData.map(emp => ({ 
                        EmployeeID: emp.EmployeeID, 
                        Prefix: String(emp.EmployeeID).slice(0, 2)
                    }));
                } else {
                    code = "employee_df['Department'].str.replace('Science', 'Analytics')";
                    result = employeeData.map(emp => ({ 
                        Original: emp.Department, 
                        Replaced: emp.Department.replace('Science', 'Analytics')
                    }));
                }
                
                splitCode.textContent = code;
                splitOutput.innerHTML = renderTable(result.slice(0, 8));
            }

            caseOp.addEventListener('change', updateCase);
            patternOp.addEventListener('change', updatePattern);
            patternText.addEventListener('input', updatePattern);
            splitOp.addEventListener('change', updateSplit);

            updateCase();
            updatePattern();
            updateSplit();
        }

        function setupColumnOperationsSection() {
            const renameStyle = document.getElementById('renameStyle');
            const renameCode = document.getElementById('renameCode');
            const renameOutput = document.getElementById('renameOutput');
            
            const addOp = document.getElementById('addOperation');
            const addCode = document.getElementById('addCode');
            const addOutput = document.getElementById('addOutput');
            
            const dropOp = document.getElementById('dropOperation');
            const dropCode = document.getElementById('dropCode');
            const dropOutput = document.getElementById('dropOutput');

            function updateRename() {
                const style = renameStyle.value;
                let code = '';
                let result = [];
                
                if (style === 'single') {
                    code = "employee_df.rename(columns={'PerformanceScore': 'Rating'})";
                    result = employeeData.slice(0, 5).map(emp => ({
                        EmployeeID: emp.EmployeeID,
                        Name: emp.Name,
                        Rating: emp.PerformanceScore
                    }));
                } else if (style === 'multiple') {
                    code = "employee_df.rename(columns={'PerformanceScore': 'Rating', 'HoursPerWeek': 'WeeklyHours'})";
                    result = employeeData.slice(0, 5).map(emp => ({
                        Name: emp.Name,
                        Rating: emp.PerformanceScore,
                        WeeklyHours: emp.HoursPerWeek
                    }));
                } else if (style === 'prefix') {
                    code = "employee_df.add_prefix('emp_')";
                    result = employeeData.slice(0, 5).map(emp => ({
                        emp_EmployeeID: emp.EmployeeID,
                        emp_Name: emp.Name,
                        emp_Department: emp.Department
                    }));
                } else {
                    code = "employee_df.rename(columns=lambda x: x.lower().replace(' ', '_'))";
                    result = employeeData.slice(0, 5).map(emp => ({
                        employee_id: emp.EmployeeID,
                        name: emp.Name,
                        department: emp.Department
                    }));
                }
                
                renameCode.textContent = code;
                renameOutput.innerHTML = renderTable(result);
            }

            function updateAdd() {
                const op = addOp.value;
                let code = '';
                let result = [];
                
                if (op === 'arithmetic') {
                    code = "employee_df['Bonus'] = employee_df['Salary'] * 0.10";
                    result = employeeData.slice(0, 6).map(emp => ({
                        Name: emp.Name,
                        Salary: emp.Salary,
                        Bonus: Math.round(emp.Salary * 0.10)
                    }));
                } else if (op === 'conditional') {
                    code = "employee_df['Tier'] = employee_df['PerformanceScore'].apply(lambda x: 'High' if x >= 4.5 else 'Medium' if x >= 4.0 else 'Low')";
                    result = employeeData.slice(0, 6).map(emp => ({
                        Name: emp.Name,
                        PerformanceScore: emp.PerformanceScore,
                        Tier: emp.PerformanceScore >= 4.5 ? 'High' : emp.PerformanceScore >= 4.0 ? 'Medium' : 'Low'
                    }));
                } else if (op === 'combine') {
                    code = "employee_df['FullInfo'] = employee_df['Name'] + ' (' + employee_df['Department'] + ')'";
                    result = employeeData.slice(0, 6).map(emp => ({
                        Name: emp.Name,
                        Department: emp.Department,
                        FullInfo: `${emp.Name} (${emp.Department})`
                    }));
                } else {
                    code = "employee_df['ProjectsSquared'] = employee_df['Projects'].apply(lambda x: x**2)";
                    result = employeeData.slice(0, 6).map(emp => ({
                        Name: emp.Name,
                        Projects: emp.Projects,
                        ProjectsSquared: emp.Projects ** 2
                    }));
                }
                
                addCode.textContent = code;
                addOutput.innerHTML = renderTable(result);
            }

            function updateDrop() {
                const op = dropOp.value;
                let code = '';
                let result = [];
                
                if (op === 'single') {
                    code = "employee_df.drop('SickDays', axis=1)";
                    result = employeeData.slice(0, 5).map(emp => ({
                        EmployeeID: emp.EmployeeID,
                        Name: emp.Name,
                        Department: emp.Department,
                        Salary: emp.Salary
                    }));
                } else if (op === 'multiple') {
                    code = "employee_df.drop(['SickDays', 'BonusEligible', 'HoursPerWeek'], axis=1)";
                    result = employeeData.slice(0, 5).map(emp => ({
                        Name: emp.Name,
                        Department: emp.Department,
                        Salary: emp.Salary
                    }));
                } else if (op === 'pattern') {
                    code = "employee_df.drop(employee_df.filter(regex='Date').columns, axis=1)";
                    result = employeeData.slice(0, 5).map(emp => ({
                        EmployeeID: emp.EmployeeID,
                        Name: emp.Name,
                        Department: emp.Department
                    }));
                } else {
                    code = "employee_df[['Name', 'Department', 'Salary']]";
                    result = employeeData.slice(0, 5).map(emp => ({
                        Name: emp.Name,
                        Department: emp.Department,
                        Salary: emp.Salary
                    }));
                }
                
                dropCode.textContent = code;
                dropOutput.innerHTML = renderTable(result);
            }

            renameStyle.addEventListener('change', updateRename);
            addOp.addEventListener('change', updateAdd);
            dropOp.addEventListener('change', updateDrop);

            updateRename();
            updateAdd();
            updateDrop();
        }

        function setupDataTypeSection() {
            const asTypeColumn = document.getElementById('asTypeColumn');
            const asTypeTarget = document.getElementById('asTypeTarget');
            const asTypeButton = document.getElementById('asTypeButton');
            const asTypeCode = document.getElementById('asTypeCode');
            const asTypeOutput = document.getElementById('asTypeOutput');

            const dateParsing = document.getElementById('dateParsing');
            const dateParseButton = document.getElementById('dateParseButton');
            const dateParseCode = document.getElementById('dateParseCode');
            const dateParseOutput = document.getElementById('dateParseOutput');

            const categoricalColumn = document.getElementById('categoricalColumn');
            const categoricalButton = document.getElementById('categoricalButton');
            const categoricalCode = document.getElementById('categoricalCode');
            const categoricalOutput = document.getElementById('categoricalOutput');

            // Type conversion
            asTypeButton.addEventListener('click', () => {
                const column = asTypeColumn.value;
                const targetType = asTypeTarget.value;
                let code = '';
                let result = [];
                let dtypeBefore = '';
                let dtypeAfter = '';

                if (column === 'Projects' && targetType === 'str') {
                    code = "employee_df['Projects'] = employee_df['Projects'].astype(str)";
                    dtypeBefore = 'int64';
                    dtypeAfter = 'object (str)';
                    result = employeeData.slice(0, 5).map(emp => ({
                        Name: emp.Name,
                        Projects_Before: emp.Projects + ' (int)',
                        Projects_After: String(emp.Projects) + ' (str)'
                    }));
                } else if (column === 'PerformanceScore' && targetType === 'int') {
                    code = "employee_df['PerformanceScore'] = employee_df['PerformanceScore'].astype(int)";
                    dtypeBefore = 'float64';
                    dtypeAfter = 'int64';
                    result = employeeData.slice(0, 5).map(emp => ({
                        Name: emp.Name,
                        Score_Before: emp.PerformanceScore.toFixed(1) + ' (float)',
                        Score_After: Math.floor(emp.PerformanceScore) + ' (int)'
                    }));
                } else if (column === 'BonusEligible' && targetType === 'bool') {
                    code = "employee_df['BonusEligible'] = employee_df['BonusEligible'].astype(bool)";
                    dtypeBefore = 'object (str)';
                    dtypeAfter = 'bool';
                    result = employeeData.slice(0, 5).map(emp => ({
                        Name: emp.Name,
                        Bonus_Before: String(emp.BonusEligible) + ' (str)',
                        Bonus_After: (emp.BonusEligible === 'Yes' || emp.BonusEligible === 'yes') + ' (bool)'
                    }));
                } else if (column === 'Salary' && targetType === 'float') {
                    code = "employee_df['Salary'] = employee_df['Salary'].astype(float)";
                    dtypeBefore = 'int64';
                    dtypeAfter = 'float64';
                    result = employeeData.slice(0, 5).map(emp => ({
                        Name: emp.Name,
                        Salary_Before: emp.Salary + ' (int)',
                        Salary_After: emp.Salary.toFixed(2) + ' (float)'
                    }));
                }

                asTypeCode.innerHTML = `<span class="code-badge">python</span>${code}<br><br># Check dtype<br>print(employee_df['${column}'].dtype)  # Before: ${dtypeBefore}<br># After conversion: ${dtypeAfter}`;
                asTypeOutput.innerHTML = renderTable(result);
            });

            // Date parsing
            dateParseButton.addEventListener('click', () => {
                const strategy = dateParsing.value;
                let code = '';
                let result = [];

                const dateStrings = [
                    { ID: 1, DateStr: '2024-01-15', Expected: '2024-01-15' },
                    { ID: 2, DateStr: '15/01/2024', Expected: '2024-01-15' },
                    { ID: 3, DateStr: 'January 15, 2024', Expected: '2024-01-15' },
                    { ID: 4, DateStr: '2024-02-29', Expected: '2024-02-29' },
                    { ID: 5, DateStr: 'invalid', Expected: 'NaT' }
                ];

                if (strategy === 'auto') {
                    code = "pd.to_datetime(date_series)\n# Auto-detects common date formats";
                    result = dateStrings.map(d => ({
                        Original: d.DateStr,
                        Parsed: d.DateStr !== 'invalid' ? d.Expected : 'NaT',
                        Type: d.DateStr !== 'invalid' ? 'datetime64[ns]' : 'NaT'
                    }));
                } else if (strategy === 'format') {
                    code = "pd.to_datetime(date_series, format='%Y-%m-%d')\n# Strict format: YYYY-MM-DD";
                    result = dateStrings.map(d => ({
                        Original: d.DateStr,
                        Parsed: d.DateStr.match(/^\d{4}-\d{2}-\d{2}$/) ? d.Expected : 'Error',
                        Type: d.DateStr.match(/^\d{4}-\d{2}-\d{2}$/) ? 'datetime64[ns]' : 'ValueError'
                    }));
                } else if (strategy === 'dayfirst') {
                    code = "pd.to_datetime(date_series, dayfirst=True)\n# Interprets DD/MM/YYYY format";
                    result = dateStrings.map(d => ({
                        Original: d.DateStr,
                        Parsed: d.DateStr === '15/01/2024' ? '2024-01-15' : d.DateStr.match(/^\d{4}-\d{2}-\d{2}$/) ? d.Expected : 'NaT',
                        Type: 'datetime64[ns]'
                    }));
                } else {
                    code = "pd.to_datetime(date_series, errors='coerce')\n# Convert invalid dates to NaT (Not a Time)";
                    result = dateStrings.map(d => ({
                        Original: d.DateStr,
                        Parsed: d.DateStr !== 'invalid' ? d.Expected : 'NaT',
                        Type: d.DateStr !== 'invalid' ? 'datetime64[ns]' : 'NaT'
                    }));
                }

                dateParseCode.innerHTML = `<span class="code-badge">python</span>${code}`;
                dateParseOutput.innerHTML = renderTable(result);
            });

            // Categorical conversion
            categoricalButton.addEventListener('click', () => {
                const column = categoricalColumn.value;
                let code = `employee_df['${column}'] = employee_df['${column}'].astype('category')`;
                
                // Get unique values and memory estimation
                const uniqueValues = [...new Set(employeeData.map(emp => emp[column]))];
                const stringMemory = employeeData.length * 50; // Avg 50 bytes per string
                const categoryMemory = (uniqueValues.length * 50) + (employeeData.length * 2); // Categories + codes
                const savings = Math.round((1 - categoryMemory / stringMemory) * 100);

                const result = [
                    { Metric: 'Unique values', Value: uniqueValues.length },
                    { Metric: 'Total rows', Value: employeeData.length },
                    { Metric: 'Memory (string)', Value: `~${stringMemory} bytes` },
                    { Metric: 'Memory (category)', Value: `~${categoryMemory} bytes` },
                    { Metric: 'Savings', Value: `${savings}%` }
                ];

                categoricalCode.innerHTML = `<span class="code-badge">python</span>${code}<br><br># Check categories<br>print(employee_df['${column}'].cat.categories)<br># ${uniqueValues.map(v => `'${v}'`).join(', ')}`;
                categoricalOutput.innerHTML = renderTable(result);
            });

            // Initialize
            asTypeButton.click();
            dateParseButton.click();
            categoricalButton.click();
        }

        function setupDuplicatesSection() {
            const dupSubset = document.getElementById('dupSubset');
            const dupKeep = document.getElementById('dupKeep');
            const dupFindButton = document.getElementById('dupFindButton');
            const dupFindCode = document.getElementById('dupFindCode');
            const dupFindOutput = document.getElementById('dupFindOutput');

            const dropDupSubset = document.getElementById('dropDupSubset');
            const dropDupKeep = document.getElementById('dropDupKeep');
            const dropDupButton = document.getElementById('dropDupButton');
            const dropDupCode = document.getElementById('dropDupCode');
            const dropDupOutput = document.getElementById('dropDupOutput');
            const uniqueCount = document.getElementById('uniqueCount');

            const uniqueColumn = document.getElementById('uniqueColumn');
            const uniqueButton = document.getElementById('uniqueButton');
            const uniqueCode = document.getElementById('uniqueCode');
            const uniqueOutput = document.getElementById('uniqueOutput');

            // Create data with some duplicates
            const dataWithDuplicates = [
                ...employeeData.slice(0, 3),
                { ...employeeData[0], EmployeeID: 11 }, // Duplicate of first record
                { ...employeeData[1], EmployeeID: 12 }, // Duplicate of second record
                ...employeeData.slice(3, 6)
            ];

            // Find duplicates
            dupFindButton.addEventListener('click', () => {
                const subset = dupSubset.value;
                const keep = dupKeep.value;
                let code = '';
                let columns = [];

                if (subset === 'all') {
                    code = `employee_df.duplicated(keep='${keep}')`;
                    columns = Object.keys(dataWithDuplicates[0]);
                } else if (subset === 'department') {
                    code = `employee_df.duplicated(subset=['Department'], keep='${keep}')`;
                    columns = ['Name', 'Department', 'IsDuplicate'];
                } else if (subset === 'city') {
                    code = `employee_df.duplicated(subset=['City'], keep='${keep}')`;
                    columns = ['Name', 'City', 'IsDuplicate'];
                } else {
                    code = `employee_df.duplicated(subset=['Department', 'City'], keep='${keep}')`;
                    columns = ['Name', 'Department', 'City', 'IsDuplicate'];
                }

                // Simulate duplicate detection
                const result = dataWithDuplicates.map((emp, idx) => {
                    let isDup = false;
                    if (subset === 'all') {
                        isDup = idx >= 3 && idx <= 4;
                    } else if (subset === 'department') {
                        const dept = emp.Department;
                        const firstIdx = dataWithDuplicates.findIndex(e => e.Department === dept);
                        const lastIdx = dataWithDuplicates.map(e => e.Department).lastIndexOf(dept);
                        if (keep === 'first') isDup = idx !== firstIdx && dataWithDuplicates.filter(e => e.Department === dept).length > 1;
                        else if (keep === 'last') isDup = idx !== lastIdx && dataWithDuplicates.filter(e => e.Department === dept).length > 1;
                        else isDup = dataWithDuplicates.filter(e => e.Department === dept).length > 1;
                    } else if (subset === 'city') {
                        const city = emp.City;
                        const firstIdx = dataWithDuplicates.findIndex(e => e.City === city);
                        const lastIdx = dataWithDuplicates.map(e => e.City).lastIndexOf(city);
                        if (keep === 'first') isDup = idx !== firstIdx && dataWithDuplicates.filter(e => e.City === city).length > 1;
                        else if (keep === 'last') isDup = idx !== lastIdx && dataWithDuplicates.filter(e => e.City === city).length > 1;
                        else isDup = dataWithDuplicates.filter(e => e.City === city).length > 1;
                    }
                    
                    return { ...emp, IsDuplicate: isDup };
                });

                const duplicates = result.filter(r => r.IsDuplicate);
                dupFindCode.innerHTML = `<span class="code-badge">python</span>${code}<br><br># Found ${duplicates.length} duplicate(s)`;
                dupFindOutput.innerHTML = renderTable(duplicates.length > 0 ? duplicates : [{ Message: 'No duplicates found' }]);
            });

            // Remove duplicates
            dropDupButton.addEventListener('click', () => {
                const subset = dropDupSubset.value;
                const keep = dropDupKeep.value;
                let code = '';
                let result = [];

                if (subset === 'all') {
                    code = `employee_df.drop_duplicates(keep='${keep}')`;
                    result = dataWithDuplicates.filter((emp, idx) => !(idx >= 3 && idx <= 4));
                } else if (subset === 'name') {
                    code = `employee_df.drop_duplicates(subset=['Name'], keep='${keep}')`;
                    const seen = new Set();
                    result = dataWithDuplicates.filter(emp => {
                        if (seen.has(emp.Name)) return false;
                        seen.add(emp.Name);
                        return true;
                    });
                } else if (subset === 'department') {
                    code = `employee_df.drop_duplicates(subset=['Department'], keep='${keep}')`;
                    const seen = new Set();
                    result = dataWithDuplicates.filter(emp => {
                        if (seen.has(emp.Department)) return false;
                        seen.add(emp.Department);
                        return true;
                    });
                } else {
                    code = `employee_df.drop_duplicates(subset=['Department', 'JobTitle'], keep='${keep}')`;
                    const seen = new Set();
                    result = dataWithDuplicates.filter(emp => {
                        const key = `${emp.Department}-${emp.JobTitle}`;
                        if (seen.has(key)) return false;
                        seen.add(key);
                        return true;
                    });
                }

                dropDupCode.innerHTML = `<span class="code-badge">python</span>${code}`;
                dropDupOutput.innerHTML = renderTable(result.slice(0, 6));
                uniqueCount.textContent = result.length;
            });

            // Unique values
            uniqueButton.addEventListener('click', () => {
                const column = uniqueColumn.value;
                const values = [...new Set(employeeData.map(emp => emp[column]))].sort();
                const nunique = values.length;

                const code = `# Get unique values\nemployee_df['${column}'].unique()\n\n# Count unique values\nemployee_df['${column}'].nunique()  # ${nunique}`;
                
                const result = values.map((val, idx) => ({
                    Index: idx + 1,
                    Value: val,
                    Count: employeeData.filter(emp => emp[column] === val).length
                }));

                uniqueCode.innerHTML = `<span class="code-badge">python</span>${code}`;
                uniqueOutput.innerHTML = renderTable(result);
            });

            // Initialize
            dupFindButton.click();
            dropDupButton.click();
            uniqueButton.click();
        }

        function setupConditionalSection() {
            const condOp = document.getElementById('condOp');
            const condButton = document.getElementById('condButton');
            const condCode = document.getElementById('condCode');
            const condOutput = document.getElementById('condOutput');

            const applyFunc = document.getElementById('applyFunc');
            const applyButton = document.getElementById('applyButton');
            const applyCode = document.getElementById('applyCode');
            const applyOutput = document.getElementById('applyOutput');

            const elemOp = document.getElementById('elemOp');
            const elemButton = document.getElementById('elemButton');
            const elemCode = document.getElementById('elemCode');
            const elemOutput = document.getElementById('elemOutput');

            // Conditional replacement
            condButton.addEventListener('click', () => {
                const op = condOp.value;
                let code = '';
                let result = [];

                if (op === 'where') {
                    code = "# Keep high salaries, replace low with NaN\nemployee_df['Salary'].where(employee_df['Salary'] > 80000, other=np.nan)";
                    result = employeeData.slice(0, 6).map(emp => ({
                        Name: emp.Name,
                        Original_Salary: '$' + emp.Salary.toLocaleString(),
                        After_Where: emp.Salary > 80000 ? '$' + emp.Salary.toLocaleString() : 'NaN'
                    }));
                } else if (op === 'mask') {
                    code = "# Mask high performers, replace with 'REDACTED'\nemployee_df['Name'].mask(employee_df['PerformanceScore'] > 4.5, 'REDACTED')";
                    result = employeeData.slice(0, 6).map(emp => ({
                        Name: emp.Name,
                        PerformanceScore: emp.PerformanceScore,
                        After_Mask: emp.PerformanceScore > 4.5 ? 'REDACTED' : emp.Name
                    }));
                } else if (op === 'clip') {
                    code = "# Limit performance scores between 4.0 and 4.7\nemployee_df['PerformanceScore'].clip(lower=4.0, upper=4.7)";
                    result = employeeData.slice(0, 6).map(emp => ({
                        Name: emp.Name,
                        Original_Score: emp.PerformanceScore,
                        Clipped_Score: Math.max(4.0, Math.min(4.7, emp.PerformanceScore))
                    }));
                } else {
                    code = "# Replace department codes\nemployee_df['Department'].replace({\n    'Data Science': 'DS',\n    'Engineering': 'ENG',\n    'Marketing': 'MKT'\n})";
                    result = employeeData.slice(0, 6).map(emp => ({
                        Name: emp.Name,
                        Department: emp.Department,
                        Code: emp.Department === 'Data Science' ? 'DS' : emp.Department === 'Engineering' ? 'ENG' : 'MKT'
                    }));
                }

                condCode.innerHTML = `<span class="code-badge">python</span>${code}`;
                condOutput.innerHTML = renderTable(result);
            });

            // Row-wise apply
            applyButton.addEventListener('click', () => {
                const func = applyFunc.value;
                let code = '';
                let result = [];

                if (func === 'total_comp') {
                    code = "def calculate_total_comp(row):\n    bonus = row['Salary'] * 0.10 if row['BonusEligible'] == 'Yes' else 0\n    return row['Salary'] + bonus\n\nemployee_df.apply(calculate_total_comp, axis=1)";
                    result = employeeData.slice(0, 6).map(emp => {
                        const bonus = emp.BonusEligible === 'Yes' ? emp.Salary * 0.10 : 0;
                        return {
                            Name: emp.Name,
                            Salary: '$' + emp.Salary.toLocaleString(),
                            Bonus: '$' + Math.round(bonus).toLocaleString(),
                            Total: '$' + Math.round(emp.Salary + bonus).toLocaleString()
                        };
                    });
                } else if (func === 'grade') {
                    code = "def assign_grade(row):\n    if row['PerformanceScore'] >= 4.5:\n        return 'A'\n    elif row['PerformanceScore'] >= 4.0:\n        return 'B'\n    else:\n        return 'C'\n\nemployee_df.apply(assign_grade, axis=1)";
                    result = employeeData.slice(0, 6).map(emp => ({
                        Name: emp.Name,
                        PerformanceScore: emp.PerformanceScore,
                        Grade: emp.PerformanceScore >= 4.5 ? 'A' : emp.PerformanceScore >= 4.0 ? 'B' : 'C'
                    }));
                } else if (func === 'experience') {
                    code = "def estimate_experience(row):\n    # Estimate based on salary and projects\n    return round((row['Salary'] / 15000) + (row['Projects'] * 0.5))\n\nemployee_df.apply(estimate_experience, axis=1)";
                    result = employeeData.slice(0, 6).map(emp => ({
                        Name: emp.Name,
                        Salary: '$' + emp.Salary.toLocaleString(),
                        Projects: emp.Projects,
                        Estimated_Years: Math.round((emp.Salary / 15000) + (emp.Projects * 0.5))
                    }));
                } else {
                    code = "def create_summary(row):\n    return f\"{row['Name']} ({row['JobTitle']}) earns ${row['Salary']:,}\"\n\nemployee_df.apply(create_summary, axis=1)";
                    result = employeeData.slice(0, 6).map(emp => ({
                        Name: emp.Name,
                        Summary: `${emp.Name} (${emp.JobTitle}) earns $${emp.Salary.toLocaleString()}`
                    }));
                }

                applyCode.innerHTML = `<span class="code-badge">python</span>${code}`;
                applyOutput.innerHTML = renderTable(result);
            });

            // Element-wise operations
            elemButton.addEventListener('click', () => {
                const op = elemOp.value;
                let code = '';
                let result = [];

                if (op === 'applymap') {
                    code = "# Convert all values to string and uppercase\nemployee_df[['Name', 'Department']].applymap(lambda x: str(x).upper())";
                    result = employeeData.slice(0, 5).map(emp => ({
                        Name_Original: emp.Name,
                        Name_Upper: emp.Name.toUpperCase(),
                        Dept_Original: emp.Department,
                        Dept_Upper: emp.Department.toUpperCase()
                    }));
                } else if (op === 'round') {
                    code = "# Round all numeric columns to nearest integer\nemployee_df[['Salary', 'PerformanceScore']].round(0)";
                    result = employeeData.slice(0, 5).map(emp => ({
                        Name: emp.Name,
                        Salary_Original: emp.Salary.toFixed(2),
                        Salary_Rounded: Math.round(emp.Salary),
                        Score_Original: emp.PerformanceScore,
                        Score_Rounded: Math.round(emp.PerformanceScore)
                    }));
                } else if (op === 'format') {
                    code = "# Format salary with thousands separator\nemployee_df['Salary'].apply(lambda x: f'${x:,.2f}')";
                    result = employeeData.slice(0, 5).map(emp => ({
                        Name: emp.Name,
                        Salary_Raw: emp.Salary,
                        Salary_Formatted: '$' + emp.Salary.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                    }));
                } else {
                    code = "# Normalize performance scores to 0-1 scale\nfrom sklearn.preprocessing import MinMaxScaler\nscaler = MinMaxScaler()\nemployee_df['Score_Normalized'] = scaler.fit_transform(employee_df[['PerformanceScore']])";
                    const scores = employeeData.map(e => e.PerformanceScore);
                    const minScore = Math.min(...scores);
                    const maxScore = Math.max(...scores);
                    result = employeeData.slice(0, 5).map(emp => ({
                        Name: emp.Name,
                        Original_Score: emp.PerformanceScore,
                        Normalized: ((emp.PerformanceScore - minScore) / (maxScore - minScore)).toFixed(3)
                    }));
                }

                elemCode.innerHTML = `<span class="code-badge">python</span>${code}`;
                elemOutput.innerHTML = renderTable(result);
            });

            // Initialize
            condButton.click();
            applyButton.click();
            elemButton.click();
        }

        function setupTimeSeriesSection() {
            const resampleSelect = document.getElementById('resampleFreq');
            const resampleAggSelect = document.getElementById('resampleAgg');
            const resampleCode = document.getElementById('resampleCode');
            const resampleOutput = document.getElementById('resampleOutput');
            const resampleButton = document.getElementById('resampleButton');
            const rollingInput = document.getElementById('rollingWindow');
            const rollingWindowValue = document.getElementById('rollingWindowValue');
            const rollingFieldSelect = document.getElementById('rollingField');
            const rollingSelect = document.getElementById('rollingMetric');
            const rollingCode = document.getElementById('rollingCode');
            const rollingOutput = document.getElementById('rollingOutput');
            const rollingButton = document.getElementById('rollingButton');
            const periodSelect = document.getElementById('periodType');
            const periodCode = document.getElementById('periodCode');
            const periodOutput = document.getElementById('periodOutput');
            const periodButton = document.getElementById('periodButton');
            const tsMetricSelect = document.getElementById('tsMetric');
            const tsOverlaySelect = document.getElementById('tsOverlay');
            const tsSmoothing = document.getElementById('tsSmoothing');
            const tsSmoothingValue = document.getElementById('tsSmoothingValue');
            const tsCanvas = document.getElementById('timeSeriesChart');
            const tsLegend = document.getElementById('timeSeriesLegend');
            const tsInsight = document.getElementById('tsInsight');
            const tsCtx = tsCanvas ? tsCanvas.getContext('2d') : null;

            const aggregationFns = {
                sum: arr => arr.reduce((acc, val) => acc + val, 0),
                mean: arr => arr.reduce((acc, val) => acc + val, 0) / arr.length,
                median: arr => {
                    const sorted = [...arr].sort((a, b) => a - b);
                    const mid = Math.floor(sorted.length / 2);
                    return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
                },
                max: arr => Math.max(...arr),
                min: arr => Math.min(...arr),
                count: arr => arr.length,
                std: arr => {
                    const mean = arr.reduce((acc, val) => acc + val, 0) / arr.length;
                    const variance = arr.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / arr.length;
                    return Math.sqrt(variance);
                }
            };

            function applyAggregation(values, method) {
                const cleaned = values.filter(val => val !== null && val !== undefined);
                if (!cleaned.length) {
                    return null;
                }
                const fn = aggregationFns[method] || aggregationFns.sum;
                return fn(cleaned);
            }

            const baseMonthly = signupSeries.map(row => ({
                Period: row.Date.slice(0, 7),
                Signups: row.Signups,
                Activations: row.Activations,
                order: new Date(row.Date).getTime()
            }));

            let currentResampled = [...baseMonthly];

            function resample(freq) {
                if (!resampleCode || !resampleOutput) {
                    console.error('Resample elements not found');
                    return;
                }
                if (!freq) {
                    console.error('Frequency not provided');
                    return;
                }
                const agg = resampleAggSelect ? resampleAggSelect.value : 'sum';
                resampleCode.textContent = `subscribers_ts.set_index('Date').resample('${freq}').${agg}()`;
                const grouped = new Map();
                signupSeries.forEach((row) => {
                    const dateStr = row.Date;
                    const signups = row.Signups;
                    const activations = row.Activations;
                    const d = new Date(dateStr);
                    const year = d.getFullYear();
                    let key;
                    let orderKey;
                    if (freq === 'M') {
                        const month = d.getMonth() + 1;
                        key = `${year}-${String(month).padStart(2, '0')}`;
                        orderKey = year * 100 + month;
                    } else if (freq === 'Q') {
                        const quarter = Math.floor(d.getMonth() / 3) + 1;
                        key = `${year}-Q${quarter}`;
                        orderKey = year * 10 + quarter;
                    } else if (freq === 'W') {
                        const oneJan = new Date(year, 0, 1);
                        const week = Math.ceil((((d - oneJan) / 86400000) + oneJan.getDay() + 1) / 7);
                        key = `${year}-W${String(week).padStart(2, '0')}`;
                        orderKey = year * 100 + week;
                    } else {
                        key = `${year}`;
                        orderKey = year;
                    }
                    if (!grouped.has(key)) {
                        grouped.set(key, {
                            Period: key,
                            SignupsValues: [],
                            ActivationsValues: [],
                            order: orderKey
                        });
                    }
                    const bucket = grouped.get(key);
                    bucket.SignupsValues.push(signups);
                    bucket.ActivationsValues.push(activations);
                });
                const ordered = Array.from(grouped.values()).sort((a, b) => a.order - b.order).map(bucket => {
                    const signups = applyAggregation(bucket.SignupsValues, agg);
                    const activations = applyAggregation(bucket.ActivationsValues, agg);
                    return {
                        Period: bucket.Period,
                        Signups: signups !== null ? Number(signups.toFixed(2)) : null,
                        Activations: activations !== null ? Number(activations.toFixed(2)) : null,
                        order: bucket.order
                    };
                });
                currentResampled = ordered;
                const displayRows = ordered.map(({ order, ...rest }) => rest);
                resampleOutput.innerHTML = renderTable(displayRows);
                updateTimeSeriesChart();
            }

            function computeOverlay(values, window, method) {
                if (!window || window <= 1) {
                    return null;
                }
                const results = Array(values.length).fill(null);
                for (let i = window - 1; i < values.length; i++) {
                    const slice = values.slice(i + 1 - window, i + 1);
                    const value = applyAggregation(slice, method);
                    results[i] = value !== null ? Number(value.toFixed(2)) : null;
                }
                return results;
            }

            function updateTimeSeriesChart() {
                if (!tsCtx || !tsCanvas) return;
                const dataset = currentResampled.length ? currentResampled : baseMonthly;
                const metric = tsMetricSelect ? tsMetricSelect.value : 'Signups';
                const labels = dataset.map(entry => entry.Period);
                const values = dataset.map(entry => entry[metric]);

                tsCtx.clearRect(0, 0, tsCanvas.width, tsCanvas.height);

                if (!values.length) {
                    if (tsLegend) tsLegend.innerHTML = '';
                    if (tsInsight) tsInsight.innerHTML = '<em>No data</em>';
                    return;
                }

                const overlayMode = tsOverlaySelect ? tsOverlaySelect.value : 'none';
                // Use tsSmoothing slider for the chart overlay, not rollingInput
                const windowSize = tsSmoothing ? (parseInt(tsSmoothing.value, 10) || 3) : 3;
                let overlayValues = null;
                if (overlayMode === 'rolling') {
                    overlayValues = computeOverlay(values, windowSize, 'mean');
                } else if (overlayMode === 'cumulative') {
                    let total = 0;
                    overlayValues = values.map(val => {
                        total += val;
                        return Number(total.toFixed(2));
                    });
                }

                const validValues = values.filter(val => val !== null && !Number.isNaN(val));
                const overlayValid = overlayValues ? overlayValues.filter(val => val !== null && !Number.isNaN(val)) : [];
                const combined = overlayValid.length ? validValues.concat(overlayValid) : validValues;
                const maxVal = combined.length ? Math.max(...combined) : 1;
                const minVal = combined.length ? Math.min(...combined) : 0;
                const buffer = maxVal === minVal ? (maxVal === 0 ? 1 : Math.abs(maxVal) * 0.1) : (maxVal - minVal) * 0.1;
                const upperBound = maxVal + buffer;
                const lowerBound = Math.min(0, minVal - buffer);
                const range = upperBound - lowerBound || 1;

                const padding = 60;
                const chartWidth = tsCanvas.width - padding * 2;
                const chartHeight = tsCanvas.height - padding * 2;
                const step = labels.length > 1 ? chartWidth / (labels.length - 1) : 0;

                tsCtx.strokeStyle = '#0A3D62';
                tsCtx.lineWidth = 1.5;
                tsCtx.beginPath();
                tsCtx.moveTo(padding, padding);
                tsCtx.lineTo(padding, tsCanvas.height - padding);
                tsCtx.lineTo(tsCanvas.width - padding, tsCanvas.height - padding);
                tsCtx.stroke();

                tsCtx.fillStyle = '#0A3D62';
                tsCtx.font = '12px Segoe UI';
                const yTicks = 4;
                for (let i = 0; i <= yTicks; i++) {
                    const tickValue = lowerBound + (range / yTicks) * i;
                    const y = tsCanvas.height - padding - ((tickValue - lowerBound) / range) * chartHeight;
                    if (i > 0 && i < yTicks) {
                        tsCtx.strokeStyle = 'rgba(10, 61, 98, 0.15)';
                        tsCtx.beginPath();
                        tsCtx.moveTo(padding, y);
                        tsCtx.lineTo(tsCanvas.width - padding, y);
                        tsCtx.stroke();
                    }
                    tsCtx.strokeStyle = '#0A3D62';
                    tsCtx.beginPath();
                    tsCtx.moveTo(padding - 6, y);
                    tsCtx.lineTo(padding, y);
                    tsCtx.stroke();
                    tsCtx.fillText(formatNumber(tickValue, upperBound >= 1000 ? 0 : 1), padding - 58, y + 4);
                }

                const labelStep = labels.length > 12 ? Math.ceil(labels.length / 12) : 1;
                labels.forEach((label, idx) => {
                    if (idx % labelStep !== 0) return;
                    const x = padding + idx * step;
                    tsCtx.save();
                    tsCtx.translate(x, tsCanvas.height - padding + 20);
                    tsCtx.rotate(Math.PI / 6);
                    tsCtx.fillText(label, 0, 0);
                    tsCtx.restore();
                });

                const drawSeries = (series, color, width, dash = [], pointFill = color) => {
                    tsCtx.lineWidth = width;
                    tsCtx.strokeStyle = color;
                    tsCtx.setLineDash(dash);
                    tsCtx.beginPath();
                    let started = false;
                    series.forEach((value, idx) => {
                        if (value === null || Number.isNaN(value)) return;
                        const x = padding + idx * step;
                        const y = tsCanvas.height - padding - ((value - lowerBound) / range) * chartHeight;
                        if (!started) {
                            tsCtx.moveTo(x, y);
                            started = true;
                        } else {
                            tsCtx.lineTo(x, y);
                        }
                    });
                    tsCtx.stroke();
                    tsCtx.setLineDash([]);
                    series.forEach((value, idx) => {
                        if (value === null || Number.isNaN(value)) return;
                        const x = padding + idx * step;
                        const y = tsCanvas.height - padding - ((value - lowerBound) / range) * chartHeight;
                        tsCtx.beginPath();
                        tsCtx.fillStyle = pointFill;
                        tsCtx.arc(x, y, 3, 0, Math.PI * 2);
                        tsCtx.fill();
                    });
                };

                drawSeries(values, '#1B9CFC', 2.5);

                if (overlayValues && overlayValues.some(val => val !== null && !Number.isNaN(val))) {
                    drawSeries(overlayValues, '#FF8C42', 2, [6, 4], '#FF8C42');
                }

                if (tsLegend) {
                    const legendItems = [
                        `<span class="legend-item"><span class="legend-swatch" style="background:#1B9CFC;"></span>${metric}</span>`
                    ];
                    if (overlayValues && overlayValues.some(val => val !== null && !Number.isNaN(val))) {
                        const overlayLabel = overlayMode === 'rolling'
                            ? `Rolling (${windowSize}-period mean)`
                            : 'Cumulative total';
                        legendItems.push(`<span class="legend-item"><span class="legend-swatch" style="background:#FF8C42;"></span>${overlayLabel}</span>`);
                    }
                    tsLegend.innerHTML = legendItems.join('');
                }

                if (tsInsight) {
                    const first = values[0];
                    const last = values[values.length - 1];
                    const diff = last - first;
                    const pct = first ? ((diff / first) * 100).toFixed(1) : null;
                    const maxValue = Math.max(...values);
                    const minValue = Math.min(...values);
                    const maxIndex = values.indexOf(maxValue);
                    const minIndex = values.indexOf(minValue);
                    const overlayNote = overlayValues && overlayValues.some(val => val !== null && !Number.isNaN(val))
                        ? (overlayMode === 'rolling'
                            ? `Overlay shows a ${windowSize}-period rolling mean trend.`
                            : 'Overlay shows cumulative totals.')
                        : '';
                    tsInsight.innerHTML = `
<strong>${metric} trend</strong><br>
&bull; Peak: ${formatNumber(maxValue, maxValue >= 1000 ? 0 : 1)} (${labels[maxIndex]})<br>
&bull; Low: ${formatNumber(minValue, minValue >= 1000 ? 0 : 1)} (${labels[minIndex]})<br>
&bull; Change: ${formatNumber(diff, Math.abs(diff) >= 1000 ? 0 : 1)}${pct !== null ? ` (${pct}% vs start)` : ''}${overlayNote ? `<br>&bull; ${overlayNote}` : ''}`;
                }
            }

            function rolling(window, metric) {
                if (!rollingCode || !rollingOutput) return;
                const safeWindow = window && window > 0 ? window : 3;
                const field = rollingFieldSelect ? rollingFieldSelect.value : 'Signups';
                rollingCode.textContent = `subscribers_ts.set_index('Date')['${field}'].rolling(${safeWindow}).${metric}()`;
                const columnLabel = `${metric}_${field}`;
                const results = signupSeries.map((row, idx) => {
                    if (idx + 1 < safeWindow) {
                        return { Date: row.Date, [field]: row[field], [columnLabel]: null };
                    }
                    const slice = signupSeries.slice(idx + 1 - safeWindow, idx + 1).map(entry => entry[field]);
                    const value = applyAggregation(slice, metric);
                    return {
                        Date: row.Date,
                        [field]: row[field],
                        [columnLabel]: value !== null ? Number(value.toFixed(2)) : null
                    };
                });
                rollingOutput.innerHTML = renderTable(results, ['Date', field, columnLabel]);
            }

            function changePeriod(target) {
                if (!periodCode || !periodOutput) return;
                let code = '';
                if (target === 'quarter') {
                    code = "subscribers_ts.assign(Period=lambda df: df['Date'].dt.to_period('Q'))";
                } else if (target === 'year') {
                    code = "subscribers_ts.assign(Period=lambda df: df['Date'].dt.to_period('A'))";
                } else {
                    code = "subscribers_ts.tz_localize('UTC').to_period('MS')";
                }
                periodCode.textContent = code;
                const transformed = signupSeries.map(row => {
                    const date = new Date(row.Date);
                    let period = '';
                    if (target === 'quarter') {
                        const q = Math.floor(date.getMonth() / 3) + 1;
                        period = `${date.getFullYear()}Q${q}`;
                    } else if (target === 'year') {
                        period = `${date.getFullYear()}`;
                    } else {
                        period = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
                    }
                    return { Date: row.Date, Period: period, Signups: row.Signups, Activations: row.Activations };
                });
                periodOutput.innerHTML = renderTable(transformed);
            }

            // Event listeners for resampling
            if (resampleButton) {
                resampleButton.addEventListener('click', () => {
                    const freq = resampleSelect ? resampleSelect.value : 'M';
                    resample(freq);
                });
            }
            if (resampleSelect) {
                resampleSelect.addEventListener('change', () => resample(resampleSelect.value));
            }
            if (resampleAggSelect) {
                resampleAggSelect.addEventListener('change', () => {
                    const freq = resampleSelect ? resampleSelect.value : 'M';
                    resample(freq);
                });
            }

            // Event listeners for rolling window
            if (rollingInput) {
                rollingInput.addEventListener('input', () => {
                    if (rollingWindowValue) rollingWindowValue.textContent = rollingInput.value;
                    // Don't auto-update, wait for button click
                });
            }
            if (rollingButton) {
                rollingButton.addEventListener('click', () => {
                    const window = parseInt(rollingInput.value, 10) || 3;
                    rolling(window, rollingSelect ? rollingSelect.value : 'mean');
                });
            }
            if (rollingFieldSelect) {
                rollingFieldSelect.addEventListener('change', () => {
                    const window = parseInt(rollingInput.value, 10) || 3;
                    rolling(window, rollingSelect ? rollingSelect.value : 'mean');
                });
            }
            if (rollingSelect) {
                rollingSelect.addEventListener('change', () => {
                    const window = parseInt(rollingInput.value, 10) || 3;
                    rolling(window, rollingSelect.value);
                });
            }

            // Event listeners for period conversion
            if (periodButton) {
                periodButton.addEventListener('click', () => changePeriod(periodSelect.value));
            }
            if (periodSelect) {
                periodSelect.addEventListener('change', () => changePeriod(periodSelect.value));
            }

            // Event listeners for chart
            if (tsMetricSelect) {
                tsMetricSelect.addEventListener('change', updateTimeSeriesChart);
            }
            if (tsOverlaySelect) {
                tsOverlaySelect.addEventListener('change', updateTimeSeriesChart);
            }
            if (tsSmoothing) {
                tsSmoothing.addEventListener('input', () => {
                    if (tsSmoothingValue) tsSmoothingValue.textContent = tsSmoothing.value;
                    updateTimeSeriesChart();
                });
            }

            // Initial render
            if (resampleSelect && resampleSelect.value) {
                resample(resampleSelect.value);
            }
            const initialWindow = rollingInput ? (parseInt(rollingInput.value, 10) || 3) : 3;
            const initialMetric = rollingSelect ? rollingSelect.value : 'mean';
            rolling(initialWindow, initialMetric);
            
            if (periodSelect && periodSelect.value) {
                changePeriod(periodSelect.value);
            }
            updateTimeSeriesChart();
        }

        function setupVisualsSection() {
            const chartTypeSelect = document.getElementById('chartType');
            const groupSelect = document.getElementById('chartGrouping');
            const metricSelect = document.getElementById('chartMetric');
            const aggSelect = document.getElementById('chartAgg');
            const sortSelect = document.getElementById('chartSort');
            const showValuesCheck = document.getElementById('chartShowValues');
            const showGridCheck = document.getElementById('chartShowGrid');
            const updateButton = document.getElementById('updateChartButton');
            const codeBlock = document.getElementById('chartCode');
            const summaryBlock = document.getElementById('chartSummary');
            const insightBlock = document.getElementById('chartInsight');
            const legendBlock = document.getElementById('chartLegend');
            const canvas = document.getElementById('aggChart');
            const ctx = canvas ? canvas.getContext('2d') : null;
            
            const distMetricSelect = document.getElementById('distMetric');
            const showDistButton = document.getElementById('showDistButton');
            const distCanvas = document.getElementById('distributionChart');
            const distSummary = document.getElementById('distSummary');
            const distCtx = distCanvas ? distCanvas.getContext('2d') : null;

            console.log('Visual Analytics Setup:', {
                canvas: !!canvas,
                ctx: !!ctx,
                groupSelect: !!groupSelect,
                metricSelect: !!metricSelect,
                aggSelect: !!aggSelect,
                updateButton: !!updateButton,
                distCanvas: !!distCanvas,
                distCtx: !!distCtx
            });

            function updateChart() {
                console.log('updateChart called');
                if (!ctx || !canvas) {
                    console.error('Canvas or context not available', { ctx: !!ctx, canvas: !!canvas });
                    return;
                }
                if (!groupSelect || !metricSelect || !aggSelect) {
                    console.error('Required select elements not found', { 
                        groupSelect: !!groupSelect, 
                        metricSelect: !!metricSelect, 
                        aggSelect: !!aggSelect 
                    });
                    return;
                }
                
                const chartType = chartTypeSelect ? chartTypeSelect.value : 'bar';
                const groupCol = groupSelect.value;
                const metric = metricSelect.value;
                const agg = aggSelect.value;
                const showValues = showValuesCheck ? showValuesCheck.checked : false;
                const showGrid = showGridCheck ? showGridCheck.checked : true;
                
                console.log('Chart config:', { chartType, groupCol, metric, agg });
                
                // Generate code
                let plotMethod = chartType === 'bar' ? 'bar' : chartType === 'line' ? 'line' : 'scatter';
                codeBlock.textContent = `# Group and aggregate data\nresult = employee_df.groupby('${groupCol}')['${metric}'].${agg}()\n\n# Create ${chartType} chart\nresult.plot.${plotMethod}()\nplt.xlabel('${groupCol}')\nplt.ylabel('${agg.toUpperCase()} of ${metric}')\nplt.title('${metric} by ${groupCol}')\nplt.show()`;

                // Aggregate data
                const grouped = new Map();
                employeeData.forEach(row => {
                    const key = String(row[groupCol]);
                    if (!grouped.has(key)) {
                        grouped.set(key, []);
                    }
                    grouped.get(key).push(row[metric]);
                });
                
                let data = Array.from(grouped.entries()).map(([label, values]) => {
                    let value;
                    if (agg === 'mean') {
                        value = values.reduce((acc, val) => acc + val, 0) / values.length;
                    } else if (agg === 'sum') {
                        value = values.reduce((acc, val) => acc + val, 0);
                    } else if (agg === 'median') {
                        const sorted = [...values].sort((a, b) => a - b);
                        const mid = Math.floor(sorted.length / 2);
                        value = sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
                    } else {
                        value = values.length;
                    }
                    return { label, value, raw: values, count: values.length };
                });

                // Sort data
                if (sortSelect && sortSelect.value !== 'none') {
                    const direction = sortSelect.value === 'ascending' ? 1 : -1;
                    data = data.sort((a, b) => (a.value - b.value) * direction);
                }

                // Clear canvas
                ctx.clearRect(0, 0, canvas.width, canvas.height);

                if (!data.length) {
                    if (summaryBlock) summaryBlock.innerHTML = '<em>No data available</em>';
                    if (insightBlock) insightBlock.innerHTML = '';
                    return;
                }

                const padding = 70;
                const chartHeight = canvas.height - padding * 2;
                const chartWidth = canvas.width - padding * 2;
                const values = data.map(item => item.value);
                const maxValue = Math.max(...values);
                const minValue = Math.min(...values, 0);
                const range = maxValue - minValue || 1;
                const safeMax = maxValue === 0 ? 1 : maxValue;

                // Draw title
                ctx.fillStyle = '#0A3D62';
                ctx.font = 'bold 18px Segoe UI';
                ctx.textAlign = 'center';
                ctx.fillText(`${agg.toUpperCase()} of ${metric} by ${groupCol}`, canvas.width / 2, 30);

                // Draw axes
                ctx.beginPath();
                ctx.moveTo(padding, padding);
                ctx.lineTo(padding, canvas.height - padding);
                ctx.lineTo(canvas.width - padding, canvas.height - padding);
                ctx.strokeStyle = '#0A3D62';
                ctx.lineWidth = 2;
                ctx.stroke();

                // Draw grid and y-axis labels
                ctx.font = '12px Segoe UI';
                ctx.textAlign = 'right';
                ctx.textBaseline = 'middle';
                const yTicks = 5;
                for (let i = 0; i <= yTicks; i++) {
                    const tickValue = minValue + (range / yTicks) * i;
                    const y = canvas.height - padding - ((tickValue - minValue) / range) * chartHeight;
                    
                    if (showGrid && i > 0 && i < yTicks) {
                        ctx.strokeStyle = 'rgba(10, 61, 98, 0.1)';
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(padding, y);
                        ctx.lineTo(canvas.width - padding, y);
                        ctx.stroke();
                    }
                    
                    ctx.fillStyle = '#0A3D62';
                    ctx.fillText(formatNumber(tickValue, range >= 1000 ? 0 : 1), padding - 12, y);
                }

                // Draw chart based on type
                if (chartType === 'bar') {
                    drawBarChart(data, ctx, canvas, padding, chartHeight, chartWidth, minValue, range, showValues);
                } else if (chartType === 'line') {
                    drawLineChart(data, ctx, canvas, padding, chartHeight, chartWidth, minValue, range, showValues);
                } else {
                    drawScatterPlot(data, ctx, canvas, padding, chartHeight, chartWidth, minValue, range);
                }

                // Update summary
                if (summaryBlock) {
                    const summaryRows = data.map(item => ({
                        [groupCol]: item.label,
                        [`${agg}_${metric}`]: Number(item.value.toFixed(2)),
                        'Count': item.count
                    }));
                    const total = values.reduce((acc, val) => acc + val, 0);
                    const average = total / values.length;
                    summaryBlock.innerHTML = renderTable(summaryRows) + 
                        `<div style="margin-top:12px;"><strong>Overall ${agg}:</strong> ${formatNumber(total, total >= 1000 ? 0 : 1)}<br><strong>Average across groups:</strong> ${formatNumber(average, average >= 1000 ? 0 : 1)}</div>`;
                }

                // Update insights
                if (insightBlock) {
                    const topEntry = data.reduce((best, item) => item.value > best.value ? item : best, data[0]);
                    const bottomEntry = data.reduce((worst, item) => item.value < worst.value ? item : worst, data[0]);
                    const total = values.reduce((acc, val) => acc + val, 0);
                    const topShare = total ? ((topEntry.value / total) * 100).toFixed(1) : '0.0';
                    const spread = maxValue - minValue;
                    const spreadPct = minValue ? ((spread / minValue) * 100).toFixed(1) : 'N/A';
                    
                    insightBlock.innerHTML = `
<strong>📊 Key Insights:</strong><br>
&bull; <strong>Top performer:</strong> ${topEntry.label} with ${formatNumber(topEntry.value, topEntry.value >= 1000 ? 0 : 1)} (${topShare}% of total)<br>
&bull; <strong>Bottom:</strong> ${bottomEntry.label} with ${formatNumber(bottomEntry.value, bottomEntry.value >= 1000 ? 0 : 1)}<br>
&bull; <strong>Range:</strong> ${formatNumber(spread, spread >= 1000 ? 0 : 1)}${spreadPct !== 'N/A' ? ` (${spreadPct}% variation)` : ''}<br>
&bull; <strong>Groups analyzed:</strong> ${data.length} categories`;
                }

                // Update legend
                if (legendBlock) {
                    legendBlock.innerHTML = `<span class="legend-item"><span class="legend-swatch" style="background:#1B9CFC;"></span>${metric} (${agg})</span>`;
                }
            }

            function drawBarChart(data, ctx, canvas, padding, chartHeight, chartWidth, minValue, range, showValues) {
                const barWidth = (chartWidth / data.length) * 0.7;
                const barGap = (chartWidth / data.length) * 0.3;
                
                ctx.textAlign = 'center';
                data.forEach((item, idx) => {
                    const value = item.value;
                    const barHeight = ((value - minValue) / range) * chartHeight;
                    const x = padding + idx * (barWidth + barGap) + barGap / 2;
                    const y = canvas.height - padding - barHeight;
                    
                    // Draw bar with gradient
                    const gradient = ctx.createLinearGradient(x, y, x, y + barHeight);
                    gradient.addColorStop(0, '#1B9CFC');
                    gradient.addColorStop(1, '#82C4FA');
                    ctx.fillStyle = gradient;
                    ctx.fillRect(x, y, barWidth, barHeight);
                    
                    // Draw label
                    ctx.fillStyle = '#0A3D62';
                    ctx.font = '11px Segoe UI';
                    ctx.textBaseline = 'top';
                    ctx.save();
                    ctx.translate(x + barWidth / 2, canvas.height - padding + 8);
                    ctx.rotate(Math.PI / 6);
                    ctx.fillText(item.label, 0, 0);
                    ctx.restore();
                    
                    // Draw value on top if enabled
                    if (showValues) {
                        ctx.textBaseline = 'bottom';
                        ctx.font = 'bold 11px Segoe UI';
                        ctx.fillText(formatNumber(value, value >= 1000 ? 0 : 1), x + barWidth / 2, y - 4);
                    }
                });
            }

            function drawLineChart(data, ctx, canvas, padding, chartHeight, chartWidth, minValue, range, showValues) {
                const step = data.length > 1 ? chartWidth / (data.length - 1) : 0;
                
                // Draw line
                ctx.strokeStyle = '#1B9CFC';
                ctx.lineWidth = 3;
                ctx.beginPath();
                data.forEach((item, idx) => {
                    const value = item.value;
                    const x = padding + idx * step;
                    const y = canvas.height - padding - ((value - minValue) / range) * chartHeight;
                    if (idx === 0) {
                        ctx.moveTo(x, y);
                    } else {
                        ctx.lineTo(x, y);
                    }
                });
                ctx.stroke();
                
                // Draw points
                ctx.textAlign = 'center';
                ctx.font = '11px Segoe UI';
                data.forEach((item, idx) => {
                    const value = item.value;
                    const x = padding + idx * step;
                    const y = canvas.height - padding - ((value - minValue) / range) * chartHeight;
                    
                    // Draw point
                    ctx.beginPath();
                    ctx.fillStyle = '#1B9CFC';
                    ctx.arc(x, y, 5, 0, Math.PI * 2);
                    ctx.fill();
                    
                    // Draw label
                    ctx.fillStyle = '#0A3D62';
                    ctx.textBaseline = 'top';
                    ctx.save();
                    ctx.translate(x, canvas.height - padding + 8);
                    ctx.rotate(Math.PI / 6);
                    ctx.fillText(item.label, 0, 0);
                    ctx.restore();
                    
                    // Draw value if enabled
                    if (showValues) {
                        ctx.textBaseline = 'bottom';
                        ctx.font = 'bold 10px Segoe UI';
                        ctx.fillText(formatNumber(value, value >= 1000 ? 0 : 1), x, y - 8);
                    }
                });
            }

            function drawScatterPlot(data, ctx, canvas, padding, chartHeight, chartWidth, minValue, range) {
                const step = data.length > 1 ? chartWidth / (data.length - 1) : chartWidth / 2;
                
                ctx.textAlign = 'center';
                ctx.font = '11px Segoe UI';
                data.forEach((item, idx) => {
                    const value = item.value;
                    const x = padding + idx * step;
                    const y = canvas.height - padding - ((value - minValue) / range) * chartHeight;
                    
                    // Draw point
                    ctx.beginPath();
                    ctx.fillStyle = 'rgba(27, 156, 252, 0.6)';
                    ctx.arc(x, y, 8, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.strokeStyle = '#1B9CFC';
                    ctx.lineWidth = 2;
                    ctx.stroke();
                    
                    // Draw label
                    ctx.fillStyle = '#0A3D62';
                    ctx.textBaseline = 'top';
                    ctx.save();
                    ctx.translate(x, canvas.height - padding + 8);
                    ctx.rotate(Math.PI / 6);
                    ctx.fillText(item.label, 0, 0);
                    ctx.restore();
                });
            }

            function updateDistribution() {
                console.log('updateDistribution called');
                if (!distCtx || !distCanvas) {
                    console.error('Distribution canvas or context not available', { 
                        distCtx: !!distCtx, 
                        distCanvas: !!distCanvas 
                    });
                    return;
                }
                if (!distMetricSelect) {
                    console.error('Distribution metric select not found');
                    return;
                }
                
                const metric = distMetricSelect.value;
                console.log('Distribution metric:', metric);
                const values = employeeData.map(row => row[metric]).filter(val => typeof val === 'number');
                
                if (!values.length) return;
                
                // Calculate statistics
                const sorted = [...values].sort((a, b) => a - b);
                const min = sorted[0];
                const max = sorted[sorted.length - 1];
                const mean = values.reduce((acc, val) => acc + val, 0) / values.length;
                const median = sorted.length % 2 ? sorted[Math.floor(sorted.length / 2)] : 
                    (sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2;
                const q1 = sorted[Math.floor(sorted.length * 0.25)];
                const q3 = sorted[Math.floor(sorted.length * 0.75)];
                const range = max - min;
                
                // Create histogram
                const bins = 10;
                const binWidth = range / bins;
                const histogram = Array(bins).fill(0);
                values.forEach(val => {
                    const binIndex = Math.min(Math.floor((val - min) / binWidth), bins - 1);
                    histogram[binIndex]++;
                });
                
                // Draw histogram
                distCtx.clearRect(0, 0, distCanvas.width, distCanvas.height);
                const padding = 50;
                const chartHeight = distCanvas.height - padding * 2;
                const chartWidth = distCanvas.width - padding * 2;
                const maxCount = Math.max(...histogram);
                const barWidth = chartWidth / bins;
                
                // Title
                distCtx.fillStyle = '#0A3D62';
                distCtx.font = 'bold 14px Segoe UI';
                distCtx.textAlign = 'center';
                distCtx.fillText(`Distribution of ${metric}`, distCanvas.width / 2, 20);
                
                // Draw bars
                histogram.forEach((count, idx) => {
                    const barHeight = (count / maxCount) * chartHeight;
                    const x = padding + idx * barWidth;
                    const y = distCanvas.height - padding - barHeight;
                    
                    const gradient = distCtx.createLinearGradient(x, y, x, y + barHeight);
                    gradient.addColorStop(0, '#1B9CFC');
                    gradient.addColorStop(1, '#82C4FA');
                    distCtx.fillStyle = gradient;
                    distCtx.fillRect(x + 2, y, barWidth - 4, barHeight);
                });
                
                // Draw axes
                distCtx.strokeStyle = '#0A3D62';
                distCtx.lineWidth = 2;
                distCtx.beginPath();
                distCtx.moveTo(padding, padding);
                distCtx.lineTo(padding, distCanvas.height - padding);
                distCtx.lineTo(distCanvas.width - padding, distCanvas.height - padding);
                distCtx.stroke();
                
                // Update summary
                if (distSummary) {
                    distSummary.innerHTML = `
<strong>Distribution Statistics:</strong><br>
&bull; <strong>Mean:</strong> ${formatNumber(mean, mean >= 1000 ? 0 : 2)}<br>
&bull; <strong>Median:</strong> ${formatNumber(median, median >= 1000 ? 0 : 2)}<br>
&bull; <strong>Range:</strong> ${formatNumber(min, min >= 1000 ? 0 : 2)} to ${formatNumber(max, max >= 1000 ? 0 : 2)}<br>
&bull; <strong>Q1/Q3:</strong> ${formatNumber(q1, q1 >= 1000 ? 0 : 2)} / ${formatNumber(q3, q3 >= 1000 ? 0 : 2)}<br>
&bull; <strong>Sample size:</strong> ${values.length} observations`;
                }
            }

            // Event listeners
            if (updateButton) {
                updateButton.addEventListener('click', updateChart);
            }
            if (groupSelect) groupSelect.addEventListener('change', updateChart);
            if (metricSelect) metricSelect.addEventListener('change', updateChart);
            if (aggSelect) aggSelect.addEventListener('change', updateChart);
            if (sortSelect) sortSelect.addEventListener('change', updateChart);
            if (chartTypeSelect) chartTypeSelect.addEventListener('change', updateChart);
            if (showValuesCheck) showValuesCheck.addEventListener('change', updateChart);
            if (showGridCheck) showGridCheck.addEventListener('change', updateChart);
            
            if (showDistButton) {
                showDistButton.addEventListener('click', updateDistribution);
            }
            if (distMetricSelect) {
                distMetricSelect.addEventListener('change', updateDistribution);
            }

            // Initial render
            if (ctx && canvas && groupSelect && metricSelect && aggSelect) {
                updateChart();
            }
            if (distCtx && distCanvas && distMetricSelect) {
                updateDistribution();
            }
        }

        function setupQuiz() {
            const button = document.getElementById('gradeQuiz');
            const result = document.getElementById('quizResult');
            
            button.addEventListener('click', () => {
                const answers = {
                    q1: 'left',
                    q2: 'salarySeries',
                    q3: 'fillnaMean',
                    q4: 'setIndex',
                    q5: 'contains',
                    q6: 'nlargest'
                };
                
                let score = 0;
                let feedback = [];
                
                Object.keys(answers).forEach(question => {
                    const selected = document.querySelector(`input[name="${question}"]:checked`);
                    if (selected && selected.value === answers[question]) {
                        score++;
                    }
                });
                
                // Generate feedback message
                let message = '';
                let emoji = '';
                let bgColor = '';
                let textColor = '';
                
                if (score === 6) {
                    emoji = '🎉🏆';
                    message = 'Perfect Score! You are a Pandas Master!';
                    bgColor = '#d4edda';
                    textColor = '#155724';
                } else if (score >= 5) {
                    emoji = '🎯';
                    message = 'Excellent! Almost perfect!';
                    bgColor = '#d1ecf1';
                    textColor = '#0c5460';
                } else if (score >= 4) {
                    emoji = '👍';
                    message = 'Great job! Keep practicing!';
                    bgColor = '#d1ecf1';
                    textColor = '#0c5460';
                } else if (score >= 3) {
                    emoji = '📚';
                    message = 'Good start! Review the sections above.';
                    bgColor = '#fff3cd';
                    textColor = '#856404';
                } else {
                    emoji = '🔄';
                    message = 'Keep learning! Try the interactive demos again.';
                    bgColor = '#f8d7da';
                    textColor = '#721c24';
                }
                
                result.innerHTML = `
                    <div style="background: ${bgColor}; color: ${textColor}; padding: 20px; border-radius: 10px; border: 2px solid ${textColor};">
                        <div style="font-size: 32px; margin-bottom: 10px;">${emoji}</div>
                        <div style="font-size: 24px; font-weight: 700; margin-bottom: 8px;">Score: ${score} / 6</div>
                        <div style="font-size: 18px;">${message}</div>
                    </div>
                `;
                
                // Scroll to result
                result.scrollIntoView({ behavior: 'smooth', block: 'center' });
            });
        }

        document.addEventListener('DOMContentLoaded', () => {
            activateTabs();
            generateCreationSection();
            generateInspectionSection();
            setupSelectionSection();
            setupAggregationSection();
            setupReshapingSection();
            setupSortingSection();
            setupStringOperationsSection();
            setupColumnOperationsSection();
            setupDataTypeSection();
            setupDuplicatesSection();
            setupConditionalSection();
            setupTimeSeriesSection();
            setupVisualsSection();
            setupQuiz();
        });
