// ============================================
// Plotly Interactive Demo - JavaScript
// Author: Venugopal Adep
// ============================================

// Global Variables
let currentQuizQuestion = 0;
let quizScore = 0;
let userAnswers = [];

// ============================================
// Tab Navigation
// ============================================
function showTab(tabName) {
    // Hide all tabs
    const tabs = document.querySelectorAll('.tab-content');
    tabs.forEach(tab => tab.classList.remove('active'));
    
    // Remove active from all nav tabs
    const navTabs = document.querySelectorAll('.nav-tab');
    navTabs.forEach(navTab => navTab.classList.remove('active'));
    
    // Show selected tab
    const selectedTab = document.getElementById(tabName);
    if (selectedTab) {
        selectedTab.classList.add('active');
    }
    
    // Activate nav tab
    const clickedNavTab = Array.from(navTabs).find(tab => 
        tab.getAttribute('onclick').includes(tabName)
    );
    if (clickedNavTab) {
        clickedNavTab.classList.add('active');
    }
}

// ============================================
// Event Listeners for Range Inputs
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    // Line Width
    const lineWidth = document.getElementById('lineWidth');
    if (lineWidth) {
        lineWidth.addEventListener('input', function() {
            document.getElementById('lineWidthValue').textContent = this.value;
        });
    }
    
    // Scatter Points
    const scatterPoints = document.getElementById('scatterPoints');
    if (scatterPoints) {
        scatterPoints.addEventListener('input', function() {
            document.getElementById('scatterPointsValue').textContent = this.value;
        });
    }
    
    // Scatter Size
    const scatterSize = document.getElementById('scatterSize');
    if (scatterSize) {
        scatterSize.addEventListener('input', function() {
            document.getElementById('scatterSizeValue').textContent = this.value;
        });
    }
    
    // Histogram Samples
    const histSamples = document.getElementById('histSamples');
    if (histSamples) {
        histSamples.addEventListener('input', function() {
            document.getElementById('histSamplesValue').textContent = this.value;
        });
    }
    
    // Histogram Bins
    const histBins = document.getElementById('histBins');
    if (histBins) {
        histBins.addEventListener('input', function() {
            document.getElementById('histBinsValue').textContent = this.value;
        });
    }
    
    // Pie Hole
    const pieHole = document.getElementById('pieHole');
    if (pieHole) {
        pieHole.addEventListener('input', function() {
            document.getElementById('pieHoleValue').textContent = this.value + '%';
        });
    }
    
    // Contour Levels
    const contourLevels = document.getElementById('contourLevels');
    if (contourLevels) {
        contourLevels.addEventListener('input', function() {
            document.getElementById('contourLevelsValue').textContent = this.value;
        });
    }
    
    // 3D Scatter Points
    const scatter3dPoints = document.getElementById('scatter3dPoints');
    if (scatter3dPoints) {
        scatter3dPoints.addEventListener('input', function() {
            document.getElementById('scatter3dPointsValue').textContent = this.value;
        });
    }
});

// ============================================
// Utility Functions
// ============================================

// Generate array from start to end with step
function linspace(start, end, num) {
    const step = (end - start) / (num - 1);
    return Array.from({length: num}, (_, i) => start + (step * i));
}

// Generate random normal distribution
function randomNormal(mean = 0, std = 1, size = 100) {
    const values = [];
    for (let i = 0; i < size; i++) {
        let u1 = Math.random();
        let u2 = Math.random();
        let z0 = Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);
        values.push(z0 * std + mean);
    }
    return values;
}

// Generate random uniform distribution
function randomUniform(min = 0, max = 1, size = 100) {
    return Array.from({length: size}, () => Math.random() * (max - min) + min);
}

// Generate Python code block
function showPythonCode(elementId, code) {
    const codeElement = document.getElementById(elementId);
    if (codeElement) {
        codeElement.innerHTML = `
            <div class="code-block">
                <h4>Python Code:</h4>
                <pre>${code}</pre>
            </div>
        `;
    }
}

// ============================================
// Quick Start Demo
// ============================================
function showQuickStartDemo() {
    const x = linspace(0, 10, 100);
    const y = x.map(val => Math.sin(val));
    
    const trace = {
        x: x,
        y: y,
        mode: 'lines',
        name: 'Sine Wave',
        line: {
            color: '#5E35B1',
            width: 3
        }
    };
    
    const layout = {
        title: 'Interactive Sine Wave',
        xaxis: {
            title: 'X-axis',
            gridcolor: '#e0e0e0'
        },
        yaxis: {
            title: 'Y-axis',
            gridcolor: '#e0e0e0'
        },
        hovermode: 'x unified',
        plot_bgcolor: '#fafafa',
        paper_bgcolor: 'white'
    };
    
    Plotly.newPlot('quickStartPlot', [trace], layout, {responsive: true});
    document.getElementById('quickStartChart').style.display = 'block';
    
    const code = `import plotly.graph_objects as go
import numpy as np

# Create data
x = np.linspace(0, 10, 100)
y = np.sin(x)

# Create interactive plot
fig = go.Figure()
fig.add_trace(go.Scatter(
    x=x, y=y, 
    mode='lines', 
    name='Sine Wave',
    line=dict(color='#5E35B1', width=3)
))

fig.update_layout(
    title='Interactive Sine Wave',
    xaxis_title='X-axis',
    yaxis_title='Y-axis',
    hovermode='x unified'
)

fig.show()`;
    
    console.log('Quick start demo created');
}

// ============================================
// Line Plot Functions
// ============================================
function createLinePlot() {
    const functionType = document.getElementById('lineFunctionType').value;
    const lineColor = document.getElementById('lineColor').value;
    const lineWidth = parseInt(document.getElementById('lineWidth').value);
    const showMarkers = document.getElementById('showMarkers').checked;
    
    const x = linspace(0, 10, 100);
    let y;
    let functionName;
    
    switch(functionType) {
        case 'sin':
            y = x.map(val => Math.sin(val));
            functionName = 'Sine Wave';
            break;
        case 'cos':
            y = x.map(val => Math.cos(val));
            functionName = 'Cosine Wave';
            break;
        case 'linear':
            y = x.map(val => val);
            functionName = 'Linear';
            break;
        case 'quadratic':
            y = x.map(val => val * val / 10);
            functionName = 'Quadratic';
            break;
        case 'exponential':
            y = x.map(val => Math.exp(val / 5));
            functionName = 'Exponential';
            break;
        default:
            y = x.map(val => Math.sin(val));
            functionName = 'Sine Wave';
    }
    
    const mode = showMarkers ? 'lines+markers' : 'lines';
    
    const trace = {
        x: x,
        y: y,
        mode: mode,
        name: functionName,
        line: {
            color: lineColor,
            width: lineWidth
        },
        marker: {
            size: 6,
            color: lineColor
        }
    };
    
    const layout = {
        title: `Interactive ${functionName} Plot`,
        xaxis: {
            title: 'X-axis',
            gridcolor: '#e0e0e0'
        },
        yaxis: {
            title: 'Y-axis',
            gridcolor: '#e0e0e0'
        },
        hovermode: 'x unified',
        plot_bgcolor: '#fafafa',
        paper_bgcolor: 'white'
    };
    
    Plotly.newPlot('linePlot', [trace], layout, {responsive: true});
    
    const code = `import plotly.graph_objects as go
import numpy as np

# Create data
x = np.linspace(0, 10, 100)
y = np.${functionType}(x)

# Create plot
fig = go.Figure()
fig.add_trace(go.Scatter(
    x=x, y=y,
    mode='${mode}',
    name='${functionName}',
    line=dict(color='${lineColor}', width=${lineWidth})
))

fig.update_layout(
    title='Interactive ${functionName} Plot',
    xaxis_title='X-axis',
    yaxis_title='Y-axis',
    hovermode='x unified'
)

fig.show()`;
    
    showPythonCode('lineCode', code);
}

function createMultiLinePlot() {
    const showSin = document.getElementById('showSin').checked;
    const showCos = document.getElementById('showCos').checked;
    const showTan = document.getElementById('showTan').checked;
    const showLegend = document.getElementById('showLegend').checked;
    
    const x = linspace(0, 10, 100);
    const traces = [];
    
    if (showSin) {
        traces.push({
            x: x,
            y: x.map(val => Math.sin(val)),
            mode: 'lines',
            name: 'Sine',
            line: {color: '#5E35B1', width: 2}
        });
    }
    
    if (showCos) {
        traces.push({
            x: x,
            y: x.map(val => Math.cos(val)),
            mode: 'lines',
            name: 'Cosine',
            line: {color: '#E91E63', width: 2}
        });
    }
    
    if (showTan) {
        // Limit tangent to avoid infinities
        traces.push({
            x: x,
            y: x.map(val => {
                const tanVal = Math.tan(val);
                return (tanVal > 5 || tanVal < -5) ? null : tanVal;
            }),
            mode: 'lines',
            name: 'Tangent',
            line: {color: '#FF9800', width: 2}
        });
    }
    
    const layout = {
        title: 'Multiple Trigonometric Functions',
        xaxis: {
            title: 'X-axis',
            gridcolor: '#e0e0e0'
        },
        yaxis: {
            title: 'Y-axis',
            gridcolor: '#e0e0e0',
            range: [-2, 2]
        },
        hovermode: 'x unified',
        plot_bgcolor: '#fafafa',
        paper_bgcolor: 'white',
        showlegend: showLegend
    };
    
    Plotly.newPlot('multiLinePlot', traces, layout, {responsive: true});
    
    const code = `import plotly.graph_objects as go
import numpy as np

x = np.linspace(0, 10, 100)

fig = go.Figure()

${showSin ? `# Sine wave
fig.add_trace(go.Scatter(
    x=x, y=np.sin(x),
    mode='lines',
    name='Sine',
    line=dict(color='#5E35B1', width=2)
))` : ''}

${showCos ? `# Cosine wave
fig.add_trace(go.Scatter(
    x=x, y=np.cos(x),
    mode='lines',
    name='Cosine',
    line=dict(color='#E91E63', width=2)
))` : ''}

${showTan ? `# Tangent wave (limited)
fig.add_trace(go.Scatter(
    x=x, y=np.tan(x),
    mode='lines',
    name='Tangent',
    line=dict(color='#FF9800', width=2)
))` : ''}

fig.update_layout(
    title='Multiple Trigonometric Functions',
    xaxis_title='X-axis',
    yaxis_title='Y-axis',
    hovermode='x unified',
    showlegend=${showLegend}
)

fig.show()`;
    
    showPythonCode('multiLineCode', code);
}

// ============================================
// Scatter Plot Functions
// ============================================
function createScatterPlot() {
    const pattern = document.getElementById('scatterPattern').value;
    const numPoints = parseInt(document.getElementById('scatterPoints').value);
    const color = document.getElementById('scatterColor').value;
    const size = parseInt(document.getElementById('scatterSize').value);
    
    let x, y;
    let patternName;
    
    switch(pattern) {
        case 'positive':
            x = randomUniform(0, 10, numPoints);
            y = x.map(val => val + randomNormal(0, 1, 1)[0]);
            patternName = 'Positive Correlation';
            break;
        case 'negative':
            x = randomUniform(0, 10, numPoints);
            y = x.map(val => 10 - val + randomNormal(0, 1, 1)[0]);
            patternName = 'Negative Correlation';
            break;
        case 'random':
            x = randomUniform(0, 10, numPoints);
            y = randomUniform(0, 10, numPoints);
            patternName = 'No Correlation (Random)';
            break;
        case 'quadratic':
            x = randomUniform(-5, 5, numPoints);
            y = x.map(val => val * val + randomNormal(0, 2, 1)[0]);
            patternName = 'Quadratic Relationship';
            break;
        case 'clusters':
            x = [];
            y = [];
            const numClusters = 3;
            const pointsPerCluster = Math.floor(numPoints / numClusters);
            for (let i = 0; i < numClusters; i++) {
                const centerX = Math.random() * 10;
                const centerY = Math.random() * 10;
                for (let j = 0; j < pointsPerCluster; j++) {
                    x.push(centerX + randomNormal(0, 0.5, 1)[0]);
                    y.push(centerY + randomNormal(0, 0.5, 1)[0]);
                }
            }
            patternName = 'Clusters';
            break;
        default:
            x = randomUniform(0, 10, numPoints);
            y = x.map(val => val + randomNormal(0, 1, 1)[0]);
            patternName = 'Positive Correlation';
    }
    
    const trace = {
        x: x,
        y: y,
        mode: 'markers',
        type: 'scatter',
        marker: {
            size: size,
            color: color,
            opacity: 0.7,
            line: {
                color: 'white',
                width: 1
            }
        },
        name: patternName
    };
    
    const layout = {
        title: `Scatter Plot - ${patternName}`,
        xaxis: {
            title: 'X-axis',
            gridcolor: '#e0e0e0',
            zeroline: true
        },
        yaxis: {
            title: 'Y-axis',
            gridcolor: '#e0e0e0',
            zeroline: true
        },
        hovermode: 'closest',
        plot_bgcolor: '#fafafa',
        paper_bgcolor: 'white'
    };
    
    Plotly.newPlot('scatterPlot', [trace], layout, {responsive: true});
    
    const code = `import plotly.graph_objects as go
import numpy as np

# Generate data with ${pattern} correlation
${pattern === 'clusters' ? 
`# Create clustered data
x, y = [], []
for i in range(3):
    center_x, center_y = np.random.rand(2) * 10
    cluster_x = np.random.normal(center_x, 0.5, ${Math.floor(numPoints/3)})
    cluster_y = np.random.normal(center_y, 0.5, ${Math.floor(numPoints/3)})
    x.extend(cluster_x)
    y.extend(cluster_y)` :
pattern === 'quadratic' ?
`x = np.random.uniform(-5, 5, ${numPoints})
y = x**2 + np.random.normal(0, 2, ${numPoints})` :
pattern === 'negative' ?
`x = np.random.uniform(0, 10, ${numPoints})
y = 10 - x + np.random.normal(0, 1, ${numPoints})` :
pattern === 'random' ?
`x = np.random.uniform(0, 10, ${numPoints})
y = np.random.uniform(0, 10, ${numPoints})` :
`x = np.random.uniform(0, 10, ${numPoints})
y = x + np.random.normal(0, 1, ${numPoints})`}

# Create scatter plot
fig = go.Figure()
fig.add_trace(go.Scatter(
    x=x, y=y,
    mode='markers',
    marker=dict(
        size=${size},
        color='${color}',
        opacity=0.7,
        line=dict(color='white', width=1)
    ),
    name='${patternName}'
))

fig.update_layout(
    title='Scatter Plot - ${patternName}',
    xaxis_title='X-axis',
    yaxis_title='Y-axis',
    hovermode='closest'
)

fig.show()`;
    
    showPythonCode('scatterCode', code);
}

function createColoredScatter() {
    const pattern = document.getElementById('coloredScatterPattern').value;
    const showColorbar = document.getElementById('showColorbar').checked;
    const numPoints = 100;
    
    const x = randomUniform(0, 10, numPoints);
    const y = randomUniform(0, 10, numPoints);
    let colors;
    let patternName;
    
    switch(pattern) {
        case 'gradient':
            colors = x.map((val, idx) => idx);
            patternName = 'Color Gradient';
            break;
        case 'categories':
            colors = Array.from({length: numPoints}, () => 
                ['Category A', 'Category B', 'Category C'][Math.floor(Math.random() * 3)]
            );
            patternName = 'Categories';
            break;
        case 'continuous':
            colors = x.map((xVal, idx) => xVal + y[idx]);
            patternName = 'Continuous Scale';
            break;
        default:
            colors = x.map((val, idx) => idx);
            patternName = 'Color Gradient';
    }
    
    const trace = {
        x: x,
        y: y,
        mode: 'markers',
        type: 'scatter',
        marker: {
            size: 10,
            color: colors,
            colorscale: 'Viridis',
            showscale: showColorbar,
            opacity: 0.8,
            line: {
                color: 'white',
                width: 1
            }
        },
        name: patternName
    };
    
    const layout = {
        title: `Colored Scatter Plot - ${patternName}`,
        xaxis: {
            title: 'X-axis',
            gridcolor: '#e0e0e0'
        },
        yaxis: {
            title: 'Y-axis',
            gridcolor: '#e0e0e0'
        },
        hovermode: 'closest',
        plot_bgcolor: '#fafafa',
        paper_bgcolor: 'white'
    };
    
    Plotly.newPlot('coloredScatterPlot', [trace], layout, {responsive: true});
    
    const code = `import plotly.graph_objects as go
import numpy as np

# Generate data
x = np.random.uniform(0, 10, ${numPoints})
y = np.random.uniform(0, 10, ${numPoints})

${pattern === 'gradient' ? 
`# Color by index
colors = np.arange(${numPoints})` :
pattern === 'categories' ?
`# Categorical colors
colors = np.random.choice(['Category A', 'Category B', 'Category C'], ${numPoints})` :
`# Continuous color scale
colors = x + y`}

# Create scatter plot
fig = go.Figure()
fig.add_trace(go.Scatter(
    x=x, y=y,
    mode='markers',
    marker=dict(
        size=10,
        color=colors,
        colorscale='Viridis',
        showscale=${showColorbar},
        opacity=0.8,
        line=dict(color='white', width=1)
    )
))

fig.update_layout(
    title='Colored Scatter Plot - ${patternName}',
    xaxis_title='X-axis',
    yaxis_title='Y-axis',
    hovermode='closest'
)

fig.show()`;
    
    showPythonCode('coloredScatterCode', code);
}

// ============================================
// Bar Chart Functions
// ============================================
function createBarChart() {
    const categoriesStr = document.getElementById('barCategories').value;
    const valuesStr = document.getElementById('barValues').value;
    const color = document.getElementById('barColor').value;
    
    const categories = categoriesStr.split(',').map(s => s.trim());
    const values = valuesStr.split(',').map(s => parseFloat(s.trim()));
    
    if (categories.length !== values.length) {
        alert('Number of categories must match number of values!');
        return;
    }
    
    const trace = {
        x: categories,
        y: values,
        type: 'bar',
        marker: {
            color: color,
            opacity: 0.8,
            line: {
                color: 'white',
                width: 2
            }
        },
        text: values.map(v => v.toString()),
        textposition: 'auto',
        hovertemplate: '<b>%{x}</b><br>Value: %{y}<extra></extra>'
    };
    
    const layout = {
        title: 'Interactive Bar Chart',
        xaxis: {
            title: 'Categories',
            tickangle: -45
        },
        yaxis: {
            title: 'Values',
            gridcolor: '#e0e0e0'
        },
        plot_bgcolor: '#fafafa',
        paper_bgcolor: 'white',
        hovermode: 'closest'
    };
    
    Plotly.newPlot('barPlot', [trace], layout, {responsive: true});
    
    const code = `import plotly.graph_objects as go

# Data
categories = ${JSON.stringify(categories)}
values = ${JSON.stringify(values)}

# Create bar chart
fig = go.Figure()
fig.add_trace(go.Bar(
    x=categories,
    y=values,
    marker=dict(
        color='${color}',
        opacity=0.8,
        line=dict(color='white', width=2)
    ),
    text=values,
    textposition='auto'
))

fig.update_layout(
    title='Interactive Bar Chart',
    xaxis_title='Categories',
    yaxis_title='Values',
    xaxis_tickangle=-45
)

fig.show()`;
    
    showPythonCode('barCode', code);
}

function createGroupedBarChart() {
    const categoriesStr = document.getElementById('groupedCategories').value;
    const values1Str = document.getElementById('groupedValues1').value;
    const values2Str = document.getElementById('groupedValues2').value;
    const label1 = document.getElementById('group1Label').value;
    const label2 = document.getElementById('group2Label').value;
    
    const categories = categoriesStr.split(',').map(s => s.trim());
    const values1 = values1Str.split(',').map(s => parseFloat(s.trim()));
    const values2 = values2Str.split(',').map(s => parseFloat(s.trim()));
    
    if (categories.length !== values1.length || categories.length !== values2.length) {
        alert('Number of categories must match number of values in both groups!');
        return;
    }
    
    const trace1 = {
        x: categories,
        y: values1,
        name: label1,
        type: 'bar',
        marker: {
            color: '#5E35B1',
            opacity: 0.8
        }
    };
    
    const trace2 = {
        x: categories,
        y: values2,
        name: label2,
        type: 'bar',
        marker: {
            color: '#E91E63',
            opacity: 0.8
        }
    };
    
    const layout = {
        title: 'Grouped Bar Chart',
        xaxis: {
            title: 'Categories',
            tickangle: -45
        },
        yaxis: {
            title: 'Values',
            gridcolor: '#e0e0e0'
        },
        barmode: 'group',
        plot_bgcolor: '#fafafa',
        paper_bgcolor: 'white',
        hovermode: 'x unified'
    };
    
    Plotly.newPlot('groupedBarPlot', [trace1, trace2], layout, {responsive: true});
    
    const code = `import plotly.graph_objects as go

# Data
categories = ${JSON.stringify(categories)}
values_2023 = ${JSON.stringify(values1)}
values_2024 = ${JSON.stringify(values2)}

# Create grouped bar chart
fig = go.Figure()

fig.add_trace(go.Bar(
    x=categories,
    y=values_2023,
    name='${label1}',
    marker=dict(color='#5E35B1', opacity=0.8)
))

fig.add_trace(go.Bar(
    x=categories,
    y=values_2024,
    name='${label2}',
    marker=dict(color='#E91E63', opacity=0.8)
))

fig.update_layout(
    title='Grouped Bar Chart',
    xaxis_title='Categories',
    yaxis_title='Values',
    xaxis_tickangle=-45,
    barmode='group',
    hovermode='x unified'
)

fig.show()`;
    
    showPythonCode('groupedBarCode', code);
}

// ============================================
// Histogram Functions
// ============================================
function createHistogram() {
    const distribution = document.getElementById('histDistribution').value;
    const samples = parseInt(document.getElementById('histSamples').value);
    const bins = parseInt(document.getElementById('histBins').value);
    const color = document.getElementById('histColor').value;
    
    let data;
    let distName;
    
    switch(distribution) {
        case 'normal':
            data = randomNormal(50, 15, samples);
            distName = 'Normal Distribution';
            break;
        case 'uniform':
            data = randomUniform(0, 100, samples);
            distName = 'Uniform Distribution';
            break;
        case 'exponential':
            data = Array.from({length: samples}, () => -Math.log(1 - Math.random()) * 20);
            distName = 'Exponential Distribution';
            break;
        case 'bimodal':
            const half = Math.floor(samples / 2);
            data = [
                ...randomNormal(30, 10, half),
                ...randomNormal(70, 10, samples - half)
            ];
            distName = 'Bimodal Distribution';
            break;
        default:
            data = randomNormal(50, 15, samples);
            distName = 'Normal Distribution';
    }
    
    const trace = {
        x: data,
        type: 'histogram',
        nbinsx: bins,
        marker: {
            color: color,
            opacity: 0.7,
            line: {
                color: 'white',
                width: 1
            }
        },
        name: distName
    };
    
    const layout = {
        title: `Histogram - ${distName}`,
        xaxis: {
            title: 'Value',
            gridcolor: '#e0e0e0'
        },
        yaxis: {
            title: 'Frequency',
            gridcolor: '#e0e0e0'
        },
        plot_bgcolor: '#fafafa',
        paper_bgcolor: 'white',
        hovermode: 'closest',
        bargap: 0.05
    };
    
    Plotly.newPlot('histPlot', [trace], layout, {responsive: true});
    
    const code = `import plotly.graph_objects as go
import numpy as np

# Generate ${distribution} distribution data
${distribution === 'normal' ? 
`data = np.random.normal(50, 15, ${samples})` :
distribution === 'uniform' ?
`data = np.random.uniform(0, 100, ${samples})` :
distribution === 'exponential' ?
`data = np.random.exponential(20, ${samples})` :
`# Bimodal distribution
data = np.concatenate([
    np.random.normal(30, 10, ${Math.floor(samples/2)}),
    np.random.normal(70, 10, ${samples - Math.floor(samples/2)})
])`}

# Create histogram
fig = go.Figure()
fig.add_trace(go.Histogram(
    x=data,
    nbinsx=${bins},
    marker=dict(
        color='${color}',
        opacity=0.7,
        line=dict(color='white', width=1)
    ),
    name='${distName}'
))

fig.update_layout(
    title='Histogram - ${distName}',
    xaxis_title='Value',
    yaxis_title='Frequency',
    bargap=0.05
)

fig.show()`;
    
    showPythonCode('histCode', code);
}

// ============================================
// Pie Chart Functions
// ============================================
function createPieChart() {
    const labelsStr = document.getElementById('pieLabels').value;
    const valuesStr = document.getElementById('pieValues').value;
    const hole = parseInt(document.getElementById('pieHole').value) / 100;
    
    const labels = labelsStr.split(',').map(s => s.trim());
    const values = valuesStr.split(',').map(s => parseFloat(s.trim()));
    
    if (labels.length !== values.length) {
        alert('Number of labels must match number of values!');
        return;
    }
    
    const trace = {
        labels: labels,
        values: values,
        type: 'pie',
        hole: hole,
        textinfo: 'label+percent',
        textposition: 'auto',
        marker: {
            colors: ['#5E35B1', '#E91E63', '#FF9800', '#4CAF50', '#2196F3', '#9C27B0'],
            line: {
                color: 'white',
                width: 2
            }
        },
        hovertemplate: '<b>%{label}</b><br>Value: %{value}<br>Percentage: %{percent}<extra></extra>'
    };
    
    const chartType = hole > 0 ? 'Donut Chart' : 'Pie Chart';
    
    const layout = {
        title: `Interactive ${chartType}`,
        paper_bgcolor: 'white',
        showlegend: true,
        legend: {
            orientation: 'v',
            x: 1,
            y: 0.5
        }
    };
    
    Plotly.newPlot('piePlot', [trace], layout, {responsive: true});
    
    const code = `import plotly.graph_objects as go

# Data
labels = ${JSON.stringify(labels)}
values = ${JSON.stringify(values)}

# Create ${hole > 0 ? 'donut' : 'pie'} chart
fig = go.Figure()
fig.add_trace(go.Pie(
    labels=labels,
    values=values,
    hole=${hole},  # 0 for pie, >0 for donut
    textinfo='label+percent',
    marker=dict(
        line=dict(color='white', width=2)
    )
))

fig.update_layout(
    title='Interactive ${chartType}'
)

fig.show()`;
    
    showPythonCode('pieCode', code);
}

// ============================================
// Box Plot Functions
// ============================================
function createBoxPlot() {
    const numGroups = parseInt(document.getElementById('boxPlotGroups').value);
    const traces = [];
    
    const colors = ['#5E35B1', '#E91E63', '#FF9800', '#4CAF50', '#2196F3', '#9C27B0'];
    
    for (let i = 0; i < numGroups; i++) {
        const data = randomNormal(50 + i * 10, 15, 100);
        
        traces.push({
            y: data,
            type: 'box',
            name: `Group ${String.fromCharCode(65 + i)}`,
            marker: {
                color: colors[i % colors.length],
                opacity: 0.7
            },
            boxmean: 'sd'
        });
    }
    
    const layout = {
        title: 'Interactive Box Plot Comparison',
        yaxis: {
            title: 'Values',
            gridcolor: '#e0e0e0',
            zeroline: true
        },
        plot_bgcolor: '#fafafa',
        paper_bgcolor: 'white',
        hovermode: 'closest',
        showlegend: true
    };
    
    Plotly.newPlot('boxPlot', traces, layout, {responsive: true});
    
    const code = `import plotly.graph_objects as go
import numpy as np

# Generate data for ${numGroups} groups
fig = go.Figure()

${Array.from({length: numGroups}, (_, i) => `
# Group ${String.fromCharCode(65 + i)}
group_${String.fromCharCode(65 + i).toLowerCase()} = np.random.normal(${50 + i * 10}, 15, 100)
fig.add_trace(go.Box(
    y=group_${String.fromCharCode(65 + i).toLowerCase()},
    name='Group ${String.fromCharCode(65 + i)}',
    marker=dict(color='${colors[i % colors.length]}', opacity=0.7),
    boxmean='sd'
))`).join('\n')}

fig.update_layout(
    title='Interactive Box Plot Comparison',
    yaxis_title='Values',
    hovermode='closest'
)

fig.show()`;
    
    showPythonCode('boxPlotCode', code);
}

// ============================================
// Heatmap Functions
// ============================================
function createHeatmap() {
    const size = parseInt(document.getElementById('heatmapSize').value);
    const colorscale = document.getElementById('heatmapColorscale').value;
    
    // Generate correlation matrix
    const data = [];
    for (let i = 0; i < size; i++) {
        const row = [];
        for (let j = 0; j < size; j++) {
            if (i === j) {
                row.push(1);
            } else {
                row.push(Math.random() * 2 - 1);
            }
        }
        data.push(row);
    }
    
    // Make matrix symmetric
    for (let i = 0; i < size; i++) {
        for (let j = i + 1; j < size; j++) {
            data[j][i] = data[i][j];
        }
    }
    
    const labels = Array.from({length: size}, (_, i) => `Var ${i + 1}`);
    
    const trace = {
        z: data,
        x: labels,
        y: labels,
        type: 'heatmap',
        colorscale: colorscale,
        colorbar: {
            title: 'Correlation',
            tickmode: 'linear',
            tick0: -1,
            dtick: 0.5
        },
        hovertemplate: '%{x} vs %{y}<br>Correlation: %{z:.2f}<extra></extra>'
    };
    
    const layout = {
        title: 'Interactive Correlation Heatmap',
        xaxis: {
            title: 'Variables',
            side: 'bottom'
        },
        yaxis: {
            title: 'Variables'
        },
        paper_bgcolor: 'white',
        plot_bgcolor: 'white'
    };
    
    Plotly.newPlot('heatmapPlot', [trace], layout, {responsive: true});
    
    const code = `import plotly.graph_objects as go
import numpy as np

# Generate correlation matrix
size = ${size}
data = np.random.rand(size, size)
# Make it symmetric
data = (data + data.T) / 2
# Set diagonal to 1
np.fill_diagonal(data, 1)

labels = [f'Var {i+1}' for i in range(size)]

# Create heatmap
fig = go.Figure()
fig.add_trace(go.Heatmap(
    z=data,
    x=labels,
    y=labels,
    colorscale='${colorscale}',
    colorbar=dict(title='Correlation')
))

fig.update_layout(
    title='Interactive Correlation Heatmap',
    xaxis_title='Variables',
    yaxis_title='Variables'
)

fig.show()`;
    
    showPythonCode('heatmapCode', code);
}

// ============================================
// Violin Plot Functions
// ============================================
function createViolinPlot() {
    const numGroups = parseInt(document.getElementById('violinGroups').value);
    const traces = [];
    
    const colors = ['#5E35B1', '#E91E63', '#FF9800', '#4CAF50', '#2196F3', '#9C27B0', '#00BCD4', '#FF5722'];
    
    for (let i = 0; i < numGroups; i++) {
        const data = randomNormal(50 + i * 10, 15, 100);
        
        traces.push({
            y: data,
            type: 'violin',
            name: `Group ${String.fromCharCode(65 + i)}`,
            box: {
                visible: true
            },
            meanline: {
                visible: true
            },
            marker: {
                color: colors[i % colors.length]
            },
            opacity: 0.7
        });
    }
    
    const layout = {
        title: 'Interactive Violin Plot',
        yaxis: {
            title: 'Values',
            gridcolor: '#e0e0e0',
            zeroline: true
        },
        plot_bgcolor: '#fafafa',
        paper_bgcolor: 'white',
        hovermode: 'closest',
        showlegend: true,
        violinmode: 'group'
    };
    
    Plotly.newPlot('violinPlot', traces, layout, {responsive: true});
    
    const code = `import plotly.graph_objects as go
import numpy as np

# Generate data for ${numGroups} groups
fig = go.Figure()

${Array.from({length: numGroups}, (_, i) => `
# Group ${String.fromCharCode(65 + i)}
group_${String.fromCharCode(65 + i).toLowerCase()} = np.random.normal(${50 + i * 10}, 15, 100)
fig.add_trace(go.Violin(
    y=group_${String.fromCharCode(65 + i).toLowerCase()},
    name='Group ${String.fromCharCode(65 + i)}',
    box_visible=True,
    meanline_visible=True,
    marker=dict(color='${colors[i % colors.length]}'),
    opacity=0.7
))`).join('\n')}

fig.update_layout(
    title='Interactive Violin Plot',
    yaxis_title='Values',
    violinmode='group'
)

fig.show()`;
    
    showPythonCode('violinCode', code);
}

// ============================================
// 3D Scatter Plot Functions
// ============================================
function create3DScatter() {
    const numPoints = parseInt(document.getElementById('scatter3dPoints').value);
    const pattern = document.getElementById('scatter3dPattern').value;
    
    let x, y, z;
    let patternName;
    
    switch(pattern) {
        case 'random':
            x = randomUniform(-10, 10, numPoints);
            y = randomUniform(-10, 10, numPoints);
            z = randomUniform(-10, 10, numPoints);
            patternName = 'Random 3D Points';
            break;
        case 'sphere':
            x = [];
            y = [];
            z = [];
            for (let i = 0; i < numPoints; i++) {
                const theta = Math.random() * 2 * Math.PI;
                const phi = Math.random() * Math.PI;
                const r = 10;
                x.push(r * Math.sin(phi) * Math.cos(theta));
                y.push(r * Math.sin(phi) * Math.sin(theta));
                z.push(r * Math.cos(phi));
            }
            patternName = 'Sphere';
            break;
        case 'helix':
            x = [];
            y = [];
            z = [];
            for (let i = 0; i < numPoints; i++) {
                const t = (i / numPoints) * 4 * Math.PI;
                x.push(10 * Math.cos(t));
                y.push(10 * Math.sin(t));
                z.push(t * 2);
            }
            patternName = 'Helix';
            break;
        case 'clusters':
            x = [];
            y = [];
            z = [];
            const numClusters = 4;
            const pointsPerCluster = Math.floor(numPoints / numClusters);
            for (let i = 0; i < numClusters; i++) {
                const centerX = (Math.random() - 0.5) * 20;
                const centerY = (Math.random() - 0.5) * 20;
                const centerZ = (Math.random() - 0.5) * 20;
                for (let j = 0; j < pointsPerCluster; j++) {
                    x.push(centerX + randomNormal(0, 2, 1)[0]);
                    y.push(centerY + randomNormal(0, 2, 1)[0]);
                    z.push(centerZ + randomNormal(0, 2, 1)[0]);
                }
            }
            patternName = '3D Clusters';
            break;
        default:
            x = randomUniform(-10, 10, numPoints);
            y = randomUniform(-10, 10, numPoints);
            z = randomUniform(-10, 10, numPoints);
            patternName = 'Random 3D Points';
    }
    
    const trace = {
        x: x,
        y: y,
        z: z,
        mode: 'markers',
        type: 'scatter3d',
        marker: {
            size: 5,
            color: z,
            colorscale: 'Viridis',
            showscale: true,
            opacity: 0.8,
            line: {
                color: 'white',
                width: 0.5
            }
        },
        name: patternName
    };
    
    const layout = {
        title: `3D Scatter Plot - ${patternName}`,
        scene: {
            xaxis: {
                title: 'X Axis',
                gridcolor: '#e0e0e0',
                backgroundcolor: '#fafafa'
            },
            yaxis: {
                title: 'Y Axis',
                gridcolor: '#e0e0e0',
                backgroundcolor: '#fafafa'
            },
            zaxis: {
                title: 'Z Axis',
                gridcolor: '#e0e0e0',
                backgroundcolor: '#fafafa'
            }
        },
        paper_bgcolor: 'white',
        hovermode: 'closest'
    };
    
    Plotly.newPlot('scatter3dPlot', [trace], layout, {responsive: true});
    
    const code = `import plotly.graph_objects as go
import numpy as np

# Generate ${pattern} 3D data
${pattern === 'sphere' ?
`# Sphere coordinates
theta = np.random.uniform(0, 2*np.pi, ${numPoints})
phi = np.random.uniform(0, np.pi, ${numPoints})
r = 10
x = r * np.sin(phi) * np.cos(theta)
y = r * np.sin(phi) * np.sin(theta)
z = r * np.cos(phi)` :
pattern === 'helix' ?
`# Helix
t = np.linspace(0, 4*np.pi, ${numPoints})
x = 10 * np.cos(t)
y = 10 * np.sin(t)
z = t * 2` :
pattern === 'clusters' ?
`# 3D Clusters
x, y, z = [], [], []
for i in range(4):
    center = np.random.uniform(-10, 10, 3)
    cluster_x = np.random.normal(center[0], 2, ${Math.floor(numPoints/4)})
    cluster_y = np.random.normal(center[1], 2, ${Math.floor(numPoints/4)})
    cluster_z = np.random.normal(center[2], 2, ${Math.floor(numPoints/4)})
    x.extend(cluster_x)
    y.extend(cluster_y)
    z.extend(cluster_z)` :
`# Random 3D points
x = np.random.uniform(-10, 10, ${numPoints})
y = np.random.uniform(-10, 10, ${numPoints})
z = np.random.uniform(-10, 10, ${numPoints})`}

# Create 3D scatter plot
fig = go.Figure()
fig.add_trace(go.Scatter3d(
    x=x, y=y, z=z,
    mode='markers',
    marker=dict(
        size=5,
        color=z,
        colorscale='Viridis',
        showscale=True,
        opacity=0.8
    )
))

fig.update_layout(
    title='3D Scatter Plot - ${patternName}',
    scene=dict(
        xaxis_title='X Axis',
        yaxis_title='Y Axis',
        zaxis_title='Z Axis'
    )
)

fig.show()`;
    
    showPythonCode('scatter3dCode', code);
}

// ============================================
// 3D Surface Plot Functions
// ============================================
function create3DSurface() {
    const functionType = document.getElementById('surfaceFunction').value;
    const colorscale = document.getElementById('surfaceColorscale').value;
    
    const size = 40;
    const x = linspace(-5, 5, size);
    const y = linspace(-5, 5, size);
    const z = [];
    
    let functionName;
    
    for (let i = 0; i < y.length; i++) {
        const zRow = [];
        for (let j = 0; j < x.length; j++) {
            let zVal;
            switch(functionType) {
                case 'peaks':
                    zVal = 3 * Math.pow((1 - x[j]), 2) * Math.exp(-(x[j]**2) - Math.pow((y[i] + 1), 2))
                         - 10 * (x[j]/5 - Math.pow(x[j], 3) - Math.pow(y[i], 5)) * Math.exp(-(x[j]**2) - (y[i]**2))
                         - (1/3) * Math.exp(-Math.pow((x[j] + 1), 2) - (y[i]**2));
                    functionName = 'Peaks Function';
                    break;
                case 'saddle':
                    zVal = x[j]**2 - y[i]**2;
                    functionName = 'Saddle Point';
                    break;
                case 'wave':
                    zVal = Math.sin(Math.sqrt(x[j]**2 + y[i]**2));
                    functionName = 'Wave Function';
                    break;
                case 'ripple':
                    const r = Math.sqrt(x[j]**2 + y[i]**2);
                    zVal = Math.sin(r) / (r + 0.1);
                    functionName = 'Ripple Effect';
                    break;
                default:
                    zVal = Math.sin(Math.sqrt(x[j]**2 + y[i]**2));
                    functionName = 'Wave Function';
            }
            zRow.push(zVal);
        }
        z.push(zRow);
    }
    
    const trace = {
        x: x,
        y: y,
        z: z,
        type: 'surface',
        colorscale: colorscale,
        colorbar: {
            title: 'Z Value'
        },
        contours: {
            z: {
                show: true,
                usecolormap: true,
                highlightcolor: "limegreen",
                project: {z: true}
            }
        }
    };
    
    const layout = {
        title: `3D Surface Plot - ${functionName}`,
        scene: {
            xaxis: {
                title: 'X Axis',
                gridcolor: '#e0e0e0'
            },
            yaxis: {
                title: 'Y Axis',
                gridcolor: '#e0e0e0'
            },
            zaxis: {
                title: 'Z Axis',
                gridcolor: '#e0e0e0'
            },
            camera: {
                eye: {x: 1.5, y: 1.5, z: 1.3}
            }
        },
        paper_bgcolor: 'white',
        autosize: true
    };
    
    Plotly.newPlot('surface3dPlot', [trace], layout, {responsive: true});
    
    const code = `import plotly.graph_objects as go
import numpy as np

# Create grid
x = np.linspace(-5, 5, 40)
y = np.linspace(-5, 5, 40)
X, Y = np.meshgrid(x, y)

# Calculate Z values for ${functionType}
${functionType === 'peaks' ?
`Z = (3*(1-X)**2 * np.exp(-(X**2) - (Y+1)**2)
     - 10*(X/5 - X**3 - Y**5) * np.exp(-X**2 - Y**2)
     - 1/3 * np.exp(-(X+1)**2 - Y**2))` :
functionType === 'saddle' ?
`Z = X**2 - Y**2` :
functionType === 'wave' ?
`Z = np.sin(np.sqrt(X**2 + Y**2))` :
`R = np.sqrt(X**2 + Y**2)
Z = np.sin(R) / (R + 0.1)`}

# Create 3D surface plot
fig = go.Figure()
fig.add_trace(go.Surface(
    x=x, y=y, z=Z,
    colorscale='${colorscale}',
    contours=dict(
        z=dict(show=True, usecolormap=True, project=dict(z=True))
    )
))

fig.update_layout(
    title='3D Surface Plot - ${functionName}',
    scene=dict(
        xaxis_title='X Axis',
        yaxis_title='Y Axis',
        zaxis_title='Z Axis'
    )
)

fig.show()`;
    
    showPythonCode('surface3dCode', code);
}

// ============================================
// Contour Plot Functions
// ============================================
function createContourPlot() {
    const functionType = document.getElementById('contourFunction').value;
    const levels = parseInt(document.getElementById('contourLevels').value);
    
    const size = 50;
    const x = linspace(-5, 5, size);
    const y = linspace(-5, 5, size);
    const z = [];
    
    let functionName;
    
    for (let i = 0; i < y.length; i++) {
        const zRow = [];
        for (let j = 0; j < x.length; j++) {
            let zVal;
            switch(functionType) {
                case 'gaussian':
                    zVal = Math.exp(-(x[j]**2 + y[i]**2) / 2);
                    functionName = 'Gaussian';
                    break;
                case 'saddle':
                    zVal = x[j]**2 - y[i]**2;
                    functionName = 'Saddle Point';
                    break;
                case 'ripple':
                    const r = Math.sqrt(x[j]**2 + y[i]**2);
                    zVal = Math.sin(r) / (r + 0.1);
                    functionName = 'Ripple Effect';
                    break;
                default:
                    zVal = Math.exp(-(x[j]**2 + y[i]**2) / 2);
                    functionName = 'Gaussian';
            }
            zRow.push(zVal);
        }
        z.push(zRow);
    }
    
    const trace = {
        x: x,
        y: y,
        z: z,
        type: 'contour',
        colorscale: 'Viridis',
        contours: {
            coloring: 'heatmap',
            showlabels: true,
            labelfont: {
                size: 10,
                color: 'white'
            }
        },
        ncontours: levels,
        colorbar: {
            title: 'Z Value'
        }
    };
    
    const layout = {
        title: `Contour Plot - ${functionName}`,
        xaxis: {
            title: 'X Axis',
            gridcolor: '#e0e0e0'
        },
        yaxis: {
            title: 'Y Axis',
            gridcolor: '#e0e0e0'
        },
        plot_bgcolor: '#fafafa',
        paper_bgcolor: 'white'
    };
    
    Plotly.newPlot('contourPlot', [trace], layout, {responsive: true});
    
    const code = `import plotly.graph_objects as go
import numpy as np

# Create grid
x = np.linspace(-5, 5, 50)
y = np.linspace(-5, 5, 50)
X, Y = np.meshgrid(x, y)

# Calculate Z values for ${functionType}
${functionType === 'gaussian' ?
`Z = np.exp(-(X**2 + Y**2) / 2)` :
functionType === 'saddle' ?
`Z = X**2 - Y**2` :
`R = np.sqrt(X**2 + Y**2)
Z = np.sin(R) / (R + 0.1)`}

# Create contour plot
fig = go.Figure()
fig.add_trace(go.Contour(
    x=x, y=y, z=Z,
    colorscale='Viridis',
    ncontours=${levels},
    contours=dict(
        coloring='heatmap',
        showlabels=True
    )
))

fig.update_layout(
    title='Contour Plot - ${functionName}',
    xaxis_title='X Axis',
    yaxis_title='Y Axis'
)

fig.show()`;
    
    showPythonCode('contourCode', code);
}

// ============================================
// Sunburst Chart Functions
// ============================================
function createSunburst() {
    const data = {
        labels: ["Total", 
                 "Region A", "Region B", "Region C",
                 "Product 1", "Product 2", "Product 3", "Product 4", "Product 5", "Product 6",
                 "SubA1", "SubA2", "SubB1", "SubB2", "SubC1", "SubC2"],
        parents: ["",
                  "Total", "Total", "Total",
                  "Region A", "Region A", "Region B", "Region B", "Region C", "Region C",
                  "Product 1", "Product 2", "Product 3", "Product 4", "Product 5", "Product 6"],
        values: [100,
                 35, 40, 25,
                 15, 20, 18, 22, 12, 13,
                 8, 7, 10, 8, 6, 6]
    };
    
    const trace = {
        type: 'sunburst',
        labels: data.labels,
        parents: data.parents,
        values: data.values,
        branchvalues: 'total',
        marker: {
            colorscale: 'RdBu',
            line: {
                color: 'white',
                width: 2
            }
        },
        hovertemplate: '<b>%{label}</b><br>Value: %{value}<br>Percentage: %{percentParent}<extra></extra>'
    };
    
    const layout = {
        title: 'Interactive Sunburst Chart - Hierarchical Sales Data',
        paper_bgcolor: 'white',
        margin: {l: 0, r: 0, t: 50, b: 0},
        sunburstcolorway: ['#5E35B1', '#E91E63', '#FF9800', '#4CAF50', '#2196F3', '#9C27B0']
    };
    
    Plotly.newPlot('sunburstPlot', [trace], layout, {responsive: true});
    
    const code = `import plotly.graph_objects as go

# Hierarchical data
labels = ["Total", 
          "Region A", "Region B", "Region C",
          "Product 1", "Product 2", "Product 3", 
          "Product 4", "Product 5", "Product 6",
          "SubA1", "SubA2", "SubB1", "SubB2", "SubC1", "SubC2"]

parents = ["",
           "Total", "Total", "Total",
           "Region A", "Region A", "Region B", 
           "Region B", "Region C", "Region C",
           "Product 1", "Product 2", "Product 3", 
           "Product 4", "Product 5", "Product 6"]

values = [100, 35, 40, 25, 15, 20, 18, 22, 12, 13, 8, 7, 10, 8, 6, 6]

# Create sunburst chart
fig = go.Figure()
fig.add_trace(go.Sunburst(
    labels=labels,
    parents=parents,
    values=values,
    branchvalues='total',
    marker=dict(
        line=dict(color='white', width=2)
    )
))

fig.update_layout(
    title='Interactive Sunburst Chart',
    margin=dict(l=0, r=0, t=50, b=0)
)

fig.show()`;
    
    showPythonCode('sunburstCode', code);
}

// ============================================
// Treemap Functions
// ============================================
function createTreemap() {
    const data = {
        labels: ["Total",
                 "Sales", "Marketing", "Engineering", "HR",
                 "Sales Team A", "Sales Team B", "Digital Marketing", "Traditional Marketing",
                 "Frontend", "Backend", "DevOps", "Recruitment", "Training"],
        parents: ["",
                  "Total", "Total", "Total", "Total",
                  "Sales", "Sales", "Marketing", "Marketing",
                  "Engineering", "Engineering", "Engineering", "HR", "HR"],
        values: [0,
                 45, 30, 60, 15,
                 25, 20, 18, 12,
                 25, 20, 15, 8, 7]
    };
    
    const trace = {
        type: 'treemap',
        labels: data.labels,
        parents: data.parents,
        values: data.values,
        textinfo: 'label+value+percent parent',
        marker: {
            colorscale: 'Viridis',
            line: {
                color: 'white',
                width: 2
            }
        },
        hovertemplate: '<b>%{label}</b><br>Value: %{value}<br>Percentage: %{percentParent}<extra></extra>'
    };
    
    const layout = {
        title: 'Interactive Treemap - Department Budget Allocation',
        paper_bgcolor: 'white',
        margin: {l: 0, r: 0, t: 50, b: 0}
    };
    
    Plotly.newPlot('treemapPlot', [trace], layout, {responsive: true});
    
    const code = `import plotly.graph_objects as go

# Hierarchical data
labels = ["Total",
          "Sales", "Marketing", "Engineering", "HR",
          "Sales Team A", "Sales Team B", 
          "Digital Marketing", "Traditional Marketing",
          "Frontend", "Backend", "DevOps", 
          "Recruitment", "Training"]

parents = ["",
           "Total", "Total", "Total", "Total",
           "Sales", "Sales", "Marketing", "Marketing",
           "Engineering", "Engineering", "Engineering", 
           "HR", "HR"]

values = [0, 45, 30, 60, 15, 25, 20, 18, 12, 25, 20, 15, 8, 7]

# Create treemap
fig = go.Figure()
fig.add_trace(go.Treemap(
    labels=labels,
    parents=parents,
    values=values,
    textinfo='label+value+percent parent',
    marker=dict(
        colorscale='Viridis',
        line=dict(color='white', width=2)
    )
))

fig.update_layout(
    title='Interactive Treemap',
    margin=dict(l=0, r=0, t=50, b=0)
)

fig.show()`;
    
    showPythonCode('treemapCode', code);
}

// ============================================
// Sankey Diagram Functions
// ============================================
function createSankey() {
    const trace = {
        type: 'sankey',
        orientation: 'h',
        node: {
            pad: 15,
            thickness: 20,
            line: {
                color: 'white',
                width: 2
            },
            label: ['Source A', 'Source B', 'Source C', 'Process 1', 'Process 2', 'Output 1', 'Output 2', 'Final'],
            color: ['#5E35B1', '#E91E63', '#FF9800', '#4CAF50', '#2196F3', '#9C27B0', '#00BCD4', '#FF5722']
        },
        link: {
            source: [0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 6],
            target: [3, 4, 3, 4, 3, 4, 5, 6, 5, 6, 7, 7],
            value: [8, 4, 2, 8, 6, 2, 6, 4, 9, 3, 6, 7],
            color: ['rgba(94,53,177,0.3)', 'rgba(94,53,177,0.3)', 
                    'rgba(233,30,99,0.3)', 'rgba(233,30,99,0.3)',
                    'rgba(255,152,0,0.3)', 'rgba(255,152,0,0.3)',
                    'rgba(76,175,80,0.3)', 'rgba(76,175,80,0.3)',
                    'rgba(33,150,243,0.3)', 'rgba(33,150,243,0.3)',
                    'rgba(156,39,176,0.3)', 'rgba(0,188,212,0.3)']
        }
    };
    
    const layout = {
        title: 'Interactive Sankey Diagram - Process Flow',
        font: {
            size: 12
        },
        paper_bgcolor: 'white',
        plot_bgcolor: 'white'
    };
    
    Plotly.newPlot('sankeyPlot', [trace], layout, {responsive: true});
    
    const code = `import plotly.graph_objects as go

# Define nodes and links
fig = go.Figure(data=[go.Sankey(
    node = dict(
        pad = 15,
        thickness = 20,
        line = dict(color = "white", width = 2),
        label = ['Source A', 'Source B', 'Source C', 
                 'Process 1', 'Process 2', 
                 'Output 1', 'Output 2', 'Final'],
        color = ['#5E35B1', '#E91E63', '#FF9800', '#4CAF50', 
                 '#2196F3', '#9C27B0', '#00BCD4', '#FF5722']
    ),
    link = dict(
        source = [0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 6],
        target = [3, 4, 3, 4, 3, 4, 5, 6, 5, 6, 7, 7],
        value = [8, 4, 2, 8, 6, 2, 6, 4, 9, 3, 6, 7]
    )
)])

fig.update_layout(
    title='Interactive Sankey Diagram - Process Flow',
    font_size=12
)

fig.show()`;
    
    showPythonCode('sankeyCode', code);
}

// ============================================
// Funnel Chart Functions
// ============================================
function createFunnel() {
    const stages = ['Website Visits', 'Sign Ups', 'Downloads', 'Active Users', 'Paid Customers'];
    const values = [10000, 5000, 2500, 1000, 350];
    
    const trace = {
        type: 'funnel',
        y: stages,
        x: values,
        textposition: 'inside',
        textinfo: 'value+percent initial',
        marker: {
            color: ['#5E35B1', '#7E57C2', '#9575CD', '#B39DDB', '#D1C4E9'],
            line: {
                width: [4, 2, 2, 2, 1],
                color: ['white', 'white', 'white', 'white', 'white']
            }
        },
        connector: {
            line: {
                color: '#cccccc',
                dash: 'dot',
                width: 3
            }
        }
    };
    
    const layout = {
        title: 'Interactive Funnel Chart - Customer Conversion',
        paper_bgcolor: 'white',
        plot_bgcolor: 'white',
        margin: {l: 150, r: 50, t: 80, b: 80}
    };
    
    Plotly.newPlot('funnelPlot', [trace], layout, {responsive: true});
    
    const code = `import plotly.graph_objects as go

# Funnel data
stages = ['Website Visits', 'Sign Ups', 'Downloads', 
          'Active Users', 'Paid Customers']
values = [10000, 5000, 2500, 1000, 350]

# Create funnel chart
fig = go.Figure()
fig.add_trace(go.Funnel(
    y=stages,
    x=values,
    textposition='inside',
    textinfo='value+percent initial',
    marker=dict(
        color=['#5E35B1', '#7E57C2', '#9575CD', '#B39DDB', '#D1C4E9'],
        line=dict(width=[4, 2, 2, 2, 1], color='white')
    ),
    connector=dict(
        line=dict(color='#cccccc', dash='dot', width=3)
    )
))

fig.update_layout(
    title='Interactive Funnel Chart - Customer Conversion'
)

fig.show()`;
    
    showPythonCode('funnelCode', code);
}

// ============================================
// Waterfall Chart Functions
// ============================================
function createWaterfall() {
    const trace = {
        type: 'waterfall',
        orientation: 'v',
        measure: ['relative', 'relative', 'relative', 'relative', 'total', 'relative', 'relative', 'total'],
        x: ['Sales', 'Consulting', 'Maintenance', 'Other Revenue', 'Total Revenue', 
            'Costs', 'Expenses', 'Profit'],
        textposition: 'outside',
        text: ['+60', '+80', '+40', '+20', '', '-100', '-60', ''],
        y: [60, 80, 40, 20, 0, -100, -60, 0],
        connector: {
            line: {
                color: '#5E35B1',
                width: 2,
                dash: 'dot'
            }
        },
        increasing: {
            marker: {
                color: '#4CAF50'
            }
        },
        decreasing: {
            marker: {
                color: '#F44336'
            }
        },
        totals: {
            marker: {
                color: '#5E35B1'
            }
        }
    };
    
    const layout = {
        title: 'Interactive Waterfall Chart - Financial Analysis',
        xaxis: {
            title: 'Category',
            tickangle: -45
        },
        yaxis: {
            title: 'Amount ($K)',
            gridcolor: '#e0e0e0'
        },
        paper_bgcolor: 'white',
        plot_bgcolor: '#fafafa',
        showlegend: false
    };
    
    Plotly.newPlot('waterfallPlot', [trace], layout, {responsive: true});
    
    const code = `import plotly.graph_objects as go

# Create waterfall chart
fig = go.Figure()
fig.add_trace(go.Waterfall(
    orientation='v',
    measure=['relative', 'relative', 'relative', 'relative', 
             'total', 'relative', 'relative', 'total'],
    x=['Sales', 'Consulting', 'Maintenance', 'Other Revenue', 
       'Total Revenue', 'Costs', 'Expenses', 'Profit'],
    textposition='outside',
    text=['+60', '+80', '+40', '+20', '', '-100', '-60', ''],
    y=[60, 80, 40, 20, 0, -100, -60, 0],
    connector=dict(
        line=dict(color='#5E35B1', width=2, dash='dot')
    ),
    increasing=dict(marker=dict(color='#4CAF50')),
    decreasing=dict(marker=dict(color='#F44336')),
    totals=dict(marker=dict(color='#5E35B1'))
))

fig.update_layout(
    title='Interactive Waterfall Chart - Financial Analysis',
    xaxis_title='Category',
    yaxis_title='Amount ($K)',
    xaxis_tickangle=-45
)

fig.show()`;
    
    showPythonCode('waterfallCode', code);
}

// ============================================
// Quiz Functions
// ============================================
const quizQuestions = [
    {
        question: "What is the main advantage of Plotly over Matplotlib?",
        options: [
            "Plotly is faster",
            "Plotly has built-in interactivity",
            "Plotly uses less memory",
            "Plotly is easier to install"
        ],
        correct: 1,
        explanation: "Plotly's main advantage is built-in interactivity. All Plotly charts are interactive by default with features like zoom, pan, and hover tooltips."
    },
    {
        question: "Which Plotly function creates a line plot?",
        options: [
            "go.Line()",
            "go.Plot()",
            "go.Scatter(mode='lines')",
            "go.LineChart()"
        ],
        correct: 2,
        explanation: "go.Scatter() with mode='lines' creates a line plot in Plotly. The Scatter trace type is versatile and can create lines, markers, or both."
    },
    {
        question: "What does the 'hovermode' parameter control?",
        options: [
            "The color scheme",
            "How hover tooltips appear",
            "The plot size",
            "The animation speed"
        ],
        correct: 1,
        explanation: "The 'hovermode' parameter controls how hover tooltips appear. Common values are 'closest', 'x', 'y', and 'x unified'."
    },
    {
        question: "Which chart type is best for hierarchical data?",
        options: [
            "Bar chart",
            "Line plot",
            "Sunburst chart",
            "Histogram"
        ],
        correct: 2,
        explanation: "Sunburst charts are excellent for hierarchical data. They display the hierarchy in concentric circles, with each ring representing a level."
    },
    {
        question: "What parameter makes a pie chart into a donut chart?",
        options: [
            "donut=True",
            "hole=0.4",
            "type='donut'",
            "style='donut'"
        ],
        correct: 1,
        explanation: "The 'hole' parameter (0 to 1) creates a donut chart. A value like 0.4 creates a hole that's 40% of the radius."
    },
    {
        question: "Which Plotly module contains graph objects?",
        options: [
            "plotly.express",
            "plotly.graph_objects",
            "plotly.charts",
            "plotly.plots"
        ],
        correct: 1,
        explanation: "plotly.graph_objects (commonly imported as 'go') contains the graph object classes like Scatter, Bar, Pie, etc."
    },
    {
        question: "What does nbinsx control in a histogram?",
        options: [
            "Number of data points",
            "Number of bins (columns)",
            "Number of colors",
            "Number of labels"
        ],
        correct: 1,
        explanation: "nbinsx controls the number of bins in a histogram. More bins show more detail but can appear noisier."
    },
    {
        question: "How do you rotate a 3D plot in Plotly?",
        options: [
            "Press R key",
            "Use rotation parameter",
            "Click and drag",
            "Use arrow keys"
        ],
        correct: 2,
        explanation: "3D plots in Plotly are rotated by clicking and dragging. You can also zoom with scroll and pan with right-click drag."
    },
    {
        question: "What is a Sankey diagram used for?",
        options: [
            "Showing correlations",
            "Visualizing flows between nodes",
            "Displaying time series",
            "Comparing categories"
        ],
        correct: 1,
        explanation: "Sankey diagrams visualize flows between nodes. The width of each flow represents its magnitude, making them perfect for energy, money, or data flows."
    },
    {
        question: "Which colorscale is built into Plotly?",
        options: [
            "Rainbow",
            "Viridis",
            "Spectrum",
            "Cool"
        ],
        correct: 1,
        explanation: "Viridis is one of many built-in colorscales in Plotly. Others include Blues, Reds, Jet, Portland, and many more."
    }
];

function startQuiz() {
    currentQuizQuestion = 0;
    quizScore = 0;
    userAnswers = [];
    
    document.getElementById('startQuizBtn').style.display = 'none';
    document.getElementById('nextQuestionBtn').style.display = 'none';
    document.getElementById('submitAnswerBtn').style.display = 'inline-block';
    document.getElementById('showResultsBtn').style.display = 'none';
    document.getElementById('quizResults').innerHTML = '';
    
    showQuestion();
}

function showQuestion() {
    const question = quizQuestions[currentQuizQuestion];
    const container = document.getElementById('quizContainer');
    
    container.innerHTML = `
        <div class="card">
            <h3>Question ${currentQuizQuestion + 1} of ${quizQuestions.length}</h3>
            <p style="font-size: 1.2em; margin: 20px 0;">${question.question}</p>
            <div id="options">
                ${question.options.map((option, index) => `
                    <div class="input-group" style="cursor: pointer;" onclick="selectOption(${index})">
                        <label style="cursor: pointer;">
                            <input type="radio" name="answer" value="${index}" style="width: auto; margin-right: 10px;">
                            ${option}
                        </label>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    updateQuizProgress();
}

function selectOption(index) {
    const radios = document.querySelectorAll('input[name="answer"]');
    radios[index].checked = true;
}

function submitAnswer() {
    const selected = document.querySelector('input[name="answer"]:checked');
    
    if (!selected) {
        alert('Please select an answer!');
        return;
    }
    
    const answer = parseInt(selected.value);
    const question = quizQuestions[currentQuizQuestion];
    const isCorrect = answer === question.correct;
    
    userAnswers.push({
        question: currentQuizQuestion,
        answer: answer,
        correct: isCorrect
    });
    
    if (isCorrect) {
        quizScore++;
    }
    
    // Show explanation
    const container = document.getElementById('quizContainer');
    const resultClass = isCorrect ? 'result-box' : 'error-box';
    const resultText = isCorrect ? '✅ Correct!' : '❌ Incorrect';
    
    container.innerHTML += `
        <div class="${resultClass}" style="margin-top: 20px;">
            <strong>${resultText}</strong><br>
            ${question.explanation}
        </div>
    `;
    
    document.getElementById('submitAnswerBtn').style.display = 'none';
    
    if (currentQuizQuestion < quizQuestions.length - 1) {
        document.getElementById('nextQuestionBtn').style.display = 'inline-block';
    } else {
        document.getElementById('showResultsBtn').style.display = 'inline-block';
    }
    
    updateQuizProgress();
}

function nextQuestion() {
    currentQuizQuestion++;
    document.getElementById('nextQuestionBtn').style.display = 'none';
    document.getElementById('submitAnswerBtn').style.display = 'inline-block';
    showQuestion();
}

function updateQuizProgress() {
    document.getElementById('quizProgressText').textContent = 
        `${currentQuizQuestion + 1}/${quizQuestions.length}`;
    document.getElementById('quizScoreText').textContent = quizScore;
    
    const progress = ((currentQuizQuestion + 1) / quizQuestions.length) * 100;
    document.getElementById('quizProgressBar').style.width = progress + '%';
}

function showQuizResults() {
    const percentage = (quizScore / quizQuestions.length) * 100;
    let grade, message, emoji;
    
    if (percentage >= 90) {
        grade = 'Excellent!';
        message = 'You have mastered Plotly! 🎉';
        emoji = '🌟';
    } else if (percentage >= 70) {
        grade = 'Great Job!';
        message = 'You have a strong understanding of Plotly! 👍';
        emoji = '🎯';
    } else if (percentage >= 50) {
        grade = 'Good Effort!';
        message = 'You\'re on the right track. Keep learning! 📚';
        emoji = '💪';
    } else {
        grade = 'Keep Learning!';
        message = 'Review the material and try again! 🔄';
        emoji = '📖';
    }
    
    const resultsHTML = `
        <div class="card" style="text-align: center; margin-top: 30px;">
            <h2 style="font-size: 3em;">${emoji}</h2>
            <h2 style="color: #5E35B1;">${grade}</h2>
            <p style="font-size: 1.5em; margin: 20px 0;">
                Score: ${quizScore} / ${quizQuestions.length} (${percentage.toFixed(1)}%)
            </p>
            <p style="font-size: 1.2em; color: #666;">${message}</p>
            
            <div style="margin-top: 30px;">
                <h3>Review Your Answers:</h3>
                ${userAnswers.map((ua, idx) => {
                    const q = quizQuestions[ua.question];
                    return `
                        <div class="input-group" style="text-align: left;">
                            <strong>Q${idx + 1}: ${q.question}</strong><br>
                            Your answer: ${q.options[ua.answer]} ${ua.correct ? '✅' : '❌'}<br>
                            ${!ua.correct ? `Correct answer: ${q.options[q.correct]}<br>` : ''}
                            <em>${q.explanation}</em>
                        </div>
                    `;
                }).join('')}
            </div>
            
            <button class="btn" onclick="startQuiz()">Retake Quiz</button>
        </div>
    `;
    
    document.getElementById('quizResults').innerHTML = resultsHTML;
    document.getElementById('quizContainer').innerHTML = '';
    document.getElementById('showResultsBtn').style.display = 'none';
    document.getElementById('startQuizBtn').style.display = 'inline-block';
}

console.log('Plotly Interactive Demo loaded successfully!');
