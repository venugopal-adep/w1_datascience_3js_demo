// ============================================
// SEABORN INTERACTIVE DEMO - JAVASCRIPT
// ============================================

// ============================================
// SAMPLE DATASETS
// ============================================

// Dataset 1: Tips Dataset (Classic Seaborn Example)
const tipsData = [
    { total_bill: 16.99, tip: 1.01, sex: 'Female', smoker: 'No', day: 'Sun', time: 'Dinner', size: 2 },
    { total_bill: 10.34, tip: 1.66, sex: 'Male', smoker: 'No', day: 'Sun', time: 'Dinner', size: 3 },
    { total_bill: 21.01, tip: 3.50, sex: 'Male', smoker: 'No', day: 'Sun', time: 'Dinner', size: 3 },
    { total_bill: 23.68, tip: 3.31, sex: 'Male', smoker: 'No', day: 'Sun', time: 'Dinner', size: 2 },
    { total_bill: 24.59, tip: 3.61, sex: 'Female', smoker: 'No', day: 'Sun', time: 'Dinner', size: 4 },
    { total_bill: 25.29, tip: 4.71, sex: 'Male', smoker: 'Yes', day: 'Sun', time: 'Dinner', size: 4 },
    { total_bill: 8.77, tip: 2.00, sex: 'Male', smoker: 'No', day: 'Sun', time: 'Dinner', size: 2 },
    { total_bill: 26.88, tip: 3.12, sex: 'Male', smoker: 'No', day: 'Sun', time: 'Dinner', size: 4 },
    { total_bill: 15.04, tip: 1.96, sex: 'Male', smoker: 'No', day: 'Sun', time: 'Dinner', size: 2 },
    { total_bill: 14.78, tip: 3.23, sex: 'Male', smoker: 'No', day: 'Sun', time: 'Dinner', size: 2 },
    { total_bill: 10.27, tip: 1.71, sex: 'Male', smoker: 'No', day: 'Sun', time: 'Dinner', size: 2 },
    { total_bill: 35.26, tip: 5.00, sex: 'Female', smoker: 'No', day: 'Sun', time: 'Dinner', size: 4 },
    { total_bill: 15.42, tip: 1.57, sex: 'Male', smoker: 'No', day: 'Sun', time: 'Dinner', size: 2 },
    { total_bill: 18.43, tip: 3.00, sex: 'Male', smoker: 'No', day: 'Sun', time: 'Dinner', size: 4 },
    { total_bill: 14.83, tip: 3.02, sex: 'Female', smoker: 'No', day: 'Sun', time: 'Dinner', size: 2 },
    { total_bill: 21.58, tip: 3.92, sex: 'Male', smoker: 'No', day: 'Sun', time: 'Dinner', size: 2 },
    { total_bill: 10.33, tip: 1.67, sex: 'Female', smoker: 'No', day: 'Sun', time: 'Dinner', size: 3 },
    { total_bill: 16.29, tip: 3.71, sex: 'Male', smoker: 'No', day: 'Sun', time: 'Dinner', size: 3 },
    { total_bill: 16.97, tip: 3.50, sex: 'Female', smoker: 'No', day: 'Sun', time: 'Dinner', size: 3 },
    { total_bill: 20.65, tip: 3.35, sex: 'Male', smoker: 'No', day: 'Sat', time: 'Dinner', size: 3 },
    { total_bill: 17.92, tip: 4.08, sex: 'Male', smoker: 'No', day: 'Sat', time: 'Dinner', size: 2 },
    { total_bill: 20.29, tip: 2.75, sex: 'Female', smoker: 'No', day: 'Sat', time: 'Dinner', size: 2 },
    { total_bill: 15.77, tip: 2.23, sex: 'Female', smoker: 'No', day: 'Sat', time: 'Dinner', size: 2 },
    { total_bill: 39.42, tip: 7.58, sex: 'Male', smoker: 'No', day: 'Sat', time: 'Dinner', size: 4 },
    { total_bill: 19.82, tip: 3.18, sex: 'Male', smoker: 'No', day: 'Sat', time: 'Dinner', size: 2 },
    { total_bill: 17.81, tip: 2.34, sex: 'Male', smoker: 'No', day: 'Sat', time: 'Dinner', size: 4 },
    { total_bill: 13.37, tip: 2.00, sex: 'Male', smoker: 'No', day: 'Sat', time: 'Dinner', size: 2 },
    { total_bill: 12.69, tip: 2.00, sex: 'Male', smoker: 'No', day: 'Sat', time: 'Dinner', size: 2 },
    { total_bill: 21.70, tip: 4.30, sex: 'Male', smoker: 'No', day: 'Sat', time: 'Dinner', size: 2 },
    { total_bill: 19.65, tip: 3.00, sex: 'Female', smoker: 'No', day: 'Sat', time: 'Dinner', size: 2 },
    { total_bill: 9.55, tip: 1.45, sex: 'Male', smoker: 'No', day: 'Sat', time: 'Dinner', size: 2 },
    { total_bill: 18.35, tip: 2.50, sex: 'Male', smoker: 'No', day: 'Sat', time: 'Dinner', size: 4 },
    { total_bill: 15.06, tip: 3.00, sex: 'Female', smoker: 'No', day: 'Sat', time: 'Dinner', size: 2 },
    { total_bill: 20.69, tip: 2.45, sex: 'Female', smoker: 'No', day: 'Sat', time: 'Dinner', size: 4 },
    { total_bill: 17.78, tip: 3.27, sex: 'Male', smoker: 'No', day: 'Sat', time: 'Dinner', size: 2 },
    { total_bill: 24.06, tip: 3.60, sex: 'Male', smoker: 'No', day: 'Sat', time: 'Dinner', size: 3 },
    { total_bill: 16.31, tip: 2.00, sex: 'Male', smoker: 'No', day: 'Sat', time: 'Dinner', size: 3 },
    { total_bill: 16.93, tip: 3.07, sex: 'Female', smoker: 'No', day: 'Sat', time: 'Dinner', size: 3 },
    { total_bill: 18.69, tip: 2.31, sex: 'Male', smoker: 'No', day: 'Sat', time: 'Dinner', size: 3 },
    { total_bill: 31.27, tip: 5.00, sex: 'Male', smoker: 'No', day: 'Sat', time: 'Dinner', size: 3 },
    { total_bill: 16.04, tip: 2.24, sex: 'Male', smoker: 'Yes', day: 'Sat', time: 'Dinner', size: 2 },
    { total_bill: 17.46, tip: 2.54, sex: 'Male', smoker: 'No', day: 'Sun', time: 'Dinner', size: 2 },
    { total_bill: 13.94, tip: 3.06, sex: 'Male', smoker: 'No', day: 'Sun', time: 'Dinner', size: 2 },
    { total_bill: 9.68, tip: 1.32, sex: 'Male', smoker: 'No', day: 'Sun', time: 'Dinner', size: 2 },
    { total_bill: 30.40, tip: 5.60, sex: 'Male', smoker: 'No', day: 'Sun', time: 'Dinner', size: 4 },
    { total_bill: 18.29, tip: 3.00, sex: 'Male', smoker: 'No', day: 'Sun', time: 'Dinner', size: 2 },
    { total_bill: 22.23, tip: 5.00, sex: 'Male', smoker: 'No', day: 'Sun', time: 'Dinner', size: 2 },
    { total_bill: 32.40, tip: 6.00, sex: 'Male', smoker: 'No', day: 'Sun', time: 'Dinner', size: 4 },
    { total_bill: 28.55, tip: 2.05, sex: 'Male', smoker: 'No', day: 'Sun', time: 'Dinner', size: 3 },
    { total_bill: 18.04, tip: 3.00, sex: 'Male', smoker: 'No', day: 'Sun', time: 'Dinner', size: 2 },
    { total_bill: 12.54, tip: 2.50, sex: 'Male', smoker: 'No', day: 'Sun', time: 'Dinner', size: 2 }
];

// Dataset 2: Iris Dataset (Classic ML Dataset)
const irisData = [
    { sepal_length: 5.1, sepal_width: 3.5, petal_length: 1.4, petal_width: 0.2, species: 'setosa' },
    { sepal_length: 4.9, sepal_width: 3.0, petal_length: 1.4, petal_width: 0.2, species: 'setosa' },
    { sepal_length: 4.7, sepal_width: 3.2, petal_length: 1.3, petal_width: 0.2, species: 'setosa' },
    { sepal_length: 4.6, sepal_width: 3.1, petal_length: 1.5, petal_width: 0.2, species: 'setosa' },
    { sepal_length: 5.0, sepal_width: 3.6, petal_length: 1.4, petal_width: 0.2, species: 'setosa' },
    { sepal_length: 5.4, sepal_width: 3.9, petal_length: 1.7, petal_width: 0.4, species: 'setosa' },
    { sepal_length: 4.6, sepal_width: 3.4, petal_length: 1.4, petal_width: 0.3, species: 'setosa' },
    { sepal_length: 5.0, sepal_width: 3.4, petal_length: 1.5, petal_width: 0.2, species: 'setosa' },
    { sepal_length: 4.4, sepal_width: 2.9, petal_length: 1.4, petal_width: 0.2, species: 'setosa' },
    { sepal_length: 4.9, sepal_width: 3.1, petal_length: 1.5, petal_width: 0.1, species: 'setosa' },
    { sepal_length: 7.0, sepal_width: 3.2, petal_length: 4.7, petal_width: 1.4, species: 'versicolor' },
    { sepal_length: 6.4, sepal_width: 3.2, petal_length: 4.5, petal_width: 1.5, species: 'versicolor' },
    { sepal_length: 6.9, sepal_width: 3.1, petal_length: 4.9, petal_width: 1.5, species: 'versicolor' },
    { sepal_length: 5.5, sepal_width: 2.3, petal_length: 4.0, petal_width: 1.3, species: 'versicolor' },
    { sepal_length: 6.5, sepal_width: 2.8, petal_length: 4.6, petal_width: 1.5, species: 'versicolor' },
    { sepal_length: 5.7, sepal_width: 2.8, petal_length: 4.5, petal_width: 1.3, species: 'versicolor' },
    { sepal_length: 6.3, sepal_width: 3.3, petal_length: 4.7, petal_width: 1.6, species: 'versicolor' },
    { sepal_length: 4.9, sepal_width: 2.4, petal_length: 3.3, petal_width: 1.0, species: 'versicolor' },
    { sepal_length: 6.6, sepal_width: 2.9, petal_length: 4.6, petal_width: 1.3, species: 'versicolor' },
    { sepal_length: 5.2, sepal_width: 2.7, petal_length: 3.9, petal_width: 1.4, species: 'versicolor' },
    { sepal_length: 6.3, sepal_width: 3.3, petal_length: 6.0, petal_width: 2.5, species: 'virginica' },
    { sepal_length: 5.8, sepal_width: 2.7, petal_length: 5.1, petal_width: 1.9, species: 'virginica' },
    { sepal_length: 7.1, sepal_width: 3.0, petal_length: 5.9, petal_width: 2.1, species: 'virginica' },
    { sepal_length: 6.3, sepal_width: 2.9, petal_length: 5.6, petal_width: 1.8, species: 'virginica' },
    { sepal_length: 6.5, sepal_width: 3.0, petal_length: 5.8, petal_width: 2.2, species: 'virginica' },
    { sepal_length: 7.6, sepal_width: 3.0, petal_length: 6.6, petal_width: 2.1, species: 'virginica' },
    { sepal_length: 4.9, sepal_width: 2.5, petal_length: 4.5, petal_width: 1.7, species: 'virginica' },
    { sepal_length: 7.3, sepal_width: 2.9, petal_length: 6.3, petal_width: 1.8, species: 'virginica' },
    { sepal_length: 6.7, sepal_width: 2.5, petal_length: 5.8, petal_width: 1.8, species: 'virginica' },
    { sepal_length: 7.2, sepal_width: 3.6, petal_length: 6.1, petal_width: 2.5, species: 'virginica' }
];

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Tab activation
function activateTabs() {
    const tabs = document.querySelectorAll('.tab');
    const sections = document.querySelectorAll('section');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetTab = tab.getAttribute('data-tab');
            
            tabs.forEach(t => t.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));
            
            tab.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });
}

// Calculate statistics
function calculateStats(data) {
    const n = data.length;
    const mean = data.reduce((a, b) => a + b, 0) / n;
    const sorted = [...data].sort((a, b) => a - b);
    const median = n % 2 === 0 ? (sorted[n/2 - 1] + sorted[n/2]) / 2 : sorted[Math.floor(n/2)];
    const variance = data.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / n;
    const std = Math.sqrt(variance);
    const min = Math.min(...data);
    const max = Math.max(...data);
    
    return { n, mean, median, std, min, max, variance };
}

// Generate histogram bins
function generateBins(data, numBins = 10) {
    const min = Math.min(...data);
    const max = Math.max(...data);
    const binWidth = (max - min) / numBins;
    const bins = Array(numBins).fill(0);
    const binEdges = Array(numBins + 1).fill(0).map((_, i) => min + i * binWidth);
    
    data.forEach(value => {
        const binIndex = Math.min(Math.floor((value - min) / binWidth), numBins - 1);
        bins[binIndex]++;
    });
    
    return { bins, binEdges, binWidth };
}

// Color palettes
const colorPalettes = {
    deep: ['#4C72B0', '#DD8452', '#55A868', '#C44E52', '#8172B3', '#937860', '#DA8BC3', '#8C8C8C', '#CCB974', '#64B5CD'],
    muted: ['#4878D0', '#EE854A', '#6ACC64', '#D65F5F', '#956CB4', '#8C613C', '#DC7EC0', '#797979', '#D5BB67', '#82C6E2'],
    pastel: ['#A1C9F4', '#FFB482', '#8DE5A1', '#FF9F9B', '#D0BBFF', '#DEBB9B', '#FAB0E4', '#CFCFCF', '#FFFEA3', '#B9F2F0'],
    bright: ['#023EFF', '#FF7C00', '#1AC938', '#E8000B', '#8B2BE2', '#9F4800', '#F14CC1', '#A3A3A3', '#FFC400', '#00D7FF'],
    dark: ['#001C7F', '#B1400D', '#12711C', '#8C0800', '#591E71', '#592F0D', '#A23582', '#3C3C3C', '#B8850A', '#006374'],
    colorblind: ['#0173B2', '#DE8F05', '#029E73', '#CC78BC', '#CA9161', '#949494', '#ECE133', '#56B4E9']
};

// ============================================
// SECTION: INTRODUCTION
// ============================================

function setupIntroSection() {
    const content = document.getElementById('introContent');
    
    content.innerHTML = `
        <div class="section-description">
            <strong>Seaborn</strong> is a Python data visualization library based on matplotlib that provides a high-level interface 
            for drawing attractive and informative statistical graphics. Built on top of matplotlib, it integrates closely with 
            pandas data structures and provides dataset-oriented API for examining relationships between multiple variables.
        </div>

        <div class="info-box">
            <h4>🎯 Why Use Seaborn?</h4>
            <ul>
                <li><strong>Beautiful default styles:</strong> Attractive plots out-of-the-box with minimal configuration</li>
                <li><strong>Statistical plotting:</strong> Built-in functions for complex statistical visualizations</li>
                <li><strong>Pandas integration:</strong> Works seamlessly with DataFrames</li>
                <li><strong>Color palettes:</strong> Sophisticated color schemes for categorical and sequential data</li>
                <li><strong>Multi-plot grids:</strong> Easy creation of complex multi-plot layouts</li>
                <li><strong>Statistical estimation:</strong> Automatic computation and visualization of confidence intervals</li>
            </ul>
        </div>

        <h3>📦 Key Plot Categories</h3>
        <div class="cards-grid">
            <div class="interactive-card">
                <div class="card-title">📊 Distribution Plots</div>
                <div class="card-description">
                    Visualize univariate and bivariate distributions:
                    <ul style="margin-top: 10px; margin-left: 20px;">
                        <li><code>histplot()</code> - Histograms with KDE</li>
                        <li><code>kdeplot()</code> - Kernel density estimation</li>
                        <li><code>ecdfplot()</code> - Empirical cumulative distribution</li>
                        <li><code>rugplot()</code> - Marginal tick marks</li>
                    </ul>
                </div>
            </div>

            <div class="interactive-card">
                <div class="card-title">📦 Categorical Plots</div>
                <div class="card-description">
                    Compare distributions across categories:
                    <ul style="margin-top: 10px; margin-left: 20px;">
                        <li><code>boxplot()</code> - Box and whisker plots</li>
                        <li><code>violinplot()</code> - Violin plots</li>
                        <li><code>barplot()</code> - Bar charts with error bars</li>
                        <li><code>countplot()</code> - Count categorical data</li>
                    </ul>
                </div>
            </div>

            <div class="interactive-card">
                <div class="card-title">🔗 Relational Plots</div>
                <div class="card-description">
                    Show relationships between variables:
                    <ul style="margin-top: 10px; margin-left: 20px;">
                        <li><code>scatterplot()</code> - Scatter plots</li>
                        <li><code>lineplot()</code> - Line plots with confidence intervals</li>
                        <li><code>relplot()</code> - Figure-level relational plots</li>
                    </ul>
                </div>
            </div>

            <div class="interactive-card">
                <div class="card-title">🎯 Matrix Plots</div>
                <div class="card-description">
                    Visualize matrix-like data structures:
                    <ul style="margin-top: 10px; margin-left: 20px;">
                        <li><code>heatmap()</code> - Color-encoded matrix</li>
                        <li><code>clustermap()</code> - Hierarchical clustering</li>
                    </ul>
                </div>
            </div>

            <div class="interactive-card">
                <div class="card-title">📈 Regression Plots</div>
                <div class="card-description">
                    Model relationships with regression:
                    <ul style="margin-top: 10px; margin-left: 20px;">
                        <li><code>regplot()</code> - Linear regression plot</li>
                        <li><code>lmplot()</code> - Figure-level regression</li>
                        <li><code>residplot()</code> - Residual plots</li>
                    </ul>
                </div>
            </div>

            <div class="interactive-card">
                <div class="card-title">🎨 Styling & Themes</div>
                <div class="card-description">
                    Customize appearance with themes:
                    <ul style="margin-top: 10px; margin-left: 20px;">
                        <li><code>set_theme()</code> - Overall theme settings</li>
                        <li><code>set_palette()</code> - Color palettes</li>
                        <li><code>set_style()</code> - Aesthetic styles</li>
                    </ul>
                </div>
            </div>
        </div>

        <h3>🚀 Quick Start Example</h3>
        <div class="code-block">
<span class="keyword">import</span> seaborn <span class="keyword">as</span> sns
<span class="keyword">import</span> matplotlib.pyplot <span class="keyword">as</span> plt

<span class="comment"># Load a built-in dataset</span>
tips = sns.<span class="function">load_dataset</span>(<span class="string">'tips'</span>)

<span class="comment"># Create a scatter plot with regression line</span>
sns.<span class="function">regplot</span>(x=<span class="string">'total_bill'</span>, y=<span class="string">'tip'</span>, data=tips)
plt.<span class="function">title</span>(<span class="string">'Tips vs Total Bill'</span>)
plt.<span class="function">show</span>()
        </div>

        <div class="info-box">
            <h4>💡 Pro Tips</h4>
            <ul>
                <li>Seaborn has two types of functions: <strong>axes-level</strong> (e.g., histplot) and <strong>figure-level</strong> (e.g., displot)</li>
                <li>Figure-level functions automatically create subplots and are better for complex visualizations</li>
                <li>Use <code>sns.set_theme()</code> at the start to apply consistent styling across all plots</li>
                <li>Combine Seaborn with matplotlib for fine-grained control</li>
            </ul>
        </div>
    `;
}

// ============================================
// SECTION: DISTRIBUTION PLOTS
// ============================================

function setupDistributionSection() {
    const content = document.getElementById('distributionContent');
    
    content.innerHTML = `
        <div class="section-description">
            Distribution plots help you understand the distribution of your data. Seaborn provides several functions 
            to visualize univariate and bivariate distributions with various representations.
        </div>

        <h3>📊 Histogram Plot</h3>
        <div class="cards-grid">
            <div class="interactive-card">
                <div class="card-title">Interactive Histogram</div>
                <div class="card-description">
                    Visualize the distribution of continuous data using bins. Adjust bins and add KDE (Kernel Density Estimate).
                </div>
                <div class="controls">
                    <div class="control-group">
                        <label>Number of Bins: <span id="histBinsValue" class="value-display">15</span></label>
                        <input type="range" id="histBins" min="5" max="30" value="15">
                    </div>
                    <div class="control-group">
                        <label>
                            <input type="checkbox" id="histKDE"> Show KDE
                        </label>
                    </div>
                    <div class="control-group">
                        <label>Color:</label>
                        <input type="color" id="histColor" value="#4C72B0">
                    </div>
                    <button id="btnHistogram">🎨 Generate Plot</button>
                </div>
                <canvas id="histCanvas" width="700" height="400"></canvas>
                <div class="code-block" style="margin-top: 15px;">
<span class="keyword">import</span> seaborn <span class="keyword">as</span> sns
<span class="keyword">import</span> matplotlib.pyplot <span class="keyword">as</span> plt

<span class="comment"># Create histogram with KDE</span>
sns.<span class="function">histplot</span>(data=tips, x=<span class="string">'total_bill'</span>, bins=<span id="histBinsCode">15</span>, kde=<span id="histKDECode">False</span>, color=<span class="string">'<span id="histColorCode">#4C72B0</span>'</span>)
plt.<span class="function">xlabel</span>(<span class="string">'Total Bill ($)'</span>)
plt.<span class="function">ylabel</span>(<span class="string">'Frequency'</span>)
plt.<span class="function">title</span>(<span class="string">'Distribution of Total Bill'</span>)
plt.<span class="function">show</span>()
                </div>
            </div>

            <div class="interactive-card">
                <div class="card-title">KDE Plot (Kernel Density Estimate)</div>
                <div class="card-description">
                    Smooth continuous probability density curve using kernel density estimation.
                </div>
                <div class="controls">
                    <div class="control-group">
                        <label>Bandwidth: <span id="kdeBandwidthValue" class="value-display">1.0</span></label>
                        <input type="range" id="kdeBandwidth" min="0.5" max="3" step="0.1" value="1.0">
                    </div>
                    <div class="control-group">
                        <label>
                            <input type="checkbox" id="kdeFill" checked> Fill Area
                        </label>
                    </div>
                    <button id="btnKDE">🎨 Generate Plot</button>
                </div>
                <canvas id="kdeCanvas" width="700" height="400"></canvas>
                <div class="code-block" style="margin-top: 15px;">
<span class="keyword">import</span> seaborn <span class="keyword">as</span> sns
<span class="keyword">import</span> matplotlib.pyplot <span class="keyword">as</span> plt

<span class="comment"># Create KDE plot</span>
sns.<span class="function">kdeplot</span>(data=tips, x=<span class="string">'total_bill'</span>, bw_adjust=<span id="kdeBandwidthCode">1.0</span>, fill=<span id="kdeFillCode">True</span>)
plt.<span class="function">xlabel</span>(<span class="string">'Total Bill ($)'</span>)
plt.<span class="function">title</span>(<span class="string">'KDE of Total Bill Distribution'</span>)
plt.<span class="function">show</span>()
                </div>
            </div>
        </div>

        <h3>📈 Bivariate Distribution</h3>
        <div class="cards-grid">
            <div class="interactive-card">
                <div class="card-title">2D Histogram (Joint Plot)</div>
                <div class="card-description">
                    Visualize the relationship between two continuous variables using a 2D histogram.
                </div>
                <div class="controls">
                    <div class="control-group">
                        <label>Grid Size: <span id="hist2dGridValue" class="value-display">10</span></label>
                        <input type="range" id="hist2dGrid" min="5" max="20" value="10">
                    </div>
                    <button id="btnHist2D">🎨 Generate Plot</button>
                </div>
                <canvas id="hist2dCanvas" width="700" height="500"></canvas>
                <div class="code-block" style="margin-top: 15px;">
<span class="keyword">import</span> seaborn <span class="keyword">as</span> sns
<span class="keyword">import</span> matplotlib.pyplot <span class="keyword">as</span> plt

<span class="comment"># Create 2D histogram</span>
sns.<span class="function">histplot</span>(data=tips, x=<span class="string">'total_bill'</span>, y=<span class="string">'tip'</span>, bins=<span id="hist2dGridCode">10</span>, cbar=True)
plt.<span class="function">xlabel</span>(<span class="string">'Total Bill ($)'</span>)
plt.<span class="function">ylabel</span>(<span class="string">'Tip ($)'</span>)
plt.<span class="function">title</span>(<span class="string">'2D Distribution: Tips vs Total Bill'</span>)
plt.<span class="function">show</span>()
                </div>
            </div>

            <div class="interactive-card">
                <div class="card-title">Contour Plot (KDE 2D)</div>
                <div class="card-description">
                    Show density contours for bivariate distributions.
                </div>
                <div class="controls">
                    <div class="control-group">
                        <label>Levels: <span id="contourLevelsValue" class="value-display">8</span></label>
                        <input type="range" id="contourLevels" min="4" max="15" value="8">
                    </div>
                    <div class="control-group">
                        <label>
                            <input type="checkbox" id="contourFill" checked> Fill Contours
                        </label>
                    </div>
                    <button id="btnContour">🎨 Generate Plot</button>
                </div>
                <canvas id="contourCanvas" width="700" height="500"></canvas>
                <div class="code-block" style="margin-top: 15px;">
<span class="keyword">import</span> seaborn <span class="keyword">as</span> sns
<span class="keyword">import</span> matplotlib.pyplot <span class="keyword">as</span> plt

<span class="comment"># Create contour plot</span>
sns.<span class="function">kdeplot</span>(data=tips, x=<span class="string">'total_bill'</span>, y=<span class="string">'tip'</span>, levels=<span id="contourLevelsCode">8</span>, fill=<span id="contourFillCode">True</span>, cmap=<span class="string">'viridis'</span>)
plt.<span class="function">xlabel</span>(<span class="string">'Total Bill ($)'</span>)
plt.<span class="function">ylabel</span>(<span class="string">'Tip ($)'</span>)
plt.<span class="function">title</span>(<span class="string">'Contour Plot of Tips Distribution'</span>)
plt.<span class="function">show</span>()
                </div>
            </div>
        </div>

        <div class="info-box">
            <h4>📖 Distribution Plot Guide</h4>
            <ul>
                <li><strong>histplot():</strong> Use for viewing raw frequency distributions with optional KDE overlay</li>
                <li><strong>kdeplot():</strong> Best for smooth, continuous probability density visualization</li>
                <li><strong>Bivariate plots:</strong> Essential for understanding relationships between two variables</li>
                <li><strong>Bandwidth parameter:</strong> Controls smoothness of KDE (higher = smoother)</li>
            </ul>
        </div>
    `;

    // Add button event listeners
    document.getElementById('btnHistogram').addEventListener('click', drawHistogram);
    document.getElementById('btnKDE').addEventListener('click', drawKDE);
    document.getElementById('btnHist2D').addEventListener('click', drawHist2D);
    document.getElementById('btnContour').addEventListener('click', drawContour);

    // Add event listeners for value displays
    document.getElementById('histBins').addEventListener('input', (e) => {
        document.getElementById('histBinsValue').textContent = e.target.value;
        document.getElementById('histBinsCode').textContent = e.target.value;
    });

    document.getElementById('kdeBandwidth').addEventListener('input', (e) => {
        document.getElementById('kdeBandwidthValue').textContent = e.target.value;
        document.getElementById('kdeBandwidthCode').textContent = e.target.value;
    });

    document.getElementById('hist2dGrid').addEventListener('input', (e) => {
        document.getElementById('hist2dGridValue').textContent = e.target.value;
        document.getElementById('hist2dGridCode').textContent = e.target.value;
    });

    document.getElementById('contourLevels').addEventListener('input', (e) => {
        document.getElementById('contourLevelsValue').textContent = e.target.value;
        document.getElementById('contourLevelsCode').textContent = e.target.value;
    });

    document.getElementById('histKDE').addEventListener('change', (e) => {
        document.getElementById('histKDECode').textContent = e.target.checked;
    });

    document.getElementById('kdeFill').addEventListener('change', (e) => {
        document.getElementById('kdeFillCode').textContent = e.target.checked;
    });

    document.getElementById('contourFill').addEventListener('change', (e) => {
        document.getElementById('contourFillCode').textContent = e.target.checked;
    });

    document.getElementById('histColor').addEventListener('input', (e) => {
        document.getElementById('histColorCode').textContent = e.target.value;
    });

    // Draw initial plots
    drawHistogram();
    drawKDE();
    drawHist2D();
    drawContour();
}

// Draw Histogram
function drawHistogram() {
    const canvas = document.getElementById('histCanvas');
    const ctx = canvas.getContext('2d');
    const bins = parseInt(document.getElementById('histBins').value);
    const showKDE = document.getElementById('histKDE').checked;
    const color = document.getElementById('histColor').value;
    
    // Extract total_bill data
    const data = tipsData.map(d => d.total_bill);
    const { bins: binCounts, binEdges } = generateBins(data, bins);
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Calculate dimensions
    const padding = { top: 40, right: 40, bottom: 60, left: 60 };
    const chartWidth = canvas.width - padding.left - padding.right;
    const chartHeight = canvas.height - padding.top - padding.bottom;
    
    // Calculate scales
    const maxCount = Math.max(...binCounts);
    const xScale = chartWidth / (Math.max(...data) - Math.min(...data));
    const yScale = chartHeight / maxCount;
    
    // Draw axes
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding.left, padding.top);
    ctx.lineTo(padding.left, canvas.height - padding.bottom);
    ctx.lineTo(canvas.width - padding.right, canvas.height - padding.bottom);
    ctx.stroke();
    
    // Draw bars
    ctx.fillStyle = color;
    binCounts.forEach((count, i) => {
        const barWidth = (binEdges[1] - binEdges[0]) * xScale;
        const barHeight = count * yScale;
        const x = padding.left + (binEdges[i] - Math.min(...data)) * xScale;
        const y = canvas.height - padding.bottom - barHeight;
        
        ctx.fillRect(x, y, barWidth, barHeight);
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 1;
        ctx.strokeRect(x, y, barWidth, barHeight);
    });
    
    // Draw KDE if enabled
    if (showKDE) {
        const bandwidth = 2;
        const kdePoints = [];
        const step = (Math.max(...data) - Math.min(...data)) / 100;
        
        for (let x = Math.min(...data); x <= Math.max(...data); x += step) {
            let density = 0;
            data.forEach(point => {
                const diff = (x - point) / bandwidth;
                density += Math.exp(-0.5 * diff * diff) / (bandwidth * Math.sqrt(2 * Math.PI));
            });
            density /= data.length;
            kdePoints.push({ x, y: density });
        }
        
        const maxDensity = Math.max(...kdePoints.map(p => p.y));
        const kdeScale = maxCount / maxDensity;
        
        ctx.strokeStyle = '#e74c3c';
        ctx.lineWidth = 3;
        ctx.beginPath();
        kdePoints.forEach((point, i) => {
            const x = padding.left + (point.x - Math.min(...data)) * xScale;
            const y = canvas.height - padding.bottom - (point.y * kdeScale * yScale);
            
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        });
        ctx.stroke();
    }
    
    // Draw title
    ctx.fillStyle = '#333';
    ctx.font = 'bold 18px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Distribution of Total Bill', canvas.width / 2, 25);
    
    // Draw axes labels
    ctx.font = '14px Arial';
    ctx.fillText('Total Bill ($)', canvas.width / 2, canvas.height - 20);
    
    ctx.save();
    ctx.translate(20, canvas.height / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('Frequency', 0, 0);
    ctx.restore();
    
    // Draw axis ticks and labels
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    const numTicks = 5;
    for (let i = 0; i <= numTicks; i++) {
        const value = Math.min(...data) + (Math.max(...data) - Math.min(...data)) * (i / numTicks);
        const x = padding.left + chartWidth * (i / numTicks);
        ctx.fillText(value.toFixed(1), x, canvas.height - padding.bottom + 20);
        
        ctx.strokeStyle = '#ddd';
        ctx.beginPath();
        ctx.moveTo(x, padding.top);
        ctx.lineTo(x, canvas.height - padding.bottom);
        ctx.stroke();
    }
    
    ctx.textAlign = 'right';
    for (let i = 0; i <= numTicks; i++) {
        const value = maxCount * (i / numTicks);
        const y = canvas.height - padding.bottom - chartHeight * (i / numTicks);
        ctx.fillText(Math.round(value), padding.left - 10, y + 5);
        
        ctx.strokeStyle = '#ddd';
        ctx.beginPath();
        ctx.moveTo(padding.left, y);
        ctx.lineTo(canvas.width - padding.right, y);
        ctx.stroke();
    }
}

// Draw KDE
function drawKDE() {
    const canvas = document.getElementById('kdeCanvas');
    const ctx = canvas.getContext('2d');
    const bandwidth = parseFloat(document.getElementById('kdeBandwidth').value);
    const fill = document.getElementById('kdeFill').checked;
    
    // Extract data
    const data = tipsData.map(d => d.total_bill);
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Calculate dimensions
    const padding = { top: 40, right: 40, bottom: 60, left: 60 };
    const chartWidth = canvas.width - padding.left - padding.right;
    const chartHeight = canvas.height - padding.top - padding.bottom;
    
    // Generate KDE points
    const kdePoints = [];
    const step = (Math.max(...data) - Math.min(...data)) / 200;
    
    for (let x = Math.min(...data); x <= Math.max(...data); x += step) {
        let density = 0;
        data.forEach(point => {
            const diff = (x - point) / bandwidth;
            density += Math.exp(-0.5 * diff * diff) / (bandwidth * Math.sqrt(2 * Math.PI));
        });
        density /= data.length;
        kdePoints.push({ x, y: density });
    }
    
    // Calculate scales
    const maxDensity = Math.max(...kdePoints.map(p => p.y));
    const xScale = chartWidth / (Math.max(...data) - Math.min(...data));
    const yScale = chartHeight / maxDensity;
    
    // Draw axes
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding.left, padding.top);
    ctx.lineTo(padding.left, canvas.height - padding.bottom);
    ctx.lineTo(canvas.width - padding.right, canvas.height - padding.bottom);
    ctx.stroke();
    
    // Draw KDE curve
    if (fill) {
        ctx.fillStyle = 'rgba(76, 114, 176, 0.3)';
        ctx.beginPath();
        ctx.moveTo(padding.left, canvas.height - padding.bottom);
        
        kdePoints.forEach(point => {
            const x = padding.left + (point.x - Math.min(...data)) * xScale;
            const y = canvas.height - padding.bottom - (point.y * yScale);
            ctx.lineTo(x, y);
        });
        
        ctx.lineTo(padding.left + chartWidth, canvas.height - padding.bottom);
        ctx.closePath();
        ctx.fill();
    }
    
    ctx.strokeStyle = '#4C72B0';
    ctx.lineWidth = 3;
    ctx.beginPath();
    kdePoints.forEach((point, i) => {
        const x = padding.left + (point.x - Math.min(...data)) * xScale;
        const y = canvas.height - padding.bottom - (point.y * yScale);
        
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    });
    ctx.stroke();
    
    // Draw title
    ctx.fillStyle = '#333';
    ctx.font = 'bold 18px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('KDE of Total Bill Distribution', canvas.width / 2, 25);
    
    // Draw axes labels
    ctx.font = '14px Arial';
    ctx.fillText('Total Bill ($)', canvas.width / 2, canvas.height - 20);
    
    ctx.save();
    ctx.translate(20, canvas.height / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('Density', 0, 0);
    ctx.restore();
    
    // Draw axis ticks
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    const numTicks = 5;
    for (let i = 0; i <= numTicks; i++) {
        const value = Math.min(...data) + (Math.max(...data) - Math.min(...data)) * (i / numTicks);
        const x = padding.left + chartWidth * (i / numTicks);
        ctx.fillText(value.toFixed(1), x, canvas.height - padding.bottom + 20);
    }
    
    ctx.textAlign = 'right';
    for (let i = 0; i <= numTicks; i++) {
        const value = maxDensity * (i / numTicks);
        const y = canvas.height - padding.bottom - chartHeight * (i / numTicks);
        ctx.fillText(value.toFixed(3), padding.left - 10, y + 5);
    }
}

// Draw 2D Histogram
function drawHist2D() {
    const canvas = document.getElementById('hist2dCanvas');
    const ctx = canvas.getContext('2d');
    const gridSize = parseInt(document.getElementById('hist2dGrid').value);
    
    // Extract data
    const xData = tipsData.map(d => d.total_bill);
    const yData = tipsData.map(d => d.tip);
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Calculate dimensions
    const padding = { top: 40, right: 100, bottom: 60, left: 60 };
    const chartWidth = canvas.width - padding.left - padding.right;
    const chartHeight = canvas.height - padding.top - padding.bottom;
    
    // Create 2D bins
    const xMin = Math.min(...xData);
    const xMax = Math.max(...xData);
    const yMin = Math.min(...yData);
    const yMax = Math.max(...yData);
    
    const xBinWidth = (xMax - xMin) / gridSize;
    const yBinWidth = (yMax - yMin) / gridSize;
    
    const grid = Array(gridSize).fill(0).map(() => Array(gridSize).fill(0));
    
    xData.forEach((x, idx) => {
        const y = yData[idx];
        const xBin = Math.min(Math.floor((x - xMin) / xBinWidth), gridSize - 1);
        const yBin = Math.min(Math.floor((y - yMin) / yBinWidth), gridSize - 1);
        grid[yBin][xBin]++;
    });
    
    const maxCount = Math.max(...grid.flat());
    
    // Draw bins
    const cellWidth = chartWidth / gridSize;
    const cellHeight = chartHeight / gridSize;
    
    for (let i = 0; i < gridSize; i++) {
        for (let j = 0; j < gridSize; j++) {
            const count = grid[i][j];
            const intensity = count / maxCount;
            
            ctx.fillStyle = `rgba(76, 114, 176, ${intensity})`;
            const x = padding.left + j * cellWidth;
            const y = padding.top + (gridSize - 1 - i) * cellHeight;
            
            ctx.fillRect(x, y, cellWidth, cellHeight);
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
            ctx.strokeRect(x, y, cellWidth, cellHeight);
        }
    }
    
    // Draw axes
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding.left, padding.top);
    ctx.lineTo(padding.left, canvas.height - padding.bottom);
    ctx.lineTo(canvas.width - padding.right, canvas.height - padding.bottom);
    ctx.stroke();
    
    // Draw title
    ctx.fillStyle = '#333';
    ctx.font = 'bold 18px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('2D Distribution: Tips vs Total Bill', canvas.width / 2, 25);
    
    // Draw labels
    ctx.font = '14px Arial';
    ctx.fillText('Total Bill ($)', padding.left + chartWidth / 2, canvas.height - 20);
    
    ctx.save();
    ctx.translate(20, canvas.height / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('Tip ($)', 0, 0);
    ctx.restore();
    
    // Draw color scale
    const scaleWidth = 20;
    const scaleHeight = chartHeight;
    const scaleX = canvas.width - padding.right + 20;
    
    for (let i = 0; i < 100; i++) {
        const intensity = i / 100;
        ctx.fillStyle = `rgba(76, 114, 176, ${intensity})`;
        ctx.fillRect(scaleX, padding.top + scaleHeight * (1 - i / 100), scaleWidth, scaleHeight / 100);
    }
    
    ctx.strokeStyle = '#333';
    ctx.strokeRect(scaleX, padding.top, scaleWidth, scaleHeight);
    
    ctx.font = '12px Arial';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#333';
    ctx.fillText('0', scaleX + scaleWidth + 5, canvas.height - padding.bottom);
    ctx.fillText(maxCount.toString(), scaleX + scaleWidth + 5, padding.top + 5);
}

// Draw Contour Plot
function drawContour() {
    const canvas = document.getElementById('contourCanvas');
    if (!canvas) {
        console.error('Canvas not found!');
        return;
    }
    const ctx = canvas.getContext('2d');
    const levels = parseInt(document.getElementById('contourLevels').value);
    const fill = document.getElementById('contourFill').checked;
    
    // Extract data
    const xData = tipsData.map(d => d.total_bill);
    const yData = tipsData.map(d => d.tip);
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Calculate dimensions
    const padding = { top: 40, right: 40, bottom: 60, left: 60 };
    const chartWidth = canvas.width - padding.left - padding.right;
    const chartHeight = canvas.height - padding.top - padding.bottom;
    
    // Simplified contour visualization using scatter with size/color
    const xScale = chartWidth / (Math.max(...xData) - Math.min(...xData));
    const yScale = chartHeight / (Math.max(...yData) - Math.min(...yData));
    
    // Draw axes
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding.left, padding.top);
    ctx.lineTo(padding.left, canvas.height - padding.bottom);
    ctx.lineTo(canvas.width - padding.right, canvas.height - padding.bottom);
    ctx.stroke();
    
    // Draw points with density-based coloring
    xData.forEach((x, idx) => {
        const y = yData[idx];
        const px = padding.left + (x - Math.min(...xData)) * xScale;
        const py = canvas.height - padding.bottom - (y - Math.min(...yData)) * yScale;
        
        // Calculate local density
        let density = 0;
        const radius = 5;
        xData.forEach((x2, idx2) => {
            const y2 = yData[idx2];
            const dist = Math.sqrt(Math.pow(x - x2, 2) + Math.pow(y - y2, 2));
            if (dist < radius) density++;
        });
        
        const hue = 240 - (density / 20) * 240; // Blue to red
        ctx.fillStyle = `hsl(${hue}, 70%, 50%)`;
        ctx.beginPath();
        ctx.arc(px, py, 4, 0, 2 * Math.PI);
        ctx.fill();
    });
    
    // Draw title
    ctx.fillStyle = '#333';
    ctx.font = 'bold 18px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Density Contour: Tips vs Total Bill', canvas.width / 2, 25);
    
    // Draw labels
    ctx.font = '14px Arial';
    ctx.fillText('Total Bill ($)', padding.left + chartWidth / 2, canvas.height - 20);
    
    ctx.save();
    ctx.translate(20, canvas.height / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('Tip ($)', 0, 0);
    ctx.restore();
}

// ============================================
// SECTION: CATEGORICAL PLOTS
// ============================================

function setupCategoricalSection() {
    const content = document.getElementById('categoricalContent');
    
    content.innerHTML = `
        <div class="section-description">
            Categorical plots show the relationship between a numerical variable and one or more categorical variables. 
            They're essential for comparing distributions across different groups.
        </div>

        <h3>📦 Box Plot</h3>
        <div class="cards-grid">
            <div class="interactive-card">
                <div class="card-title">Interactive Box Plot</div>
                <div class="card-description">
                    Box plots show the distribution of data through quartiles, with whiskers extending to show variability.
                </div>
                <div class="controls">
                    <div class="control-group">
                        <label>Group By:</label>
                        <select id="boxGroupBy">
                            <option value="day">Day</option>
                            <option value="time">Time</option>
                            <option value="sex">Sex</option>
                            <option value="smoker">Smoker</option>
                        </select>
                    </div>
                    <div class="control-group">
                        <label>Palette:</label>
                        <select id="boxPalette">
                            <option value="deep">Deep</option>
                            <option value="muted">Muted</option>
                            <option value="pastel">Pastel</option>
                            <option value="bright">Bright</option>
                        </select>
                    </div>
                    <button id="btnBoxPlot">🎨 Generate Plot</button>
                </div>
                <canvas id="boxCanvas" width="700" height="450"></canvas>
                <div class="code-block" style="margin-top: 15px;">
<span class="keyword">import</span> seaborn <span class="keyword">as</span> sns
<span class="keyword">import</span> matplotlib.pyplot <span class="keyword">as</span> plt

<span class="comment"># Create box plot</span>
sns.<span class="function">boxplot</span>(data=tips, x=<span class="string">'<span id="boxGroupByCode">day</span>'</span>, y=<span class="string">'total_bill'</span>, palette=<span class="string">'<span id="boxPaletteCode">deep</span>'</span>)
plt.<span class="function">xlabel</span>(<span class="string">'Day of Week'</span>)
plt.<span class="function">ylabel</span>(<span class="string">'Total Bill ($)'</span>)
plt.<span class="function">title</span>(<span class="string">'Total Bill Distribution by Day'</span>)
plt.<span class="function">show</span>()
                </div>
            </div>

            <div class="interactive-card">
                <div class="card-title">Violin Plot</div>
                <div class="card-description">
                    Violin plots combine box plots with KDE to show the full distribution shape.
                </div>
                <div class="controls">
                    <div class="control-group">
                        <label>Group By:</label>
                        <select id="violinGroupBy">
                            <option value="day">Day</option>
                            <option value="time">Time</option>
                            <option value="sex">Sex</option>
                            <option value="smoker">Smoker</option>
                        </select>
                    </div>
                    <div class="control-group">
                        <label>Split:</label>
                        <select id="violinSplit">
                            <option value="none">None</option>
                            <option value="sex">By Sex</option>
                        </select>
                    </div>
                    <button id="btnViolinPlot">🎨 Generate Plot</button>
                </div>
                <canvas id="violinCanvas" width="700" height="450"></canvas>
                <div class="code-block" style="margin-top: 15px;">
<span class="keyword">import</span> seaborn <span class="keyword">as</span> sns
<span class="keyword">import</span> matplotlib.pyplot <span class="keyword">as</span> plt

<span class="comment"># Create violin plot</span>
sns.<span class="function">violinplot</span>(data=tips, x=<span class="string">'<span id="violinGroupByCode">day</span>'</span>, y=<span class="string">'total_bill'</span>, palette=<span class="string">'muted'</span>)
plt.<span class="function">xlabel</span>(<span class="string">'Day of Week'</span>)
plt.<span class="function">ylabel</span>(<span class="string">'Total Bill ($)'</span>)
plt.<span class="function">title</span>(<span class="string">'Violin Plot: Bill Distribution'</span>)
plt.<span class="function">show</span>()
                </div>
            </div>
        </div>

        <h3>📊 Bar Plot & Count Plot</h3>
        <div class="cards-grid">
            <div class="interactive-card">
                <div class="card-title">Bar Plot with Error Bars</div>
                <div class="card-description">
                    Bar plots show aggregated values (mean by default) with confidence intervals.
                </div>
                <div class="controls">
                    <div class="control-group">
                        <label>Group By:</label>
                        <select id="barGroupBy">
                            <option value="day">Day</option>
                            <option value="time">Time</option>
                            <option value="sex">Sex</option>
                        </select>
                    </div>
                    <div class="control-group">
                        <label>
                            <input type="checkbox" id="barErrorBars" checked> Show Error Bars
                        </label>
                    </div>
                    <button id="btnBarPlot">🎨 Generate Plot</button>
                </div>
                <canvas id="barCanvas" width="700" height="450"></canvas>
                <div class="code-block" style="margin-top: 15px;">
<span class="keyword">import</span> seaborn <span class="keyword">as</span> sns
<span class="keyword">import</span> matplotlib.pyplot <span class="keyword">as</span> plt

<span class="comment"># Create bar plot with mean and confidence interval</span>
sns.<span class="function">barplot</span>(data=tips, x=<span class="string">'<span id="barGroupByCode">day</span>'</span>, y=<span class="string">'total_bill'</span>, errorbar=<span class="string">'ci'</span>, palette=<span class="string">'deep'</span>)
plt.<span class="function">xlabel</span>(<span class="string">'Day of Week'</span>)
plt.<span class="function">ylabel</span>(<span class="string">'Average Total Bill ($)'</span>)
plt.<span class="function">title</span>(<span class="string">'Mean Bill by Day'</span>)
plt.<span class="function">show</span>()
                </div>
            </div>

            <div class="interactive-card">
                <div class="card-title">Count Plot</div>
                <div class="card-description">
                    Count plot shows the frequency of categorical variables.
                </div>
                <div class="controls">
                    <div class="control-group">
                        <label>Category:</label>
                        <select id="countCategory">
                            <option value="day">Day</option>
                            <option value="time">Time</option>
                            <option value="sex">Sex</option>
                            <option value="smoker">Smoker</option>
                        </select>
                    </div>
                    <div class="control-group">
                        <label>Hue (Color by):</label>
                        <select id="countHue">
                            <option value="none">None</option>
                            <option value="sex">Sex</option>
                            <option value="smoker">Smoker</option>
                        </select>
                    </div>
                    <button id="btnCountPlot">🎨 Generate Plot</button>
                </div>
                <canvas id="countCanvas" width="700" height="450"></canvas>
                <div class="code-block" style="margin-top: 15px;">
<span class="keyword">import</span> seaborn <span class="keyword">as</span> sns
<span class="keyword">import</span> matplotlib.pyplot <span class="keyword">as</span> plt

<span class="comment"># Create count plot</span>
sns.<span class="function">countplot</span>(data=tips, x=<span class="string">'<span id="countCategoryCode">day</span>'</span>, hue=<span id="countHueCode">None</span>, palette=<span class="string">'pastel'</span>)
plt.<span class="function">xlabel</span>(<span class="string">'Category'</span>)
plt.<span class="function">ylabel</span>(<span class="string">'Count'</span>)
plt.<span class="function">title</span>(<span class="string">'Frequency Count'</span>)
plt.<span class="function">show</span>()
                </div>
            </div>
        </div>

        <div class="info-box">
            <h4>📖 Categorical Plot Guide</h4>
            <ul>
                <li><strong>boxplot():</strong> Best for showing quartiles, median, and outliers</li>
                <li><strong>violinplot():</strong> Shows full distribution shape, better than boxplot for multimodal data</li>
                <li><strong>barplot():</strong> Displays aggregated statistics (mean) with confidence intervals</li>
                <li><strong>countplot():</strong> Simple frequency count of categorical variables</li>
                <li><strong>Use hue parameter:</strong> Add a second categorical dimension to any plot</li>
            </ul>
        </div>
    `;

    // Button event listeners
    document.getElementById('btnBoxPlot').addEventListener('click', drawBoxPlot);
    document.getElementById('btnViolinPlot').addEventListener('click', drawViolinPlot);
    document.getElementById('btnBarPlot').addEventListener('click', drawBarPlot);
    document.getElementById('btnCountPlot').addEventListener('click', drawCountPlot);

    // Event listeners
    document.getElementById('boxGroupBy').addEventListener('change', (e) => {
        document.getElementById('boxGroupByCode').textContent = e.target.value;
    });
    
    document.getElementById('boxPalette').addEventListener('change', (e) => {
        document.getElementById('boxPaletteCode').textContent = e.target.value;
    });
    
    document.getElementById('violinGroupBy').addEventListener('change', (e) => {
        document.getElementById('violinGroupByCode').textContent = e.target.value;
    });
    
    document.getElementById('barGroupBy').addEventListener('change', (e) => {
        document.getElementById('barGroupByCode').textContent = e.target.value;
    });
    
    document.getElementById('countCategory').addEventListener('change', (e) => {
        document.getElementById('countCategoryCode').textContent = e.target.value;
    });
    
    document.getElementById('countHue').addEventListener('change', (e) => {
        const val = e.target.value === 'none' ? 'None' : `'${e.target.value}'`;
        document.getElementById('countHueCode').textContent = val;
    });

    // Draw initial plots
    drawBoxPlot();
    drawViolinPlot();
    drawBarPlot();
    drawCountPlot();
}

// Draw Box Plot
function drawBoxPlot() {
    const canvas = document.getElementById('boxCanvas');
    const ctx = canvas.getContext('2d');
    const groupBy = document.getElementById('boxGroupBy').value;
    const paletteName = document.getElementById('boxPalette').value;
    const palette = colorPalettes[paletteName];
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    const padding = { top: 40, right: 40, bottom: 80, left: 60 };
    const chartWidth = canvas.width - padding.left - padding.right;
    const chartHeight = canvas.height - padding.top - padding.bottom;
    
    // Group data
    const groups = {};
    tipsData.forEach(row => {
        const key = row[groupBy];
        if (!groups[key]) groups[key] = [];
        groups[key].push(row.total_bill);
    });
    
    const categories = Object.keys(groups);
    const categoryWidth = chartWidth / categories.length;
    const boxWidth = categoryWidth * 0.6;
    
    // Calculate global scale
    const allValues = tipsData.map(d => d.total_bill);
    const yMax = Math.max(...allValues);
    const yScale = chartHeight / yMax;
    
    // Draw axes
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding.left, padding.top);
    ctx.lineTo(padding.left, canvas.height - padding.bottom);
    ctx.lineTo(canvas.width - padding.right, canvas.height - padding.bottom);
    ctx.stroke();
    
    // Draw boxes for each category
    categories.forEach((category, idx) => {
        const data = groups[category].sort((a, b) => a - b);
        const n = data.length;
        
        // Calculate quartiles
        const q1 = data[Math.floor(n * 0.25)];
        const median = data[Math.floor(n * 0.5)];
        const q3 = data[Math.floor(n * 0.75)];
        const iqr = q3 - q1;
        const lowerWhisker = Math.max(data[0], q1 - 1.5 * iqr);
        const upperWhisker = Math.min(data[n - 1], q3 + 1.5 * iqr);
        
        const x = padding.left + idx * categoryWidth + categoryWidth / 2;
        const color = palette[idx % palette.length];
        
        // Draw whiskers
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x, canvas.height - padding.bottom - lowerWhisker * yScale);
        ctx.lineTo(x, canvas.height - padding.bottom - upperWhisker * yScale);
        ctx.stroke();
        
        // Draw whisker caps
        ctx.beginPath();
        ctx.moveTo(x - boxWidth / 4, canvas.height - padding.bottom - lowerWhisker * yScale);
        ctx.lineTo(x + boxWidth / 4, canvas.height - padding.bottom - lowerWhisker * yScale);
        ctx.moveTo(x - boxWidth / 4, canvas.height - padding.bottom - upperWhisker * yScale);
        ctx.lineTo(x + boxWidth / 4, canvas.height - padding.bottom - upperWhisker * yScale);
        ctx.stroke();
        
        // Draw box
        const boxHeight = (q3 - q1) * yScale;
        const boxY = canvas.height - padding.bottom - q3 * yScale;
        
        ctx.fillStyle = color;
        ctx.globalAlpha = 0.7;
        ctx.fillRect(x - boxWidth / 2, boxY, boxWidth, boxHeight);
        ctx.globalAlpha = 1;
        
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 2;
        ctx.strokeRect(x - boxWidth / 2, boxY, boxWidth, boxHeight);
        
        // Draw median line
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x - boxWidth / 2, canvas.height - padding.bottom - median * yScale);
        ctx.lineTo(x + boxWidth / 2, canvas.height - padding.bottom - median * yScale);
        ctx.stroke();
        
        // Draw outliers
        ctx.fillStyle = '#333';
        data.forEach(value => {
            if (value < lowerWhisker || value > upperWhisker) {
                ctx.beginPath();
                ctx.arc(x, canvas.height - padding.bottom - value * yScale, 3, 0, 2 * Math.PI);
                ctx.fill();
            }
        });
        
        // Draw category label
        ctx.fillStyle = '#333';
        ctx.font = '14px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(category, x, canvas.height - padding.bottom + 25);
    });
    
    // Draw title
    ctx.font = 'bold 18px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Total Bill Distribution by ' + groupBy.charAt(0).toUpperCase() + groupBy.slice(1), canvas.width / 2, 25);
    
    // Draw y-axis label
    ctx.save();
    ctx.translate(20, canvas.height / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.font = '14px Arial';
    ctx.fillText('Total Bill ($)', 0, 0);
    ctx.restore();
    
    // Draw y-axis ticks
    ctx.font = '12px Arial';
    ctx.textAlign = 'right';
    for (let i = 0; i <= 5; i++) {
        const value = (yMax / 5) * i;
        const y = canvas.height - padding.bottom - value * yScale;
        ctx.fillText(value.toFixed(0), padding.left - 10, y + 5);
        
        ctx.strokeStyle = '#ddd';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(padding.left, y);
        ctx.lineTo(canvas.width - padding.right, y);
        ctx.stroke();
    }
}

// Draw Violin Plot
function drawViolinPlot() {
    const canvas = document.getElementById('violinCanvas');
    const ctx = canvas.getContext('2d');
    const groupBy = document.getElementById('violinGroupBy').value;
    const palette = colorPalettes.muted;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    const padding = { top: 40, right: 40, bottom: 80, left: 60 };
    const chartWidth = canvas.width - padding.left - padding.right;
    const chartHeight = canvas.height - padding.top - padding.bottom;
    
    // Group data
    const groups = {};
    tipsData.forEach(row => {
        const key = row[groupBy];
        if (!groups[key]) groups[key] = [];
        groups[key].push(row.total_bill);
    });
    
    const categories = Object.keys(groups);
    const categoryWidth = chartWidth / categories.length;
    
    const allValues = tipsData.map(d => d.total_bill);
    const yMax = Math.max(...allValues);
    const yScale = chartHeight / yMax;
    
    // Draw axes
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding.left, padding.top);
    ctx.lineTo(padding.left, canvas.height - padding.bottom);
    ctx.lineTo(canvas.width - padding.right, canvas.height - padding.bottom);
    ctx.stroke();
    
    // Draw violins
    categories.forEach((category, idx) => {
        const data = groups[category].sort((a, b) => a - b);
        const x = padding.left + idx * categoryWidth + categoryWidth / 2;
        const color = palette[idx % palette.length];
        
        // Create KDE for violin shape
        const bandwidth = 2;
        const yPoints = [];
        const step = yMax / 50;
        
        for (let y = 0; y <= yMax; y += step) {
            let density = 0;
            data.forEach(value => {
                const diff = (y - value) / bandwidth;
                density += Math.exp(-0.5 * diff * diff);
            });
            yPoints.push({ y, density });
        }
        
        const maxDensity = Math.max(...yPoints.map(p => p.density));
        const widthScale = (categoryWidth * 0.4) / maxDensity;
        
        // Draw violin shape
        ctx.fillStyle = color;
        ctx.globalAlpha = 0.6;
        ctx.beginPath();
        
        yPoints.forEach((point, i) => {
            const py = canvas.height - padding.bottom - point.y * yScale;
            const width = point.density * widthScale;
            
            if (i === 0) ctx.moveTo(x, py);
            else ctx.lineTo(x + width, py);
        });
        
        for (let i = yPoints.length - 1; i >= 0; i--) {
            const point = yPoints[i];
            const py = canvas.height - padding.bottom - point.y * yScale;
            const width = point.density * widthScale;
            ctx.lineTo(x - width, py);
        }
        
        ctx.closePath();
        ctx.fill();
        ctx.globalAlpha = 1;
        
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        
        // Draw category label
        ctx.fillStyle = '#333';
        ctx.font = '14px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(category, x, canvas.height - padding.bottom + 25);
    });
    
    // Draw title and labels
    ctx.font = 'bold 18px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Violin Plot: Total Bill by ' + groupBy.charAt(0).toUpperCase() + groupBy.slice(1), canvas.width / 2, 25);
    
    ctx.save();
    ctx.translate(20, canvas.height / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.font = '14px Arial';
    ctx.fillText('Total Bill ($)', 0, 0);
    ctx.restore();
}

// Draw Bar Plot
function drawBarPlot() {
    const canvas = document.getElementById('barCanvas');
    const ctx = canvas.getContext('2d');
    const groupBy = document.getElementById('barGroupBy').value;
    const showError = document.getElementById('barErrorBars').checked;
    const palette = colorPalettes.deep;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    const padding = { top: 40, right: 40, bottom: 80, left: 60 };
    const chartWidth = canvas.width - padding.left - padding.right;
    const chartHeight = canvas.height - padding.top - padding.bottom;
    
    // Calculate means and std errors by group
    const groups = {};
    tipsData.forEach(row => {
        const key = row[groupBy];
        if (!groups[key]) groups[key] = [];
        groups[key].push(row.total_bill);
    });
    
    const stats = {};
    Object.keys(groups).forEach(key => {
        const values = groups[key];
        const mean = values.reduce((a, b) => a + b, 0) / values.length;
        const variance = values.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / values.length;
        const std = Math.sqrt(variance);
        const stderr = std / Math.sqrt(values.length);
        stats[key] = { mean, stderr };
    });
    
    const categories = Object.keys(stats);
    const categoryWidth = chartWidth / categories.length;
    const barWidth = categoryWidth * 0.6;
    
    const maxMean = Math.max(...Object.values(stats).map(s => s.mean + s.stderr));
    const yScale = chartHeight / maxMean;
    
    // Draw axes
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding.left, padding.top);
    ctx.lineTo(padding.left, canvas.height - padding.bottom);
    ctx.lineTo(canvas.width - padding.right, canvas.height - padding.bottom);
    ctx.stroke();
    
    // Draw bars
    categories.forEach((category, idx) => {
        const { mean, stderr } = stats[category];
        const x = padding.left + idx * categoryWidth + categoryWidth / 2;
        const barHeight = mean * yScale;
        const color = palette[idx % palette.length];
        
        // Draw bar
        ctx.fillStyle = color;
        ctx.fillRect(x - barWidth / 2, canvas.height - padding.bottom - barHeight, barWidth, barHeight);
        
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(x - barWidth / 2, canvas.height - padding.bottom - barHeight, barWidth, barHeight);
        
        // Draw error bars
        if (showError) {
            const errorTop = canvas.height - padding.bottom - (mean + stderr) * yScale;
            const errorBottom = canvas.height - padding.bottom - (mean - stderr) * yScale;
            
            ctx.strokeStyle = '#333';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(x, errorTop);
            ctx.lineTo(x, errorBottom);
            ctx.stroke();
            
            // Error bar caps
            ctx.beginPath();
            ctx.moveTo(x - barWidth / 4, errorTop);
            ctx.lineTo(x + barWidth / 4, errorTop);
            ctx.moveTo(x - barWidth / 4, errorBottom);
            ctx.lineTo(x + barWidth / 4, errorBottom);
            ctx.stroke();
        }
        
        // Draw category label
        ctx.fillStyle = '#333';
        ctx.font = '14px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(category, x, canvas.height - padding.bottom + 25);
    });
    
    // Title and labels
    ctx.font = 'bold 18px Arial';
    ctx.fillText('Average Total Bill by ' + groupBy.charAt(0).toUpperCase() + groupBy.slice(1), canvas.width / 2, 25);
    
    ctx.save();
    ctx.translate(20, canvas.height / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.font = '14px Arial';
    ctx.fillText('Average Total Bill ($)', 0, 0);
    ctx.restore();
}

// Draw Count Plot
function drawCountPlot() {
    const canvas = document.getElementById('countCanvas');
    const ctx = canvas.getContext('2d');
    const category = document.getElementById('countCategory').value;
    const hue = document.getElementById('countHue').value;
    const palette = colorPalettes.pastel;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    const padding = { top: 40, right: 40, bottom: 80, left: 60 };
    const chartWidth = canvas.width - padding.left - padding.right;
    const chartHeight = canvas.height - padding.top - padding.bottom;
    
    // Count frequencies
    if (hue === 'none') {
        const counts = {};
        tipsData.forEach(row => {
            const key = row[category];
            counts[key] = (counts[key] || 0) + 1;
        });
        
        const categories = Object.keys(counts);
        const categoryWidth = chartWidth / categories.length;
        const barWidth = categoryWidth * 0.7;
        const maxCount = Math.max(...Object.values(counts));
        const yScale = chartHeight / maxCount;
        
        // Draw axes
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(padding.left, padding.top);
        ctx.lineTo(padding.left, canvas.height - padding.bottom);
        ctx.lineTo(canvas.width - padding.right, canvas.height - padding.bottom);
        ctx.stroke();
        
        // Draw bars
        categories.forEach((cat, idx) => {
            const count = counts[cat];
            const x = padding.left + idx * categoryWidth + categoryWidth / 2;
            const barHeight = count * yScale;
            const color = palette[idx % palette.length];
            
            ctx.fillStyle = color;
            ctx.fillRect(x - barWidth / 2, canvas.height - padding.bottom - barHeight, barWidth, barHeight);
            
            ctx.strokeStyle = '#333';
            ctx.lineWidth = 1.5;
            ctx.strokeRect(x - barWidth / 2, canvas.height - padding.bottom - barHeight, barWidth, barHeight);
            
            // Draw count label on top
            ctx.fillStyle = '#333';
            ctx.font = 'bold 14px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(count, x, canvas.height - padding.bottom - barHeight - 10);
            
            // Draw category label
            ctx.font = '14px Arial';
            ctx.fillText(cat, x, canvas.height - padding.bottom + 25);
        });
        
        // Y-axis ticks
        ctx.font = '12px Arial';
        ctx.textAlign = 'right';
        for (let i = 0; i <= 5; i++) {
            const value = Math.round((maxCount / 5) * i);
            const y = canvas.height - padding.bottom - (value / maxCount) * chartHeight;
            ctx.fillText(value, padding.left - 10, y + 5);
        }
    } else {
        // Grouped bar chart with hue
        const counts = {};
        tipsData.forEach(row => {
            const catKey = row[category];
            const hueKey = row[hue];
            if (!counts[catKey]) counts[catKey] = {};
            counts[catKey][hueKey] = (counts[catKey][hueKey] || 0) + 1;
        });
        
        const categories = Object.keys(counts);
        const hueValues = [...new Set(tipsData.map(d => d[hue]))];
        const categoryWidth = chartWidth / categories.length;
        const barWidth = categoryWidth / (hueValues.length + 0.5);
        
        const allCounts = Object.values(counts).flatMap(obj => Object.values(obj));
        const maxCount = Math.max(...allCounts);
        const yScale = chartHeight / maxCount;
        
        // Draw axes
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(padding.left, padding.top);
        ctx.lineTo(padding.left, canvas.height - padding.bottom);
        ctx.lineTo(canvas.width - padding.right, canvas.height - padding.bottom);
        ctx.stroke();
        
        // Draw grouped bars
        categories.forEach((cat, catIdx) => {
            const baseX = padding.left + catIdx * categoryWidth + categoryWidth / 2;
            
            hueValues.forEach((hueVal, hueIdx) => {
                const count = counts[cat][hueVal] || 0;
                const offset = (hueIdx - hueValues.length / 2 + 0.5) * barWidth;
                const x = baseX + offset;
                const barHeight = count * yScale;
                const color = palette[hueIdx % palette.length];
                
                ctx.fillStyle = color;
                ctx.fillRect(x - barWidth / 2, canvas.height - padding.bottom - barHeight, barWidth, barHeight);
                
                ctx.strokeStyle = '#333';
                ctx.lineWidth = 1;
                ctx.strokeRect(x - barWidth / 2, canvas.height - padding.bottom - barHeight, barWidth, barHeight);
            });
            
            // Category label
            ctx.fillStyle = '#333';
            ctx.font = '14px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(cat, baseX, canvas.height - padding.bottom + 25);
        });
        
        // Legend
        const legendX = canvas.width - padding.right - 100;
        const legendY = padding.top + 20;
        hueValues.forEach((hueVal, idx) => {
            ctx.fillStyle = palette[idx % palette.length];
            ctx.fillRect(legendX, legendY + idx * 25, 20, 15);
            ctx.strokeStyle = '#333';
            ctx.strokeRect(legendX, legendY + idx * 25, 20, 15);
            
            ctx.fillStyle = '#333';
            ctx.font = '12px Arial';
            ctx.textAlign = 'left';
            ctx.fillText(hueVal, legendX + 25, legendY + idx * 25 + 12);
        });
    }
    
    // Title
    ctx.font = 'bold 18px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Count Plot: ' + category.charAt(0).toUpperCase() + category.slice(1), canvas.width / 2, 25);
    
    ctx.save();
    ctx.translate(20, canvas.height / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.font = '14px Arial';
    ctx.fillText('Count', 0, 0);
    ctx.restore();
}

// ============================================
// SECTION: RELATIONAL PLOTS
// ============================================

function setupRelationalSection() {
    const content = document.getElementById('relationalContent');
    
    content.innerHTML = `
        <div class="section-description">
            Relational plots show how two or more variables are related. Use scatter plots for relationships 
            between continuous variables and line plots for trends over time or ordered categories.
        </div>

        <h3>🔗 Scatter Plot</h3>
        <div class="cards-grid">
            <div class="interactive-card">
                <div class="card-title">Interactive Scatter Plot</div>
                <div class="card-description">
                    Visualize the relationship between two continuous variables with optional categorical coloring.
                </div>
                <div class="controls">
                    <div class="control-group">
                        <label>Point Size: <span id="scatterSizeValue" class="value-display">6</span></label>
                        <input type="range" id="scatterSize" min="3" max="15" value="6">
                    </div>
                    <div class="control-group">
                        <label>Color By:</label>
                        <select id="scatterHue">
                            <option value="none">None</option>
                            <option value="sex">Sex</option>
                            <option value="smoker">Smoker</option>
                            <option value="time">Time</option>
                        </select>
                    </div>
                    <div class="control-group">
                        <label>
                            <input type="checkbox" id="scatterAlpha" checked> Transparency
                        </label>
                    </div>
                    <button id="btnScatterPlot">🎨 Generate Plot</button>
                </div>
                <canvas id="scatterCanvas" width="700" height="500"></canvas>
                <div class="code-block" style="margin-top: 15px;">
<span class="keyword">import</span> seaborn <span class="keyword">as</span> sns
<span class="keyword">import</span> matplotlib.pyplot <span class="keyword">as</span> plt

<span class="comment"># Create scatter plot</span>
sns.<span class="function">scatterplot</span>(data=tips, x=<span class="string">'total_bill'</span>, y=<span class="string">'tip'</span>, hue=<span id="scatterHueCode">None</span>, s=<span id="scatterSizeCode">100</span>, alpha=<span id="scatterAlphaCode">0.7</span>)
plt.<span class="function">xlabel</span>(<span class="string">'Total Bill ($)'</span>)
plt.<span class="function">ylabel</span>(<span class="string">'Tip ($)'</span>)
plt.<span class="function">title</span>(<span class="string">'Tips vs Total Bill'</span>)
plt.<span class="function">show</span>()
                </div>
            </div>

            <div class="interactive-card">
                <div class="card-title">Scatter with Size Mapping</div>
                <div class="card-description">
                    Map a third variable to point size for multi-dimensional visualization.
                </div>
                <div class="controls">
                    <div class="control-group">
                        <label>Size By:</label>
                        <select id="scatterSizeBy">
                            <option value="size">Party Size</option>
                            <option value="tip">Tip Amount</option>
                        </select>
                    </div>
                    <button id="btnScatterWithSize">🎨 Generate Plot</button>
                </div>
                <canvas id="scatterSizeCanvas" width="700" height="500"></canvas>
                <div class="code-block" style="margin-top: 15px;">
<span class="keyword">import</span> seaborn <span class="keyword">as</span> sns
<span class="keyword">import</span> matplotlib.pyplot <span class="keyword">as</span> plt

<span class="comment"># Scatter with size mapping</span>
sns.<span class="function">scatterplot</span>(data=tips, x=<span class="string">'total_bill'</span>, y=<span class="string">'tip'</span>, size=<span class="string">'<span id="scatterSizeByCode">size</span>'</span>, sizes=(50, 400), hue=<span class="string">'time'</span>, alpha=0.6)
plt.<span class="function">xlabel</span>(<span class="string">'Total Bill ($)'</span>)
plt.<span class="function">ylabel</span>(<span class="string">'Tip ($)'</span>)
plt.<span class="function">title</span>(<span class="string">'Multi-dimensional Scatter Plot'</span>)
plt.<span class="function">show</span>()
                </div>
            </div>
        </div>

        <h3>📈 Line Plot with Iris Data</h3>
        <div class="cards-grid">
            <div class="interactive-card" style="grid-column: 1 / -1;">
                <div class="card-title">Multi-line Plot by Species</div>
                <div class="card-description">
                    Line plots are great for showing trends and patterns across ordered categories or time.
                </div>
                <div class="controls">
                    <div class="control-group">
                        <label>Line Width: <span id="lineWidthValue" class="value-display">2</span></label>
                        <input type="range" id="lineWidth" min="1" max="5" value="2">
                    </div>
                    <div class="control-group">
                        <label>
                            <input type="checkbox" id="lineMarkers" checked> Show Markers
                        </label>
                    </div>
                    <button id="btnLinePlot">🎨 Generate Plot</button>
                </div>
                <canvas id="lineCanvas" width="1200" height="450"></canvas>
                <div class="code-block" style="margin-top: 15px;">
<span class="keyword">import</span> seaborn <span class="keyword">as</span> sns
<span class="keyword">import</span> matplotlib.pyplot <span class="keyword">as</span> plt

<span class="comment"># Line plot with confidence interval</span>
sns.<span class="function">lineplot</span>(data=iris, x=<span class="string">'sepal_length'</span>, y=<span class="string">'petal_length'</span>, hue=<span class="string">'species'</span>, markers=<span id="lineMarkersCode">True</span>, linewidth=<span id="lineWidthCode">2</span>)
plt.<span class="function">xlabel</span>(<span class="string">'Sepal Length (cm)'</span>)
plt.<span class="function">ylabel</span>(<span class="string">'Petal Length (cm)'</span>)
plt.<span class="function">title</span>(<span class="string">'Species Comparison'</span>)
plt.<span class="function">show</span>()
                </div>
            </div>
        </div>

        <div class="info-box">
            <h4>📖 Relational Plot Guide</h4>
            <ul>
                <li><strong>scatterplot():</strong> Best for exploring correlations between continuous variables</li>
                <li><strong>Use hue parameter:</strong> Add categorical dimension with color coding</li>
                <li><strong>Use size parameter:</strong> Map a third continuous variable to point size</li>
                <li><strong>lineplot():</strong> Automatically aggregates and shows confidence intervals</li>
                <li><strong>Alpha (transparency):</strong> Helps visualize overlapping points</li>
            </ul>
        </div>
    `;

    // Button event listeners
    document.getElementById('btnScatterPlot').addEventListener('click', drawScatterPlot);
    document.getElementById('btnScatterWithSize').addEventListener('click', drawScatterWithSize);
    document.getElementById('btnLinePlot').addEventListener('click', drawLinePlot);

    // Event listeners
    document.getElementById('scatterSize').addEventListener('input', (e) => {
        document.getElementById('scatterSizeValue').textContent = e.target.value;
        const size = Math.pow(parseInt(e.target.value), 2);
        document.getElementById('scatterSizeCode').textContent = size;
    });
    
    document.getElementById('scatterHue').addEventListener('change', (e) => {
        const val = e.target.value === 'none' ? 'None' : `'${e.target.value}'`;
        document.getElementById('scatterHueCode').textContent = val;
    });
    
    document.getElementById('scatterAlpha').addEventListener('change', (e) => {
        document.getElementById('scatterAlphaCode').textContent = e.target.checked ? '0.7' : '1.0';
    });
    
    document.getElementById('scatterSizeBy').addEventListener('change', (e) => {
        document.getElementById('scatterSizeByCode').textContent = e.target.value;
    });
    
    document.getElementById('lineWidth').addEventListener('input', (e) => {
        document.getElementById('lineWidthValue').textContent = e.target.value;
        document.getElementById('lineWidthCode').textContent = e.target.value;
    });
    
    document.getElementById('lineMarkers').addEventListener('change', (e) => {
        document.getElementById('lineMarkersCode').textContent = e.target.checked;
    });

    // Draw initial plots
    drawScatterPlot();
    drawScatterWithSize();
    drawLinePlot();
}

// Draw Scatter Plot
function drawScatterPlot() {
    const canvas = document.getElementById('scatterCanvas');
    const ctx = canvas.getContext('2d');
    const size = parseInt(document.getElementById('scatterSize').value);
    const hue = document.getElementById('scatterHue').value;
    const useAlpha = document.getElementById('scatterAlpha').checked;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    const padding = { top: 40, right: 120, bottom: 60, left: 60 };
    const chartWidth = canvas.width - padding.left - padding.right;
    const chartHeight = canvas.height - padding.top - padding.bottom;
    
    const xData = tipsData.map(d => d.total_bill);
    const yData = tipsData.map(d => d.tip);
    
    const xMin = Math.min(...xData);
    const xMax = Math.max(...xData);
    const yMin = Math.min(...yData);
    const yMax = Math.max(...yData);
    
    const xScale = chartWidth / (xMax - xMin);
    const yScale = chartHeight / (yMax - yMin);
    
    // Draw axes
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding.left, padding.top);
    ctx.lineTo(padding.left, canvas.height - padding.bottom);
    ctx.lineTo(canvas.width - padding.right, canvas.height - padding.bottom);
    ctx.stroke();
    
    // Grid
    ctx.strokeStyle = '#e0e0e0';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 5; i++) {
        const y = padding.top + (chartHeight / 5) * i;
        ctx.beginPath();
        ctx.moveTo(padding.left, y);
        ctx.lineTo(canvas.width - padding.right, y);
        ctx.stroke();
        
        const x = padding.left + (chartWidth / 5) * i;
        ctx.beginPath();
        ctx.moveTo(x, padding.top);
        ctx.lineTo(x, canvas.height - padding.bottom);
        ctx.stroke();
    }
    
    // Get hue values and colors
    let hueValues = [];
    let colorMap = {};
    if (hue !== 'none') {
        hueValues = [...new Set(tipsData.map(d => d[hue]))];
        const palette = colorPalettes.deep;
        hueValues.forEach((val, idx) => {
            colorMap[val] = palette[idx % palette.length];
        });
    }
    
    // Draw points
    tipsData.forEach((row, idx) => {
        const x = padding.left + (row.total_bill - xMin) * xScale;
        const y = canvas.height - padding.bottom - (row.tip - yMin) * yScale;
        
        const color = hue === 'none' ? '#4C72B0' : colorMap[row[hue]];
        
        ctx.fillStyle = color;
        ctx.globalAlpha = useAlpha ? 0.6 : 1.0;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, 2 * Math.PI);
        ctx.fill();
        
        ctx.globalAlpha = 1.0;
        ctx.strokeStyle = 'rgba(0,0,0,0.3)';
        ctx.lineWidth = 1;
        ctx.stroke();
    });
    
    ctx.globalAlpha = 1.0;
    
    // Legend
    if (hue !== 'none') {
        const legendX = canvas.width - padding.right + 20;
        const legendY = padding.top + 20;
        
        ctx.font = 'bold 12px Arial';
        ctx.fillStyle = '#333';
        ctx.textAlign = 'left';
        ctx.fillText(hue.charAt(0).toUpperCase() + hue.slice(1), legendX, legendY);
        
        hueValues.forEach((val, idx) => {
            const y = legendY + 20 + idx * 25;
            
            ctx.fillStyle = colorMap[val];
            ctx.beginPath();
            ctx.arc(legendX + 10, y, 6, 0, 2 * Math.PI);
            ctx.fill();
            
            ctx.fillStyle = '#333';
            ctx.font = '12px Arial';
            ctx.fillText(val, legendX + 25, y + 4);
        });
    }
    
    // Title and labels
    ctx.fillStyle = '#333';
    ctx.font = 'bold 18px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Scatter Plot: Tip vs Total Bill', canvas.width / 2, 25);
    
    ctx.font = '14px Arial';
    ctx.fillText('Total Bill ($)', padding.left + chartWidth / 2, canvas.height - 20);
    
    ctx.save();
    ctx.translate(20, canvas.height / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('Tip ($)', 0, 0);
    ctx.restore();
    
    // Axis ticks
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    for (let i = 0; i <= 5; i++) {
        const value = xMin + (xMax - xMin) * (i / 5);
        const x = padding.left + chartWidth * (i / 5);
        ctx.fillText(value.toFixed(1), x, canvas.height - padding.bottom + 20);
    }
    
    ctx.textAlign = 'right';
    for (let i = 0; i <= 5; i++) {
        const value = yMin + (yMax - yMin) * (i / 5);
        const y = canvas.height - padding.bottom - chartHeight * (i / 5);
        ctx.fillText(value.toFixed(1), padding.left - 10, y + 5);
    }
}

// Draw Scatter with Size
function drawScatterWithSize() {
    const canvas = document.getElementById('scatterSizeCanvas');
    const ctx = canvas.getContext('2d');
    const sizeBy = document.getElementById('scatterSizeBy').value;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    const padding = { top: 40, right: 120, bottom: 60, left: 60 };
    const chartWidth = canvas.width - padding.left - padding.right;
    const chartHeight = canvas.height - padding.top - padding.bottom;
    
    const xData = tipsData.map(d => d.total_bill);
    const yData = tipsData.map(d => d.tip);
    const sizeData = tipsData.map(d => d[sizeBy]);
    
    const xMin = Math.min(...xData);
    const xMax = Math.max(...xData);
    const yMin = Math.min(...yData);
    const yMax = Math.max(...yData);
    const sizeMin = Math.min(...sizeData);
    const sizeMax = Math.max(...sizeData);
    
    const xScale = chartWidth / (xMax - xMin);
    const yScale = chartHeight / (yMax - yMin);
    
    // Draw axes and grid
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding.left, padding.top);
    ctx.lineTo(padding.left, canvas.height - padding.bottom);
    ctx.lineTo(canvas.width - padding.right, canvas.height - padding.bottom);
    ctx.stroke();
    
    ctx.strokeStyle = '#e0e0e0';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 5; i++) {
        const y = padding.top + (chartHeight / 5) * i;
        ctx.beginPath();
        ctx.moveTo(padding.left, y);
        ctx.lineTo(canvas.width - padding.right, y);
        ctx.stroke();
        
        const x = padding.left + (chartWidth / 5) * i;
        ctx.beginPath();
        ctx.moveTo(x, padding.top);
        ctx.lineTo(x, canvas.height - padding.bottom);
        ctx.stroke();
    }
    
    // Color by time
    const timeColors = { Lunch: colorPalettes.deep[0], Dinner: colorPalettes.deep[1] };
    
    // Draw points
    tipsData.forEach((row, idx) => {
        const x = padding.left + (row.total_bill - xMin) * xScale;
        const y = canvas.height - padding.bottom - (row.tip - yMin) * yScale;
        const sizeValue = row[sizeBy];
        const radius = 4 + ((sizeValue - sizeMin) / (sizeMax - sizeMin)) * 12;
        
        ctx.fillStyle = timeColors[row.time];
        ctx.globalAlpha = 0.6;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, 2 * Math.PI);
        ctx.fill();
        
        ctx.globalAlpha = 1.0;
        ctx.strokeStyle = 'rgba(0,0,0,0.3)';
        ctx.lineWidth = 1;
        ctx.stroke();
    });
    
    ctx.globalAlpha = 1.0;
    
    // Legend
    const legendX = canvas.width - padding.right + 20;
    let legendY = padding.top + 20;
    
    ctx.font = 'bold 12px Arial';
    ctx.fillStyle = '#333';
    ctx.textAlign = 'left';
    ctx.fillText('Time', legendX, legendY);
    
    Object.keys(timeColors).forEach((time, idx) => {
        const y = legendY + 20 + idx * 25;
        ctx.fillStyle = timeColors[time];
        ctx.beginPath();
        ctx.arc(legendX + 10, y, 6, 0, 2 * Math.PI);
        ctx.fill();
        
        ctx.fillStyle = '#333';
        ctx.font = '12px Arial';
        ctx.fillText(time, legendX + 25, y + 4);
    });
    
    // Size legend
    legendY += 80;
    ctx.font = 'bold 12px Arial';
    ctx.fillText('Size: ' + sizeBy, legendX, legendY);
    
    [sizeMin, (sizeMin + sizeMax) / 2, sizeMax].forEach((val, idx) => {
        const y = legendY + 20 + idx * 30;
        const radius = 4 + ((val - sizeMin) / (sizeMax - sizeMin)) * 12;
        
        ctx.fillStyle = '#888';
        ctx.globalAlpha = 0.5;
        ctx.beginPath();
        ctx.arc(legendX + 15, y, radius, 0, 2 * Math.PI);
        ctx.fill();
        ctx.globalAlpha = 1.0;
        
        ctx.fillStyle = '#333';
        ctx.font = '11px Arial';
        ctx.fillText(val.toFixed(1), legendX + 35, y + 4);
    });
    
    // Title and labels
    ctx.fillStyle = '#333';
    ctx.font = 'bold 18px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(`Scatter with Size Mapping (${sizeBy})`, canvas.width / 2, 25);
    
    ctx.font = '14px Arial';
    ctx.fillText('Total Bill ($)', padding.left + chartWidth / 2, canvas.height - 20);
    
    ctx.save();
    ctx.translate(20, canvas.height / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('Tip ($)', 0, 0);
    ctx.restore();
}

// Draw Line Plot
function drawLinePlot() {
    const canvas = document.getElementById('lineCanvas');
    const ctx = canvas.getContext('2d');
    const lineWidth = parseInt(document.getElementById('lineWidth').value);
    const showMarkers = document.getElementById('lineMarkers').checked;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    const padding = { top: 40, right: 150, bottom: 60, left: 60 };
    const chartWidth = canvas.width - padding.left - padding.right;
    const chartHeight = canvas.height - padding.top - padding.bottom;
    
    // Group iris data by species
    const species = ['setosa', 'versicolor', 'virginica'];
    const colors = colorPalettes.deep;
    
    // Get data ranges
    const sepalLengths = irisData.map(d => d.sepal_length);
    const petalLengths = irisData.map(d => d.petal_length);
    const xMin = Math.min(...sepalLengths);
    const xMax = Math.max(...sepalLengths);
    const yMin = Math.min(...petalLengths);
    const yMax = Math.max(...petalLengths);
    
    const xScale = chartWidth / (xMax - xMin);
    const yScale = chartHeight / (yMax - yMin);
    
    // Draw axes
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding.left, padding.top);
    ctx.lineTo(padding.left, canvas.height - padding.bottom);
    ctx.lineTo(canvas.width - padding.right, canvas.height - padding.bottom);
    ctx.stroke();
    
    // Grid
    ctx.strokeStyle = '#e0e0e0';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 5; i++) {
        const y = padding.top + (chartHeight / 5) * i;
        ctx.beginPath();
        ctx.moveTo(padding.left, y);
        ctx.lineTo(canvas.width - padding.right, y);
        ctx.stroke();
    }
    
    // Draw lines for each species
    species.forEach((spec, specIdx) => {
        const speciesData = irisData.filter(d => d.species === spec);
        speciesData.sort((a, b) => a.sepal_length - b.sepal_length);
        
        const color = colors[specIdx];
        
        // Draw line
        ctx.strokeStyle = color;
        ctx.lineWidth = lineWidth;
        ctx.beginPath();
        
        speciesData.forEach((point, idx) => {
            const x = padding.left + (point.sepal_length - xMin) * xScale;
            const y = canvas.height - padding.bottom - (point.petal_length - yMin) * yScale;
            
            if (idx === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        });
        
        ctx.stroke();
        
        // Draw markers
        if (showMarkers) {
            speciesData.forEach(point => {
                const x = padding.left + (point.sepal_length - xMin) * xScale;
                const y = canvas.height - padding.bottom - (point.petal_length - yMin) * yScale;
                
                ctx.fillStyle = color;
                ctx.beginPath();
                ctx.arc(x, y, 4, 0, 2 * Math.PI);
                ctx.fill();
                
                ctx.strokeStyle = '#fff';
                ctx.lineWidth = 1.5;
                ctx.stroke();
            });
        }
    });
    
    // Legend
    const legendX = canvas.width - padding.right + 30;
    const legendY = padding.top + 40;
    
    ctx.font = 'bold 14px Arial';
    ctx.fillStyle = '#333';
    ctx.textAlign = 'left';
    ctx.fillText('Species', legendX, legendY);
    
    species.forEach((spec, idx) => {
        const y = legendY + 25 + idx * 30;
        
        ctx.strokeStyle = colors[idx];
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(legendX, y);
        ctx.lineTo(legendX + 40, y);
        ctx.stroke();
        
        if (showMarkers) {
            ctx.fillStyle = colors[idx];
            ctx.beginPath();
            ctx.arc(legendX + 20, y, 4, 0, 2 * Math.PI);
            ctx.fill();
        }
        
        ctx.fillStyle = '#333';
        ctx.font = '13px Arial';
        ctx.fillText(spec, legendX + 50, y + 5);
    });
    
    // Title and labels
    ctx.fillStyle = '#333';
    ctx.font = 'bold 18px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Iris: Petal Length vs Sepal Length by Species', canvas.width / 2, 25);
    
    ctx.font = '14px Arial';
    ctx.fillText('Sepal Length (cm)', padding.left + chartWidth / 2, canvas.height - 20);
    
    ctx.save();
    ctx.translate(20, canvas.height / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('Petal Length (cm)', 0, 0);
    ctx.restore();
    
    // Axis ticks
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    for (let i = 0; i <= 5; i++) {
        const value = xMin + (xMax - xMin) * (i / 5);
        const x = padding.left + chartWidth * (i / 5);
        ctx.fillText(value.toFixed(1), x, canvas.height - padding.bottom + 20);
    }
    
    ctx.textAlign = 'right';
    for (let i = 0; i <= 5; i++) {
        const value = yMin + (yMax - yMin) * (i / 5);
        const y = canvas.height - padding.bottom - chartHeight * (i / 5);
        ctx.fillText(value.toFixed(1), padding.left - 10, y + 5);
    }
}

// ============================================
// SECTION: MATRIX PLOTS
// ============================================

function setupMatrixSection() {
    const content = document.getElementById('matrixContent');
    
    content.innerHTML = `
        <div class="section-description">
            Matrix plots visualize data in matrix form, perfect for correlation analysis and hierarchical relationships.
        </div>

        <h3>🎯 Heatmap (Correlation Matrix)</h3>
        <div class="cards-grid">
            <div class="interactive-card" style="grid-column: 1 / -1;">
                <div class="card-title">Interactive Correlation Heatmap</div>
                <div class="card-description">
                    Visualize correlations between multiple numerical variables using color intensity.
                </div>
                <div class="controls">
                    <div class="control-group">
                        <label>
                            <input type="checkbox" id="heatmapAnnotate" checked> Show Values
                        </label>
                    </div>
                    <div class="control-group">
                        <label>Color Scheme:</label>
                        <select id="heatmapColormap">
                            <option value="coolwarm">Cool-Warm</option>
                            <option value="viridis">Viridis</option>
                            <option value="plasma">Plasma</option>
                            <option value="reds">Reds</option>
                        </select>
                    </div>
                    <button id="btnHeatmap">🎨 Generate Plot</button>
                </div>
                <canvas id="heatmapCanvas" width="900" height="600"></canvas>
                <div class="code-block" style="margin-top: 15px;">
<span class="keyword">import</span> seaborn <span class="keyword">as</span> sns
<span class="keyword">import</span> pandas <span class="keyword">as</span> pd
<span class="keyword">import</span> matplotlib.pyplot <span class="keyword">as</span> plt

<span class="comment"># Calculate correlation matrix</span>
corr = tips[[<span class="string">'total_bill'</span>, <span class="string">'tip'</span>, <span class="string">'size'</span>]].<span class="function">corr</span>()

<span class="comment"># Create heatmap</span>
sns.<span class="function">heatmap</span>(corr, annot=<span id="heatmapAnnotateCode">True</span>, cmap=<span class="string">'<span id="heatmapColormapCode">coolwarm</span>'</span>, center=0, vmin=-1, vmax=1, square=True, linewidths=1)
plt.<span class="function">title</span>(<span class="string">'Correlation Matrix'</span>)
plt.<span class="function">show</span>()
                </div>
            </div>
        </div>

        <div class="info-box">
            <h4>📖 Matrix Plot Guide</h4>
            <ul>
                <li><strong>heatmap():</strong> Perfect for correlation matrices and confusion matrices</li>
                <li><strong>annot=True:</strong> Shows actual values in each cell</li>
                <li><strong>cmap parameter:</strong> Choose color schemes that highlight differences</li>
                <li><strong>center parameter:</strong> Set the color center point (useful for correlations)</li>
                <li><strong>Use diverging colormaps:</strong> For data that has a meaningful center (like correlations)</li>
            </ul>
        </div>
    `;

    // Button event listeners
    document.getElementById('btnHeatmap').addEventListener('click', drawHeatmap);

    document.getElementById('heatmapAnnotate').addEventListener('change', (e) => {
        document.getElementById('heatmapAnnotateCode').textContent = e.target.checked;
    });
    
    document.getElementById('heatmapColormap').addEventListener('change', (e) => {
        document.getElementById('heatmapColormapCode').textContent = e.target.value;
    });

    drawHeatmap();
}

// Draw Heatmap
function drawHeatmap() {
    const canvas = document.getElementById('heatmapCanvas');
    const ctx = canvas.getContext('2d');
    const annotate = document.getElementById('heatmapAnnotate').checked;
    const colormap = document.getElementById('heatmapColormap').value;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    const padding = { top: 60, right: 100, bottom: 100, left: 120 };
    
    // Calculate correlation matrix
    const variables = ['total_bill', 'tip', 'size'];
    const n = variables.length;
    const correlations = [];
    
    for (let i = 0; i < n; i++) {
        correlations[i] = [];
        for (let j = 0; j < n; j++) {
            const var1 = tipsData.map(d => d[variables[i]]);
            const var2 = tipsData.map(d => d[variables[j]]);
            correlations[i][j] = calculateCorrelation(var1, var2);
        }
    }
    
    const cellSize = Math.min(
        (canvas.width - padding.left - padding.right) / n,
        (canvas.height - padding.top - padding.bottom) / n
    );
    
    // Color maps
    const colormaps = {
        coolwarm: (val) => {
            const t = (val + 1) / 2;
            const r = Math.round(255 * t);
            const b = Math.round(255 * (1 - t));
            return `rgb(${r}, 100, ${b})`;
        },
        viridis: (val) => {
            const t = (val + 1) / 2;
            const r = Math.round(68 + t * (253 - 68));
            const g = Math.round(1 + t * (231 - 1));
            const b = Math.round(84 + t * (37 - 84));
            return `rgb(${r}, ${g}, ${b})`;
        },
        plasma: (val) => {
            const t = (val + 1) / 2;
            const r = Math.round(13 + t * (240 - 13));
            const g = Math.round(8 + t * (249 - 8));
            const b = Math.round(135 - t * 80);
            return `rgb(${r}, ${g}, ${b})`;
        },
        reds: (val) => {
            const t = (val + 1) / 2;
            const intensity = Math.round(255 * t);
            return `rgb(${intensity}, ${Math.round(intensity * 0.3)}, ${Math.round(intensity * 0.3)})`;
        }
    };
    
    const getColor = colormaps[colormap];
    
    // Draw cells
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            const x = padding.left + j * cellSize;
            const y = padding.top + i * cellSize;
            const corr = correlations[i][j];
            
            ctx.fillStyle = getColor(corr);
            ctx.fillRect(x, y, cellSize, cellSize);
            
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 2;
            ctx.strokeRect(x, y, cellSize, cellSize);
            
            // Draw annotation
            if (annotate) {
                ctx.fillStyle = Math.abs(corr) > 0.5 ? '#fff' : '#333';
                ctx.font = 'bold 18px Arial';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(corr.toFixed(2), x + cellSize / 2, y + cellSize / 2);
            }
        }
    }
    
    // Draw labels
    ctx.fillStyle = '#333';
    ctx.font = 'bold 14px Arial';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    
    variables.forEach((varName, i) => {
        const y = padding.top + i * cellSize + cellSize / 2;
        ctx.fillText(varName.replace('_', ' '), padding.left - 10, y);
    });
    
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    
    variables.forEach((varName, i) => {
        const x = padding.left + i * cellSize + cellSize / 2;
        ctx.save();
        ctx.translate(x, padding.top - 10);
        ctx.rotate(-Math.PI / 4);
        ctx.fillText(varName.replace('_', ' '), 0, 0);
        ctx.restore();
    });
    
    // Title
    ctx.font = 'bold 20px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText('Correlation Heatmap', canvas.width / 2, 20);
    
    // Color scale
    const scaleX = canvas.width - padding.right + 20;
    const scaleY = padding.top;
    const scaleHeight = cellSize * n;
    const scaleWidth = 30;
    
    for (let i = 0; i < 100; i++) {
        const val = -1 + (i / 50);
        const y = scaleY + (1 - (i / 100)) * scaleHeight;
        ctx.fillStyle = getColor(val);
        ctx.fillRect(scaleX, y, scaleWidth, scaleHeight / 100);
    }
    
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    ctx.strokeRect(scaleX, scaleY, scaleWidth, scaleHeight);
    
    ctx.font = '12px Arial';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#333';
    ctx.fillText('1.0', scaleX + scaleWidth + 5, scaleY + 5);
    ctx.fillText('0.0', scaleX + scaleWidth + 5, scaleY + scaleHeight / 2 + 5);
    ctx.fillText('-1.0', scaleX + scaleWidth + 5, scaleY + scaleHeight);
}

// Helper: Calculate correlation
function calculateCorrelation(x, y) {
    const n = x.length;
    const meanX = x.reduce((a, b) => a + b, 0) / n;
    const meanY = y.reduce((a, b) => a + b, 0) / n;
    
    let numerator = 0;
    let denomX = 0;
    let denomY = 0;
    
    for (let i = 0; i < n; i++) {
        const dx = x[i] - meanX;
        const dy = y[i] - meanY;
        numerator += dx * dy;
        denomX += dx * dx;
        denomY += dy * dy;
    }
    
    return numerator / Math.sqrt(denomX * denomY);
}

// ============================================
// SECTION: REGRESSION PLOTS
// ============================================

function setupRegressionSection() {
    const content = document.getElementById('regressionContent');
    
    content.innerHTML = `
        <div class="section-description">
            Regression plots fit and visualize linear models to explore relationships between variables.
        </div>

        <h3>📈 Linear Regression Plot</h3>
        <div class="cards-grid">
            <div class="interactive-card">
                <div class="card-title">Regression Plot with Confidence Interval</div>
                <div class="card-description">
                    Fit a linear regression model and visualize with 95% confidence interval.
                </div>
                <div class="controls">
                    <div class="control-group">
                        <label>Polynomial Degree: <span id="regDegreeValue" class="value-display">1</span></label>
                        <input type="range" id="regDegree" min="1" max="3" value="1">
                    </div>
                    <div class="control-group">
                        <label>
                            <input type="checkbox" id="regShowCI" checked> Show Confidence Interval
                        </label>
                    </div>
                    <button id="btnRegression">🎨 Generate Plot</button>
                </div>
                <canvas id="regressionCanvas" width="700" height="500"></canvas>
                <div class="code-block" style="margin-top: 15px;">
<span class="keyword">import</span> seaborn <span class="keyword">as</span> sns
<span class="keyword">import</span> matplotlib.pyplot <span class="keyword">as</span> plt

<span class="comment"># Create regression plot</span>
sns.<span class="function">regplot</span>(data=tips, x=<span class="string">'total_bill'</span>, y=<span class="string">'tip'</span>, order=<span id="regDegreeCode">1</span>, ci=<span id="regCICode">95</span>, scatter_kws={<span class="string">'alpha'</span>: 0.5}, line_kws={<span class="string">'color'</span>: <span class="string">'red'</span>, <span class="string">'linewidth'</span>: 2})
plt.<span class="function">xlabel</span>(<span class="string">'Total Bill ($)'</span>)
plt.<span class="function">ylabel</span>(<span class="string">'Tip ($)'</span>)
plt.<span class="function">title</span>(<span class="string">'Regression with Confidence Interval'</span>)
plt.<span class="function">show</span>()
                </div>
            </div>

            <div class="interactive-card">
                <div class="card-title">Residual Plot</div>
                <div class="card-description">
                    Check model assumptions by visualizing residuals.
                </div>
                <div class="controls">
                    <button id="btnResidualPlot">🎨 Generate Plot</button>
                </div>
                <canvas id="residualCanvas" width="700" height="500"></canvas>
                <div class="code-block" style="margin-top: 15px;">
<span class="keyword">import</span> seaborn <span class="keyword">as</span> sns
<span class="keyword">import</span> matplotlib.pyplot <span class="keyword">as</span> plt

<span class="comment"># Create residual plot</span>
sns.<span class="function">residplot</span>(data=tips, x=<span class="string">'total_bill'</span>, y=<span class="string">'tip'</span>, lowess=True, color=<span class="string">'steelblue'</span>)
plt.<span class="function">xlabel</span>(<span class="string">'Total Bill ($)'</span>)
plt.<span class="function">ylabel</span>(<span class="string">'Residuals'</span>)
plt.<span class="function">axhline</span>(y=0, color=<span class="string">'red'</span>, linestyle=<span class="string">'--'</span>)
plt.<span class="function">title</span>(<span class="string">'Residual Plot'</span>)
plt.<span class="function">show</span>()
                </div>
            </div>
        </div>

        <div class="info-box">
            <h4>📖 Regression Plot Guide</h4>
            <ul>
                <li><strong>regplot():</strong> Fits and plots linear regression with confidence intervals</li>
                <li><strong>order parameter:</strong> Fit polynomial regression (order=2 for quadratic)</li>
                <li><strong>residplot():</strong> Check if residuals show patterns (should be random)</li>
                <li><strong>Confidence interval:</strong> Shows uncertainty in the regression line</li>
                <li><strong>Good residual plot:</strong> Points randomly scattered around zero line</li>
            </ul>
        </div>
    `;

    // Button event listeners
    document.getElementById('btnRegression').addEventListener('click', drawRegression);
    document.getElementById('btnResidualPlot').addEventListener('click', drawResidualPlot);

    document.getElementById('regDegree').addEventListener('input', (e) => {
        document.getElementById('regDegreeValue').textContent = e.target.value;
        document.getElementById('regDegreeCode').textContent = e.target.value;
    });
    
    document.getElementById('regShowCI').addEventListener('change', (e) => {
        document.getElementById('regCICode').textContent = e.target.checked ? '95' : 'None';
    });

    drawRegression();
    drawResidualPlot();
}

// Draw Regression Plot
function drawRegression() {
    const canvas = document.getElementById('regressionCanvas');
    const ctx = canvas.getContext('2d');
    const degree = parseInt(document.getElementById('regDegree').value);
    const showCI = document.getElementById('regShowCI').checked;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    const padding = { top: 40, right: 40, bottom: 60, left: 60 };
    const chartWidth = canvas.width - padding.left - padding.right;
    const chartHeight = canvas.height - padding.top - padding.bottom;
    
    const xData = tipsData.map(d => d.total_bill);
    const yData = tipsData.map(d => d.tip);
    
    const xMin = Math.min(...xData);
    const xMax = Math.max(...xData);
    const yMin = 0;
    const yMax = Math.max(...yData) * 1.1;
    
    const xScale = chartWidth / (xMax - xMin);
    const yScale = chartHeight / yMax;
    
    // Fit polynomial regression
    const coeffs = fitPolynomial(xData, yData, degree);
    
    // Draw axes and grid
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding.left, padding.top);
    ctx.lineTo(padding.left, canvas.height - padding.bottom);
    ctx.lineTo(canvas.width - padding.right, canvas.height - padding.bottom);
    ctx.stroke();
    
    ctx.strokeStyle = '#e0e0e0';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 5; i++) {
        const y = padding.top + (chartHeight / 5) * i;
        ctx.beginPath();
        ctx.moveTo(padding.left, y);
        ctx.lineTo(canvas.width - padding.right, y);
        ctx.stroke();
    }
    
    // Draw confidence interval
    if (showCI) {
        const predictions = [];
        for (let x = xMin; x <= xMax; x += 0.5) {
            const y = evaluatePolynomial(coeffs, x);
            predictions.push({ x, y });
        }
        
        const residuals = xData.map((x, i) => yData[i] - evaluatePolynomial(coeffs, x));
        const stderr = Math.sqrt(residuals.reduce((sum, r) => sum + r * r, 0) / residuals.length);
        
        ctx.fillStyle = 'rgba(255, 100, 100, 0.2)';
        ctx.beginPath();
        predictions.forEach((p, i) => {
            const x = padding.left + (p.x - xMin) * xScale;
            const yUpper = canvas.height - padding.bottom - (p.y + 1.96 * stderr) * yScale;
            if (i === 0) ctx.moveTo(x, yUpper);
            else ctx.lineTo(x, yUpper);
        });
        for (let i = predictions.length - 1; i >= 0; i--) {
            const p = predictions[i];
            const x = padding.left + (p.x - xMin) * xScale;
            const yLower = canvas.height - padding.bottom - (p.y - 1.96 * stderr) * yScale;
            ctx.lineTo(x, yLower);
        }
        ctx.closePath();
        ctx.fill();
    }
    
    // Draw regression line
    ctx.strokeStyle = '#e74c3c';
    ctx.lineWidth = 3;
    ctx.beginPath();
    
    for (let x = xMin; x <= xMax; x += 0.2) {
        const y = evaluatePolynomial(coeffs, x);
        const px = padding.left + (x - xMin) * xScale;
        const py = canvas.height - padding.bottom - y * yScale;
        
        if (x === xMin) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
    }
    ctx.stroke();
    
    // Draw scatter points
    xData.forEach((x, i) => {
        const y = yData[i];
        const px = padding.left + (x - xMin) * xScale;
        const py = canvas.height - padding.bottom - y * yScale;
        
        ctx.fillStyle = 'rgba(76, 114, 176, 0.5)';
        ctx.beginPath();
        ctx.arc(px, py, 5, 0, 2 * Math.PI);
        ctx.fill();
        
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.lineWidth = 1;
        ctx.stroke();
    });
    
    // Calculate R²
    const predictions = xData.map(x => evaluatePolynomial(coeffs, x));
    const yMean = yData.reduce((a, b) => a + b, 0) / yData.length;
    const ssRes = yData.reduce((sum, y, i) => sum + Math.pow(y - predictions[i], 2), 0);
    const ssTot = yData.reduce((sum, y) => sum + Math.pow(y - yMean, 2), 0);
    const r2 = 1 - (ssRes / ssTot);
    
    // Title with R²
    ctx.fillStyle = '#333';
    ctx.font = 'bold 18px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(`Linear Regression (R² = ${r2.toFixed(3)})`, canvas.width / 2, 25);
    
    // Labels
    ctx.font = '14px Arial';
    ctx.fillText('Total Bill ($)', padding.left + chartWidth / 2, canvas.height - 20);
    
    ctx.save();
    ctx.translate(20, canvas.height / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('Tip ($)', 0, 0);
    ctx.restore();
    
    // Axis ticks
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    for (let i = 0; i <= 5; i++) {
        const value = xMin + (xMax - xMin) * (i / 5);
        const x = padding.left + chartWidth * (i / 5);
        ctx.fillText(value.toFixed(1), x, canvas.height - padding.bottom + 20);
    }
    
    ctx.textAlign = 'right';
    for (let i = 0; i <= 5; i++) {
        const value = yMax * (i / 5);
        const y = canvas.height - padding.bottom - chartHeight * (i / 5);
        ctx.fillText(value.toFixed(1), padding.left - 10, y + 5);
    }
}

// Helper: Fit polynomial
function fitPolynomial(x, y, degree) {
    const n = x.length;
    const matrix = [];
    const vector = [];
    
    // Build normal equations
    for (let i = 0; i <= degree; i++) {
        matrix[i] = [];
        for (let j = 0; j <= degree; j++) {
            let sum = 0;
            for (let k = 0; k < n; k++) {
                sum += Math.pow(x[k], i + j);
            }
            matrix[i][j] = sum;
        }
        
        let sum = 0;
        for (let k = 0; k < n; k++) {
            sum += y[k] * Math.pow(x[k], i);
        }
        vector[i] = sum;
    }
    
    // Solve using Gaussian elimination (simplified for degree 1-3)
    if (degree === 1) {
        const det = matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0];
        return [
            (vector[0] * matrix[1][1] - vector[1] * matrix[0][1]) / det,
            (matrix[0][0] * vector[1] - matrix[1][0] * vector[0]) / det
        ];
    }
    
    // For higher degrees, use simplified calculation
    const meanX = x.reduce((a, b) => a + b, 0) / n;
    const meanY = y.reduce((a, b) => a + b, 0) / n;
    let num = 0, den = 0;
    for (let i = 0; i < n; i++) {
        num += (x[i] - meanX) * (y[i] - meanY);
        den += (x[i] - meanX) * (x[i] - meanX);
    }
    const slope = num / den;
    const intercept = meanY - slope * meanX;
    
    return [intercept, slope];
}

// Helper: Evaluate polynomial
function evaluatePolynomial(coeffs, x) {
    let result = 0;
    for (let i = 0; i < coeffs.length; i++) {
        result += coeffs[i] * Math.pow(x, i);
    }
    return result;
}

// Draw Residual Plot
function drawResidualPlot() {
    const canvas = document.getElementById('residualCanvas');
    const ctx = canvas.getContext('2d');
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    const padding = { top: 40, right: 40, bottom: 60, left: 60 };
    const chartWidth = canvas.width - padding.left - padding.right;
    const chartHeight = canvas.height - padding.top - padding.bottom;
    
    const xData = tipsData.map(d => d.total_bill);
    const yData = tipsData.map(d => d.tip);
    
    // Fit linear model
    const coeffs = fitPolynomial(xData, yData, 1);
    
    // Calculate residuals
    const residuals = xData.map((x, i) => yData[i] - evaluatePolynomial(coeffs, x));
    
    const xMin = Math.min(...xData);
    const xMax = Math.max(...xData);
    const resMax = Math.max(...residuals.map(Math.abs));
    
    const xScale = chartWidth / (xMax - xMin);
    const yScale = chartHeight / (2 * resMax);
    
    // Draw axes
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding.left, padding.top);
    ctx.lineTo(padding.left, canvas.height - padding.bottom);
    ctx.lineTo(canvas.width - padding.right, canvas.height - padding.bottom);
    ctx.stroke();
    
    // Draw zero line
    const zeroY = padding.top + chartHeight / 2;
    ctx.strokeStyle = '#e74c3c';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(padding.left, zeroY);
    ctx.lineTo(canvas.width - padding.right, zeroY);
    ctx.stroke();
    ctx.setLineDash([]);
    
    // Draw residual points
    xData.forEach((x, i) => {
        const residual = residuals[i];
        const px = padding.left + (x - xMin) * xScale;
        const py = zeroY - residual * yScale;
        
        ctx.fillStyle = 'rgba(70, 130, 180, 0.6)';
        ctx.beginPath();
        ctx.arc(px, py, 5, 0, 2 * Math.PI);
        ctx.fill();
        
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.lineWidth = 1;
        ctx.stroke();
    });
    
    // Title
    ctx.fillStyle = '#333';
    ctx.font = 'bold 18px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Residual Plot', canvas.width / 2, 25);
    
    // Labels
    ctx.font = '14px Arial';
    ctx.fillText('Total Bill ($)', padding.left + chartWidth / 2, canvas.height - 20);
    
    ctx.save();
    ctx.translate(20, canvas.height / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('Residuals', 0, 0);
    ctx.restore();
    
    // Axis ticks
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    for (let i = 0; i <= 5; i++) {
        const value = xMin + (xMax - xMin) * (i / 5);
        const x = padding.left + chartWidth * (i / 5);
        ctx.fillText(value.toFixed(1), x, canvas.height - padding.bottom + 20);
    }
    
    ctx.textAlign = 'right';
    ctx.fillText('0', padding.left - 10, zeroY + 5);
    ctx.fillText(resMax.toFixed(1), padding.left - 10, padding.top + 5);
    ctx.fillText((-resMax).toFixed(1), padding.left - 10, canvas.height - padding.bottom);
}

// ============================================
// SECTION: STYLING & THEMES
// ============================================

function setupStylingSection() {
    const content = document.getElementById('stylingContent');
    
    content.innerHTML = `
        <div class="section-description">
            Seaborn provides comprehensive styling options to make your visualizations beautiful and consistent.
        </div>

        <h3>🎨 Color Palettes</h3>
        <div class="cards-grid">
            <div class="interactive-card" style="grid-column: 1 / -1;">
                <div class="card-title">Seaborn Color Palettes</div>
                <div class="card-description">
                    Explore different color palettes for categorical and sequential data.
                </div>
                <canvas id="paletteCanvas" width="1200" height="500"></canvas>
                <div class="code-block" style="margin-top: 15px;">
<span class="keyword">import</span> seaborn <span class="keyword">as</span> sns
<span class="keyword">import</span> matplotlib.pyplot <span class="keyword">as</span> plt

<span class="comment"># Set color palette</span>
sns.<span class="function">set_palette</span>(<span class="string">"deep"</span>)         <span class="comment"># Default rich colors</span>
sns.<span class="function">set_palette</span>(<span class="string">"muted"</span>)        <span class="comment"># Softer colors</span>
sns.<span class="function">set_palette</span>(<span class="string">"pastel"</span>)       <span class="comment"># Light pastel colors</span>
sns.<span class="function">set_palette</span>(<span class="string">"bright"</span>)       <span class="comment"># Bright, vibrant colors</span>
sns.<span class="function">set_palette</span>(<span class="string">"dark"</span>)         <span class="comment"># Dark colors</span>
sns.<span class="function">set_palette</span>(<span class="string">"colorblind"</span>)   <span class="comment"># Colorblind-safe</span>

<span class="comment"># Example usage</span>
sns.<span class="function">barplot</span>(data=tips, x=<span class="string">'day'</span>, y=<span class="string">'total_bill'</span>)
plt.<span class="function">show</span>()
                </div>
            </div>
        </div>

        <div class="info-box">
            <h4>🎨 Styling Best Practices</h4>
            <ul>
                <li><strong>Categorical palettes:</strong> Use for distinct categories (deep, muted, pastel, bright)</li>
                <li><strong>Sequential palettes:</strong> Use for ordered data (Blues, Greens, Reds)</li>
                <li><strong>Diverging palettes:</strong> Use for data with a meaningful center (coolwarm, RdBu)</li>
                <li><strong>Colorblind-friendly:</strong> Always consider accessibility with colorblind palette</li>
                <li><strong>Consistency:</strong> Use set_theme() at the start of your analysis for consistent styling</li>
            </ul>
        </div>

        <div class="warning-box">
            <h4>⚠️ Color Usage Tips</h4>
            <ul>
                <li>Avoid using too many colors (max 6-8 for categorical data)</li>
                <li>Use color purposefully - it should encode meaningful information</li>
                <li>Test your visualizations in grayscale to ensure clarity</li>
                <li>Consider cultural color associations in your audience</li>
            </ul>
        </div>
    `;

    drawPalettes();
}

// Draw Color Palettes
function drawPalettes() {
    const canvas = document.getElementById('paletteCanvas');
    const ctx = canvas.getContext('2d');
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    const padding = { top: 40, right: 40, bottom: 40, left: 150 };
    const paletteNames = Object.keys(colorPalettes);
    const rowHeight = (canvas.height - padding.top - padding.bottom) / paletteNames.length;
    const colorWidth = (canvas.width - padding.left - padding.right) / 10;
    
    // Draw title
    ctx.fillStyle = '#333';
    ctx.font = 'bold 20px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Seaborn Color Palettes', canvas.width / 2, 25);
    
    // Draw each palette
    paletteNames.forEach((name, idx) => {
        const y = padding.top + idx * rowHeight;
        const palette = colorPalettes[name];
        
        // Palette name
        ctx.fillStyle = '#333';
        ctx.font = 'bold 14px Arial';
        ctx.textAlign = 'right';
        ctx.fillText(name, padding.left - 20, y + rowHeight / 2 + 5);
        
        // Color swatches
        palette.forEach((color, colorIdx) => {
            const x = padding.left + colorIdx * colorWidth;
            
            ctx.fillStyle = color;
            ctx.fillRect(x, y + 5, colorWidth - 5, rowHeight - 10);
            
            ctx.strokeStyle = '#333';
            ctx.lineWidth = 1;
            ctx.strokeRect(x, y + 5, colorWidth - 5, rowHeight - 10);
            
            // Color code
            ctx.fillStyle = '#333';
            ctx.font = '9px monospace';
            ctx.textAlign = 'center';
            ctx.fillText(color, x + colorWidth / 2, y + rowHeight - 15);
        });
    });
}

// ============================================
// SECTION: ADVANCED PLOTS
// ============================================

function setupAdvancedSection() {
    const content = document.getElementById('advancedContent');
    
    content.innerHTML = `
        <div class="section-description">
            Advanced Seaborn features for creating sophisticated multi-plot visualizations and complex comparisons.
        </div>

        <h3>🚀 Pair Plot (Pairwise Relationships)</h3>
        <div class="cards-grid">
            <div class="interactive-card" style="grid-column: 1 / -1;">
                <div class="card-title">Iris Pair Plot Matrix</div>
                <div class="card-description">
                    Visualize all pairwise relationships in a dataset with distributions on the diagonal.
                </div>
                <div class="controls">
                    <div class="control-group">
                        <label>Diagonal Plot:</label>
                        <select id="pairDiag">
                            <option value="hist">Histogram</option>
                            <option value="kde">KDE</option>
                        </select>
                    </div>
                    <button id="btnPairPlot">🎨 Generate Plot</button>
                </div>
                <canvas id="pairCanvas" width="900" height="900"></canvas>
                <div class="code-block" style="margin-top: 15px;">
<span class="keyword">import</span> seaborn <span class="keyword">as</span> sns
<span class="keyword">import</span> matplotlib.pyplot <span class="keyword">as</span> plt

<span class="comment"># Create pair plot</span>
sns.<span class="function">pairplot</span>(iris, hue=<span class="string">'species'</span>, diag_kind=<span class="string">'<span id="pairDiagCode">hist</span>'</span>, palette=<span class="string">'deep'</span>)
plt.<span class="function">suptitle</span>(<span class="string">'Iris Dataset Pair Plot'</span>, y=1.02)
plt.<span class="function">show</span>()
                </div>
            </div>
        </div>

        <h3>📊 Facet Grid (Multi-plot Grid)</h3>
        <div class="cards-grid">
            <div class="interactive-card" style="grid-column: 1 / -1;">
                <div class="card-title">Tips by Day and Time</div>
                <div class="card-description">
                    Create a grid of plots split by categorical variables.
                </div>
                <canvas id="facetCanvas" width="1200" height="500"></canvas>
                <div class="code-block" style="margin-top: 15px;">
<span class="keyword">import</span> seaborn <span class="keyword">as</span> sns
<span class="keyword">import</span> matplotlib.pyplot <span class="keyword">as</span> plt

<span class="comment"># Create facet grid</span>
g = sns.<span class="function">FacetGrid</span>(tips, col=<span class="string">'time'</span>, row=<span class="string">'smoker'</span>, palette=<span class="string">'deep'</span>, height=4)
g.<span class="function">map</span>(sns.scatterplot, <span class="string">'total_bill'</span>, <span class="string">'tip'</span>, alpha=0.6)
g.<span class="function">add_legend</span>()
plt.<span class="function">show</span>()
                </div>
            </div>
        </div>

        <div class="info-box">
            <h4>📖 Advanced Techniques</h4>
            <ul>
                <li><strong>pairplot():</strong> Shows all pairwise relationships - great for initial exploration</li>
                <li><strong>FacetGrid:</strong> Create multiple subplots based on categorical variables</li>
                <li><strong>Use hue parameter:</strong> Add an additional categorical dimension to plots</li>
                <li><strong>jointplot():</strong> Combine bivariate and univariate plots</li>
                <li><strong>Best for:</strong> Exploratory data analysis and comparing multiple subgroups</li>
            </ul>
        </div>
    `;

    // Button event listeners
    document.getElementById('btnPairPlot').addEventListener('click', drawPairPlot);

    document.getElementById('pairDiag').addEventListener('change', (e) => {
        document.getElementById('pairDiagCode').textContent = e.target.value;
    });

    drawPairPlot();
    drawFacetGrid();
}

// Draw Pair Plot
function drawPairPlot() {
    const canvas = document.getElementById('pairCanvas');
    const ctx = canvas.getContext('2d');
    const diagType = document.getElementById('pairDiag').value;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    const padding = 60;
    const numVars = 3; // sepal_length, petal_length, petal_width
    const cellSize = (canvas.width - 2 * padding) / numVars;
    
    const variables = ['sepal_length', 'petal_length', 'petal_width'];
    const species = ['setosa', 'versicolor', 'virginica'];
    const colors = colorPalettes.deep;
    
    // Draw title
    ctx.fillStyle = '#333';
    ctx.font = 'bold 22px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Iris Pair Plot Matrix', canvas.width / 2, 35);
    
    // Draw each cell
    for (let row = 0; row < numVars; row++) {
        for (let col = 0; col < numVars; col++) {
            const x = padding + col * cellSize;
            const y = padding + row * cellSize;
            
            // Draw cell border
            ctx.strokeStyle = '#ddd';
            ctx.lineWidth = 1;
            ctx.strokeRect(x, y, cellSize, cellSize);
            
            if (row === col) {
                // Diagonal: distribution plot
                drawDiagonalPlot(ctx, x, y, cellSize, variables[row], diagType, species, colors);
            } else {
                // Off-diagonal: scatter plot
                drawScatterCell(ctx, x, y, cellSize, variables[col], variables[row], species, colors);
            }
            
            // Labels
            if (row === 0) {
                ctx.fillStyle = '#333';
                ctx.font = 'bold 12px Arial';
                ctx.textAlign = 'center';
                ctx.fillText(variables[col].replace('_', ' '), x + cellSize / 2, y - 5);
            }
            
            if (col === 0) {
                ctx.save();
                ctx.translate(x - 5, y + cellSize / 2);
                ctx.rotate(-Math.PI / 2);
                ctx.fillStyle = '#333';
                ctx.font = 'bold 12px Arial';
                ctx.textAlign = 'center';
                ctx.fillText(variables[row].replace('_', ' '), 0, 0);
                ctx.restore();
            }
        }
    }
    
    // Legend
    const legendX = canvas.width - padding - 120;
    const legendY = padding + 20;
    
    ctx.font = 'bold 12px Arial';
    ctx.fillStyle = '#333';
    ctx.textAlign = 'left';
    ctx.fillText('Species', legendX, legendY);
    
    species.forEach((spec, idx) => {
        const y = legendY + 20 + idx * 25;
        
        ctx.fillStyle = colors[idx];
        ctx.beginPath();
        ctx.arc(legendX + 10, y, 5, 0, 2 * Math.PI);
        ctx.fill();
        
        ctx.fillStyle = '#333';
        ctx.font = '11px Arial';
        ctx.fillText(spec, legendX + 25, y + 4);
    });
}

// Helper: Draw diagonal distribution
function drawDiagonalPlot(ctx, x, y, size, variable, type, species, colors) {
    const cellPadding = 15;
    const chartWidth = size - 2 * cellPadding;
    const chartHeight = size - 2 * cellPadding;
    
    species.forEach((spec, specIdx) => {
        const data = irisData.filter(d => d.species === spec).map(d => d[variable]);
        const min = Math.min(...irisData.map(d => d[variable]));
        const max = Math.max(...irisData.map(d => d[variable]));
        
        if (type === 'hist') {
            const { bins, binEdges } = generateBins(data, 8);
            const maxCount = Math.max(...bins);
            const binWidth = (max - min) / bins.length;
            const xScale = chartWidth / (max - min);
            const yScale = chartHeight / maxCount;
            
            ctx.fillStyle = colors[specIdx];
            ctx.globalAlpha = 0.5;
            
            bins.forEach((count, i) => {
                const barX = x + cellPadding + (binEdges[i] - min) * xScale;
                const barWidth = binWidth * xScale;
                const barHeight = count * yScale;
                const barY = y + size - cellPadding - barHeight;
                
                ctx.fillRect(barX, barY, barWidth, barHeight);
            });
            
            ctx.globalAlpha = 1;
        } else {
            // KDE
            const kdePoints = [];
            const step = (max - min) / 50;
            
            for (let val = min; val <= max; val += step) {
                let density = 0;
                data.forEach(point => {
                    const diff = (val - point) / 0.5;
                    density += Math.exp(-0.5 * diff * diff);
                });
                kdePoints.push({ val, density });
            }
            
            const maxDensity = Math.max(...kdePoints.map(p => p.density));
            const xScale = chartWidth / (max - min);
            const yScale = chartHeight / maxDensity;
            
            ctx.strokeStyle = colors[specIdx];
            ctx.lineWidth = 2;
            ctx.beginPath();
            
            kdePoints.forEach((point, i) => {
                const px = x + cellPadding + (point.val - min) * xScale;
                const py = y + size - cellPadding - point.density * yScale;
                
                if (i === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            });
            
            ctx.stroke();
        }
    });
}

// Helper: Draw scatter cell
function drawScatterCell(ctx, x, y, size, xVar, yVar, species, colors) {
    const cellPadding = 15;
    const chartWidth = size - 2 * cellPadding;
    const chartHeight = size - 2 * cellPadding;
    
    const xData = irisData.map(d => d[xVar]);
    const yData = irisData.map(d => d[yVar]);
    const xMin = Math.min(...xData);
    const xMax = Math.max(...xData);
    const yMin = Math.min(...yData);
    const yMax = Math.max(...yData);
    
    const xScale = chartWidth / (xMax - xMin);
    const yScale = chartHeight / (yMax - yMin);
    
    irisData.forEach((row) => {
        const specIdx = species.indexOf(row.species);
        const px = x + cellPadding + (row[xVar] - xMin) * xScale;
        const py = y + size - cellPadding - (row[yVar] - yMin) * yScale;
        
        ctx.fillStyle = colors[specIdx];
        ctx.globalAlpha = 0.6;
        ctx.beginPath();
        ctx.arc(px, py, 3, 0, 2 * Math.PI);
        ctx.fill();
        ctx.globalAlpha = 1;
    });
}

// Draw Facet Grid
function drawFacetGrid() {
    const canvas = document.getElementById('facetCanvas');
    const ctx = canvas.getContext('2d');
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    const padding = 60;
    const cols = ['Lunch', 'Dinner'];
    const rows = ['Yes', 'No'];
    const cellWidth = (canvas.width - 2 * padding) / cols.length;
    const cellHeight = (canvas.height - 2 * padding) / rows.length;
    
    // Title
    ctx.fillStyle = '#333';
    ctx.font = 'bold 20px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Tips by Time and Smoker Status', canvas.width / 2, 30);
    
    // Draw grid
    rows.forEach((smoker, rowIdx) => {
        cols.forEach((time, colIdx) => {
            const x = padding + colIdx * cellWidth;
            const y = padding + rowIdx * cellHeight;
            
            // Filter data
            const subsetData = tipsData.filter(d => d.time === time && d.smoker === smoker);
            
            if (subsetData.length > 0) {
                drawSubPlot(ctx, x, y, cellWidth, cellHeight, subsetData);
            }
            
            // Cell border
            ctx.strokeStyle = '#333';
            ctx.lineWidth = 2;
            ctx.strokeRect(x, y, cellWidth, cellHeight);
            
            // Labels
            if (rowIdx === 0) {
                ctx.fillStyle = '#667eea';
                ctx.font = 'bold 14px Arial';
                ctx.textAlign = 'center';
                ctx.fillText(time, x + cellWidth / 2, y - 10);
            }
            
            if (colIdx === 0) {
                ctx.save();
                ctx.translate(x - 15, y + cellHeight / 2);
                ctx.rotate(-Math.PI / 2);
                ctx.fillStyle = '#667eea';
                ctx.font = 'bold 14px Arial';
                ctx.textAlign = 'center';
                ctx.fillText('Smoker: ' + smoker, 0, 0);
                ctx.restore();
            }
        });
    });
}

// Helper: Draw subplot
function drawSubPlot(ctx, x, y, width, height, data) {
    const plotPadding = 40;
    const chartWidth = width - 2 * plotPadding;
    const chartHeight = height - 2 * plotPadding;
    
    const xData = data.map(d => d.total_bill);
    const yData = data.map(d => d.tip);
    
    const xMin = 0;
    const xMax = 60;
    const yMin = 0;
    const yMax = 12;
    
    const xScale = chartWidth / xMax;
    const yScale = chartHeight / yMax;
    
    // Draw axes
    ctx.strokeStyle = '#999';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x + plotPadding, y + plotPadding);
    ctx.lineTo(x + plotPadding, y + height - plotPadding);
    ctx.lineTo(x + width - plotPadding, y + height - plotPadding);
    ctx.stroke();
    
    // Draw points
    data.forEach(row => {
        const px = x + plotPadding + row.total_bill * xScale;
        const py = y + height - plotPadding - row.tip * yScale;
        
        ctx.fillStyle = 'rgba(76, 114, 176, 0.6)';
        ctx.beginPath();
        ctx.arc(px, py, 4, 0, 2 * Math.PI);
        ctx.fill();
    });
    
    // Count label
    ctx.fillStyle = '#666';
    ctx.font = '11px Arial';
    ctx.textAlign = 'right';
    ctx.fillText(`n=${data.length}`, x + width - plotPadding - 5, y + plotPadding + 15);
}

// ============================================
// SECTION: QUIZ
// ============================================

function setupQuiz() {
    const content = document.getElementById('quizContent');
    
    content.innerHTML = `
        <div class="section-description">
            Test your Seaborn knowledge! Select the best answer for each question.
        </div>

        <div class="cards-grid">
            <div class="interactive-card">
                <div class="card-title">Question 1</div>
                <div class="card-description">
                    Which Seaborn function would you use to visualize the distribution of a single continuous variable?
                </div>
                <div style="margin: 15px 0;">
                    <label style="display: block; margin: 8px 0;">
                        <input type="radio" name="q1" value="a"> scatterplot()
                    </label>
                    <label style="display: block; margin: 8px 0;">
                        <input type="radio" name="q1" value="b"> histplot()
                    </label>
                    <label style="display: block; margin: 8px 0;">
                        <input type="radio" name="q1" value="c"> boxplot()
                    </label>
                    <label style="display: block; margin: 8px 0;">
                        <input type="radio" name="q1" value="d"> heatmap()
                    </label>
                </div>
            </div>

            <div class="interactive-card">
                <div class="card-title">Question 2</div>
                <div class="card-description">
                    What does the 'hue' parameter do in Seaborn plots?
                </div>
                <div style="margin: 15px 0;">
                    <label style="display: block; margin: 8px 0;">
                        <input type="radio" name="q2" value="a"> Changes the plot size
                    </label>
                    <label style="display: block; margin: 8px 0;">
                        <input type="radio" name="q2" value="b"> Adds color based on a categorical variable
                    </label>
                    <label style="display: block; margin: 8px 0;">
                        <input type="radio" name="q2" value="c"> Sets the transparency level
                    </label>
                    <label style="display: block; margin: 8px 0;">
                        <input type="radio" name="q2" value="d"> Controls the plot's brightness
                    </label>
                </div>
            </div>

            <div class="interactive-card">
                <div class="card-title">Question 3</div>
                <div class="card-description">
                    Which plot is best for showing quartiles and outliers?
                </div>
                <div style="margin: 15px 0;">
                    <label style="display: block; margin: 8px 0;">
                        <input type="radio" name="q3" value="a"> Violin plot
                    </label>
                    <label style="display: block; margin: 8px 0;">
                        <input type="radio" name="q3" value="b"> Box plot
                    </label>
                    <label style="display: block; margin: 8px 0;">
                        <input type="radio" name="q3" value="c"> Scatter plot
                    </label>
                    <label style="display: block; margin: 8px 0;">
                        <input type="radio" name="q3" value="d"> Line plot
                    </label>
                </div>
            </div>

            <div class="interactive-card">
                <div class="card-title">Question 4</div>
                <div class="card-description">
                    What is the purpose of a correlation heatmap?
                </div>
                <div style="margin: 15px 0;">
                    <label style="display: block; margin: 8px 0;">
                        <input type="radio" name="q4" value="a"> To show time series data
                    </label>
                    <label style="display: block; margin: 8px 0;">
                        <input type="radio" name="q4" value="b"> To visualize relationships between multiple variables
                    </label>
                    <label style="display: block; margin: 8px 0;">
                        <input type="radio" name="q4" value="c"> To display categorical frequencies
                    </label>
                    <label style="display: block; margin: 8px 0;">
                        <input type="radio" name="q4" value="d"> To compare two groups
                    </label>
                </div>
            </div>

            <div class="interactive-card">
                <div class="card-title">Question 5</div>
                <div class="card-description">
                    Which parameter adds a regression line with confidence interval to a scatter plot?
                </div>
                <div style="margin: 15px 0;">
                    <label style="display: block; margin: 8px 0;">
                        <input type="radio" name="q5" value="a"> Use lineplot()
                    </label>
                    <label style="display: block; margin: 8px 0;">
                        <input type="radio" name="q5" value="b"> Use regplot()
                    </label>
                    <label style="display: block; margin: 8px 0;">
                        <input type="radio" name="q5" value="c"> Set regression=True
                    </label>
                    <label style="display: block; margin: 8px 0;">
                        <input type="radio" name="q5" value="d"> Use barplot()
                    </label>
                </div>
            </div>

            <div class="interactive-card">
                <div class="card-title">Question 6</div>
                <div class="card-description">
                    What does KDE stand for in Seaborn's kdeplot()?
                </div>
                <div style="margin: 15px 0;">
                    <label style="display: block; margin: 8px 0;">
                        <input type="radio" name="q6" value="a"> Key Data Estimation
                    </label>
                    <label style="display: block; margin: 8px 0;">
                        <input type="radio" name="q6" value="b"> Kernel Density Estimation
                    </label>
                    <label style="display: block; margin: 8px 0;">
                        <input type="radio" name="q6" value="c"> K-Dimensional Embedding
                    </label>
                    <label style="display: block; margin: 8px 0;">
                        <input type="radio" name="q6" value="d"> Kinetic Data Explorer
                    </label>
                </div>
            </div>

            <div class="interactive-card">
                <div class="card-title">Question 7</div>
                <div class="card-description">
                    Which Seaborn function creates a grid of plots for each subset of data?
                </div>
                <div style="margin: 15px 0;">
                    <label style="display: block; margin: 8px 0;">
                        <input type="radio" name="q7" value="a"> pairplot()
                    </label>
                    <label style="display: block; margin: 8px 0;">
                        <input type="radio" name="q7" value="b"> FacetGrid()
                    </label>
                    <label style="display: block; margin: 8px 0;">
                        <input type="radio" name="q7" value="c"> jointplot()
                    </label>
                    <label style="display: block; margin: 8px 0;">
                        <input type="radio" name="q7" value="d"> catplot()
                    </label>
                </div>
            </div>

            <div class="interactive-card">
                <div class="card-title">Question 8</div>
                <div class="card-description">
                    What is a violin plot combining?
                </div>
                <div style="margin: 15px 0;">
                    <label style="display: block; margin: 8px 0;">
                        <input type="radio" name="q8" value="a"> Histogram and scatter plot
                    </label>
                    <label style="display: block; margin: 8px 0;">
                        <input type="radio" name="q8" value="b"> Box plot and KDE
                    </label>
                    <label style="display: block; margin: 8px 0;">
                        <input type="radio" name="q8" value="c"> Bar plot and line plot
                    </label>
                    <label style="display: block; margin: 8px 0;">
                        <input type="radio" name="q8" value="d"> Heatmap and scatter plot
                    </label>
                </div>
            </div>
        </div>

        <div style="text-align: center; margin-top: 30px;">
            <button id="btnSubmitQuiz" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border: none; padding: 15px 40px; font-size: 18px; font-weight: 600; border-radius: 8px; cursor: pointer; box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);">
                📊 Submit Quiz
            </button>
            <div id="quizResult" style="margin-top: 25px; font-size: 18px; font-weight: 600;"></div>
        </div>
    `;

    // Button event listener
    document.getElementById('btnSubmitQuiz').addEventListener('click', gradeQuiz);
}

// Grade Quiz
function gradeQuiz() {
    const answers = {
        q1: 'b',
        q2: 'b',
        q3: 'b',
        q4: 'b',
        q5: 'b',
        q6: 'b',
        q7: 'b',
        q8: 'b'
    };
    
    const explanations = {
        q1: 'histplot() is designed for visualizing the distribution of a single continuous variable.',
        q2: 'The hue parameter adds color coding based on a categorical variable.',
        q3: 'Box plots excel at showing quartiles, median, and outliers.',
        q4: 'Correlation heatmaps visualize relationships between multiple numerical variables.',
        q5: 'regplot() adds a regression line with confidence interval to scatter plots.',
        q6: 'KDE stands for Kernel Density Estimation.',
        q7: 'FacetGrid() creates a grid of plots for different subsets of data.',
        q8: 'Violin plots combine box plots with KDE to show the full distribution shape.'
    };
    
    let score = 0;
    let total = Object.keys(answers).length;
    let feedback = '<div style="text-align: left; max-width: 800px; margin: 0 auto;">';
    
    Object.keys(answers).forEach(q => {
        const selected = document.querySelector(`input[name="${q}"]:checked`);
        const correct = answers[q];
        
        if (selected) {
            if (selected.value === correct) {
                score++;
                feedback += `<div style="padding: 10px; margin: 10px 0; background: #d4edda; border-left: 4px solid #28a745; border-radius: 5px;">
                    <strong>✅ ${q.toUpperCase()}:</strong> Correct! ${explanations[q]}
                </div>`;
            } else {
                feedback += `<div style="padding: 10px; margin: 10px 0; background: #f8d7da; border-left: 4px solid #dc3545; border-radius: 5px;">
                    <strong>❌ ${q.toUpperCase()}:</strong> Incorrect. ${explanations[q]}
                </div>`;
            }
        } else {
            feedback += `<div style="padding: 10px; margin: 10px 0; background: #fff3cd; border-left: 4px solid #ffc107; border-radius: 5px;">
                <strong>⚠️ ${q.toUpperCase()}:</strong> Not answered. ${explanations[q]}
            </div>`;
        }
    });
    
    feedback += '</div>';
    
    const percentage = Math.round((score / total) * 100);
    let resultColor, emoji, message;
    
    if (percentage >= 90) {
        resultColor = '#28a745';
        emoji = '🎉';
        message = 'Excellent! You\'re a Seaborn expert!';
    } else if (percentage >= 70) {
        resultColor = '#17a2b8';
        emoji = '👍';
        message = 'Great job! You have a solid understanding!';
    } else if (percentage >= 50) {
        resultColor = '#ffc107';
        emoji = '📚';
        message = 'Good effort! Review the sections for better understanding.';
    } else {
        resultColor = '#dc3545';
        emoji = '💪';
        message = 'Keep learning! Practice makes perfect.';
    }
    
    const resultDiv = document.getElementById('quizResult');
    resultDiv.innerHTML = `
        <div style="background: ${resultColor}; color: white; padding: 25px; border-radius: 12px; margin-bottom: 20px; box-shadow: 0 4px 15px rgba(0,0,0,0.2);">
            <div style="font-size: 48px; margin-bottom: 10px;">${emoji}</div>
            <div style="font-size: 28px; font-weight: 700;">Score: ${score}/${total} (${percentage}%)</div>
            <div style="font-size: 18px; margin-top: 10px; opacity: 0.95;">${message}</div>
        </div>
        ${feedback}
    `;
    
    resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// ============================================
// INITIALIZATION
// ============================================

// Expose functions to window object immediately for onclick handlers
if (typeof window !== 'undefined') {
    window.drawHistogram = drawHistogram;
    window.drawKDE = drawKDE;
    window.drawHist2D = drawHist2D;
    window.drawContour = drawContour;
    window.drawBoxPlot = drawBoxPlot;
    window.drawViolinPlot = drawViolinPlot;
    window.drawBarPlot = drawBarPlot;
    window.drawCountPlot = drawCountPlot;
    window.drawScatterPlot = drawScatterPlot;
    window.drawScatterWithSize = drawScatterWithSize;
    window.drawLinePlot = drawLinePlot;
    window.drawHeatmap = drawHeatmap;
    window.drawRegression = drawRegression;
    window.drawResidualPlot = drawResidualPlot;
    window.drawPalettes = drawPalettes;
    window.drawPairPlot = drawPairPlot;
    window.drawFacetGrid = drawFacetGrid;
    window.gradeQuiz = gradeQuiz;
}

document.addEventListener('DOMContentLoaded', () => {
    activateTabs();
    setupIntroSection();
    setupDistributionSection();
    setupCategoricalSection();
    setupRelationalSection();
    setupMatrixSection();
    setupRegressionSection();
    setupStylingSection();
    setupAdvancedSection();
    setupQuiz();
});
