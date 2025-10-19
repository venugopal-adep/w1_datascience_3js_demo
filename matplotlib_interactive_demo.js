        // Global variables
        let currentQuestionIndex = 0;
        let userAnswers = [];
        let quizStarted = false;

        // Tab switching functionality
        function showTab(tabName) {
            document.querySelectorAll('.tab-content').forEach(tab => {
                tab.classList.remove('active');
            });
            
            document.querySelectorAll('.nav-tab').forEach(tab => {
                tab.classList.remove('active');
            });
            
            document.getElementById(tabName).classList.add('active');
            event.target.classList.add('active');
        }

        // Update slider values
        document.addEventListener('DOMContentLoaded', function() {
            document.getElementById('lineWidth')?.addEventListener('input', function(e) {
                document.getElementById('lineWidthValue').textContent = e.target.value;
            });
            
            document.getElementById('scatterPoints')?.addEventListener('input', function(e) {
                document.getElementById('scatterPointsValue').textContent = e.target.value;
            });
            
            document.getElementById('scatterSize')?.addEventListener('input', function(e) {
                document.getElementById('scatterSizeValue').textContent = e.target.value;
            });
        });

        // Overview Functions
        function showQuickStartDemo() {
            const container = document.getElementById('quickStartChart');
            container.style.display = 'block';
            
            const canvas = document.getElementById('quickStartCanvas');
            const ctx = canvas.getContext('2d');
            
            // Clear canvas
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Setup
            const width = canvas.width;
            const height = canvas.height;
            const padding = 60;
            const plotWidth = width - 2 * padding;
            const plotHeight = height - 2 * padding;
            
            // Generate data
            const points = 100;
            const data = [];
            for (let i = 0; i < points; i++) {
                const x = (i / points) * 10;
                const y = Math.sin(x);
                data.push({ x, y });
            }
            
            // Draw axes
            ctx.strokeStyle = '#333';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(padding, padding);
            ctx.lineTo(padding, height - padding);
            ctx.lineTo(width - padding, height - padding);
            ctx.stroke();
            
            // Draw grid
            ctx.strokeStyle = '#ddd';
            ctx.lineWidth = 1;
            for (let i = 0; i <= 10; i++) {
                const x = padding + (i / 10) * plotWidth;
                ctx.beginPath();
                ctx.moveTo(x, padding);
                ctx.lineTo(x, height - padding);
                ctx.stroke();
                
                const y = padding + (i / 10) * plotHeight;
                ctx.beginPath();
                ctx.moveTo(padding, y);
                ctx.lineTo(width - padding, y);
                ctx.stroke();
            }
            
            // Draw sine wave
            ctx.strokeStyle = '#2962FF';
            ctx.lineWidth = 3;
            ctx.beginPath();
            
            data.forEach((point, i) => {
                const x = padding + (point.x / 10) * plotWidth;
                const y = height - padding - ((point.y + 1) / 2) * plotHeight;
                
                if (i === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            });
            
            ctx.stroke();
            
            // Draw labels
            ctx.fillStyle = '#333';
            ctx.font = 'bold 16px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('Simple Sine Wave', width / 2, 30);
            ctx.fillText('X-axis', width / 2, height - 20);
            
            ctx.save();
            ctx.translate(20, height / 2);
            ctx.rotate(-Math.PI / 2);
            ctx.fillText('Y-axis', 0, 0);
            ctx.restore();
        }

        // Line Plot Functions
        function createLinePlot() {
            const functionType = document.getElementById('lineFunctionType').value;
            const color = document.getElementById('lineColor').value;
            const style = document.getElementById('lineStyle').value;
            const width = parseInt(document.getElementById('lineWidth').value);
            
            const canvas = document.getElementById('lineCanvas');
            const ctx = canvas.getContext('2d');
            
            // Clear canvas
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            const canvasWidth = canvas.width;
            const canvasHeight = canvas.height;
            const padding = 60;
            const plotWidth = canvasWidth - 2 * padding;
            const plotHeight = canvasHeight - 2 * padding;
            
            // Generate data based on function type
            const points = 200;
            const data = [];
            let yMin = Infinity, yMax = -Infinity;
            
            for (let i = 0; i < points; i++) {
                const x = (i / points) * 10;
                let y;
                
                switch(functionType) {
                    case 'sin':
                        y = Math.sin(x);
                        break;
                    case 'cos':
                        y = Math.cos(x);
                        break;
                    case 'linear':
                        y = x;
                        break;
                    case 'quadratic':
                        y = x * x / 10;
                        break;
                    case 'exponential':
                        y = Math.exp(x / 5);
                        break;
                }
                
                data.push({ x, y });
                yMin = Math.min(yMin, y);
                yMax = Math.max(yMax, y);
            }
            
            // Draw axes
            ctx.strokeStyle = '#333';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(padding, padding);
            ctx.lineTo(padding, canvasHeight - padding);
            ctx.lineTo(canvasWidth - padding, canvasHeight - padding);
            ctx.stroke();
            
            // Draw grid
            ctx.strokeStyle = '#e0e0e0';
            ctx.lineWidth = 1;
            for (let i = 0; i <= 10; i++) {
                const x = padding + (i / 10) * plotWidth;
                ctx.beginPath();
                ctx.moveTo(x, padding);
                ctx.lineTo(x, canvasHeight - padding);
                ctx.stroke();
                
                const y = padding + (i / 10) * plotHeight;
                ctx.beginPath();
                ctx.moveTo(padding, y);
                ctx.lineTo(canvasWidth - padding, y);
                ctx.stroke();
            }
            
            // Map color name to hex
            const colorMap = {
                'blue': '#2962FF',
                'red': '#F44336',
                'green': '#4CAF50',
                'orange': '#FF6F00',
                'purple': '#9C27B0'
            };
            
            // Draw line
            ctx.strokeStyle = colorMap[color];
            ctx.lineWidth = width;
            
            if (style === 'dashed') {
                ctx.setLineDash([10, 5]);
            } else if (style === 'dotted') {
                ctx.setLineDash([2, 3]);
            } else if (style === 'dashdot') {
                ctx.setLineDash([10, 5, 2, 5]);
            } else {
                ctx.setLineDash([]);
            }
            
            ctx.beginPath();
            
            data.forEach((point, i) => {
                const x = padding + (point.x / 10) * plotWidth;
                const y = canvasHeight - padding - ((point.y - yMin) / (yMax - yMin)) * plotHeight;
                
                if (i === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            });
            
            ctx.stroke();
            ctx.setLineDash([]);
            
            // Draw title
            ctx.fillStyle = '#333';
            ctx.font = 'bold 18px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(`${functionType.charAt(0).toUpperCase() + functionType.slice(1)} Function`, canvasWidth / 2, 30);
            
            // Show code
            const styleMap = {
                'solid': '-',
                'dashed': '--',
                'dotted': ':',
                'dashdot': '-.'
            };
            
            document.getElementById('lineCode').innerHTML = `
                <div class="code-block"><pre>
import matplotlib.pyplot as plt
import numpy as np

x = np.linspace(0, 10, 200)
y = np.${functionType}(x)  # or your function

plt.figure(figsize=(10, 6))
plt.plot(x, y, '${color[0]}${styleMap[style]}', linewidth=${width})
plt.xlabel('X-axis')
plt.ylabel('Y-axis')
plt.title('${functionType.charAt(0).toUpperCase() + functionType.slice(1)} Function')
plt.grid(True)
plt.show()
</pre>                </div>
            `;
        }

        function createMultiLinePlot() {
            const showSin = document.getElementById('showSin').checked;
            const showCos = document.getElementById('showCos').checked;
            const showTan = document.getElementById('showTan').checked;
            const showGrid = document.getElementById('showGrid').checked;
            const showLegend = document.getElementById('showLegend').checked;
            
            const canvas = document.getElementById('multiLineCanvas');
            const ctx = canvas.getContext('2d');
            
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            const canvasWidth = canvas.width;
            const canvasHeight = canvas.height;
            const padding = 60;
            const plotWidth = canvasWidth - 2 * padding;
            const plotHeight = canvasHeight - 2 * padding;
            
            // Generate data
            const points = 200;
            const xData = [];
            const sinData = [];
            const cosData = [];
            const tanData = [];
            
            for (let i = 0; i < points; i++) {
                const x = (i / points) * (2 * Math.PI);
                xData.push(x);
                sinData.push(Math.sin(x));
                cosData.push(Math.cos(x));
                const tanVal = Math.tan(x);
                tanData.push(tanVal > 3 ? 3 : tanVal < -3 ? -3 : tanVal);
            }
            
            // Draw axes
            ctx.strokeStyle = '#333';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(padding, padding);
            ctx.lineTo(padding, canvasHeight - padding);
            ctx.lineTo(canvasWidth - padding, canvasHeight - padding);
            ctx.stroke();
            
            // Draw grid
            if (showGrid) {
                ctx.strokeStyle = '#e0e0e0';
                ctx.lineWidth = 1;
                for (let i = 0; i <= 10; i++) {
                    const x = padding + (i / 10) * plotWidth;
                    ctx.beginPath();
                    ctx.moveTo(x, padding);
                    ctx.lineTo(x, canvasHeight - padding);
                    ctx.stroke();
                    
                    const y = padding + (i / 10) * plotHeight;
                    ctx.beginPath();
                    ctx.moveTo(padding, y);
                    ctx.lineTo(canvasWidth - padding, y);
                    ctx.stroke();
                }
            }
            
            // Draw center line at y=0
            const centerY = padding + plotHeight / 2;
            ctx.strokeStyle = '#999';
            ctx.lineWidth = 1;
            ctx.setLineDash([5, 5]);
            ctx.beginPath();
            ctx.moveTo(padding, centerY);
            ctx.lineTo(canvasWidth - padding, centerY);
            ctx.stroke();
            ctx.setLineDash([]);
            
            // Draw lines
            if (showSin) {
                ctx.strokeStyle = '#2962FF';
                ctx.lineWidth = 2;
                ctx.beginPath();
                sinData.forEach((y, i) => {
                    const x = padding + (i / points) * plotWidth;
                    const yPos = centerY - (y / 2) * (plotHeight / 2);
                    if (i === 0) ctx.moveTo(x, yPos);
                    else ctx.lineTo(x, yPos);
                });
                ctx.stroke();
            }
            
            if (showCos) {
                ctx.strokeStyle = '#F44336';
                ctx.lineWidth = 2;
                ctx.beginPath();
                cosData.forEach((y, i) => {
                    const x = padding + (i / points) * plotWidth;
                    const yPos = centerY - (y / 2) * (plotHeight / 2);
                    if (i === 0) ctx.moveTo(x, yPos);
                    else ctx.lineTo(x, yPos);
                });
                ctx.stroke();
            }
            
            if (showTan) {
                ctx.strokeStyle = '#4CAF50';
                ctx.lineWidth = 2;
                ctx.beginPath();
                let isDrawing = false;
                tanData.forEach((y, i) => {
                    const x = padding + (i / points) * plotWidth;
                    const yPos = centerY - (y / 6) * (plotHeight / 2);
                    
                    if (Math.abs(y) < 2.9) {
                        if (!isDrawing) {
                            ctx.moveTo(x, yPos);
                            isDrawing = true;
                        } else {
                            ctx.lineTo(x, yPos);
                        }
                    } else {
                        isDrawing = false;
                    }
                });
                ctx.stroke();
            }
            
            // Draw title
            ctx.fillStyle = '#333';
            ctx.font = 'bold 18px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('Trigonometric Functions', canvasWidth / 2, 30);
            
            // Draw legend
            if (showLegend) {
                const legendX = canvasWidth - padding - 120;
                const legendY = padding + 20;
                
                ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
                ctx.fillRect(legendX - 10, legendY - 10, 110, 80);
                ctx.strokeStyle = '#333';
                ctx.strokeRect(legendX - 10, legendY - 10, 110, 80);
                
                if (showSin) {
                    ctx.strokeStyle = '#2962FF';
                    ctx.lineWidth = 3;
                    ctx.beginPath();
                    ctx.moveTo(legendX, legendY + 5);
                    ctx.lineTo(legendX + 30, legendY + 5);
                    ctx.stroke();
                    ctx.fillStyle = '#333';
                    ctx.font = '14px Arial';
                    ctx.textAlign = 'left';
                    ctx.fillText('sin(x)', legendX + 35, legendY + 10);
                }
                
                if (showCos) {
                    ctx.strokeStyle = '#F44336';
                    ctx.lineWidth = 3;
                    ctx.beginPath();
                    ctx.moveTo(legendX, legendY + 30);
                    ctx.lineTo(legendX + 30, legendY + 30);
                    ctx.stroke();
                    ctx.fillStyle = '#333';
                    ctx.font = '14px Arial';
                    ctx.fillText('cos(x)', legendX + 35, legendY + 35);
                }
                
                if (showTan) {
                    ctx.strokeStyle = '#4CAF50';
                    ctx.lineWidth = 3;
                    ctx.beginPath();
                    ctx.moveTo(legendX, legendY + 55);
                    ctx.lineTo(legendX + 30, legendY + 55);
                    ctx.stroke();
                    ctx.fillStyle = '#333';
                    ctx.font = '14px Arial';
                    ctx.fillText('tan(x)', legendX + 35, legendY + 60);
                }
            }
            
            // Show code
            let codeLines = ['import matplotlib.pyplot as plt', 'import numpy as np', '', 'x = np.linspace(0, 2*np.pi, 200)', ''];
            
            if (showSin) codeLines.push('plt.plot(x, np.sin(x), label="sin(x)", color="blue")');
            if (showCos) codeLines.push('plt.plot(x, np.cos(x), label="cos(x)", color="red")');
            if (showTan) codeLines.push('plt.plot(x, np.tan(x), label="tan(x)", color="green")');
            
            codeLines.push('');
            if (showGrid) codeLines.push('plt.grid(True)');
            if (showLegend) codeLines.push('plt.legend()');
            codeLines.push('plt.title("Trigonometric Functions")');
            codeLines.push('plt.show()');
            
            document.getElementById('multiLineCode').innerHTML = `
                <div class="code-block"><pre>${codeLines.join('\n')}</pre></div>
            `;
        }

        function createCustomLinePlot() {
            const xInput = document.getElementById('customX').value;
            const yInput = document.getElementById('customY').value;
            const title = document.getElementById('plotTitle').value;
            const xLabel = document.getElementById('xLabel').value;
            const yLabel = document.getElementById('yLabel').value;
            const resultDiv = document.getElementById('customLineResult');
            
            try {
                const xData = xInput.split(',').map(v => parseFloat(v.trim()));
                const yData = yInput.split(',').map(v => parseFloat(v.trim()));
                
                if (xData.some(isNaN) || yData.some(isNaN)) {
                    throw new Error('Invalid numbers in data');
                }
                
                if (xData.length !== yData.length) {
                    throw new Error('X and Y must have the same length');
                }
                
                if (xData.length < 2) {
                    throw new Error('Need at least 2 data points');
                }
                
                const canvas = document.getElementById('customLineCanvas');
                const ctx = canvas.getContext('2d');
                
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                
                const canvasWidth = canvas.width;
                const canvasHeight = canvas.height;
                const padding = 80;
                const plotWidth = canvasWidth - 2 * padding;
                const plotHeight = canvasHeight - 2 * padding;
                
                const xMin = Math.min(...xData);
                const xMax = Math.max(...xData);
                const yMin = Math.min(...yData);
                const yMax = Math.max(...yData);
                
                // Draw axes
                ctx.strokeStyle = '#333';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(padding, padding);
                ctx.lineTo(padding, canvasHeight - padding);
                ctx.lineTo(canvasWidth - padding, canvasHeight - padding);
                ctx.stroke();
                
                // Draw grid
                ctx.strokeStyle = '#e0e0e0';
                ctx.lineWidth = 1;
                for (let i = 0; i <= 10; i++) {
                    const x = padding + (i / 10) * plotWidth;
                    ctx.beginPath();
                    ctx.moveTo(x, padding);
                    ctx.lineTo(x, canvasHeight - padding);
                    ctx.stroke();
                    
                    const y = padding + (i / 10) * plotHeight;
                    ctx.beginPath();
                    ctx.moveTo(padding, y);
                    ctx.lineTo(canvasWidth - padding, y);
                    ctx.stroke();
                }
                
                // Draw line and points
                ctx.strokeStyle = '#FF6F00';
                ctx.fillStyle = '#FF6F00';
                ctx.lineWidth = 3;
                ctx.beginPath();
                
                xData.forEach((x, i) => {
                    const xPos = padding + ((x - xMin) / (xMax - xMin)) * plotWidth;
                    const yPos = canvasHeight - padding - ((yData[i] - yMin) / (yMax - yMin)) * plotHeight;
                    
                    if (i === 0) {
                        ctx.moveTo(xPos, yPos);
                    } else {
                        ctx.lineTo(xPos, yPos);
                    }
                });
                
                ctx.stroke();
                
                // Draw points
                xData.forEach((x, i) => {
                    const xPos = padding + ((x - xMin) / (xMax - xMin)) * plotWidth;
                    const yPos = canvasHeight - padding - ((yData[i] - yMin) / (yMax - yMin)) * plotHeight;
                    
                    ctx.beginPath();
                    ctx.arc(xPos, yPos, 5, 0, 2 * Math.PI);
                    ctx.fill();
                });
                
                // Draw labels
                ctx.fillStyle = '#333';
                ctx.font = 'bold 18px Arial';
                ctx.textAlign = 'center';
                ctx.fillText(title, canvasWidth / 2, 30);
                
                ctx.font = '14px Arial';
                ctx.fillText(xLabel, canvasWidth / 2, canvasHeight - 20);
                
                ctx.save();
                ctx.translate(20, canvasHeight / 2);
                ctx.rotate(-Math.PI / 2);
                ctx.fillText(yLabel, 0, 0);
                ctx.restore();
                
                // Draw axis values
                ctx.font = '12px Arial';
                ctx.textAlign = 'center';
                for (let i = 0; i <= 5; i++) {
                    const x = padding + (i / 5) * plotWidth;
                    const val = xMin + (i / 5) * (xMax - xMin);
                    ctx.fillText(val.toFixed(1), x, canvasHeight - padding + 20);
                }
                
                ctx.textAlign = 'right';
                for (let i = 0; i <= 5; i++) {
                    const y = canvasHeight - padding - (i / 5) * plotHeight;
                    const val = yMin + (i / 5) * (yMax - yMin);
                    ctx.fillText(val.toFixed(1), padding - 10, y + 5);
                }
                
                resultDiv.innerHTML = `
                    <div class="result-box">
                        <h3>✅ Plot Created Successfully!</h3>
                        <p><strong>Data Points:</strong> ${xData.length}</p>
                        <p><strong>X Range:</strong> ${xMin.toFixed(2)} to ${xMax.toFixed(2)}</p>
                        <p><strong>Y Range:</strong> ${yMin.toFixed(2)} to ${yMax.toFixed(2)}</p>
                    </div>
                    <div class="code-block"><pre>
import matplotlib.pyplot as plt

x = [${xInput}]
y = [${yInput}]

plt.figure(figsize=(10, 6))
plt.plot(x, y, 'o-', color='orange', linewidth=2, markersize=8)
plt.xlabel('${xLabel}')
plt.ylabel('${yLabel}')
plt.title('${title}')
plt.grid(True)
plt.show()
</pre>                    </div>
                `;
                
            } catch (error) {
                resultDiv.innerHTML = `
                    <div class="error-box">
                        <h3>❌ Error</h3>
                        <p>${error.message}</p>
                    </div>
                `;
            }
        }

        // Scatter Plot Functions
        function createScatterPlot() {
            const pattern = document.getElementById('scatterPattern').value;
            const numPoints = parseInt(document.getElementById('scatterPoints').value);
            const color = document.getElementById('scatterColor').value;
            const size = parseInt(document.getElementById('scatterSize').value);
            
            const canvas = document.getElementById('scatterCanvas');
            const ctx = canvas.getContext('2d');
            
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            const canvasWidth = canvas.width;
            const canvasHeight = canvas.height;
            const padding = 60;
            const plotWidth = canvasWidth - 2 * padding;
            const plotHeight = canvasHeight - 2 * padding;
            
            // Generate data based on pattern
            const data = [];
            
            for (let i = 0; i < numPoints; i++) {
                let x, y;
                
                switch(pattern) {
                    case 'positive':
                        x = Math.random();
                        y = x + (Math.random() - 0.5) * 0.3;
                        break;
                    case 'negative':
                        x = Math.random();
                        y = 1 - x + (Math.random() - 0.5) * 0.3;
                        break;
                    case 'random':
                        x = Math.random();
                        y = Math.random();
                        break;
                    case 'quadratic':
                        x = Math.random();
                        y = x * x + (Math.random() - 0.5) * 0.1;
                        break;
                    case 'clusters':
                        const cluster = Math.floor(Math.random() * 3);
                        const centers = [[0.25, 0.25], [0.75, 0.75], [0.5, 0.5]];
                        x = centers[cluster][0] + (Math.random() - 0.5) * 0.3;
                        y = centers[cluster][1] + (Math.random() - 0.5) * 0.3;
                        break;
                }
                
                data.push({ x: Math.max(0, Math.min(1, x)), y: Math.max(0, Math.min(1, y)) });
            }
            
            // Draw axes
            ctx.strokeStyle = '#333';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(padding, padding);
            ctx.lineTo(padding, canvasHeight - padding);
            ctx.lineTo(canvasWidth - padding, canvasHeight - padding);
            ctx.stroke();
            
            // Draw grid
            ctx.strokeStyle = '#e0e0e0';
            ctx.lineWidth = 1;
            for (let i = 0; i <= 10; i++) {
                const x = padding + (i / 10) * plotWidth;
                ctx.beginPath();
                ctx.moveTo(x, padding);
                ctx.lineTo(x, canvasHeight - padding);
                ctx.stroke();
                
                const y = padding + (i / 10) * plotHeight;
                ctx.beginPath();
                ctx.moveTo(padding, y);
                ctx.lineTo(canvasWidth - padding, y);
                ctx.stroke();
            }
            
            // Draw points
            ctx.fillStyle = color;
            data.forEach(point => {
                const x = padding + point.x * plotWidth;
                const y = canvasHeight - padding - point.y * plotHeight;
                
                ctx.beginPath();
                ctx.arc(x, y, size / 10, 0, 2 * Math.PI);
                ctx.fill();
            });
            
            // Draw title
            ctx.fillStyle = '#333';
            ctx.font = 'bold 18px Arial';
            ctx.textAlign = 'center';
            const patternNames = {
                'positive': 'Positive Correlation',
                'negative': 'Negative Correlation',
                'random': 'No Correlation',
                'quadratic': 'Quadratic Relationship',
                'clusters': 'Clustered Data'
            };
            ctx.fillText(patternNames[pattern], canvasWidth / 2, 30);
            
            // Draw labels
            ctx.font = '14px Arial';
            ctx.fillText('X Variable', canvasWidth / 2, canvasHeight - 20);
            
            ctx.save();
            ctx.translate(20, canvasHeight / 2);
            ctx.rotate(-Math.PI / 2);
            ctx.fillText('Y Variable', 0, 0);
            ctx.restore();
            
            // Show code
            document.getElementById('scatterCode').innerHTML = `
                <div class="code-block"><pre>
import matplotlib.pyplot as plt
import numpy as np

# Generate data (${pattern} pattern)
np.random.seed(42)
x = np.random.rand(${numPoints})
y = # ... pattern-specific calculation

plt.figure(figsize=(10, 8))
plt.scatter(x, y, s=${size}, color='${color}', alpha=0.6)
plt.xlabel('X Variable')
plt.ylabel('Y Variable')
plt.title('${patternNames[pattern]}')
plt.grid(True)
plt.show()
</pre>                </div>
            `;
        }

        function createColoredScatter() {
            const pattern = document.getElementById('coloredScatterPattern').value;
            const showColorbar = document.getElementById('showColorbar').checked;
            
            const canvas = document.getElementById('coloredScatterCanvas');
            const ctx = canvas.getContext('2d');
            
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            const canvasWidth = canvas.width;
            const canvasHeight = canvas.height;
            const padding = 60;
            const colorbarWidth = showColorbar ? 40 : 0;
            const plotWidth = canvasWidth - 2 * padding - colorbarWidth - 20;
            const plotHeight = canvasHeight - 2 * padding;
            
            // Generate data
            const numPoints = 100;
            const data = [];
            
            for (let i = 0; i < numPoints; i++) {
                const x = Math.random();
                const y = Math.random();
                let colorValue, sizeValue;
                
                switch(pattern) {
                    case 'gradient':
                        colorValue = x + y;
                        sizeValue = 5;
                        break;
                    case 'categories':
                        colorValue = Math.floor(Math.random() * 4);
                        sizeValue = 5;
                        break;
                    case 'size':
                        colorValue = Math.random();
                        sizeValue = 3 + Math.random() * 8;
                        break;
                }
                
                data.push({ x, y, color: colorValue, size: sizeValue });
            }
            
            // Draw axes
            ctx.strokeStyle = '#333';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(padding, padding);
            ctx.lineTo(padding, canvasHeight - padding);
            ctx.lineTo(canvasWidth - padding - colorbarWidth - 20, canvasHeight - padding);
            ctx.stroke();
            
            // Draw grid
            ctx.strokeStyle = '#e0e0e0';
            ctx.lineWidth = 1;
            for (let i = 0; i <= 10; i++) {
                const x = padding + (i / 10) * plotWidth;
                ctx.beginPath();
                ctx.moveTo(x, padding);
                ctx.lineTo(x, canvasHeight - padding);
                ctx.stroke();
                
                const y = padding + (i / 10) * plotHeight;
                ctx.beginPath();
                ctx.moveTo(padding, y);
                ctx.lineTo(canvasWidth - padding - colorbarWidth - 20, y);
                ctx.stroke();
            }
            
            // Draw points
            data.forEach(point => {
                const x = padding + point.x * plotWidth;
                const y = canvasHeight - padding - point.y * plotHeight;
                
                let color;
                if (pattern === 'gradient') {
                    const hue = (point.color / 2) * 240;
                    color = `hsl(${hue}, 70%, 50%)`;
                } else if (pattern === 'categories') {
                    const colors = ['#FF6F00', '#2962FF', '#4CAF50', '#9C27B0'];
                    color = colors[point.color];
                } else {
                    const hue = point.color * 360;
                    color = `hsl(${hue}, 70%, 50%)`;
                }
                
                ctx.fillStyle = color;
                ctx.globalAlpha = 0.7;
                ctx.beginPath();
                ctx.arc(x, y, point.size, 0, 2 * Math.PI);
                ctx.fill();
            });
            
            ctx.globalAlpha = 1;
            
            // Draw colorbar
            if (showColorbar && pattern === 'gradient') {
                const colorbarX = canvasWidth - padding - colorbarWidth;
                const gradient = ctx.createLinearGradient(0, canvasHeight - padding, 0, padding);
                
                for (let i = 0; i <= 10; i++) {
                    const hue = (i / 10) * 240;
                    gradient.addColorStop(i / 10, `hsl(${hue}, 70%, 50%)`);
                }
                
                ctx.fillStyle = gradient;
                ctx.fillRect(colorbarX, padding, colorbarWidth, plotHeight);
                
                ctx.strokeStyle = '#333';
                ctx.strokeRect(colorbarX, padding, colorbarWidth, plotHeight);
                
                ctx.fillStyle = '#333';
                ctx.font = '12px Arial';
                ctx.textAlign = 'left';
                ctx.fillText('High', colorbarX + colorbarWidth + 5, padding + 10);
                ctx.fillText('Low', colorbarX + colorbarWidth + 5, canvasHeight - padding);
            }
            
            // Draw title
            ctx.fillStyle = '#333';
            ctx.font = 'bold 18px Arial';
            ctx.textAlign = 'center';
            const patternNames = {
                'gradient': 'Color Gradient Scatter',
                'categories': 'Categorical Scatter',
                'size': 'Variable Size Scatter'
            };
            ctx.fillText(patternNames[pattern], canvasWidth / 2, 30);
            
            // Show code
            let codeText = `
import matplotlib.pyplot as plt
import numpy as np

x = np.random.rand(100)
y = np.random.rand(100)
`;
            
            if (pattern === 'gradient') {
                codeText += `colors = x + y

plt.scatter(x, y, c=colors, cmap='viridis', s=50)
plt.colorbar(label='Color Value')`;
            } else if (pattern === 'categories') {
                codeText += `categories = np.random.randint(0, 4, 100)

plt.scatter(x, y, c=categories, cmap='Set1', s=50)`;
            } else {
                codeText += `sizes = 30 + np.random.rand(100) * 200

plt.scatter(x, y, c=np.random.rand(100), s=sizes, cmap='hsv', alpha=0.6)`;
            }
            
            codeText += `
plt.xlabel('X Variable')
plt.ylabel('Y Variable')
plt.title('${patternNames[pattern]}')
plt.show()`;
            
            document.getElementById('coloredScatterCode').innerHTML = `
                <div class="code-block"><pre>${codeText}</pre></div>
            `;
        }

        // Bar Chart Functions
        function createBarChart() {
            const categoriesInput = document.getElementById('barCategories').value;
            const valuesInput = document.getElementById('barValues').value;
            const color = document.getElementById('barColor').value;
            const showValues = document.getElementById('barShowValues').checked;
            
            try {
                const categories = categoriesInput.split(',').map(c => c.trim());
                const values = valuesInput.split(',').map(v => parseFloat(v.trim()));
                
                if (values.some(isNaN)) throw new Error('Invalid values');
                if (categories.length !== values.length) throw new Error('Categories and values must have same length');
                
                const canvas = document.getElementById('barCanvas');
                const ctx = canvas.getContext('2d');
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                
                const canvasWidth = canvas.width;
                const canvasHeight = canvas.height;
                const padding = 80;
                const plotWidth = canvasWidth - 2 * padding;
                const plotHeight = canvasHeight - 2 * padding;
                
                const maxValue = Math.max(...values);
                const barWidth = plotWidth / (categories.length * 2);
                const spacing = barWidth;
                
                // Draw axes
                ctx.strokeStyle = '#333';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(padding, padding);
                ctx.lineTo(padding, canvasHeight - padding);
                ctx.lineTo(canvasWidth - padding, canvasHeight - padding);
                ctx.stroke();
                
                // Draw bars
                ctx.fillStyle = color;
                values.forEach((value, i) => {
                    const barHeight = (value / maxValue) * plotHeight;
                    const x = padding + spacing + i * (barWidth + spacing);
                    const y = canvasHeight - padding - barHeight;
                    
                    ctx.fillRect(x, y, barWidth, barHeight);
                    
                    // Draw value on bar
                    if (showValues) {
                        ctx.fillStyle = '#333';
                        ctx.font = 'bold 14px Arial';
                        ctx.textAlign = 'center';
                        ctx.fillText(value, x + barWidth / 2, y - 5);
                        ctx.fillStyle = color;
                    }
                });
                
                // Draw category labels
                ctx.fillStyle = '#333';
                ctx.font = '12px Arial';
                ctx.textAlign = 'center';
                categories.forEach((cat, i) => {
                    const x = padding + spacing + i * (barWidth + spacing) + barWidth / 2;
                    ctx.save();
                    ctx.translate(x, canvasHeight - padding + 15);
                    ctx.rotate(-Math.PI / 6);
                    ctx.fillText(cat, 0, 0);
                    ctx.restore();
                });
                
                // Draw title
                ctx.font = 'bold 18px Arial';
                ctx.textAlign = 'center';
                ctx.fillText('Bar Chart', canvasWidth / 2, 30);
                
                // Y-axis labels
                ctx.font = '12px Arial';
                ctx.textAlign = 'right';
                for (let i = 0; i <= 5; i++) {
                    const value = (maxValue / 5) * i;
                    const y = canvasHeight - padding - (i / 5) * plotHeight;
                    ctx.fillText(value.toFixed(0), padding - 10, y + 5);
                }
                
                document.getElementById('barCode').innerHTML = `
                    <div class="code-block"><pre>
import matplotlib.pyplot as plt

categories = [${categories.map(c => `'${c}'`).join(', ')}]
values = [${values.join(', ')}]

plt.figure(figsize=(10, 6))
plt.bar(categories, values, color='${color}')
plt.xlabel('Categories')
plt.ylabel('Values')
plt.title('Bar Chart')
plt.xticks(rotation=30)
plt.tight_layout()
plt.show()
</pre>                    </div>
                `;
                
            } catch (error) {
                alert('Error: ' + error.message);
            }
        }

        function createHorizontalBarChart() {
            const categoriesInput = document.getElementById('hbarCategories').value;
            const valuesInput = document.getElementById('hbarValues').value;
            
            try {
                const categories = categoriesInput.split(',').map(c => c.trim());
                const values = valuesInput.split(',').map(v => parseFloat(v.trim()));
                
                if (values.some(isNaN)) throw new Error('Invalid values');
                if (categories.length !== values.length) throw new Error('Categories and values must have same length');
                
                const canvas = document.getElementById('hbarCanvas');
                const ctx = canvas.getContext('2d');
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                
                const canvasWidth = canvas.width;
                const canvasHeight = canvas.height;
                const padding = 100;
                const plotWidth = canvasWidth - 2 * padding;
                const plotHeight = canvasHeight - 2 * padding;
                
                const maxValue = Math.max(...values);
                const barHeight = plotHeight / (categories.length * 2);
                const spacing = barHeight;
                
                // Draw axes
                ctx.strokeStyle = '#333';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(padding, padding);
                ctx.lineTo(padding, canvasHeight - padding);
                ctx.lineTo(canvasWidth - padding, canvasHeight - padding);
                ctx.stroke();
                
                // Color palette
                const colors = ['#2196F3', '#1976D2', '#64B5F6', '#42A5F5', '#1E88E5'];
                
                // Draw bars
                values.forEach((value, i) => {
                    const barWidth = (value / maxValue) * plotWidth;
                    const y = padding + spacing + i * (barHeight + spacing);
                    
                    ctx.fillStyle = colors[i % colors.length];
                    ctx.fillRect(padding, y, barWidth, barHeight);
                    
                    // Draw value
                    ctx.fillStyle = '#333';
                    ctx.font = 'bold 12px Arial';
                    ctx.textAlign = 'left';
                    ctx.fillText(value, padding + barWidth + 5, y + barHeight / 2 + 4);
                });
                
                // Draw category labels
                ctx.fillStyle = '#333';
                ctx.font = '12px Arial';
                ctx.textAlign = 'right';
                categories.forEach((cat, i) => {
                    const y = padding + spacing + i * (barHeight + spacing) + barHeight / 2;
                    ctx.fillText(cat, padding - 10, y + 4);
                });
                
                // Draw title
                ctx.font = 'bold 18px Arial';
                ctx.textAlign = 'center';
                ctx.fillText('Horizontal Bar Chart', canvasWidth / 2, 30);
                
                document.getElementById('hbarCode').innerHTML = `
                    <div class="code-block"><pre>
import matplotlib.pyplot as plt

categories = [${categories.map(c => `'${c}'`).join(', ')}]
values = [${values.join(', ')}]

plt.figure(figsize=(10, 6))
plt.barh(categories, values, color=['orange', 'blue', 'green', 'purple', 'red'])
plt.xlabel('Values')
plt.ylabel('Categories')
plt.title('Horizontal Bar Chart')
plt.tight_layout()
plt.show()
</pre>                    </div>
                `;
                
            } catch (error) {
                alert('Error: ' + error.message);
            }
        }

        function createGroupedBarChart() {
            const categoriesInput = document.getElementById('groupedCategories').value;
            const values1Input = document.getElementById('groupedValues1').value;
            const values2Input = document.getElementById('groupedValues2').value;
            const label1 = document.getElementById('group1Label').value;
            const label2 = document.getElementById('group2Label').value;
            
            try {
                const categories = categoriesInput.split(',').map(c => c.trim());
                const values1 = values1Input.split(',').map(v => parseFloat(v.trim()));
                const values2 = values2Input.split(',').map(v => parseFloat(v.trim()));
                
                if (values1.some(isNaN) || values2.some(isNaN)) throw new Error('Invalid values');
                if (categories.length !== values1.length || categories.length !== values2.length) {
                    throw new Error('All arrays must have same length');
                }
                
                const canvas = document.getElementById('groupedBarCanvas');
                const ctx = canvas.getContext('2d');
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                
                const canvasWidth = canvas.width;
                const canvasHeight = canvas.height;
                const padding = 80;
                const plotWidth = canvasWidth - 2 * padding;
                const plotHeight = canvasHeight - 2 * padding;
                
                const maxValue = Math.max(...values1, ...values2);
                const groupWidth = plotWidth / categories.length;
                const barWidth = groupWidth / 3;
                
                // Draw axes
                ctx.strokeStyle = '#333';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(padding, padding);
                ctx.lineTo(padding, canvasHeight - padding);
                ctx.lineTo(canvasWidth - padding, canvasHeight - padding);
                ctx.stroke();
                
                // Draw bars
                categories.forEach((cat, i) => {
                    const x = padding + i * groupWidth + groupWidth / 4;
                    
                    // Group 1
                    const barHeight1 = (values1[i] / maxValue) * plotHeight;
                    const y1 = canvasHeight - padding - barHeight1;
                    ctx.fillStyle = '#2196F3';
                    ctx.fillRect(x, y1, barWidth, barHeight1);
                    
                    // Group 2
                    const barHeight2 = (values2[i] / maxValue) * plotHeight;
                    const y2 = canvasHeight - padding - barHeight2;
                    ctx.fillStyle = '#1976D2';
                    ctx.fillRect(x + barWidth, y2, barWidth, barHeight2);
                });
                
                // Draw category labels
                ctx.fillStyle = '#333';
                ctx.font = '12px Arial';
                ctx.textAlign = 'center';
                categories.forEach((cat, i) => {
                    const x = padding + i * groupWidth + groupWidth / 2;
                    ctx.fillText(cat, x, canvasHeight - padding + 20);
                });
                
                // Draw title
                ctx.font = 'bold 18px Arial';
                ctx.fillText('Grouped Bar Chart', canvasWidth / 2, 30);
                
                // Draw legend
                const legendX = canvasWidth - padding - 150;
                const legendY = padding + 20;
                
                ctx.fillStyle = '#2196F3';
                ctx.fillRect(legendX, legendY, 30, 15);
                ctx.fillStyle = '#333';
                ctx.font = '12px Arial';
                ctx.textAlign = 'left';
                ctx.fillText(label1, legendX + 35, legendY + 12);
                
                ctx.fillStyle = '#1976D2';
                ctx.fillRect(legendX, legendY + 25, 30, 15);
                ctx.fillStyle = '#333';
                ctx.fillText(label2, legendX + 35, legendY + 37);
                
                document.getElementById('groupedBarCode').innerHTML = `
                    <div class="code-block"><pre>
import matplotlib.pyplot as plt
import numpy as np

categories = [${categories.map(c => `'${c}'`).join(', ')}]
${label1}_values = [${values1.join(', ')}]
${label2}_values = [${values2.join(', ')}]

x = np.arange(len(categories))
width = 0.35

plt.figure(figsize=(10, 6))
plt.bar(x - width/2, ${label1}_values, width, label='${label1}', color='#2196F3')
plt.bar(x + width/2, ${label2}_values, width, label='${label2}', color='#1976D2')

plt.xlabel('Categories')
plt.ylabel('Values')
plt.title('Grouped Bar Chart')
plt.xticks(x, categories)
plt.legend()
plt.tight_layout()
plt.show()
</pre>                    </div>
                `;
                
            } catch (error) {
                alert('Error: ' + error.message);
            }
        }

        // Histogram Functions
        function createHistogram() {
            const distribution = document.getElementById('histDistribution').value;
            const numSamples = parseInt(document.getElementById('histSamples').value);
            const numBins = parseInt(document.getElementById('histBins').value);
            const color = document.getElementById('histColor').value;
            
            const canvas = document.getElementById('histCanvas');
            const ctx = canvas.getContext('2d');
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Generate data based on distribution
            const data = [];
            for (let i = 0; i < numSamples; i++) {
                let value;
                switch(distribution) {
                    case 'normal':
                        // Box-Muller transform for normal distribution
                        const u1 = Math.random();
                        const u2 = Math.random();
                        value = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2) * 10 + 50;
                        break;
                    case 'uniform':
                        value = Math.random() * 100;
                        break;
                    case 'exponential':
                        value = -Math.log(1 - Math.random()) * 20;
                        break;
                    case 'bimodal':
                        if (Math.random() < 0.5) {
                            value = Math.random() * 20 + 30;
                        } else {
                            value = Math.random() * 20 + 70;
                        }
                        break;
                }
                data.push(value);
            }
            
            // Create histogram bins
            const minValue = Math.min(...data);
            const maxValue = Math.max(...data);
            const binWidth = (maxValue - minValue) / numBins;
            const bins = new Array(numBins).fill(0);
            
            data.forEach(value => {
                const binIndex = Math.min(Math.floor((value - minValue) / binWidth), numBins - 1);
                bins[binIndex]++;
            });
            
            const canvasWidth = canvas.width;
            const canvasHeight = canvas.height;
            const padding = 80;
            const plotWidth = canvasWidth - 2 * padding;
            const plotHeight = canvasHeight - 2 * padding;
            
            const maxCount = Math.max(...bins);
            
            // Draw axes
            ctx.strokeStyle = '#333';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(padding, padding);
            ctx.lineTo(padding, canvasHeight - padding);
            ctx.lineTo(canvasWidth - padding, canvasHeight - padding);
            ctx.stroke();
            
            // Draw histogram bars
            ctx.fillStyle = color;
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 2;
            
            const barWidth = plotWidth / numBins;
            bins.forEach((count, i) => {
                const barHeight = (count / maxCount) * plotHeight;
                const x = padding + i * barWidth;
                const y = canvasHeight - padding - barHeight;
                
                ctx.fillRect(x, y, barWidth, barHeight);
                ctx.strokeRect(x, y, barWidth, barHeight);
            });
            
            // Draw title
            ctx.fillStyle = '#333';
            ctx.font = 'bold 18px Arial';
            ctx.textAlign = 'center';
            const distNames = {
                'normal': 'Normal Distribution',
                'uniform': 'Uniform Distribution',
                'exponential': 'Exponential Distribution',
                'bimodal': 'Bimodal Distribution'
            };
            ctx.fillText(`Histogram - ${distNames[distribution]}`, canvasWidth / 2, 30);
            
            // Draw labels
            ctx.font = '14px Arial';
            ctx.fillText('Value', canvasWidth / 2, canvasHeight - 20);
            
            ctx.save();
            ctx.translate(20, canvasHeight / 2);
            ctx.rotate(-Math.PI / 2);
            ctx.fillText('Frequency', 0, 0);
            ctx.restore();
            
            document.getElementById('histCode').innerHTML = `
                <div class="code-block"><pre>
import matplotlib.pyplot as plt
import numpy as np

# Generate data (${distribution} distribution)
np.random.seed(42)
data = np.random.${distribution === 'normal' ? 'normal(50, 10, ' + numSamples + ')' : 
                    distribution === 'uniform' ? 'uniform(0, 100, ' + numSamples + ')' : 
                    distribution === 'exponential' ? 'exponential(20, ' + numSamples + ')' : 
                    'choice([30, 70], ' + numSamples + ') + np.random.normal(0, 10, ' + numSamples + ')'}

plt.figure(figsize=(10, 6))
plt.hist(data, bins=${numBins}, color='${color}', edgecolor='white')
plt.xlabel('Value')
plt.ylabel('Frequency')
plt.title('Histogram - ${distNames[distribution]}')
plt.tight_layout()
plt.show()
</pre>                </div>
            `;
        }

        function createCustomHistogram() {
            const dataInput = document.getElementById('customHistData').value;
            const numBins = parseInt(document.getElementById('customHistBins').value);
            const showKDE = document.getElementById('showKDE').checked;
            const resultDiv = document.getElementById('customHistResult');
            
            try {
                const data = dataInput.split(',').map(v => parseFloat(v.trim()));
                
                if (data.some(isNaN)) throw new Error('Invalid data values');
                if (data.length < 3) throw new Error('Need at least 3 data points');
                
                const canvas = document.getElementById('customHistCanvas');
                const ctx = canvas.getContext('2d');
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                
                const canvasWidth = canvas.width;
                const canvasHeight = canvas.height;
                const padding = 80;
                const plotWidth = canvasWidth - 2 * padding;
                const plotHeight = canvasHeight - 2 * padding;
                
                // Create bins
                const minValue = Math.min(...data);
                const maxValue = Math.max(...data);
                const binWidth = (maxValue - minValue) / numBins;
                const bins = new Array(numBins).fill(0);
                
                data.forEach(value => {
                    const binIndex = Math.min(Math.floor((value - minValue) / binWidth), numBins - 1);
                    bins[binIndex]++;
                });
                
                const maxCount = Math.max(...bins);
                
                // Draw axes
                ctx.strokeStyle = '#333';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(padding, padding);
                ctx.lineTo(padding, canvasHeight - padding);
                ctx.lineTo(canvasWidth - padding, canvasHeight - padding);
                ctx.stroke();
                
                // Draw histogram
                ctx.fillStyle = '#2196F3';
                ctx.strokeStyle = '#fff';
                ctx.lineWidth = 2;
                
                const barWidth = plotWidth / numBins;
                bins.forEach((count, i) => {
                    const barHeight = (count / maxCount) * plotHeight;
                    const x = padding + i * barWidth;
                    const y = canvasHeight - padding - barHeight;
                    
                    ctx.fillRect(x, y, barWidth, barHeight);
                    ctx.strokeRect(x, y, barWidth, barHeight);
                });
                
                // Draw KDE curve if requested
                if (showKDE) {
                    ctx.strokeStyle = '#F44336';
                    ctx.lineWidth = 3;
                    ctx.beginPath();
                    
                    for (let i = 0; i < plotWidth; i++) {
                        const value = minValue + (i / plotWidth) * (maxValue - minValue);
                        let density = 0;
                        const bandwidth = (maxValue - minValue) / 10;
                        
                        data.forEach(d => {
                            const z = (value - d) / bandwidth;
                            density += Math.exp(-0.5 * z * z) / (bandwidth * Math.sqrt(2 * Math.PI));
                        });
                        
                        density = density / data.length;
                        const y = canvasHeight - padding - (density * maxCount * 0.8) * plotHeight;
                        
                        if (i === 0) {
                            ctx.moveTo(padding + i, y);
                        } else {
                            ctx.lineTo(padding + i, y);
                        }
                    }
                    
                    ctx.stroke();
                }
                
                // Draw title
                ctx.fillStyle = '#333';
                ctx.font = 'bold 18px Arial';
                ctx.textAlign = 'center';
                ctx.fillText('Custom Data Histogram', canvasWidth / 2, 30);
                
                // Statistics
                const mean = data.reduce((a, b) => a + b) / data.length;
                const variance = data.reduce((a, b) => a + (b - mean) ** 2, 0) / data.length;
                const stdDev = Math.sqrt(variance);
                
                resultDiv.innerHTML = `
                    <div class="result-box">
                        <h3>📊 Statistics</h3>
                        <p><strong>Count:</strong> ${data.length}</p>
                        <p><strong>Mean:</strong> ${mean.toFixed(2)}</p>
                        <p><strong>Std Dev:</strong> ${stdDev.toFixed(2)}</p>
                        <p><strong>Min:</strong> ${minValue.toFixed(2)}</p>
                        <p><strong>Max:</strong> ${maxValue.toFixed(2)}</p>
                    </div>
                    <div class="code-block"><pre>
import matplotlib.pyplot as plt

data = [${dataInput}]

plt.figure(figsize=(10, 6))
plt.hist(data, bins=${numBins}, color='#2196F3', edgecolor='white', density=${showKDE})
${showKDE ? "plt.plot(x, density, 'r-', linewidth=2)  # KDE curve" : ""}
plt.xlabel('Value')
plt.ylabel('${showKDE ? "Density" : "Frequency"}')
plt.title('Custom Data Histogram')
plt.tight_layout()
plt.show()
</pre>                    </div>
                `;
                
            } catch (error) {
                resultDiv.innerHTML = `
                    <div class="error-box">
                        <h3>❌ Error</h3>
                        <p>${error.message}</p>
                    </div>
                `;
            }
        }

        // Pie Chart Functions
        function createPieChart() {
            const labelsInput = document.getElementById('pieLabels').value;
            const valuesInput = document.getElementById('pieValues').value;
            const showPercent = document.getElementById('pieShowPercent').checked;
            const explode = document.getElementById('pieExplode').checked;
            
            try {
                const labels = labelsInput.split(',').map(l => l.trim());
                const values = valuesInput.split(',').map(v => parseFloat(v.trim()));
                
                if (values.some(isNaN)) throw new Error('Invalid values');
                if (labels.length !== values.length) throw new Error('Labels and values must have same length');
                
                const canvas = document.getElementById('pieCanvas');
                const ctx = canvas.getContext('2d');
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                
                const centerX = canvas.width / 2;
                const centerY = canvas.height / 2;
                const radius = Math.min(canvas.width, canvas.height) / 3;
                
                const total = values.reduce((a, b) => a + b, 0);
                const colors = ['#2196F3', '#1976D2', '#64B5F6', '#42A5F5', '#1E88E5', '#0D47A1'];
                
                let currentAngle = -Math.PI / 2;
                let maxValueIndex = values.indexOf(Math.max(...values));
                
                values.forEach((value, i) => {
                    const sliceAngle = (value / total) * 2 * Math.PI;
                    const endAngle = currentAngle + sliceAngle;
                    
                    let cx = centerX;
                    let cy = centerY;
                    
                    // Explode largest slice
                    if (explode && i === maxValueIndex) {
                        const midAngle = currentAngle + sliceAngle / 2;
                        cx += Math.cos(midAngle) * 20;
                        cy += Math.sin(midAngle) * 20;
                    }
                    
                    // Draw slice
                    ctx.fillStyle = colors[i % colors.length];
                    ctx.beginPath();
                    ctx.moveTo(cx, cy);
                    ctx.arc(cx, cy, radius, currentAngle, endAngle);
                    ctx.closePath();
                    ctx.fill();
                    
                    ctx.strokeStyle = '#fff';
                    ctx.lineWidth = 3;
                    ctx.stroke();
                    
                    // Draw label
                    const labelAngle = currentAngle + sliceAngle / 2;
                    const labelRadius = radius * 0.7;
                    const labelX = cx + Math.cos(labelAngle) * labelRadius;
                    const labelY = cy + Math.sin(labelAngle) * labelRadius;
                    
                    ctx.fillStyle = '#fff';
                    ctx.font = 'bold 14px Arial';
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    
                    if (showPercent) {
                        const percent = ((value / total) * 100).toFixed(1);
                        ctx.fillText(`${percent}%`, labelX, labelY);
                    }
                    
                    // Draw legend
                    const legendX = 50;
                    const legendY = 50 + i * 30;
                    
                    ctx.fillStyle = colors[i % colors.length];
                    ctx.fillRect(legendX, legendY, 20, 20);
                    
                    ctx.fillStyle = '#333';
                    ctx.font = '12px Arial';
                    ctx.textAlign = 'left';
                    ctx.fillText(`${labels[i]}: ${value}`, legendX + 25, legendY + 15);
                    
                    currentAngle = endAngle;
                });
                
                // Draw title
                ctx.fillStyle = '#333';
                ctx.font = 'bold 18px Arial';
                ctx.textAlign = 'center';
                ctx.fillText('Pie Chart', canvas.width / 2, 25);
                
                document.getElementById('pieCode').innerHTML = `
                    <div class="code-block"><pre>
import matplotlib.pyplot as plt

labels = [${labels.map(l => `'${l}'`).join(', ')}]
sizes = [${values.join(', ')}]
colors = ['#2196F3', '#1976D2', '#64B5F6', '#42A5F5', '#1E88E5', '#0D47A1']
${explode ? "explode = (0.1, 0, 0, 0)  # explode largest slice" : ""}

plt.figure(figsize=(10, 8))
plt.pie(sizes, labels=labels, colors=colors, autopct='%1.1f%%'${explode ? ", explode=explode" : ""})
plt.title('Pie Chart')
plt.axis('equal')
plt.show()
</pre>                    </div>
                `;
                
            } catch (error) {
                alert('Error: ' + error.message);
            }
        }

        function createDonutChart() {
            const labelsInput = document.getElementById('donutLabels').value;
            const valuesInput = document.getElementById('donutValues').value;
            const holeSize = parseInt(document.getElementById('donutHoleSize').value);
            
            try {
                const labels = labelsInput.split(',').map(l => l.trim());
                const values = valuesInput.split(',').map(v => parseFloat(v.trim()));
                
                if (values.some(isNaN)) throw new Error('Invalid values');
                if (labels.length !== values.length) throw new Error('Labels and values must have same length');
                
                const canvas = document.getElementById('donutCanvas');
                const ctx = canvas.getContext('2d');
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                
                const centerX = canvas.width / 2;
                const centerY = canvas.height / 2;
                const outerRadius = Math.min(canvas.width, canvas.height) / 3;
                const innerRadius = outerRadius * (holeSize / 100);
                
                const total = values.reduce((a, b) => a + b, 0);
                const colors = ['#2196F3', '#1976D2', '#64B5F6', '#42A5F5'];
                
                let currentAngle = -Math.PI / 2;
                
                values.forEach((value, i) => {
                    const sliceAngle = (value / total) * 2 * Math.PI;
                    const endAngle = currentAngle + sliceAngle;
                    
                    // Draw outer arc
                    ctx.fillStyle = colors[i % colors.length];
                    ctx.beginPath();
                    ctx.arc(centerX, centerY, outerRadius, currentAngle, endAngle);
                    ctx.arc(centerX, centerY, innerRadius, endAngle, currentAngle, true);
                    ctx.closePath();
                    ctx.fill();
                    
                    ctx.strokeStyle = '#fff';
                    ctx.lineWidth = 3;
                    ctx.stroke();
                    
                    // Draw label
                    const labelAngle = currentAngle + sliceAngle / 2;
                    const labelRadius = (outerRadius + innerRadius) / 2;
                    const labelX = centerX + Math.cos(labelAngle) * labelRadius;
                    const labelY = centerY + Math.sin(labelAngle) * labelRadius;
                    
                    const percent = ((value / total) * 100).toFixed(1);
                    ctx.fillStyle = '#fff';
                    ctx.font = 'bold 14px Arial';
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.fillText(`${percent}%`, labelX, labelY);
                    
                    // Draw legend
                    const legendX = 50;
                    const legendY = 50 + i * 30;
                    
                    ctx.fillStyle = colors[i % colors.length];
                    ctx.fillRect(legendX, legendY, 20, 20);
                    
                    ctx.fillStyle = '#333';
                    ctx.font = '12px Arial';
                    ctx.textAlign = 'left';
                    ctx.fillText(`${labels[i]}: ${value}`, legendX + 25, legendY + 15);
                    
                    currentAngle = endAngle;
                });
                
                // Draw center text
                ctx.fillStyle = '#333';
                ctx.font = 'bold 20px Arial';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText('Total', centerX, centerY - 10);
                ctx.font = 'bold 24px Arial';
                ctx.fillText(total, centerX, centerY + 15);
                
                // Draw title
                ctx.font = 'bold 18px Arial';
                ctx.fillText('Donut Chart', canvas.width / 2, 25);
                
                document.getElementById('donutCode').innerHTML = `
                    <div class="code-block"><pre>
import matplotlib.pyplot as plt

labels = [${labels.map(l => `'${l}'`).join(', ')}]
sizes = [${values.join(', ')}]
colors = ['#2196F3', '#1976D2', '#64B5F6', '#42A5F5']

plt.figure(figsize=(10, 8))
plt.pie(sizes, labels=labels, colors=colors, autopct='%1.1f%%', 
        startangle=90, wedgeprops={'width': ${1 - holeSize/100}})
plt.title('Donut Chart')
plt.axis('equal')
plt.show()
</pre>                    </div>
                `;
                
            } catch (error) {
                alert('Error: ' + error.message);
            }
        }

        // Update donut hole size display
        document.addEventListener('DOMContentLoaded', function() {
            document.getElementById('histSamples')?.addEventListener('input', function(e) {
                document.getElementById('histSamplesValue').textContent = e.target.value;
            });
            
            document.getElementById('histBins')?.addEventListener('input', function(e) {
                document.getElementById('histBinsValue').textContent = e.target.value;
            });
            
            document.getElementById('donutHoleSize')?.addEventListener('input', function(e) {
                document.getElementById('donutHoleSizeValue').textContent = e.target.value + '%';
            });
            
            document.getElementById('customTitleSize')?.addEventListener('input', function(e) {
                document.getElementById('customTitleSizeValue').textContent = e.target.value;
            });
            
            document.getElementById('markerSize')?.addEventListener('input', function(e) {
                document.getElementById('markerSizeValue').textContent = e.target.value;
            });
            
            document.getElementById('polarPoints')?.addEventListener('input', function(e) {
                document.getElementById('polarPointsValue').textContent = e.target.value;
            });
            
            document.getElementById('contourLevels')?.addEventListener('input', function(e) {
                document.getElementById('contourLevelsValue').textContent = e.target.value;
            });
        
                // New controls
                document.getElementById('errorbarPoints')?.addEventListener('input', function(e) {
                    document.getElementById('errorbarPointsValue').textContent = e.target.value;
                });
                document.getElementById('stemPoints')?.addEventListener('input', function(e) {
                    document.getElementById('stemPointsValue').textContent = e.target.value;
                });
                document.getElementById('hexbinPoints')?.addEventListener('input', function(e) {
                    document.getElementById('hexbinPointsValue').textContent = e.target.value;
                });
            
            // KDE controls
            document.getElementById('kdeSamples')?.addEventListener('input', function(e) {
                document.getElementById('kdeSamplesValue').textContent = e.target.value;
            });
            document.getElementById('kdeBandwidth')?.addEventListener('input', function(e) {
                document.getElementById('kdeBandwidthValue').textContent = (e.target.value / 10).toFixed(1);
            });
            
            // Pairplot controls
            document.getElementById('pairplotSamples')?.addEventListener('input', function(e) {
                document.getElementById('pairplotSamplesValue').textContent = e.target.value;
            });
            
            // Streamplot controls
            document.getElementById('streamDensity')?.addEventListener('input', function(e) {
                document.getElementById('streamDensityValue').textContent = e.target.value;
            });
            
            // Radar controls
            document.getElementById('radarCategories')?.addEventListener('input', function(e) {
                document.getElementById('radarCategoriesValue').textContent = e.target.value;
            });
            document.getElementById('radarDatasets')?.addEventListener('input', function(e) {
                document.getElementById('radarDatasetsValue').textContent = e.target.value;
            });
            
            // 3D Surface controls
            document.getElementById('surfaceResolution')?.addEventListener('input', function(e) {
                document.getElementById('surfaceResolutionValue').textContent = e.target.value;
            });
            document.getElementById('surfaceRotation')?.addEventListener('input', function(e) {
                document.getElementById('surfaceRotationValue').textContent = e.target.value + '°';
            });
            
            // Ridge Plot controls
            document.getElementById('ridgeNumCurves')?.addEventListener('input', function(e) {
                document.getElementById('ridgeNumCurvesValue').textContent = e.target.value;
            });
            document.getElementById('ridgeOverlap')?.addEventListener('input', function(e) {
                document.getElementById('ridgeOverlapValue').textContent = parseFloat(e.target.value).toFixed(1);
            });
            
            // ECDF controls
            document.getElementById('ecdfSamples')?.addEventListener('input', function(e) {
                document.getElementById('ecdfSamplesValue').textContent = e.target.value;
            });
                document.getElementById('errorbarPoints')?.dispatchEvent(new Event('input'));
                document.getElementById('stemPoints')?.dispatchEvent(new Event('input'));
                document.getElementById('hexbinPoints')?.dispatchEvent(new Event('input'));
            document.getElementById('kdeSamples')?.dispatchEvent(new Event('input'));
            document.getElementById('kdeBandwidth')?.dispatchEvent(new Event('input'));
            document.getElementById('pairplotSamples')?.dispatchEvent(new Event('input'));
            document.getElementById('streamDensity')?.dispatchEvent(new Event('input'));
            document.getElementById('radarCategories')?.dispatchEvent(new Event('input'));
            document.getElementById('radarDatasets')?.dispatchEvent(new Event('input'));
            document.getElementById('surfaceResolution')?.dispatchEvent(new Event('input'));
            document.getElementById('surfaceRotation')?.dispatchEvent(new Event('input'));
            document.getElementById('ridgeNumCurves')?.dispatchEvent(new Event('input'));
            document.getElementById('ridgeOverlap')?.dispatchEvent(new Event('input'));
            document.getElementById('ecdfSamples')?.dispatchEvent(new Event('input'));
        });

            // --- Additional Advanced plot functions ---
            function createViolinPlot() {
                const groups = parseInt(document.getElementById('violinGroups').value);
                const canvas = document.getElementById('violinCanvas');
                const ctx = canvas.getContext('2d');
                ctx.clearRect(0, 0, canvas.width, canvas.height);

                const width = canvas.width, height = canvas.height;
                const padding = 70;
                const plotWidth = width - 2 * padding;
                const plotHeight = height - 2 * padding;

                // Generate synthetic data for each group
                const data = [];
                for (let g = 0; g < groups; g++) {
                    data[g] = [];
                    for (let i = 0; i < 200; i++) {
                        data[g].push(50 + (g - (groups-1)/2) * 8 + (Math.random() - 0.5) * 20);
                    }
                }

                // Draw axes
                ctx.strokeStyle = '#333'; ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(padding, padding); ctx.lineTo(padding, height - padding);
                ctx.lineTo(width - padding, height - padding); ctx.stroke();

                // For each group compute kernel density (approx using histogram smoothing)
                data.forEach((vals, idx) => {
                    const bins = 50;
                    const minV = Math.min(...vals), maxV = Math.max(...vals);
                    const bw = (maxV - minV) / bins;
                    const hist = new Array(bins).fill(0);
                    vals.forEach(v => {
                        const bi = Math.min(Math.floor((v - minV) / bw), bins-1);
                        hist[bi]++;
                    });
                    // smooth
                    for (let i = 1; i < bins-1; i++) hist[i] = (hist[i-1] + hist[i] + hist[i+1]) / 3;

                    // scale density
                    const maxH = Math.max(...hist);
                    const centerX = padding + (idx + 0.5) * (plotWidth / groups);

                    ctx.fillStyle = 'rgba(33,150,243,0.4)'; ctx.strokeStyle = '#2196F3'; ctx.lineWidth = 1.5;
                    ctx.beginPath();
                    for (let i = 0; i < bins; i++) {
                        const dens = hist[i] / maxH;
                        const y = height - padding - (i / (bins-1)) * plotHeight;
                        const dx = dens * (plotWidth / (groups * 2));
                        if (i === 0) ctx.moveTo(centerX + dx, y);
                        else ctx.lineTo(centerX + dx, y);
                    }
                    for (let i = bins-1; i >= 0; i--) {
                        const dens = hist[i] / maxH;
                        const y = height - padding - (i / (bins-1)) * plotHeight;
                        const dx = dens * (plotWidth / (groups * 2));
                        ctx.lineTo(centerX - dx, y);
                    }
                    ctx.closePath(); ctx.fill(); ctx.stroke();
                });

                // Title
                ctx.fillStyle = '#333'; ctx.font = 'bold 18px Arial'; ctx.textAlign = 'center';
                ctx.fillText('Violin Plot (approx)', width/2, 30);

                // Code
                document.getElementById('violinCode').innerHTML = `
                    <div class="code-block"><pre>
    import matplotlib.pyplot as plt
    import numpy as np

    data = [np.random.normal(50 + i*5, 10, 200) for i in range(${groups})]
    plt.figure(figsize=(10,6))
    plt.violinplot(data, showmeans=True)
    plt.xticks(range(1, ${groups}+1), [f'G{i}' for i in range(1, ${groups}+1)])
    plt.title('Violin Plot')
    plt.tight_layout()
    plt.show()
    </pre></div>
                `;
            }

            function createErrorbarPlot() {
                const points = parseInt(document.getElementById('errorbarPoints').value);
                const canvas = document.getElementById('errorbarCanvas');
                const ctx = canvas.getContext('2d');
                ctx.clearRect(0,0,canvas.width,canvas.height);

                const width = canvas.width, height = canvas.height; const padding = 60;
                const plotW = width - 2*padding, plotH = height - 2*padding;

                const x = []; const y = []; const yerr = [];
                for (let i=0;i<points;i++) { x.push(i); const val = 10 + Math.sin(i/2)*5 + Math.random()*2; y.push(val); yerr.push(0.5 + Math.random()*1.5); }

                // axes
                ctx.strokeStyle='#333'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(padding,padding); ctx.lineTo(padding,height-padding); ctx.lineTo(width-padding,height-padding); ctx.stroke();

                // plot points and errorbars
                const yMin = Math.min(...y.map((v,i)=>v - yerr[i])); const yMax = Math.max(...y.map((v,i)=>v + yerr[i]));
                ctx.fillStyle='#2196F3'; ctx.strokeStyle='#2196F3'; ctx.lineWidth=2;
                x.forEach((xi,i)=>{
                    const xp = padding + (xi / (points-1)) * plotW;
                    const yp = height - padding - ((y[i]-yMin)/(yMax-yMin)) * plotH;
                    const yTop = height - padding - ((y[i]+yerr[i]-yMin)/(yMax-yMin)) * plotH;
                    const yBot = height - padding - ((y[i]-yerr[i]-yMin)/(yMax-yMin)) * plotH;
                    // error line
                    ctx.beginPath(); ctx.moveTo(xp, yTop); ctx.lineTo(xp, yBot); ctx.stroke();
                    // caps
                    ctx.beginPath(); ctx.moveTo(xp-6, yTop); ctx.lineTo(xp+6, yTop); ctx.stroke();
                    ctx.beginPath(); ctx.moveTo(xp-6, yBot); ctx.lineTo(xp+6, yBot); ctx.stroke();
                    // point
                    ctx.beginPath(); ctx.arc(xp, yp, 4,0,2*Math.PI); ctx.fill();
                });

                ctx.fillStyle='#333'; ctx.font='bold 18px Arial'; ctx.textAlign='center'; ctx.fillText('Errorbar Plot', width/2, 30);

                document.getElementById('errorbarCode').innerHTML = `
                    <div class="code-block"><pre>
    import matplotlib.pyplot as plt
    import numpy as np

    x = np.arange(${points})
    y = 10 + np.sin(x/2)*5 + np.random.rand(${points})*2
    yerr = 0.5 + np.random.rand(${points})*1.5

    plt.figure(figsize=(10,5))
    plt.errorbar(x, y, yerr=yerr, fmt='o-', ecolor='gray', capsize=4)
    plt.title('Errorbar Plot')
    plt.tight_layout()
    plt.show()
    </pre></div>
                `;
            }

            function createStemPlot() {
                const points = parseInt(document.getElementById('stemPoints').value);
                const canvas = document.getElementById('stemCanvas'); const ctx = canvas.getContext('2d'); ctx.clearRect(0,0,canvas.width,canvas.height);
                const width = canvas.width, height = canvas.height, padding=60;
                const plotW = width-2*padding, plotH = height-2*padding;
                const x=[]; const y=[];
                for (let i=0;i<points;i++) { x.push(i); y.push(Math.sin(i/3)*5 + Math.random()*2); }

                ctx.strokeStyle='#333'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(padding,padding); ctx.lineTo(padding,height-padding); ctx.lineTo(width-padding,height-padding); ctx.stroke();
                ctx.strokeStyle='#1976D2'; ctx.lineWidth=2;
                const yMin = Math.min(...y), yMax = Math.max(...y);
                for (let i=0;i<points;i++) {
                    const xp = padding + (i/(points-1))*plotW;
                    const yp = height-padding - ((y[i]-yMin)/(yMax-yMin))*plotH;
                    const baseY = height - padding;
                    // stem
                    ctx.beginPath(); ctx.moveTo(xp, baseY); ctx.lineTo(xp, yp); ctx.stroke();
                    // marker
                    ctx.beginPath(); ctx.arc(xp, yp, 4,0,2*Math.PI); ctx.fillStyle='#1976D2'; ctx.fill();
                }
                ctx.fillStyle='#333'; ctx.font='bold 18px Arial'; ctx.textAlign='center'; ctx.fillText('Stem Plot', width/2, 30);

                document.getElementById('stemCode').innerHTML = `
                    <div class="code-block"><pre>
    import matplotlib.pyplot as plt
    import numpy as np

    x = np.arange(${points})
    y = np.sin(x/3)*5 + np.random.rand(${points})*2

    plt.figure(figsize=(10,5))
    plt.stem(x, y, basefmt='k-')
    plt.title('Stem Plot')
    plt.tight_layout()
    plt.show()
    </pre></div>
                `;
            }

            function createQuiverPlot() {
                const density = parseInt(document.getElementById('quiverDensity').value);
                const canvas = document.getElementById('quiverCanvas'); const ctx = canvas.getContext('2d'); ctx.clearRect(0,0,canvas.width,canvas.height);
                const width = canvas.width, height = canvas.height, padding=60;
                const plotW = width-2*padding, plotH = height-2*padding;

                // create grid
                const nx = density, ny = density;
                for (let i=0;i<nx;i++){
                    for (let j=0;j<ny;j++){
                        const x = padding + (i/(nx-1))*plotW;
                        const y = padding + (j/(ny-1))*plotH;
                        // vector field (rotational)
                        const cx = x - (padding+plotW/2), cy = y - (padding+plotH/2);
                        const u = -cy/40; const v = cx/40;
                        // draw arrow
                        drawArrow(ctx, x, y, x+u*20, y+v*20, '#2196F3');
                    }
                }
                ctx.fillStyle='#333'; ctx.font='bold 18px Arial'; ctx.textAlign='center'; ctx.fillText('Quiver (Vector Field)', width/2, 30);

                document.getElementById('quiverCode').innerHTML = `
                    <div class="code-block"><pre>
    import matplotlib.pyplot as plt
    import numpy as np

    x, y = np.meshgrid(np.linspace(-2,2,${density}), np.linspace(-2,2,${density}))
    u = -y
    v = x
    plt.figure(figsize=(8,6))
    plt.quiver(x, y, u, v)
    plt.title('Quiver Plot (rotational field)')
    plt.tight_layout()
    plt.show()
    </pre></div>
                `;
            }

            function drawArrow(ctx, x1,y1, x2,y2, color) {
                ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 1.2;
                ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke();
                // arrowhead
                const angle = Math.atan2(y2-y1, x2-x1);
                const ah = 6;
                ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - ah*Math.cos(angle-Math.PI/6), y2 - ah*Math.sin(angle-Math.PI/6)); ctx.lineTo(x2 - ah*Math.cos(angle+Math.PI/6), y2 - ah*Math.sin(angle+Math.PI/6)); ctx.closePath(); ctx.fill();
            }

            function createHexbinPlot() {
                const pts = parseInt(document.getElementById('hexbinPoints').value);
                const canvas = document.getElementById('hexbinCanvas'); const ctx = canvas.getContext('2d'); ctx.clearRect(0,0,canvas.width,canvas.height);
                const width = canvas.width, height = canvas.height, padding=60;
                const plotW = width-2*padding, plotH = height-2*padding;

                const xs = []; const ys = [];
                for (let i=0;i<pts;i++){ xs.push(Math.random()*plotW); ys.push(Math.random()*plotH); }

                // simple hexbin binning
                const hexSize = 18;
                const cols = Math.ceil(plotW / (hexSize*1.5));
                const rows = Math.ceil(plotH / (hexSize*Math.sqrt(3)/2));
                const bins = Array.from({length: rows}, ()=>new Array(cols).fill(0));
                for (let k=0;k<pts;k++){
                    const cx = xs[k]; const cy = ys[k];
                    const col = Math.floor(cx / (hexSize*1.5));
                    const row = Math.floor(cy / (hexSize*Math.sqrt(3)/2));
                    if (row>=0 && row<rows && col>=0 && col<cols) bins[row][col]++;
                }
                const maxB = Math.max(...bins.flat());
                for (let r=0;r<rows;r++){
                    for (let c=0;c<cols;c++){
                        const b = bins[r][c];
                        if (b===0) continue;
                        const cx = padding + c*(hexSize*1.5) + (r%2? hexSize*0.75:0) + hexSize;
                        const cy = padding + r*(hexSize*Math.sqrt(3)/2) + hexSize;
                        const shade = Math.floor(255 - (b/maxB)*180);
                        ctx.fillStyle = `rgb(${shade},${shade},255)`;
                        drawHex(ctx, cx, cy, hexSize);
                    }
                }
                ctx.fillStyle='#333'; ctx.font='bold 18px Arial'; ctx.textAlign='center'; ctx.fillText('Hexbin Plot (approx)', width/2, 30);

                document.getElementById('hexbinCode').innerHTML = `
                    <div class="code-block"><pre>
    import matplotlib.pyplot as plt
    import numpy as np

    x = np.random.randn(${pts})
    y = np.random.randn(${pts})
    plt.figure(figsize=(10,5))
    plt.hexbin(x, y, gridsize=30, cmap='Blues')
    plt.colorbar(label='counts')
    plt.title('Hexbin Plot')
    plt.tight_layout()
    plt.show()
    </pre></div>
                `;
            }

            function drawHex(ctx, x, y, size) {
                const a = size;
                ctx.beginPath();
                for (let i=0;i<6;i++){
                    const ang = Math.PI/3 * i;
                    const xi = x + Math.cos(ang)*a;
                    const yi = y + Math.sin(ang)*a;
                    if (i===0) ctx.moveTo(xi, yi); else ctx.lineTo(xi, yi);
                }
                ctx.closePath(); ctx.fill();
            }

        // KDE Plot Function
        function createKDEPlot() {
            const distribution = document.getElementById('kdeDistribution').value;
            const numSamples = parseInt(document.getElementById('kdeSamples').value);
            const bandwidth = parseInt(document.getElementById('kdeBandwidth').value) / 10;
            const showHistogram = document.getElementById('kdeShowHistogram').checked;
            const showRug = document.getElementById('kdeShowRug').checked;
            
            const canvas = document.getElementById('kdeCanvas');
            const ctx = canvas.getContext('2d');
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            const width = canvas.width;
            const height = canvas.height;
            const padding = 70;
            const plotWidth = width - 2 * padding;
            const plotHeight = height - 2 * padding;
            
            // Generate data based on distribution
            const data = [];
            for (let i = 0; i < numSamples; i++) {
                let value;
                switch(distribution) {
                    case 'normal':
                        const u1 = Math.random();
                        const u2 = Math.random();
                        value = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2) * 1 + 5;
                        break;
                    case 'bimodal':
                        if (Math.random() < 0.5) {
                            value = 3 + Math.random() * 1.5;
                        } else {
                            value = 7 + Math.random() * 1.5;
                        }
                        break;
                    case 'skewed':
                        value = Math.pow(Math.random(), 0.5) * 8 + 1;
                        break;
                    case 'uniform':
                        value = Math.random() * 8 + 1;
                        break;
                }
                data.push(value);
            }
            
            const minValue = Math.min(...data);
            const maxValue = Math.max(...data);
            const range = maxValue - minValue;
            
            // Draw axes
            ctx.strokeStyle = '#333';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(padding, padding);
            ctx.lineTo(padding, height - padding);
            ctx.lineTo(width - padding, height - padding);
            ctx.stroke();
            
            // Draw histogram if enabled
            if (showHistogram) {
                const numBins = 30;
                const binWidth = range / numBins;
                const bins = new Array(numBins).fill(0);
                
                data.forEach(value => {
                    const binIndex = Math.min(Math.floor((value - minValue) / binWidth), numBins - 1);
                    bins[binIndex]++;
                });
                
                const maxCount = Math.max(...bins);
                const barWidth = plotWidth / numBins;
                
                ctx.fillStyle = 'rgba(33, 150, 243, 0.2)';
                ctx.strokeStyle = 'rgba(33, 150, 243, 0.5)';
                ctx.lineWidth = 1;
                
                bins.forEach((count, i) => {
                    const barHeight = (count / maxCount) * plotHeight * 0.8;
                    const x = padding + i * barWidth;
                    const y = height - padding - barHeight;
                    ctx.fillRect(x, y, barWidth, barHeight);
                    ctx.strokeRect(x, y, barWidth, barHeight);
                });
            }
            
            // Compute KDE
            const kdePoints = 200;
            const kdeValues = [];
            let maxDensity = 0;
            
            for (let i = 0; i < kdePoints; i++) {
                const x = minValue + (i / kdePoints) * range;
                let density = 0;
                
                data.forEach(d => {
                    const z = (x - d) / bandwidth;
                    density += Math.exp(-0.5 * z * z) / (bandwidth * Math.sqrt(2 * Math.PI));
                });
                
                density = density / numSamples;
                kdeValues.push(density);
                maxDensity = Math.max(maxDensity, density);
            }
            
            // Draw KDE curve
            ctx.strokeStyle = '#2196F3';
            ctx.lineWidth = 3;
            ctx.beginPath();
            
            for (let i = 0; i < kdePoints; i++) {
                const x = padding + (i / kdePoints) * plotWidth;
                const y = height - padding - (kdeValues[i] / maxDensity) * plotHeight * 0.8;
                
                if (i === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            }
            
            ctx.stroke();
            
            // Fill area under curve
            ctx.lineTo(width - padding, height - padding);
            ctx.lineTo(padding, height - padding);
            ctx.closePath();
            ctx.fillStyle = 'rgba(33, 150, 243, 0.1)';
            ctx.fill();
            
            // Draw rug plot if enabled
            if (showRug) {
                ctx.strokeStyle = '#F44336';
                ctx.lineWidth = 1;
                
                data.forEach(value => {
                    const x = padding + ((value - minValue) / range) * plotWidth;
                    ctx.beginPath();
                    ctx.moveTo(x, height - padding);
                    ctx.lineTo(x, height - padding + 10);
                    ctx.stroke();
                });
            }
            
            // Draw title and labels
            ctx.fillStyle = '#333';
            ctx.font = 'bold 18px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('Kernel Density Estimation', width / 2, 30);
            
            ctx.font = '14px Arial';
            ctx.fillText('Value', width / 2, height - 25);
            
            ctx.save();
            ctx.translate(25, height / 2);
            ctx.rotate(-Math.PI / 2);
            ctx.fillText('Density', 0, 0);
            ctx.restore();
            
            // Generate Python code
            const distNames = {
                'normal': 'Normal',
                'bimodal': 'Bimodal',
                'skewed': 'Skewed',
                'uniform': 'Uniform'
            };
            
            document.getElementById('kdeCode').innerHTML = `
                <div class="code-block"><pre>
import matplotlib.pyplot as plt
import numpy as np
import seaborn as sns

# Generate ${distNames[distribution]} distribution data
np.random.seed(42)
${distribution === 'normal' ? `data = np.random.normal(5, 1, ${numSamples})` :
  distribution === 'bimodal' ? `data = np.concatenate([np.random.normal(3, 0.5, ${Math.floor(numSamples/2)}), np.random.normal(7, 0.5, ${Math.ceil(numSamples/2)})])` :
  distribution === 'skewed' ? `data = np.random.exponential(2, ${numSamples}) + 1` :
  `data = np.random.uniform(1, 9, ${numSamples})`}

plt.figure(figsize=(10, 6))

# KDE plot using seaborn
sns.kdeplot(data, fill=True, color='#2196F3', linewidth=2${showHistogram ? ', alpha=0.5' : ''})

${showHistogram ? `# Add histogram
plt.hist(data, bins=30, density=True, alpha=0.3, color='#2196F3', edgecolor='white')` : ''}

${showRug ? `# Add rug plot
sns.rugplot(data, color='#F44336', height=0.05)` : ''}

plt.xlabel('Value')
plt.ylabel('Density')
plt.title('Kernel Density Estimation - ${distNames[distribution]} Distribution')
plt.grid(True, alpha=0.3)
plt.tight_layout()
plt.show()
</pre></div>
            `;
        }

        // Pairplot Function
        function createPairplot() {
            const numVars = parseInt(document.getElementById('pairplotVariables').value);
            const numSamples = parseInt(document.getElementById('pairplotSamples').value);
            const showDiag = document.getElementById('pairplotShowDiag').checked;
            
            const canvas = document.getElementById('pairplotCanvas');
            const ctx = canvas.getContext('2d');
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            const width = canvas.width;
            const height = canvas.height;
            const padding = 40;
            const cellSize = (width - 2 * padding) / numVars;
            
            // Generate correlated multivariate data
            const data = [];
            for (let v = 0; v < numVars; v++) {
                data[v] = [];
                for (let i = 0; i < numSamples; i++) {
                    // Create some correlation between variables
                    const base = Math.random();
                    const noise = (Math.random() - 0.5) * 0.5;
                    data[v].push(base * (v + 1) / numVars + noise);
                }
            }
            
            // Draw grid lines
            ctx.strokeStyle = '#ddd';
            ctx.lineWidth = 1;
            for (let i = 0; i <= numVars; i++) {
                const pos = padding + i * cellSize;
                ctx.beginPath();
                ctx.moveTo(pos, padding);
                ctx.lineTo(pos, height - padding);
                ctx.moveTo(padding, pos);
                ctx.lineTo(width - padding, pos);
                ctx.stroke();
            }
            
            // Draw each cell
            for (let row = 0; row < numVars; row++) {
                for (let col = 0; col < numVars; col++) {
                    const x = padding + col * cellSize;
                    const y = padding + row * cellSize;
                    
                    if (row === col && showDiag) {
                        // Diagonal: histogram
                        drawHistogramCell(ctx, x, y, cellSize, data[row]);
                    } else {
                        // Off-diagonal: scatter plot
                        drawScatterCell(ctx, x, y, cellSize, data[col], data[row]);
                    }
                }
            }
            
            // Draw labels
            ctx.fillStyle = '#333';
            ctx.font = 'bold 12px Arial';
            ctx.textAlign = 'center';
            
            for (let i = 0; i < numVars; i++) {
                const center = padding + i * cellSize + cellSize / 2;
                
                // Top labels
                ctx.fillText(`Var ${i + 1}`, center, padding - 10);
                
                // Left labels
                ctx.save();
                ctx.translate(padding - 10, center);
                ctx.rotate(-Math.PI / 2);
                ctx.fillText(`Var ${i + 1}`, 0, 0);
                ctx.restore();
            }
            
            // Title
            ctx.font = 'bold 18px Arial';
            ctx.fillText('Pairplot (Scatter Matrix)', width / 2, 25);
            
            // Generate Python code
            document.getElementById('pairplotCode').innerHTML = `
                <div class="code-block"><pre>
import matplotlib.pyplot as plt
import pandas as pd
import seaborn as sns
import numpy as np

# Generate sample data
np.random.seed(42)
data = pd.DataFrame({
${Array.from({length: numVars}, (_, i) => `    'Variable_${i+1}': np.random.randn(${numSamples}) + ${i*0.5}`).join(',\n')}
})

# Create pairplot
sns.pairplot(data${showDiag ? '' : ', diag_kind=None'}, height=2.5, aspect=1, 
             plot_kws={'alpha': 0.6, 's': 30},
             diag_kws={'bins': 20, 'edgecolor': 'white'})

plt.suptitle('Pairplot - ${numVars} Variables', y=1.01)
plt.tight_layout()
plt.show()
</pre></div>
            `;
        }
        
        function drawHistogramCell(ctx, x, y, size, data) {
            const bins = 10;
            const minVal = Math.min(...data);
            const maxVal = Math.max(...data);
            const range = maxVal - minVal;
            const binCounts = new Array(bins).fill(0);
            
            data.forEach(val => {
                const binIdx = Math.min(Math.floor((val - minVal) / range * bins), bins - 1);
                binCounts[binIdx]++;
            });
            
            const maxCount = Math.max(...binCounts);
            const binWidth = size / bins;
            
            ctx.fillStyle = 'rgba(33, 150, 243, 0.5)';
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 1;
            
            binCounts.forEach((count, i) => {
                const barHeight = (count / maxCount) * size * 0.8;
                const bx = x + i * binWidth;
                const by = y + size - barHeight;
                ctx.fillRect(bx, by, binWidth - 1, barHeight);
                ctx.strokeRect(bx, by, binWidth - 1, barHeight);
            });
        }
        
        function drawScatterCell(ctx, x, y, size, dataX, dataY) {
            const minX = Math.min(...dataX);
            const maxX = Math.max(...dataX);
            const minY = Math.min(...dataY);
            const maxY = Math.max(...dataY);
            
            ctx.fillStyle = 'rgba(33, 150, 243, 0.6)';
            
            for (let i = 0; i < dataX.length; i++) {
                const px = x + ((dataX[i] - minX) / (maxX - minX)) * size;
                const py = y + size - ((dataY[i] - minY) / (maxY - minY)) * size;
                
                ctx.beginPath();
                ctx.arc(px, py, 2, 0, 2 * Math.PI);
                ctx.fill();
            }
        }

        function createStreamplot() {
            const pattern = document.getElementById('streamPattern').value;
            const density = parseInt(document.getElementById('streamDensity').value);
            const showArrows = document.getElementById('streamArrows').checked;
            
            const canvas = document.getElementById('streamplotCanvas');
            const ctx = canvas.getContext('2d');
            const width = canvas.width;
            const height = canvas.height;
            
            // Clear canvas
            ctx.fillStyle = 'white';
            ctx.fillRect(0, 0, width, height);
            
            const margin = 60;
            const plotWidth = width - 2 * margin;
            const plotHeight = height - 2 * margin;
            
            // Create grid for vector field
            const gridX = [];
            const gridY = [];
            for (let i = 0; i <= density; i++) {
                gridX.push(-2 + (4 * i / density));
                gridY.push(-2 + (4 * i / density));
            }
            
            // Vector field function based on pattern
            function getVectorField(x, y) {
                let u, v;
                switch(pattern) {
                    case 'circular':
                        u = -y;
                        v = x;
                        break;
                    case 'wave':
                        u = Math.sin(y);
                        v = Math.cos(x);
                        break;
                    case 'vortex':
                        const r = Math.sqrt(x*x + y*y) + 0.1;
                        u = -y / r;
                        v = x / r;
                        break;
                    case 'saddle':
                        u = x;
                        v = -y;
                        break;
                }
                return {u, v};
            }
            
            // Draw streamlines
            const numStreams = 20;
            for (let s = 0; s < numStreams; s++) {
                const startX = -2 + Math.random() * 4;
                const startY = -2 + Math.random() * 4;
                
                const streamPoints = [];
                let x = startX, y = startY;
                const dt = 0.05;
                const maxSteps = 200;
                
                for (let step = 0; step < maxSteps; step++) {
                    const {u, v} = getVectorField(x, y);
                    const magnitude = Math.sqrt(u*u + v*v);
                    if (magnitude < 0.01) break;
                    
                    // Normalize and step forward
                    x += (u / magnitude) * dt;
                    y += (v / magnitude) * dt;
                    
                    // Check bounds
                    if (x < -2 || x > 2 || y < -2 || y > 2) break;
                    
                    streamPoints.push({x, y});
                }
                
                // Draw streamline
                if (streamPoints.length > 1) {
                    ctx.beginPath();
                    ctx.strokeStyle = `hsla(${200 + s * 5}, 70%, 50%, 0.7)`;
                    ctx.lineWidth = 1.5;
                    
                    const px0 = margin + ((streamPoints[0].x + 2) / 4) * plotWidth;
                    const py0 = height - margin - ((streamPoints[0].y + 2) / 4) * plotHeight;
                    ctx.moveTo(px0, py0);
                    
                    for (let i = 1; i < streamPoints.length; i++) {
                        const px = margin + ((streamPoints[i].x + 2) / 4) * plotWidth;
                        const py = height - margin - ((streamPoints[i].y + 2) / 4) * plotHeight;
                        ctx.lineTo(px, py);
                    }
                    ctx.stroke();
                    
                    // Draw arrow at midpoint
                    if (showArrows && streamPoints.length > 10) {
                        const mid = Math.floor(streamPoints.length / 2);
                        const p1 = streamPoints[mid - 1];
                        const p2 = streamPoints[mid];
                        const dx = p2.x - p1.x;
                        const dy = p2.y - p1.y;
                        const angle = Math.atan2(dy, dx);
                        
                        const arrowX = margin + ((p2.x + 2) / 4) * plotWidth;
                        const arrowY = height - margin - ((p2.y + 2) / 4) * plotHeight;
                        
                        ctx.fillStyle = ctx.strokeStyle;
                        ctx.save();
                        ctx.translate(arrowX, arrowY);
                        ctx.rotate(angle);
                        ctx.beginPath();
                        ctx.moveTo(0, 0);
                        ctx.lineTo(-8, -4);
                        ctx.lineTo(-8, 4);
                        ctx.closePath();
                        ctx.fill();
                        ctx.restore();
                    }
                }
            }
            
            // Draw axes
            ctx.strokeStyle = '#000';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(margin, height - margin);
            ctx.lineTo(width - margin, height - margin);
            ctx.moveTo(margin, height - margin);
            ctx.lineTo(margin, margin);
            ctx.stroke();
            
            // Axis labels
            ctx.fillStyle = '#000';
            ctx.font = '14px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('X', width / 2, height - 20);
            
            ctx.save();
            ctx.translate(20, height / 2);
            ctx.rotate(-Math.PI / 2);
            ctx.fillText('Y', 0, 0);
            ctx.restore();
            
            // Title
            ctx.font = 'bold 18px Arial';
            ctx.fillText(`Streamplot - ${pattern.charAt(0).toUpperCase() + pattern.slice(1)} Flow`, width / 2, 30);
            
            // Tick marks and labels
            ctx.font = '12px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'top';
            for (let i = 0; i <= 4; i++) {
                const x = margin + (i / 4) * plotWidth;
                const val = -2 + i;
                ctx.fillText(val.toString(), x, height - margin + 5);
                ctx.beginPath();
                ctx.moveTo(x, height - margin);
                ctx.lineTo(x, height - margin + 5);
                ctx.stroke();
            }
            
            ctx.textAlign = 'right';
            ctx.textBaseline = 'middle';
            for (let i = 0; i <= 4; i++) {
                const y = height - margin - (i / 4) * plotHeight;
                const val = -2 + i;
                ctx.fillText(val.toString(), margin - 10, y);
                ctx.beginPath();
                ctx.moveTo(margin - 5, y);
                ctx.lineTo(margin, y);
                ctx.stroke();
            }
            
            // Generate Python code
            const codeDiv = document.getElementById('streamplotCode');
            codeDiv.textContent = `import numpy as np
import matplotlib.pyplot as plt

# Create grid
x = np.linspace(-2, 2, ${density})
y = np.linspace(-2, 2, ${density})
X, Y = np.meshgrid(x, y)

# Define vector field - ${pattern} pattern`;
            
            switch(pattern) {
                case 'circular':
                    codeDiv.textContent += `
U = -Y
V = X`;
                    break;
                case 'wave':
                    codeDiv.textContent += `
U = np.sin(Y)
V = np.cos(X)`;
                    break;
                case 'vortex':
                    codeDiv.textContent += `
R = np.sqrt(X**2 + Y**2) + 0.1
U = -Y / R
V = X / R`;
                    break;
                case 'saddle':
                    codeDiv.textContent += `
U = X
V = -Y`;
                    break;
            }
            
            codeDiv.textContent += `

# Create streamplot
plt.figure(figsize=(10, 8))
plt.streamplot(X, Y, U, V, color='b', density=1.5, linewidth=1.5, arrowsize=1.5)
plt.xlabel('X')
plt.ylabel('Y')
plt.title('Streamplot - ${pattern.charAt(0).toUpperCase() + pattern.slice(1)} Flow')
plt.grid(True, alpha=0.3)
plt.show()`;
        }

        function createRadarChart() {
            const numCategories = parseInt(document.getElementById('radarCategories').value);
            const numDatasets = parseInt(document.getElementById('radarDatasets').value);
            const filled = document.getElementById('radarFilled').checked;
            
            const canvas = document.getElementById('radarCanvas');
            const ctx = canvas.getContext('2d');
            const width = canvas.width;
            const height = canvas.height;
            
            // Clear canvas
            ctx.fillStyle = 'white';
            ctx.fillRect(0, 0, width, height);
            
            const centerX = width / 2;
            const centerY = height / 2;
            const maxRadius = 300;
            
            // Generate category labels
            const categories = [];
            for (let i = 0; i < numCategories; i++) {
                categories.push(`Category ${String.fromCharCode(65 + i)}`);
            }
            
            // Generate random data for each dataset
            const datasets = [];
            const colors = ['#2196F3', '#FF5722', '#4CAF50'];
            for (let d = 0; d < numDatasets; d++) {
                const data = [];
                for (let i = 0; i < numCategories; i++) {
                    data.push(0.3 + Math.random() * 0.7); // Values 0.3 to 1.0
                }
                datasets.push({
                    label: `Dataset ${d + 1}`,
                    data: data,
                    color: colors[d]
                });
            }
            
            // Draw background circles (grid)
            const levels = 5;
            ctx.strokeStyle = '#ddd';
            ctx.lineWidth = 1;
            for (let i = 1; i <= levels; i++) {
                const radius = (maxRadius / levels) * i;
                ctx.beginPath();
                for (let j = 0; j <= numCategories; j++) {
                    const angle = (j * 2 * Math.PI / numCategories) - Math.PI / 2;
                    const x = centerX + radius * Math.cos(angle);
                    const y = centerY + radius * Math.sin(angle);
                    if (j === 0) {
                        ctx.moveTo(x, y);
                    } else {
                        ctx.lineTo(x, y);
                    }
                }
                ctx.closePath();
                ctx.stroke();
                
                // Level labels
                ctx.fillStyle = '#666';
                ctx.font = '11px Arial';
                ctx.textAlign = 'left';
                const labelValue = (i / levels).toFixed(1);
                ctx.fillText(labelValue, centerX + 5, centerY - radius);
            }
            
            // Draw axes
            ctx.strokeStyle = '#999';
            ctx.lineWidth = 1.5;
            for (let i = 0; i < numCategories; i++) {
                const angle = (i * 2 * Math.PI / numCategories) - Math.PI / 2;
                const x = centerX + maxRadius * Math.cos(angle);
                const y = centerY + maxRadius * Math.sin(angle);
                
                ctx.beginPath();
                ctx.moveTo(centerX, centerY);
                ctx.lineTo(x, y);
                ctx.stroke();
                
                // Category labels
                const labelRadius = maxRadius + 40;
                const labelX = centerX + labelRadius * Math.cos(angle);
                const labelY = centerY + labelRadius * Math.sin(angle);
                
                ctx.fillStyle = '#000';
                ctx.font = 'bold 13px Arial';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(categories[i], labelX, labelY);
            }
            
            // Draw data polygons
            datasets.forEach((dataset, idx) => {
                ctx.beginPath();
                ctx.strokeStyle = dataset.color;
                ctx.fillStyle = dataset.color + (filled ? '40' : '00');
                ctx.lineWidth = 2.5;
                
                for (let i = 0; i <= numCategories; i++) {
                    const dataIdx = i % numCategories;
                    const angle = (i * 2 * Math.PI / numCategories) - Math.PI / 2;
                    const value = dataset.data[dataIdx];
                    const radius = maxRadius * value;
                    const x = centerX + radius * Math.cos(angle);
                    const y = centerY + radius * Math.sin(angle);
                    
                    if (i === 0) {
                        ctx.moveTo(x, y);
                    } else {
                        ctx.lineTo(x, y);
                    }
                }
                ctx.closePath();
                if (filled) {
                    ctx.fill();
                }
                ctx.stroke();
                
                // Draw data points
                for (let i = 0; i < numCategories; i++) {
                    const angle = (i * 2 * Math.PI / numCategories) - Math.PI / 2;
                    const value = dataset.data[i];
                    const radius = maxRadius * value;
                    const x = centerX + radius * Math.cos(angle);
                    const y = centerY + radius * Math.sin(angle);
                    
                    ctx.fillStyle = dataset.color;
                    ctx.beginPath();
                    ctx.arc(x, y, 4, 0, 2 * Math.PI);
                    ctx.fill();
                }
            });
            
            // Title
            ctx.fillStyle = '#000';
            ctx.font = 'bold 20px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('Radar Chart - Multivariate Comparison', centerX, 40);
            
            // Legend
            const legendX = width - 150;
            const legendY = 80;
            ctx.font = '14px Arial';
            datasets.forEach((dataset, idx) => {
                const y = legendY + idx * 30;
                ctx.fillStyle = dataset.color;
                ctx.fillRect(legendX, y - 10, 20, 15);
                ctx.fillStyle = '#000';
                ctx.textAlign = 'left';
                ctx.fillText(dataset.label, legendX + 30, y);
            });
            
            // Generate Python code
            const codeDiv = document.getElementById('radarCode');
            let pythonCategories = categories.map(c => `'${c}'`).join(', ');
            let pythonData = '';
            datasets.forEach((dataset, idx) => {
                const values = dataset.data.map(v => v.toFixed(2)).join(', ');
                pythonData += `values${idx + 1} = [${values}]\n`;
            });
            
            codeDiv.textContent = `import numpy as np
import matplotlib.pyplot as plt

# Category labels
categories = [${pythonCategories}]
N = len(categories)

# Data for each dataset
${pythonData}
# Complete the circle
${datasets.map((_, idx) => `values${idx + 1} += values${idx + 1}[:1]`).join('\n')}

# Angles for each axis
angles = np.linspace(0, 2 * np.pi, N, endpoint=False).tolist()
angles += angles[:1]

# Create radar chart
fig, ax = plt.subplots(figsize=(8, 8), subplot_kw=dict(projection='polar'))
${datasets.map((dataset, idx) => `ax.plot(angles, values${idx + 1}, 'o-', linewidth=2, label='${dataset.label}', color='${dataset.color}')`).join('\n')}
${filled ? datasets.map((dataset, idx) => `ax.fill(angles, values${idx + 1}, alpha=0.25, color='${dataset.color}')`).join('\n') : ''}

# Labels
ax.set_xticks(angles[:-1])
ax.set_xticklabels(categories)
ax.set_ylim(0, 1)
ax.set_title('Radar Chart - Multivariate Comparison', size=16, pad=20)
ax.legend(loc='upper right', bbox_to_anchor=(1.3, 1.1))
ax.grid(True)
plt.show()`;
        }

        function createSurface3D() {
            const funcType = document.getElementById('surfaceFunction').value;
            const resolution = parseInt(document.getElementById('surfaceResolution').value);
            const rotation = parseInt(document.getElementById('surfaceRotation').value);
            
            const canvas = document.getElementById('surface3dCanvas');
            const ctx = canvas.getContext('2d');
            const width = canvas.width;
            const height = canvas.height;
            
            // Clear canvas
            ctx.fillStyle = 'white';
            ctx.fillRect(0, 0, width, height);
            
            // Create grid data
            const gridSize = resolution;
            const xRange = 4;
            const yRange = 4;
            const step = xRange / gridSize;
            
            // Generate surface data
            const surfaceData = [];
            let zMin = Infinity, zMax = -Infinity;
            
            for (let i = 0; i <= gridSize; i++) {
                const row = [];
                for (let j = 0; j <= gridSize; j++) {
                    const x = -xRange/2 + i * step;
                    const y = -yRange/2 + j * step;
                    let z;
                    
                    switch(funcType) {
                        case 'peaks':
                            z = 3 * (1-x)*(1-x) * Math.exp(-(x*x) - (y+1)*(y+1))
                              - 10 * (x/5 - x*x*x - y*y*y*y*y) * Math.exp(-x*x - y*y)
                              - 1/3 * Math.exp(-(x+1)*(x+1) - y*y);
                            break;
                        case 'saddle':
                            z = x*x - y*y;
                            break;
                        case 'wave':
                            z = Math.sin(Math.sqrt(x*x + y*y));
                            break;
                        case 'ripple':
                            const r = Math.sqrt(x*x + y*y);
                            z = Math.sin(r * 2) / (r + 0.5);
                            break;
                    }
                    
                    row.push({x, y, z});
                    zMin = Math.min(zMin, z);
                    zMax = Math.max(zMax, z);
                }
                surfaceData.push(row);
            }
            
            // Isometric projection function
            const rotRad = (rotation * Math.PI) / 180;
            function project(x, y, z) {
                const scale = 60;
                const zScale = 30;
                
                // Apply rotation around Z axis
                const xRot = x * Math.cos(rotRad) - y * Math.sin(rotRad);
                const yRot = x * Math.sin(rotRad) + y * Math.cos(rotRad);
                
                // Isometric projection
                const screenX = width/2 + (xRot - yRot) * scale * Math.cos(Math.PI/6);
                const screenY = height/2 - z * zScale - (xRot + yRot) * scale * Math.sin(Math.PI/6);
                
                return {x: screenX, y: screenY};
            }
            
            // Draw surface with filled quads
            const quads = [];
            for (let i = 0; i < gridSize; i++) {
                for (let j = 0; j < gridSize; j++) {
                    const p1 = surfaceData[i][j];
                    const p2 = surfaceData[i+1][j];
                    const p3 = surfaceData[i+1][j+1];
                    const p4 = surfaceData[i][j+1];
                    
                    const avgZ = (p1.z + p2.z + p3.z + p4.z) / 4;
                    const depth = (p1.x + p2.x + p3.x + p4.x) / 4 + (p1.y + p2.y + p3.y + p4.y) / 4;
                    
                    quads.push({
                        points: [p1, p2, p3, p4],
                        avgZ: avgZ,
                        depth: depth
                    });
                }
            }
            
            // Sort by depth for proper rendering
            quads.sort((a, b) => b.depth - a.depth);
            
            // Draw quads
            quads.forEach(quad => {
                const {points, avgZ} = quad;
                
                // Color based on height
                const normalized = (avgZ - zMin) / (zMax - zMin);
                const hue = 200 + (1 - normalized) * 60; // Blue to cyan
                const lightness = 40 + normalized * 30;
                const color = `hsl(${hue}, 70%, ${lightness}%)`;
                
                ctx.fillStyle = color;
                ctx.strokeStyle = 'rgba(0, 0, 0, 0.2)';
                ctx.lineWidth = 0.5;
                
                ctx.beginPath();
                const proj1 = project(points[0].x, points[0].y, points[0].z);
                ctx.moveTo(proj1.x, proj1.y);
                
                for (let i = 1; i < points.length; i++) {
                    const proj = project(points[i].x, points[i].y, points[i].z);
                    ctx.lineTo(proj.x, proj.y);
                }
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
            });
            
            // Title
            ctx.fillStyle = '#000';
            ctx.font = 'bold 20px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(`3D Surface - ${funcType.charAt(0).toUpperCase() + funcType.slice(1)}`, width / 2, 30);
            
            // Color scale legend
            const legendX = width - 100;
            const legendY = 100;
            const legendHeight = 200;
            const legendWidth = 30;
            
            for (let i = 0; i < legendHeight; i++) {
                const normalized = i / legendHeight;
                const hue = 200 + (1 - normalized) * 60;
                const lightness = 40 + normalized * 30;
                ctx.fillStyle = `hsl(${hue}, 70%, ${lightness}%)`;
                ctx.fillRect(legendX, legendY + i, legendWidth, 1);
            }
            
            ctx.strokeStyle = '#000';
            ctx.lineWidth = 1;
            ctx.strokeRect(legendX, legendY, legendWidth, legendHeight);
            
            ctx.fillStyle = '#000';
            ctx.font = '12px Arial';
            ctx.textAlign = 'left';
            ctx.fillText(zMax.toFixed(2), legendX + legendWidth + 5, legendY + 5);
            ctx.fillText(zMin.toFixed(2), legendX + legendWidth + 5, legendY + legendHeight);
            ctx.fillText('Height', legendX - 10, legendY - 10);
            
            // Generate Python code
            const codeDiv = document.getElementById('surface3dCode');
            let functionCode = '';
            
            switch(funcType) {
                case 'peaks':
                    functionCode = `# Peaks function (Gaussian bumps)
Z = 3*(1-X)**2 * np.exp(-(X**2) - (Y+1)**2) \\
  - 10*(X/5 - X**3 - Y**5) * np.exp(-X**2 - Y**2) \\
  - 1/3 * np.exp(-(X+1)**2 - Y**2)`;
                    break;
                case 'saddle':
                    functionCode = `# Saddle function (Hyperbolic paraboloid)
Z = X**2 - Y**2`;
                    break;
                case 'wave':
                    functionCode = `# Wave function
Z = np.sin(np.sqrt(X**2 + Y**2))`;
                    break;
                case 'ripple':
                    functionCode = `# Ripple function (Radial wave)
R = np.sqrt(X**2 + Y**2)
Z = np.sin(R * 2) / (R + 0.5)`;
                    break;
            }
            
            codeDiv.textContent = `import numpy as np
import matplotlib.pyplot as plt
from mpl_toolkits.mplot3d import Axes3D

# Create mesh grid
x = np.linspace(-2, 2, ${resolution})
y = np.linspace(-2, 2, ${resolution})
X, Y = np.meshgrid(x, y)

${functionCode}

# Create 3D surface plot
fig = plt.figure(figsize=(10, 8))
ax = fig.add_subplot(111, projection='3d')

# Plot surface with color map
surf = ax.plot_surface(X, Y, Z, cmap='viridis', edgecolor='none', alpha=0.9)

# Customize plot
ax.set_xlabel('X axis')
ax.set_ylabel('Y axis')
ax.set_zlabel('Z axis')
ax.set_title('3D Surface - ${funcType.charAt(0).toUpperCase() + funcType.slice(1)}')
ax.view_init(elev=30, azim=${rotation})

# Add color bar
fig.colorbar(surf, shrink=0.5, aspect=5)

plt.show()`;
        }

        function createRidgePlot() {
            const numCurves = parseInt(document.getElementById('ridgeNumCurves').value);
            const overlap = parseFloat(document.getElementById('ridgeOverlap').value);
            const filled = document.getElementById('ridgeFilled').checked;
            
            const canvas = document.getElementById('ridgeCanvas');
            const ctx = canvas.getContext('2d');
            const width = canvas.width;
            const height = canvas.height;
            
            // Clear canvas
            ctx.fillStyle = 'white';
            ctx.fillRect(0, 0, width, height);
            
            const margin = 60;
            const plotWidth = width - 2 * margin;
            const baseHeight = (height - 2 * margin) / (numCurves * overlap);
            
            // Generate data for each curve
            const curves = [];
            const numPoints = 200;
            const colors = [];
            
            for (let i = 0; i < numCurves; i++) {
                const data = [];
                const mean = -2 + (i / (numCurves - 1)) * 4;
                const std = 0.5 + Math.random() * 0.3;
                
                for (let j = 0; j < numPoints; j++) {
                    const x = -5 + (j / numPoints) * 10;
                    // Gaussian with some noise
                    const gaussian = Math.exp(-((x - mean) ** 2) / (2 * std * std));
                    const y = gaussian * (1 + Math.random() * 0.1);
                    data.push({x, y});
                }
                
                curves.push(data);
                const hue = 200 + (i / numCurves) * 60;
                colors.push(`hsl(${hue}, 70%, 50%)`);
            }
            
            // Draw curves from back to front
            for (let i = numCurves - 1; i >= 0; i--) {
                const yOffset = height - margin - (i * baseHeight * overlap);
                const data = curves[i];
                
                // Find max y for scaling
                const maxY = Math.max(...data.map(d => d.y));
                
                // Draw filled area if enabled
                if (filled) {
                    ctx.beginPath();
                    ctx.fillStyle = colors[i] + '90';
                    
                    // Start from baseline
                    const x0 = margin + ((data[0].x + 5) / 10) * plotWidth;
                    ctx.moveTo(x0, yOffset);
                    
                    // Draw curve
                    data.forEach(point => {
                        const x = margin + ((point.x + 5) / 10) * plotWidth;
                        const y = yOffset - (point.y / maxY) * baseHeight;
                        ctx.lineTo(x, y);
                    });
                    
                    // Close to baseline
                    const xn = margin + ((data[numPoints - 1].x + 5) / 10) * plotWidth;
                    ctx.lineTo(xn, yOffset);
                    ctx.closePath();
                    ctx.fill();
                }
                
                // Draw curve line
                ctx.beginPath();
                ctx.strokeStyle = colors[i];
                ctx.lineWidth = 2;
                
                data.forEach((point, idx) => {
                    const x = margin + ((point.x + 5) / 10) * plotWidth;
                    const y = yOffset - (point.y / maxY) * baseHeight;
                    
                    if (idx === 0) {
                        ctx.moveTo(x, y);
                    } else {
                        ctx.lineTo(x, y);
                    }
                });
                ctx.stroke();
                
                // Add label
                ctx.fillStyle = '#000';
                ctx.font = '12px Arial';
                ctx.textAlign = 'right';
                ctx.textBaseline = 'middle';
                ctx.fillText(`Curve ${i + 1}`, margin - 10, yOffset);
            }
            
            // Draw axes
            ctx.strokeStyle = '#000';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(margin, margin);
            ctx.lineTo(margin, height - margin);
            ctx.lineTo(width - margin, height - margin);
            ctx.stroke();
            
            // X-axis label
            ctx.fillStyle = '#000';
            ctx.font = '14px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('Value', width / 2, height - 20);
            
            // Y-axis label
            ctx.save();
            ctx.translate(20, height / 2);
            ctx.rotate(-Math.PI / 2);
            ctx.fillText('Distribution', 0, 0);
            ctx.restore();
            
            // Title
            ctx.font = 'bold 18px Arial';
            ctx.fillText('Ridge Plot - Overlapping Density Curves', width / 2, 30);
            
            // X-axis ticks
            ctx.font = '11px Arial';
            ctx.textBaseline = 'top';
            for (let i = 0; i <= 5; i++) {
                const x = margin + (i / 5) * plotWidth;
                const val = -5 + (i / 5) * 10;
                ctx.fillText(val.toFixed(1), x, height - margin + 5);
                ctx.beginPath();
                ctx.moveTo(x, height - margin);
                ctx.lineTo(x, height - margin + 5);
                ctx.stroke();
            }
            
            // Generate Python code
            const codeDiv = document.getElementById('ridgeCode');
            codeDiv.textContent = `import numpy as np
import matplotlib.pyplot as plt
from scipy import stats

# Generate data for ${numCurves} distributions
np.random.seed(42)
n_points = 200
curves = []
labels = []

for i in range(${numCurves}):
    # Create distributions with varying means
    mean = -2 + (i / (${numCurves} - 1)) * 4
    std = 0.5 + np.random.rand() * 0.3
    
    # Generate data
    x = np.linspace(-5, 5, n_points)
    y = stats.norm.pdf(x, mean, std)
    
    curves.append((x, y))
    labels.append(f'Curve {i+1}')

# Create ridge plot
fig, axes = plt.subplots(${numCurves}, 1, figsize=(10, ${numCurves * 1.5}), sharex=True)
fig.subplots_adjust(hspace=-${overlap})

colors = plt.cm.viridis(np.linspace(0, 1, ${numCurves}))

for ax, (x, y), label, color in zip(axes, curves, labels, colors):
    ax.plot(x, y, color=color, linewidth=2)
    ${filled ? "ax.fill_between(x, y, alpha=0.7, color=color)" : ""}
    ax.set_ylabel(label, rotation=0, labelpad=30, fontsize=10)
    ax.set_ylim(0, y.max() * 1.1)
    ax.spines['top'].set_visible(False)
    ax.spines['right'].set_visible(False)
    ax.spines['left'].set_visible(False)
    ax.set_yticks([])

axes[-1].set_xlabel('Value')
plt.suptitle('Ridge Plot - Overlapping Density Curves', fontsize=14, y=0.98)
plt.show()`;
        }

        function createECDFPlot() {
            const distribution = document.getElementById('ecdfDistribution').value;
            const numSamples = parseInt(document.getElementById('ecdfSamples').value);
            const showTheoretical = document.getElementById('ecdfCompare').checked;
            
            const canvas = document.getElementById('ecdfCanvas');
            const ctx = canvas.getContext('2d');
            const width = canvas.width;
            const height = canvas.height;
            
            // Clear canvas
            ctx.fillStyle = 'white';
            ctx.fillRect(0, 0, width, height);
            
            const margin = 60;
            const plotWidth = width - 2 * margin;
            const plotHeight = height - 2 * margin;
            
            // Generate data based on distribution
            let data = [];
            switch(distribution) {
                case 'normal':
                    for (let i = 0; i < numSamples; i++) {
                        // Box-Muller transform for normal distribution
                        const u1 = Math.random();
                        const u2 = Math.random();
                        const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
                        data.push(z);
                    }
                    break;
                case 'exponential':
                    for (let i = 0; i < numSamples; i++) {
                        data.push(-Math.log(1 - Math.random()));
                    }
                    break;
                case 'uniform':
                    for (let i = 0; i < numSamples; i++) {
                        data.push(Math.random() * 4 - 2);
                    }
                    break;
                case 'bimodal':
                    for (let i = 0; i < numSamples; i++) {
                        const u1 = Math.random();
                        const u2 = Math.random();
                        const mode = Math.random() < 0.5 ? -1.5 : 1.5;
                        const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2) * 0.5 + mode;
                        data.push(z);
                    }
                    break;
            }
            
            // Sort data for ECDF
            data.sort((a, b) => a - b);
            
            const xMin = Math.min(...data);
            const xMax = Math.max(...data);
            const xRange = xMax - xMin;
            const xPadding = xRange * 0.1;
            
            // Draw axes
            ctx.strokeStyle = '#000';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(margin, height - margin);
            ctx.lineTo(width - margin, height - margin);
            ctx.moveTo(margin, height - margin);
            ctx.lineTo(margin, margin);
            ctx.stroke();
            
            // Draw grid
            ctx.strokeStyle = '#e0e0e0';
            ctx.lineWidth = 1;
            for (let i = 0; i <= 10; i++) {
                const y = margin + (i / 10) * plotHeight;
                ctx.beginPath();
                ctx.moveTo(margin, y);
                ctx.lineTo(width - margin, y);
                ctx.stroke();
            }
            
            // Draw empirical CDF
            ctx.strokeStyle = '#2196F3';
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            
            for (let i = 0; i < data.length; i++) {
                const x = margin + ((data[i] - xMin + xPadding) / (xRange + 2 * xPadding)) * plotWidth;
                const y = height - margin - ((i + 1) / data.length) * plotHeight;
                
                if (i === 0) {
                    // Start from bottom left
                    const x0 = margin;
                    ctx.moveTo(x0, height - margin);
                    ctx.lineTo(x, height - margin);
                }
                
                // Horizontal line to next step
                if (i < data.length - 1) {
                    const nextX = margin + ((data[i + 1] - xMin + xPadding) / (xRange + 2 * xPadding)) * plotWidth;
                    ctx.lineTo(nextX, y);
                } else {
                    // Last point, extend to right
                    ctx.lineTo(width - margin, y);
                }
                
                // Vertical line (step up)
                if (i < data.length - 1) {
                    const nextY = height - margin - ((i + 2) / data.length) * plotHeight;
                    ctx.lineTo(margin + ((data[i + 1] - xMin + xPadding) / (xRange + 2 * xPadding)) * plotWidth, nextY);
                }
            }
            ctx.stroke();
            
            // Draw theoretical CDF if requested
            if (showTheoretical) {
                ctx.strokeStyle = '#FF5722';
                ctx.lineWidth = 2;
                ctx.setLineDash([5, 5]);
                ctx.beginPath();
                
                const numTheoreticalPoints = 200;
                for (let i = 0; i <= numTheoreticalPoints; i++) {
                    const xVal = xMin - xPadding + (i / numTheoreticalPoints) * (xRange + 2 * xPadding);
                    let cdfVal;
                    
                    switch(distribution) {
                        case 'normal':
                            // Standard normal CDF approximation
                            const t = 1 / (1 + 0.2316419 * Math.abs(xVal));
                            const d = 0.3989423 * Math.exp(-xVal * xVal / 2);
                            cdfVal = 1 - d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
                            if (xVal < 0) cdfVal = 1 - cdfVal;
                            break;
                        case 'exponential':
                            cdfVal = xVal < 0 ? 0 : 1 - Math.exp(-xVal);
                            break;
                        case 'uniform':
                            cdfVal = xVal < -2 ? 0 : (xVal > 2 ? 1 : (xVal + 2) / 4);
                            break;
                        case 'bimodal':
                            // Approximate with two normals
                            const cdf1 = 0.5 * (1 + erf((xVal + 1.5) / (0.5 * Math.sqrt(2))));
                            const cdf2 = 0.5 * (1 + erf((xVal - 1.5) / (0.5 * Math.sqrt(2))));
                            cdfVal = 0.5 * (cdf1 + cdf2);
                            break;
                    }
                    
                    const x = margin + ((xVal - xMin + xPadding) / (xRange + 2 * xPadding)) * plotWidth;
                    const y = height - margin - cdfVal * plotHeight;
                    
                    if (i === 0) {
                        ctx.moveTo(x, y);
                    } else {
                        ctx.lineTo(x, y);
                    }
                }
                ctx.stroke();
                ctx.setLineDash([]);
            }
            
            // Error function helper for theoretical CDF
            function erf(x) {
                const sign = x >= 0 ? 1 : -1;
                x = Math.abs(x);
                const a1 =  0.254829592;
                const a2 = -0.284496736;
                const a3 =  1.421413741;
                const a4 = -1.453152027;
                const a5 =  1.061405429;
                const p  =  0.3275911;
                const t = 1.0 / (1.0 + p * x);
                const y = 1.0 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);
                return sign * y;
            }
            
            // X-axis labels and ticks
            ctx.fillStyle = '#000';
            ctx.font = '12px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'top';
            for (let i = 0; i <= 5; i++) {
                const xVal = xMin - xPadding + (i / 5) * (xRange + 2 * xPadding);
                const x = margin + (i / 5) * plotWidth;
                ctx.fillText(xVal.toFixed(2), x, height - margin + 5);
                ctx.beginPath();
                ctx.strokeStyle = '#000';
                ctx.moveTo(x, height - margin);
                ctx.lineTo(x, height - margin + 5);
                ctx.stroke();
            }
            
            // Y-axis labels and ticks
            ctx.textAlign = 'right';
            ctx.textBaseline = 'middle';
            for (let i = 0; i <= 10; i++) {
                const y = height - margin - (i / 10) * plotHeight;
                ctx.fillText((i / 10).toFixed(1), margin - 10, y);
                ctx.beginPath();
                ctx.strokeStyle = '#000';
                ctx.moveTo(margin - 5, y);
                ctx.lineTo(margin, y);
                ctx.stroke();
            }
            
            // Axis labels
            ctx.font = '14px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('Value', width / 2, height - 20);
            
            ctx.save();
            ctx.translate(20, height / 2);
            ctx.rotate(-Math.PI / 2);
            ctx.fillText('Cumulative Probability', 0, 0);
            ctx.restore();
            
            // Title
            ctx.font = 'bold 18px Arial';
            ctx.textAlign = 'center';
            const distName = distribution.charAt(0).toUpperCase() + distribution.slice(1);
            ctx.fillText(`ECDF - ${distName} Distribution (n=${numSamples})`, width / 2, 30);
            
            // Legend
            if (showTheoretical) {
                const legendX = width - 200;
                const legendY = 70;
                
                ctx.strokeStyle = '#2196F3';
                ctx.lineWidth = 2.5;
                ctx.beginPath();
                ctx.moveTo(legendX, legendY);
                ctx.lineTo(legendX + 30, legendY);
                ctx.stroke();
                ctx.fillStyle = '#000';
                ctx.font = '13px Arial';
                ctx.textAlign = 'left';
                ctx.fillText('Empirical CDF', legendX + 40, legendY + 4);
                
                ctx.strokeStyle = '#FF5722';
                ctx.lineWidth = 2;
                ctx.setLineDash([5, 5]);
                ctx.beginPath();
                ctx.moveTo(legendX, legendY + 25);
                ctx.lineTo(legendX + 30, legendY + 25);
                ctx.stroke();
                ctx.setLineDash([]);
                ctx.fillText('Theoretical CDF', legendX + 40, legendY + 29);
            }
            
            // Generate Python code
            const codeDiv = document.getElementById('ecdfCode');
            let dataGenCode = '';
            
            switch(distribution) {
                case 'normal':
                    dataGenCode = `# Generate normal distribution data
data = np.random.normal(0, 1, ${numSamples})`;
                    break;
                case 'exponential':
                    dataGenCode = `# Generate exponential distribution data
data = np.random.exponential(1, ${numSamples})`;
                    break;
                case 'uniform':
                    dataGenCode = `# Generate uniform distribution data
data = np.random.uniform(-2, 2, ${numSamples})`;
                    break;
                case 'bimodal':
                    dataGenCode = `# Generate bimodal distribution data
mode1 = np.random.normal(-1.5, 0.5, ${Math.floor(numSamples/2)})
mode2 = np.random.normal(1.5, 0.5, ${Math.ceil(numSamples/2)})
data = np.concatenate([mode1, mode2])`;
                    break;
            }
            
            codeDiv.textContent = `import numpy as np
import matplotlib.pyplot as plt
from scipy import stats

${dataGenCode}

# Calculate ECDF
x = np.sort(data)
y = np.arange(1, len(x) + 1) / len(x)

# Create plot
plt.figure(figsize=(10, 6))
plt.step(x, y, where='post', label='Empirical CDF', linewidth=2)

${showTheoretical ? `# Add theoretical CDF
x_theory = np.linspace(x.min(), x.max(), 200)
` + (distribution === 'normal' ? 'y_theory = stats.norm.cdf(x_theory)' : 
     distribution === 'exponential' ? 'y_theory = stats.expon.cdf(x_theory)' :
     distribution === 'uniform' ? 'y_theory = stats.uniform.cdf(x_theory, -2, 4)' :
     'y_theory = 0.5 * (stats.norm.cdf(x_theory, -1.5, 0.5) + stats.norm.cdf(x_theory, 1.5, 0.5))') +
`
plt.plot(x_theory, y_theory, 'r--', label='Theoretical CDF', linewidth=2)
plt.legend()` : ''}

plt.xlabel('Value')
plt.ylabel('Cumulative Probability')
plt.title('ECDF - ${distName} Distribution (n=${numSamples})')
plt.grid(True, alpha=0.3)
plt.ylim(0, 1)
plt.show()`;
        }

        // Customization Functions
        function createCustomPlot() {
            const style = document.getElementById('customStyle').value;
            const title = document.getElementById('customTitle').value;
            const xLabel = document.getElementById('customXLabel').value;
            const yLabel = document.getElementById('customYLabel').value;
            const titleSize = parseInt(document.getElementById('customTitleSize').value);
            const lineColor = document.getElementById('customLineColor').value;
            const showGrid = document.getElementById('customShowGrid').checked;
            const showLegend = document.getElementById('customShowLegend').checked;
            
            const canvas = document.getElementById('customCanvas');
            const ctx = canvas.getContext('2d');
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            const canvasWidth = canvas.width;
            const canvasHeight = canvas.height;
            const padding = 80;
            const plotWidth = canvasWidth - 2 * padding;
            const plotHeight = canvasHeight - 2 * padding;
            
            // Set background based on style
            if (style === 'dark') {
                ctx.fillStyle = '#2b2b2b';
                ctx.fillRect(0, 0, canvasWidth, canvasHeight);
            }
            
            // Generate sample data
            const points = 100;
            const data1 = [], data2 = [];
            for (let i = 0; i < points; i++) {
                const x = (i / points) * 10;
                data1.push({ x, y: Math.sin(x) });
                data2.push({ x, y: Math.cos(x) });
            }
            
            // Draw axes
            ctx.strokeStyle = style === 'dark' ? '#fff' : '#333';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(padding, padding);
            ctx.lineTo(padding, canvasHeight - padding);
            ctx.lineTo(canvasWidth - padding, canvasHeight - padding);
            ctx.stroke();
            
            // Draw grid
            if (showGrid) {
                ctx.strokeStyle = style === 'dark' ? '#555' : '#e0e0e0';
                ctx.lineWidth = 1;
                for (let i = 0; i <= 10; i++) {
                    const x = padding + (i / 10) * plotWidth;
                    ctx.beginPath();
                    ctx.moveTo(x, padding);
                    ctx.lineTo(x, canvasHeight - padding);
                    ctx.stroke();
                    
                    const y = padding + (i / 10) * plotHeight;
                    ctx.beginPath();
                    ctx.moveTo(padding, y);
                    ctx.lineTo(canvasWidth - padding, y);
                    ctx.stroke();
                }
            }
            
            // Draw data
            ctx.strokeStyle = lineColor;
            ctx.lineWidth = 3;
            ctx.beginPath();
            data1.forEach((point, i) => {
                const x = padding + (point.x / 10) * plotWidth;
                const y = canvasHeight - padding - ((point.y + 1) / 2) * plotHeight;
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            });
            ctx.stroke();
            
            // Draw second line
            ctx.strokeStyle = '#F44336';
            ctx.setLineDash([5, 5]);
            ctx.beginPath();
            data2.forEach((point, i) => {
                const x = padding + (point.x / 10) * plotWidth;
                const y = canvasHeight - padding - ((point.y + 1) / 2) * plotHeight;
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            });
            ctx.stroke();
            ctx.setLineDash([]);
            
            // Draw labels
            ctx.fillStyle = style === 'dark' ? '#fff' : '#333';
            ctx.font = `bold ${titleSize}px Arial`;
            ctx.textAlign = 'center';
            ctx.fillText(title, canvasWidth / 2, 35);
            
            ctx.font = '14px Arial';
            ctx.fillText(xLabel, canvasWidth / 2, canvasHeight - 25);
            
            ctx.save();
            ctx.translate(25, canvasHeight / 2);
            ctx.rotate(-Math.PI / 2);
            ctx.fillText(yLabel, 0, 0);
            ctx.restore();
            
            // Draw legend
            if (showLegend) {
                const legendX = canvasWidth - padding - 120;
                const legendY = padding + 20;
                
                ctx.fillStyle = style === 'dark' ? 'rgba(43, 43, 43, 0.9)' : 'rgba(255, 255, 255, 0.9)';
                ctx.fillRect(legendX - 10, legendY - 10, 110, 60);
                ctx.strokeStyle = style === 'dark' ? '#fff' : '#333';
                ctx.strokeRect(legendX - 10, legendY - 10, 110, 60);
                
                ctx.strokeStyle = lineColor;
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.moveTo(legendX, legendY + 5);
                ctx.lineTo(legendX + 30, legendY + 5);
                ctx.stroke();
                
                ctx.fillStyle = style === 'dark' ? '#fff' : '#333';
                ctx.font = '12px Arial';
                ctx.textAlign = 'left';
                ctx.fillText('sin(x)', legendX + 35, legendY + 10);
                
                ctx.strokeStyle = '#F44336';
                ctx.setLineDash([5, 5]);
                ctx.beginPath();
                ctx.moveTo(legendX, legendY + 30);
                ctx.lineTo(legendX + 30, legendY + 30);
                ctx.stroke();
                ctx.setLineDash([]);
                
                ctx.fillText('cos(x)', legendX + 35, legendY + 35);
            }
            
            document.getElementById('customCode').innerHTML = `
                <div class="code-block"><pre>
import matplotlib.pyplot as plt
import numpy as np

${style === 'dark' ? "plt.style.use('dark_background')" : style !== 'default' ? "plt.style.use('" + style + "')" : ""}
x = np.linspace(0, 10, 100)
y1 = np.sin(x)
y2 = np.cos(x)

plt.figure(figsize=(10, 6))
plt.plot(x, y1, color='${lineColor}', linewidth=3, label='sin(x)')
plt.plot(x, y2, color='red', linestyle='--', linewidth=3, label='cos(x)')
plt.xlabel('${xLabel}', fontsize=14)
plt.ylabel('${yLabel}', fontsize=14)
plt.title('${title}', fontsize=${titleSize})
${showGrid ? "plt.grid(True, alpha=0.3)" : ""}
${showLegend ? "plt.legend()" : ""}
plt.tight_layout()
plt.show()
</pre>                </div>
            `;
        }

        function createAxisCustomPlot() {
            const xMin = parseFloat(document.getElementById('axisXMin').value);
            const xMax = parseFloat(document.getElementById('axisXMax').value);
            const yMin = parseFloat(document.getElementById('axisYMin').value);
            const yMax = parseFloat(document.getElementById('axisYMax').value);
            const logScale = document.getElementById('axisLogScale').checked;
            
            const canvas = document.getElementById('axisCustomCanvas');
            const ctx = canvas.getContext('2d');
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            const canvasWidth = canvas.width;
            const canvasHeight = canvas.height;
            const padding = 70;
            const plotWidth = canvasWidth - 2 * padding;
            const plotHeight = canvasHeight - 2 * padding;
            
            // Generate data
            const points = 100;
            const data = [];
            for (let i = 0; i < points; i++) {
                const x = xMin + (i / points) * (xMax - xMin);
                const y = Math.exp(x / 3);
                data.push({ x, y });
            }
            
            // Draw axes
            ctx.strokeStyle = '#333';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(padding, padding);
            ctx.lineTo(padding, canvasHeight - padding);
            ctx.lineTo(canvasWidth - padding, canvasHeight - padding);
            ctx.stroke();
            
            // Draw data
            ctx.strokeStyle = '#2196F3';
            ctx.lineWidth = 3;
            ctx.beginPath();
            
            data.forEach((point, i) => {
                const x = padding + ((point.x - xMin) / (xMax - xMin)) * plotWidth;
                let y;
                
                if (logScale && point.y > 0) {
                    const logY = Math.log10(point.y);
                    const logYMin = Math.log10(Math.max(0.01, yMin));
                    const logYMax = Math.log10(yMax);
                    y = canvasHeight - padding - ((logY - logYMin) / (logYMax - logYMin)) * plotHeight;
                } else {
                    y = canvasHeight - padding - ((point.y - yMin) / (yMax - yMin)) * plotHeight;
                }
                
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            });
            ctx.stroke();
            
            // Draw title
            ctx.fillStyle = '#333';
            ctx.font = 'bold 16px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(`Exponential Growth ${logScale ? '(Log Scale)' : ''}`, canvasWidth / 2, 30);
            
            // Axis labels
            ctx.font = '12px Arial';
            ctx.fillText(`X: [${xMin}, ${xMax}]`, canvasWidth / 2, canvasHeight - 20);
            ctx.fillText(`Y: [${yMin}, ${yMax}]`, 30, canvasHeight / 2);
        }

        function createMarkerPlot() {
            const markerStyle = document.getElementById('markerStyle').value;
            const markerSize = parseFloat(document.getElementById('markerSize').value);
            const markerColor = document.getElementById('markerColor').value;
            
            const canvas = document.getElementById('markerCanvas');
            const ctx = canvas.getContext('2d');
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            const canvasWidth = canvas.width;
            const canvasHeight = canvas.height;
            const padding = 60;
            const plotWidth = canvasWidth - 2 * padding;
            const plotHeight = canvasHeight - 2 * padding;
            
            // Generate data
            const numPoints = 20;
            const data = [];
            for (let i = 0; i < numPoints; i++) {
                data.push({
                    x: Math.random(),
                    y: Math.random()
                });
            }
            
            // Draw axes
            ctx.strokeStyle = '#333';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(padding, padding);
            ctx.lineTo(padding, canvasHeight - padding);
            ctx.lineTo(canvasWidth - padding, canvasHeight - padding);
            ctx.stroke();
            
            // Draw grid
            ctx.strokeStyle = '#e0e0e0';
            ctx.lineWidth = 1;
            for (let i = 0; i <= 10; i++) {
                const x = padding + (i / 10) * plotWidth;
                ctx.beginPath();
                ctx.moveTo(x, padding);
                ctx.lineTo(x, canvasHeight - padding);
                ctx.stroke();
                
                const y = padding + (i / 10) * plotHeight;
                ctx.beginPath();
                ctx.moveTo(padding, y);
                ctx.lineTo(canvasWidth - padding, y);
                ctx.stroke();
            }
            
            // Draw markers
            ctx.fillStyle = markerColor;
            ctx.strokeStyle = markerColor;
            ctx.lineWidth = 2;
            
            data.forEach(point => {
                const x = padding + point.x * plotWidth;
                const y = canvasHeight - padding - point.y * plotHeight;
                
                ctx.beginPath();
                switch(markerStyle) {
                    case 'circle':
                        ctx.arc(x, y, markerSize, 0, 2 * Math.PI);
                        ctx.fill();
                        break;
                    case 'square':
                        ctx.fillRect(x - markerSize, y - markerSize, markerSize * 2, markerSize * 2);
                        break;
                    case 'triangle':
                        ctx.moveTo(x, y - markerSize);
                        ctx.lineTo(x - markerSize, y + markerSize);
                        ctx.lineTo(x + markerSize, y + markerSize);
                        ctx.closePath();
                        ctx.fill();
                        break;
                    case 'star':
                        for (let i = 0; i < 5; i++) {
                            const angle = (i * 4 * Math.PI / 5) - Math.PI / 2;
                            const x2 = x + Math.cos(angle) * markerSize;
                            const y2 = y + Math.sin(angle) * markerSize;
                            if (i === 0) ctx.moveTo(x2, y2);
                            else ctx.lineTo(x2, y2);
                        }
                        ctx.closePath();
                        ctx.fill();
                        break;
                    case 'plus':
                        ctx.moveTo(x, y - markerSize);
                        ctx.lineTo(x, y + markerSize);
                        ctx.moveTo(x - markerSize, y);
                        ctx.lineTo(x + markerSize, y);
                        ctx.stroke();
                        break;
                    case 'cross':
                        ctx.moveTo(x - markerSize, y - markerSize);
                        ctx.lineTo(x + markerSize, y + markerSize);
                        ctx.moveTo(x + markerSize, y - markerSize);
                        ctx.lineTo(x - markerSize, y + markerSize);
                        ctx.stroke();
                        break;
                }
            });
            
            // Title
            ctx.fillStyle = '#333';
            ctx.font = 'bold 16px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('Marker Styles', canvasWidth / 2, 30);
        }

        // Subplots Functions
        function create2x2Subplots() {
            const canvas = document.getElementById('subplots2x2Canvas');
            const ctx = canvas.getContext('2d');
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            const canvasWidth = canvas.width;
            const canvasHeight = canvas.height;
            const gap = 40;
            const subplotWidth = (canvasWidth - 3 * gap) / 2;
            const subplotHeight = (canvasHeight - 3 * gap) / 2;
            
            const plots = [
                { title: 'Line Plot', type: 'line', color: '#2196F3' },
                { title: 'Scatter Plot', type: 'scatter', color: '#F44336' },
                { title: 'Bar Chart', type: 'bar', color: '#4CAF50' },
                { title: 'Histogram', type: 'hist', color: '#FF9800' }
            ];
            
            plots.forEach((plot, index) => {
                const row = Math.floor(index / 2);
                const col = index % 2;
                const startX = gap + col * (subplotWidth + gap);
                const startY = gap + row * (subplotHeight + gap);
                
                drawSubplot(ctx, startX, startY, subplotWidth, subplotHeight, plot);
            });
            
            document.getElementById('subplots2x2Code').innerHTML = `
                <div class="code-block"><pre>
import matplotlib.pyplot as plt
import numpy as np

fig, ((ax1, ax2), (ax3, ax4)) = plt.subplots(2, 2, figsize=(12, 10))

# Line Plot
x = np.linspace(0, 10, 100)
ax1.plot(x, np.sin(x))
ax1.set_title('Line Plot')

# Scatter Plot
ax2.scatter(np.random.rand(50), np.random.rand(50))
ax2.set_title('Scatter Plot')

# Bar Chart
ax3.bar(['A', 'B', 'C', 'D'], [3, 7, 2, 5])
ax3.set_title('Bar Chart')

# Histogram
ax4.hist(np.random.randn(1000), bins=30)
ax4.set_title('Histogram')

plt.tight_layout()
plt.show()
</pre>                </div>
            `;
        }

        function drawSubplot(ctx, x, y, width, height, plot) {
            const padding = 40;
            const plotWidth = width - 2 * padding;
            const plotHeight = height - 2 * padding;
            
            // Draw background
            ctx.fillStyle = '#f9f9f9';
            ctx.fillRect(x, y, width, height);
            ctx.strokeStyle = '#ddd';
            ctx.strokeRect(x, y, width, height);
            
            // Draw axes
            ctx.strokeStyle = '#333';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(x + padding, y + padding);
            ctx.lineTo(x + padding, y + height - padding);
            ctx.lineTo(x + width - padding, y + height - padding);
            ctx.stroke();
            
            // Draw title
            ctx.fillStyle = '#333';
            ctx.font = 'bold 14px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(plot.title, x + width / 2, y + 20);
            
            ctx.fillStyle = plot.color;
            ctx.strokeStyle = plot.color;
            
            if (plot.type === 'line') {
                ctx.lineWidth = 2;
                ctx.beginPath();
                for (let i = 0; i <= 50; i++) {
                    const px = x + padding + (i / 50) * plotWidth;
                    const py = y + height - padding - (Math.sin(i / 8) + 1) / 2 * plotHeight;
                    if (i === 0) ctx.moveTo(px, py);
                    else ctx.lineTo(px, py);
                }
                ctx.stroke();
            } else if (plot.type === 'scatter') {
                for (let i = 0; i < 30; i++) {
                    const px = x + padding + Math.random() * plotWidth;
                    const py = y + padding + Math.random() * plotHeight;
                    ctx.beginPath();
                    ctx.arc(px, py, 3, 0, 2 * Math.PI);
                    ctx.fill();
                }
            } else if (plot.type === 'bar') {
                const bars = [0.6, 0.9, 0.4, 0.7];
                const barWidth = plotWidth / (bars.length * 2);
                bars.forEach((val, i) => {
                    const barHeight = val * plotHeight;
                    const bx = x + padding + i * (barWidth * 2) + barWidth / 2;
                    const by = y + height - padding - barHeight;
                    ctx.fillRect(bx, by, barWidth, barHeight);
                });
            } else if (plot.type === 'hist') {
                const bins = 15;
                const binWidth = plotWidth / bins;
                for (let i = 0; i < bins; i++) {
                    const binHeight = Math.random() * plotHeight;
                    const bx = x + padding + i * binWidth;
                    const by = y + height - padding - binHeight;
                    ctx.fillRect(bx, by, binWidth - 1, binHeight);
                }
            }
        }

        function createCustomSubplots() {
            const rows = parseInt(document.getElementById('subplotRows').value);
            const cols = parseInt(document.getElementById('subplotCols').value);
            
            const canvas = document.getElementById('customSubplotsCanvas');
            const ctx = canvas.getContext('2d');
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            const canvasWidth = canvas.width;
            const canvasHeight = canvas.height;
            const gap = 30;
            const subplotWidth = (canvasWidth - (cols + 1) * gap) / cols;
            const subplotHeight = (canvasHeight - (rows + 1) * gap) / rows;
            
            const plotTypes = ['line', 'scatter', 'bar', 'hist'];
            const colors = ['#2196F3', '#F44336', '#4CAF50', '#FF9800', '#9C27B0', '#00BCD4'];
            
            for (let row = 0; row < rows; row++) {
                for (let col = 0; col < cols; col++) {
                    const index = row * cols + col;
                    const startX = gap + col * (subplotWidth + gap);
                    const startY = gap + row * (subplotHeight + gap);
                    
                    const plot = {
                        title: `Plot ${index + 1}`,
                        type: plotTypes[index % plotTypes.length],
                        color: colors[index % colors.length]
                    };
                    
                    drawSubplot(ctx, startX, startY, subplotWidth, subplotHeight, plot);
                }
            }
            
            document.getElementById('customSubplotsCode').innerHTML = `
                <div class="code-block"><pre>
import matplotlib.pyplot as plt
import numpy as np

fig, axes = plt.subplots(${rows}, ${cols}, figsize=(${cols * 4}, ${rows * 4}))

# Flatten axes array for easy iteration
axes = axes.flatten() if ${rows * cols} > 1 else [axes]

for i, ax in enumerate(axes):
    # Create different plot types
    x = np.linspace(0, 10, 100)
    ax.plot(x, np.sin(x + i))
    ax.set_title(f'Subplot {i+1}')

plt.tight_layout()
plt.show()
</pre>                </div>
            `;
        }

        function createSharedAxesSubplots() {
            const shareAxes = document.getElementById('shareAxes').value;
            
            const canvas = document.getElementById('sharedAxesCanvas');
            const ctx = canvas.getContext('2d');
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            const canvasWidth = canvas.width;
            const canvasHeight = canvas.height;
            const gap = 40;
            const subplotWidth = (canvasWidth - 3 * gap) / 2;
            const subplotHeight = (canvasHeight - 2 * gap);
            
            // Draw two subplots side by side
            for (let i = 0; i < 2; i++) {
                const startX = gap + i * (subplotWidth + gap);
                const startY = gap;
                
                const plot = {
                    title: `Plot ${i + 1}`,
                    type: 'line',
                    color: i === 0 ? '#2196F3' : '#F44336'
                };
                
                drawSubplot(ctx, startX, startY, subplotWidth, subplotHeight, plot);
            }
            
            // Add note about shared axes
            ctx.fillStyle = '#333';
            ctx.font = '12px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(`Shared ${shareAxes} axis`, canvasWidth / 2, canvasHeight - 10);
            
            document.getElementById('sharedAxesCode').innerHTML = `
                <div class="code-block"><pre>
import matplotlib.pyplot as plt
import numpy as np

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(12, 5)${shareAxes !== 'none' ? `, sharex=${shareAxes === 'x' || shareAxes === 'both' ? 'True' : 'False'}, sharey=${shareAxes === 'y' || shareAxes === 'both' ? 'True' : 'False'}` : ''})

x = np.linspace(0, 10, 100)
ax1.plot(x, np.sin(x))
ax1.set_title('Plot 1')

ax2.plot(x, np.cos(x))
ax2.set_title('Plot 2')

plt.tight_layout()
plt.show()
</pre>                </div>
            `;
        }

        // Advanced Visualization Functions
        function createBoxPlot() {
            const numGroups = parseInt(document.getElementById('boxPlotGroups').value);
            
            const canvas = document.getElementById('boxPlotCanvas');
            const ctx = canvas.getContext('2d');
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            const canvasWidth = canvas.width;
            const canvasHeight = canvas.height;
            const padding = 80;
            const plotWidth = canvasWidth - 2 * padding;
            const plotHeight = canvasHeight - 2 * padding;
            
            // Generate box plot data
            const boxWidth = plotWidth / (numGroups * 2);
            const spacing = boxWidth;
            
            // Draw axes
            ctx.strokeStyle = '#333';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(padding, padding);
            ctx.lineTo(padding, canvasHeight - padding);
            ctx.lineTo(canvasWidth - padding, canvasHeight - padding);
            ctx.stroke();
            
            const colors = ['#2196F3', '#F44336', '#4CAF50', '#FF9800', '#9C27B0', '#00BCD4'];
            
            for (let i = 0; i < numGroups; i++) {
                const x = padding + spacing + i * (boxWidth + spacing);
                
                // Generate statistics
                const min = 10 + Math.random() * 10;
                const q1 = min + Math.random() * 15;
                const median = q1 + Math.random() * 15;
                const q3 = median + Math.random() * 15;
                const max = q3 + Math.random() * 15;
                
                const scale = plotHeight / 100;
                
                // Draw box
                ctx.fillStyle = colors[i % colors.length] + '40';
                ctx.strokeStyle = colors[i % colors.length];
                ctx.lineWidth = 2;
                
                const boxY1 = canvasHeight - padding - q3 * scale;
                const boxY2 = canvasHeight - padding - q1 * scale;
                ctx.fillRect(x, boxY1, boxWidth, boxY2 - boxY1);
                ctx.strokeRect(x, boxY1, boxWidth, boxY2 - boxY1);
                
                // Draw median line
                const medianY = canvasHeight - padding - median * scale;
                ctx.strokeStyle = '#000';
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.moveTo(x, medianY);
                ctx.lineTo(x + boxWidth, medianY);
                ctx.stroke();
                
                // Draw whiskers
                ctx.strokeStyle = colors[i % colors.length];
                ctx.lineWidth = 2;
                
                const minY = canvasHeight - padding - min * scale;
                const maxY = canvasHeight - padding - max * scale;
                
                // Upper whisker
                ctx.beginPath();
                ctx.moveTo(x + boxWidth / 2, boxY1);
                ctx.lineTo(x + boxWidth / 2, maxY);
                ctx.stroke();
                ctx.beginPath();
                ctx.moveTo(x + boxWidth / 4, maxY);
                ctx.lineTo(x + 3 * boxWidth / 4, maxY);
                ctx.stroke();
                
                // Lower whisker
                ctx.beginPath();
                ctx.moveTo(x + boxWidth / 2, boxY2);
                ctx.lineTo(x + boxWidth / 2, minY);
                ctx.stroke();
                ctx.beginPath();
                ctx.moveTo(x + boxWidth / 4, minY);
                ctx.lineTo(x + 3 * boxWidth / 4, minY);
                ctx.stroke();
                
                // Label
                ctx.fillStyle = '#333';
                ctx.font = '12px Arial';
                ctx.textAlign = 'center';
                ctx.fillText(`Group ${i + 1}`, x + boxWidth / 2, canvasHeight - padding + 20);
            }
            
            // Title
            ctx.font = 'bold 18px Arial';
            ctx.fillText('Box Plot Comparison', canvasWidth / 2, 30);
            
            document.getElementById('boxPlotCode').innerHTML = `
                <div class="code-block"><pre>
import matplotlib.pyplot as plt
import numpy as np

# Generate sample data
data = [np.random.normal(60 + i*10, 15, 100) for i in range(${numGroups})]

plt.figure(figsize=(10, 6))
plt.boxplot(data, labels=[f'Group {i+1}' for i in range(${numGroups})])
plt.ylabel('Values')
plt.title('Box Plot Comparison')
plt.grid(True, alpha=0.3)
plt.show()
</pre>                </div>
            `;
        }

        function createHeatmap() {
            const size = parseInt(document.getElementById('heatmapSize').value);
            const colormap = document.getElementById('heatmapColormap').value;
            
            const canvas = document.getElementById('heatmapCanvas');
            const ctx = canvas.getContext('2d');
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            const canvasWidth = canvas.width;
            const canvasHeight = canvas.height;
            const padding = 60;
            const plotWidth = canvasWidth - 2 * padding;
            const plotHeight = canvasHeight - 2 * padding;
            
            const cellWidth = plotWidth / size;
            const cellHeight = plotHeight / size;
            
            // Generate data
            const data = [];
            for (let i = 0; i < size; i++) {
                data[i] = [];
                for (let j = 0; j < size; j++) {
                    data[i][j] = Math.random();
                }
            }
            
            // Draw heatmap
            for (let i = 0; i < size; i++) {
                for (let j = 0; j < size; j++) {
                    const value = data[i][j];
                    let color;
                    
                    switch(colormap) {
                        case 'blues':
                            color = `rgb(${Math.floor((1 - value) * 255)}, ${Math.floor((1 - value) * 255)}, 255)`;
                            break;
                        case 'reds':
                            color = `rgb(255, ${Math.floor((1 - value) * 255)}, ${Math.floor((1 - value) * 255)})`;
                            break;
                        case 'greens':
                            color = `rgb(${Math.floor((1 - value) * 255)}, 255, ${Math.floor((1 - value) * 255)})`;
                            break;
                        case 'viridis':
                            const h = (1 - value) * 240;
                            color = `hsl(${h}, 70%, 50%)`;
                            break;
                    }
                    
                    ctx.fillStyle = color;
                    ctx.fillRect(
                        padding + j * cellWidth,
                        padding + i * cellHeight,
                        cellWidth - 1,
                        cellHeight - 1
                    );
                }
            }
            
            // Title
            ctx.fillStyle = '#333';
            ctx.font = 'bold 18px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(`Heatmap (${size}×${size})`, canvasWidth / 2, 30);
            
            document.getElementById('heatmapCode').innerHTML = `
                <div class="code-block"><pre>
import matplotlib.pyplot as plt
import numpy as np

# Generate random data
data = np.random.rand(${size}, ${size})

plt.figure(figsize=(8, 8))
plt.imshow(data, cmap='${colormap}', interpolation='nearest')
plt.colorbar(label='Value')
plt.title('Heatmap (${size}×${size})')
plt.tight_layout()
plt.show()
</pre>                </div>
            `;
        }

        function createStackedArea() {
            const canvas = document.getElementById('stackedAreaCanvas');
            const ctx = canvas.getContext('2d');
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            const canvasWidth = canvas.width;
            const canvasHeight = canvas.height;
            const padding = 70;
            const plotWidth = canvasWidth - 2 * padding;
            const plotHeight = canvasHeight - 2 * padding;
            
            // Generate data
            const points = 50;
            const series = [[], [], []];
            for (let i = 0; i < points; i++) {
                series[0].push(20 + Math.random() * 10);
                series[1].push(15 + Math.random() * 10);
                series[2].push(10 + Math.random() * 10);
            }
            
            // Draw axes
            ctx.strokeStyle = '#333';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(padding, padding);
            ctx.lineTo(padding, canvasHeight - padding);
            ctx.lineTo(canvasWidth - padding, canvasHeight - padding);
            ctx.stroke();
            
            // Draw stacked areas
            const colors = ['#2196F3', '#64B5F6', '#BBDEFB'];
            const cumulative = new Array(points).fill(0);
            
            for (let s = series.length - 1; s >= 0; s--) {
                ctx.fillStyle = colors[s];
                ctx.beginPath();
                
                // Draw top line
                for (let i = 0; i < points; i++) {
                    cumulative[i] += series[s][i];
                    const x = padding + (i / (points - 1)) * plotWidth;
                    const y = canvasHeight - padding - (cumulative[i] / 60) * plotHeight;
                    if (i === 0) ctx.moveTo(x, y);
                    else ctx.lineTo(x, y);
                }
                
                // Draw bottom line (reverse)
                for (let i = points - 1; i >= 0; i--) {
                    const x = padding + (i / (points - 1)) * plotWidth;
                    const prevCum = cumulative[i] - series[s][i];
                    const y = canvasHeight - padding - (prevCum / 60) * plotHeight;
                    ctx.lineTo(x, y);
                }
                
                ctx.closePath();
                ctx.fill();
            }
            
            // Title
            ctx.fillStyle = '#333';
            ctx.font = 'bold 18px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('Stacked Area Chart', canvasWidth / 2, 30);
            
            // Legend
            const legendX = canvasWidth - padding - 100;
            const legendY = padding + 20;
            ['Series 1', 'Series 2', 'Series 3'].forEach((label, i) => {
                ctx.fillStyle = colors[i];
                ctx.fillRect(legendX, legendY + i * 25, 20, 15);
                ctx.fillStyle = '#333';
                ctx.font = '12px Arial';
                ctx.textAlign = 'left';
                ctx.fillText(label, legendX + 25, legendY + i * 25 + 12);
            });
            
            document.getElementById('stackedAreaCode').innerHTML = `
                <div class="code-block"><pre>
import matplotlib.pyplot as plt
import numpy as np

x = np.arange(50)
y1 = 20 + np.random.rand(50) * 10
y2 = 15 + np.random.rand(50) * 10
y3 = 10 + np.random.rand(50) * 10

plt.figure(figsize=(10, 6))
plt.stackplot(x, y1, y2, y3, labels=['Series 1', 'Series 2', 'Series 3'],
              colors=['#2196F3', '#64B5F6', '#BBDEFB'])
plt.legend(loc='upper left')
plt.title('Stacked Area Chart')
plt.xlabel('X-axis')
plt.ylabel('Y-axis')
plt.tight_layout()
plt.show()
</pre>                </div>
            `;
        }

        function createPolarPlot() {
            const numPoints = parseInt(document.getElementById('polarPoints').value);
            
            const canvas = document.getElementById('polarCanvas');
            const ctx = canvas.getContext('2d');
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            const centerX = canvas.width / 2;
            const centerY = canvas.height / 2;
            const maxRadius = Math.min(canvas.width, canvas.height) / 2 - 50;
            
            // Draw polar grid
            ctx.strokeStyle = '#e0e0e0';
            ctx.lineWidth = 1;
            for (let i = 1; i <= 5; i++) {
                ctx.beginPath();
                ctx.arc(centerX, centerY, (i / 5) * maxRadius, 0, 2 * Math.PI);
                ctx.stroke();
            }
            
            // Draw radial lines
            for (let i = 0; i < numPoints; i++) {
                const angle = (i / numPoints) * 2 * Math.PI;
                ctx.beginPath();
                ctx.moveTo(centerX, centerY);
                ctx.lineTo(
                    centerX + Math.cos(angle) * maxRadius,
                    centerY + Math.sin(angle) * maxRadius
                );
                ctx.stroke();
            }
            
            // Generate and draw data
            const data = [];
            for (let i = 0; i < numPoints; i++) {
                data.push(0.5 + Math.random() * 0.5);
            }
            
            ctx.fillStyle = 'rgba(33, 150, 243, 0.3)';
            ctx.strokeStyle = '#2196F3';
            ctx.lineWidth = 3;
            ctx.beginPath();
            
            for (let i = 0; i < numPoints; i++) {
                const angle = (i / numPoints) * 2 * Math.PI - Math.PI / 2;
                const radius = data[i] * maxRadius;
                const x = centerX + Math.cos(angle) * radius;
                const y = centerY + Math.sin(angle) * radius;
                
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            
            // Draw points
            ctx.fillStyle = '#2196F3';
            for (let i = 0; i < numPoints; i++) {
                const angle = (i / numPoints) * 2 * Math.PI - Math.PI / 2;
                const radius = data[i] * maxRadius;
                const x = centerX + Math.cos(angle) * radius;
                const y = centerY + Math.sin(angle) * radius;
                
                ctx.beginPath();
                ctx.arc(x, y, 5, 0, 2 * Math.PI);
                ctx.fill();
            }
            
            // Title
            ctx.fillStyle = '#333';
            ctx.font = 'bold 18px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('Polar Plot', canvas.width / 2, 25);
            
            document.getElementById('polarCode').innerHTML = `
                <div class="code-block"><pre>
import matplotlib.pyplot as plt
import numpy as np

theta = np.linspace(0, 2*np.pi, ${numPoints}, endpoint=False)
r = 0.5 + np.random.rand(${numPoints}) * 0.5

fig, ax = plt.subplots(subplot_kw={'projection': 'polar'}, figsize=(8, 8))
ax.plot(theta, r, 'o-', linewidth=2, markersize=8)
ax.fill(theta, r, alpha=0.3)
ax.set_title('Polar Plot', pad=20)
plt.show()
</pre>                </div>
            `;
        }

        function createContourPlot() {
            const func = document.getElementById('contourFunction').value;
            const levels = parseInt(document.getElementById('contourLevels').value);
            
            const canvas = document.getElementById('contourCanvas');
            const ctx = canvas.getContext('2d');
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            const canvasWidth = canvas.width;
            const canvasHeight = canvas.height;
            const padding = 60;
            const plotWidth = canvasWidth - 2 * padding;
            const plotHeight = canvasHeight - 2 * padding;
            
            // Generate grid
            const gridSize = 100;
            const data = [];
            let maxVal = -Infinity, minVal = Infinity;
            
            for (let i = 0; i < gridSize; i++) {
                data[i] = [];
                for (let j = 0; j < gridSize; j++) {
                    const x = (i / gridSize) * 6 - 3;
                    const y = (j / gridSize) * 6 - 3;
                    let z;
                    
                    switch(func) {
                        case 'gaussian':
                            z = Math.exp(-(x*x + y*y) / 2);
                            break;
                        case 'saddle':
                            z = x*x - y*y;
                            break;
                        case 'ripple':
                            const r = Math.sqrt(x*x + y*y);
                            z = Math.sin(r * 2) / (r + 0.1);
                            break;
                    }
                    
                    data[i][j] = z;
                    maxVal = Math.max(maxVal, z);
                    minVal = Math.min(minVal, z);
                }
            }
            
            // Draw contours
            const levelStep = (maxVal - minVal) / levels;
            
            for (let level = 0; level < levels; level++) {
                const value = minVal + level * levelStep;
                const hue = (level / levels) * 240;
                ctx.strokeStyle = `hsl(${hue}, 70%, 50%)`;
                ctx.lineWidth = 2;
                
                // Simple contour drawing (marching squares would be more accurate)
                for (let i = 0; i < gridSize - 1; i++) {
                    for (let j = 0; j < gridSize - 1; j++) {
                        const v1 = data[i][j];
                        const v2 = data[i+1][j];
                        const v3 = data[i][j+1];
                        const v4 = data[i+1][j+1];
                        
                        if ((v1 <= value && v4 > value) || (v1 > value && v4 <= value)) {
                            const x = padding + (i / gridSize) * plotWidth;
                            const y = padding + (j / gridSize) * plotHeight;
                            
                            ctx.fillStyle = ctx.strokeStyle;
                            ctx.fillRect(x, y, plotWidth / gridSize, plotHeight / gridSize);
                        }
                    }
                }
            }
            
            // Draw axes
            ctx.strokeStyle = '#333';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(padding, padding);
            ctx.lineTo(padding, canvasHeight - padding);
            ctx.lineTo(canvasWidth - padding, canvasHeight - padding);
            ctx.stroke();
            
            // Title
            ctx.fillStyle = '#333';
            ctx.font = 'bold 18px Arial';
            ctx.textAlign = 'center';
            const funcNames = { gaussian: 'Gaussian', saddle: 'Saddle Point', ripple: 'Ripple Effect' };
            ctx.fillText(`Contour Plot - ${funcNames[func]}`, canvasWidth / 2, 30);
            
            document.getElementById('contourCode').innerHTML = `
                <div class="code-block"><pre>
import matplotlib.pyplot as plt
import numpy as np

x = np.linspace(-3, 3, 100)
y = np.linspace(-3, 3, 100)
X, Y = np.meshgrid(x, y)

${func === 'gaussian' ? 'Z = np.exp(-(X**2 + Y**2) / 2)' :
  func === 'saddle' ? 'Z = X**2 - Y**2' :
  'Z = np.sin(np.sqrt(X**2 + Y**2) * 2) / (np.sqrt(X**2 + Y**2) + 0.1)'}

plt.figure(figsize=(10, 8))
plt.contour(X, Y, Z, levels=${levels}, cmap='viridis')
plt.colorbar(label='Z value')
plt.xlabel('X')
plt.ylabel('Y')
plt.title('Contour Plot - ${funcNames[func]}')
plt.axis('equal')
plt.tight_layout()
plt.show()
</pre>                </div>
            `;
        }

        // Quiz Functions
        const quizQuestions = [
            {
                question: "Which function is used to create a basic line plot in Matplotlib?",
                options: ["plt.line()", "plt.plot()", "plt.draw()", "plt.graph()"],
                correct: 1,
                explanation: "plt.plot() is the primary function used to create line plots in Matplotlib."
            },
            {
                question: "What does the 'figsize' parameter control in plt.figure()?",
                options: ["Resolution", "Size in inches (width, height)", "Number of subplots", "Font size"],
                correct: 1,
                explanation: "The figsize parameter sets the figure size in inches as a tuple (width, height)."
            },
            {
                question: "Which function creates multiple subplots in a grid?",
                options: ["plt.grid()", "plt.subplot()", "plt.subplots()", "plt.figure()"],
                correct: 2,
                explanation: "plt.subplots() creates a figure and a set of subplots in a grid layout."
            },
            {
                question: "What does 'plt.xlabel()' do?",
                options: ["Sets the title", "Sets the x-axis label", "Sets the x-axis limits", "Sets the x-axis scale"],
                correct: 1,
                explanation: "plt.xlabel() sets the label for the x-axis of the plot."
            },
            {
                question: "Which parameter in plt.scatter() controls the size of points?",
                options: ["size", "s", "markersize", "pointsize"],
                correct: 1,
                explanation: "The 's' parameter in plt.scatter() controls the size of scatter plot markers."
            },
            {
                question: "What does plt.legend() do?",
                options: ["Creates a title", "Creates a legend box", "Sets axis labels", "Creates a grid"],
                correct: 1,
                explanation: "plt.legend() displays a legend box showing labels for plotted data series."
            },
            {
                question: "Which function creates a bar chart?",
                options: ["plt.bars()", "plt.bar()", "plt.barchart()", "plt.column()"],
                correct: 1,
                explanation: "plt.bar() creates vertical bar charts in Matplotlib."
            },
            {
                question: "What does 'plt.grid(True)' do?",
                options: ["Creates subplots", "Adds grid lines", "Creates a table", "Sets axis limits"],
                correct: 1,
                explanation: "plt.grid(True) adds grid lines to the plot for better readability."
            },
            {
                question: "Which function is used to save a figure to a file?",
                options: ["plt.save()", "plt.export()", "plt.savefig()", "plt.write()"],
                correct: 2,
                explanation: "plt.savefig() saves the current figure to a file in various formats."
            },
            {
                question: "What does the 'alpha' parameter control?",
                options: ["Color", "Transparency", "Size", "Style"],
                correct: 1,
                explanation: "The 'alpha' parameter controls the transparency of plot elements (0=transparent, 1=opaque)."
            },
            {
                question: "Which function creates a histogram?",
                options: ["plt.bar()", "plt.hist()", "plt.histogram()", "plt.distribution()"],
                correct: 1,
                explanation: "plt.hist() creates histograms showing the distribution of data."
            },
            {
                question: "What does 'plt.tight_layout()' do?",
                options: ["Increases line width", "Adjusts spacing to prevent overlap", "Tightens grid lines", "Compresses data"],
                correct: 1,
                explanation: "plt.tight_layout() automatically adjusts subplot parameters to prevent overlapping elements."
            }
        ];

        let currentQuestion = 0;
        let score = 0;
        let selectedAnswer = -1;

        function startQuiz() {
            currentQuestion = 0;
            score = 0;
            selectedAnswer = -1;
            
            document.getElementById('startQuizBtn').style.display = 'none';
            document.getElementById('submitAnswerBtn').style.display = 'inline-block';
            
            showQuestion();
        }

        function showQuestion() {
            const question = quizQuestions[currentQuestion];
            
            let html = `
                <div class="card">
                    <h3>Question ${currentQuestion + 1} of ${quizQuestions.length}</h3>
                    <p style="font-size: 1.1em; margin: 20px 0;"><strong>${question.question}</strong></p>
                    <div class="quiz-options">
            `;
            
            question.options.forEach((option, index) => {
                html += `
                    <div class="quiz-option" onclick="selectQuizAnswer(${index})" id="option${index}">
                        ${String.fromCharCode(65 + index)}. ${option}
                    </div>
                `;
            });
            
            html += `
                    </div>
                </div>
            `;
            
            document.getElementById('quizContainer').innerHTML = html;
            selectedAnswer = -1;
            
            updateQuizProgress();
        }

        function selectQuizAnswer(index) {
            selectedAnswer = index;
            
            // Remove selection from all options
            for (let i = 0; i < 4; i++) {
                const option = document.getElementById(`option${i}`);
                option.style.background = 'white';
                option.style.color = '#333';
            }
            
            // Highlight selected option
            const option = document.getElementById(`option${index}`);
            option.style.background = '#2196F3';
            option.style.color = 'white';
        }

        function submitAnswer() {
            if (selectedAnswer === -1) {
                alert('Please select an answer!');
                return;
            }
            
            const question = quizQuestions[currentQuestion];
            const isCorrect = selectedAnswer === question.correct;
            
            if (isCorrect) {
                score++;
            }
            
            // Show correct/incorrect
            for (let i = 0; i < 4; i++) {
                const option = document.getElementById(`option${i}`);
                option.onclick = null;
                option.style.cursor = 'default';
                
                if (i === question.correct) {
                    option.style.background = '#4CAF50';
                    option.style.color = 'white';
                } else if (i === selectedAnswer && !isCorrect) {
                    option.style.background = '#F44336';
                    option.style.color = 'white';
                }
            }
            
            // Show explanation
            const container = document.getElementById('quizContainer');
            container.innerHTML += `
                <div class="explanation" style="margin-top: 20px;">
                    <strong>${isCorrect ? '✅ Correct!' : '❌ Incorrect'}</strong><br>
                    ${question.explanation}
                </div>
            `;
            
            document.getElementById('submitAnswerBtn').style.display = 'none';
            
            if (currentQuestion < quizQuestions.length - 1) {
                document.getElementById('nextQuestionBtn').style.display = 'inline-block';
            } else {
                document.getElementById('showResultsBtn').style.display = 'inline-block';
            }
            
            updateQuizProgress();
        }

        function nextQuestion() {
            currentQuestion++;
            document.getElementById('nextQuestionBtn').style.display = 'none';
            document.getElementById('submitAnswerBtn').style.display = 'inline-block';
            showQuestion();
        }

        function updateQuizProgress() {
            const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;
            document.getElementById('quizProgressBar').style.width = progress + '%';
            document.getElementById('quizProgressText').textContent = `${currentQuestion + 1}/${quizQuestions.length}`;
            document.getElementById('quizScoreText').textContent = score;
        }

        function showQuizResults() {
            const percentage = (score / quizQuestions.length) * 100;
            let grade, message, emoji;
            
            if (percentage >= 90) {
                grade = 'A+';
                message = 'Outstanding! You\'re a Matplotlib expert! 🎉';
                emoji = '🌟';
            } else if (percentage >= 80) {
                grade = 'A';
                message = 'Excellent work! You have a strong grasp of Matplotlib! 👏';
                emoji = '🎯';
            } else if (percentage >= 70) {
                grade = 'B';
                message = 'Good job! You understand most Matplotlib concepts! 👍';
                emoji = '📊';
            } else if (percentage >= 60) {
                grade = 'C';
                message = 'Fair performance. Review the topics and try again! 📚';
                emoji = '📈';
            } else {
                grade = 'D';
                message = 'Keep practicing! Go through the demos again! 💪';
                emoji = '📝';
            }
            
            document.getElementById('quizResults').innerHTML = `
                <div class="card" style="text-align: center; margin-top: 20px;">
                    <div style="font-size: 4em;">${emoji}</div>
                    <h2 style="color: #2196F3; margin: 20px 0;">Quiz Complete!</h2>
                    <div style="font-size: 3em; font-weight: bold; color: #2196F3; margin: 20px 0;">
                        ${score}/${quizQuestions.length}
                    </div>
                    <div style="font-size: 1.5em; margin: 20px 0;">
                        ${percentage.toFixed(1)}% - Grade: ${grade}
                    </div>
                    <p style="font-size: 1.2em; margin: 20px 0;">
                        ${message}
                    </p>
                    <button class="btn" onclick="location.reload()">Take Quiz Again</button>
                </div>
            `;
            
            document.getElementById('quizContainer').innerHTML = '';
            document.getElementById('showResultsBtn').style.display = 'none';
        }

        // Initialize on load
        window.addEventListener('load', function() {
            createLinePlot();
            createMultiLinePlot();
        });
