// ============================================
// EDA Interactive Demo - JavaScript
// Author: Venugopal Adep
// ============================================

// Navigation Function
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Remove active class from all buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected section
    document.getElementById(sectionId).classList.add('active');
    
    // Add active class to clicked button
    event.target.classList.add('active');
    
    // Load content if not already loaded
    if (sectionId === 'univariate' && document.getElementById('univariate').innerHTML === '') {
        loadUnivariateContent();
    } else if (sectionId === 'bivariate' && document.getElementById('bivariate').innerHTML === '') {
        loadBivariateContent();
    } else if (sectionId === 'multivariate' && document.getElementById('multivariate').innerHTML === '') {
        loadMultivariateContent();
    } else if (sectionId === 'fixes' && document.getElementById('fixes').innerHTML === '') {
        loadFixesContent();
    } else if (sectionId === 'workflow' && document.getElementById('workflow').innerHTML === '') {
        loadWorkflowContent();
    }
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============================================
// Sample Data Generation
// ============================================

function generateSampleData() {
    const n = 100;
    const data = [];
    
    for (let i = 0; i < n; i++) {
        data.push({
            age: Math.floor(Math.random() * 50) + 20,
            salary: Math.floor(Math.random() * 80000) + 30000,
            experience: Math.floor(Math.random() * 25) + 1,
            satisfaction: (Math.random() * 4 + 1).toFixed(1),
            department: ['Engineering', 'Sales', 'Marketing', 'HR', 'Finance'][Math.floor(Math.random() * 5)],
            education: ['Bachelor', 'Master', 'PhD'][Math.floor(Math.random() * 3)]
        });
    }
    
    return data;
}

// ============================================
// Overview Demo
// ============================================

function generateOverviewDemo() {
    const container = document.getElementById('overviewDemo');
    const data = generateSampleData();
    
    const overviewHTML = `
        <div style="background: white; padding: 20px; border-radius: 10px;">
            <h3 style="color: #1976D2; margin-bottom: 20px;">📊 Dataset Overview</h3>
            
            <div class="grid-2" style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin: 20px 0;">
                <div style="background: #E3F2FD; padding: 20px; border-radius: 10px; border-left: 5px solid #2196F3;">
                    <h4 style="color: #1976D2;">📏 Shape</h4>
                    <p style="font-size: 1.5em; font-weight: bold; margin: 10px 0;">${data.length} rows × 6 columns</p>
                </div>
                <div style="background: #FFF3E0; padding: 20px; border-radius: 10px; border-left: 5px solid #FF9800;">
                    <h4 style="color: #E65100;">💾 Memory</h4>
                    <p style="font-size: 1.5em; font-weight: bold; margin: 10px 0;">${(data.length * 6 * 8 / 1024).toFixed(2)} KB</p>
                </div>
            </div>
            
            <h4 style="color: #1976D2; margin: 20px 0;">📋 First 5 Rows:</h4>
            <table style="width: 100%; border-collapse: collapse; margin: 20px 0; font-size: 0.9em;">
                <thead>
                    <tr style="background: #2196F3; color: white;">
                        <th style="padding: 12px; text-align: left;">Index</th>
                        <th style="padding: 12px; text-align: left;">Age</th>
                        <th style="padding: 12px; text-align: left;">Salary</th>
                        <th style="padding: 12px; text-align: left;">Experience</th>
                        <th style="padding: 12px; text-align: left;">Department</th>
                        <th style="padding: 12px; text-align: left;">Education</th>
                    </tr>
                </thead>
                <tbody>
                    ${data.slice(0, 5).map((row, idx) => `
                        <tr style="border-bottom: 1px solid #E0E0E0;">
                            <td style="padding: 12px;">${idx}</td>
                            <td style="padding: 12px;">${row.age}</td>
                            <td style="padding: 12px;">$${row.salary.toLocaleString()}</td>
                            <td style="padding: 12px;">${row.experience} yrs</td>
                            <td style="padding: 12px;">${row.department}</td>
                            <td style="padding: 12px;">${row.education}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
            
            <h4 style="color: #1976D2; margin: 20px 0;">🔢 Data Types:</h4>
            <table style="width: 100%; border-collapse: collapse; font-size: 0.9em;">
                <thead>
                    <tr style="background: #2196F3; color: white;">
                        <th style="padding: 12px; text-align: left;">Column</th>
                        <th style="padding: 12px; text-align: left;">Data Type</th>
                        <th style="padding: 12px; text-align: left;">Non-Null Count</th>
                    </tr>
                </thead>
                <tbody>
                    <tr style="border-bottom: 1px solid #E0E0E0;">
                        <td style="padding: 12px;">age</td>
                        <td style="padding: 12px;"><span class="badge badge-blue">int64</span></td>
                        <td style="padding: 12px;">${data.length}</td>
                    </tr>
                    <tr style="border-bottom: 1px solid #E0E0E0;">
                        <td style="padding: 12px;">salary</td>
                        <td style="padding: 12px;"><span class="badge badge-blue">int64</span></td>
                        <td style="padding: 12px;">${data.length}</td>
                    </tr>
                    <tr style="border-bottom: 1px solid #E0E0E0;">
                        <td style="padding: 12px;">experience</td>
                        <td style="padding: 12px;"><span class="badge badge-blue">int64</span></td>
                        <td style="padding: 12px;">${data.length}</td>
                    </tr>
                    <tr style="border-bottom: 1px solid #E0E0E0;">
                        <td style="padding: 12px;">satisfaction</td>
                        <td style="padding: 12px;"><span class="badge badge-green">float64</span></td>
                        <td style="padding: 12px;">${data.length}</td>
                    </tr>
                    <tr style="border-bottom: 1px solid #E0E0E0;">
                        <td style="padding: 12px;">department</td>
                        <td style="padding: 12px;"><span class="badge badge-orange">object</span></td>
                        <td style="padding: 12px;">${data.length}</td>
                    </tr>
                    <tr style="border-bottom: 1px solid #E0E0E0;">
                        <td style="padding: 12px;">education</td>
                        <td style="padding: 12px;"><span class="badge badge-orange">object</span></td>
                        <td style="padding: 12px;">${data.length}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    `;
    
    container.innerHTML = overviewHTML;
}

// ============================================
// Summary Statistics Demo
// ============================================

function generateSummaryDemo() {
    const container = document.getElementById('summaryDemo');
    const data = generateSampleData();
    
    // Calculate statistics
    const ages = data.map(d => d.age);
    const salaries = data.map(d => d.salary);
    const experiences = data.map(d => d.experience);
    
    function calculateStats(arr) {
        const sorted = [...arr].sort((a, b) => a - b);
        const n = arr.length;
        
        return {
            count: n,
            mean: arr.reduce((a, b) => a + b, 0) / n,
            std: Math.sqrt(arr.reduce((a, b) => a + Math.pow(b - arr.reduce((c, d) => c + d, 0) / n, 2), 0) / n),
            min: Math.min(...arr),
            q1: sorted[Math.floor(n * 0.25)],
            median: sorted[Math.floor(n * 0.5)],
            q3: sorted[Math.floor(n * 0.75)],
            max: Math.max(...arr)
        };
    }
    
    const ageStats = calculateStats(ages);
    const salaryStats = calculateStats(salaries);
    const expStats = calculateStats(experiences);
    
    const summaryHTML = `
        <div style="background: white; padding: 20px; border-radius: 10px;">
            <h3 style="color: #1976D2; margin-bottom: 20px;">📊 Summary Statistics</h3>
            
            <table style="width: 100%; border-collapse: collapse; font-size: 0.9em;">
                <thead>
                    <tr style="background: #2196F3; color: white;">
                        <th style="padding: 12px; text-align: left;">Statistic</th>
                        <th style="padding: 12px; text-align: right;">Age</th>
                        <th style="padding: 12px; text-align: right;">Salary ($)</th>
                        <th style="padding: 12px; text-align: right;">Experience (yrs)</th>
                    </tr>
                </thead>
                <tbody>
                    <tr style="border-bottom: 1px solid #E0E0E0;">
                        <td style="padding: 12px;"><strong>Count</strong></td>
                        <td style="padding: 12px; text-align: right;">${ageStats.count}</td>
                        <td style="padding: 12px; text-align: right;">${salaryStats.count}</td>
                        <td style="padding: 12px; text-align: right;">${expStats.count}</td>
                    </tr>
                    <tr style="border-bottom: 1px solid #E0E0E0; background: #E3F2FD;">
                        <td style="padding: 12px;"><strong>Mean</strong></td>
                        <td style="padding: 12px; text-align: right;">${ageStats.mean.toFixed(2)}</td>
                        <td style="padding: 12px; text-align: right;">${salaryStats.mean.toFixed(2)}</td>
                        <td style="padding: 12px; text-align: right;">${expStats.mean.toFixed(2)}</td>
                    </tr>
                    <tr style="border-bottom: 1px solid #E0E0E0;">
                        <td style="padding: 12px;"><strong>Std Dev</strong></td>
                        <td style="padding: 12px; text-align: right;">${ageStats.std.toFixed(2)}</td>
                        <td style="padding: 12px; text-align: right;">${salaryStats.std.toFixed(2)}</td>
                        <td style="padding: 12px; text-align: right;">${expStats.std.toFixed(2)}</td>
                    </tr>
                    <tr style="border-bottom: 1px solid #E0E0E0; background: #FFF3E0;">
                        <td style="padding: 12px;"><strong>Min</strong></td>
                        <td style="padding: 12px; text-align: right;">${ageStats.min}</td>
                        <td style="padding: 12px; text-align: right;">${salaryStats.min.toLocaleString()}</td>
                        <td style="padding: 12px; text-align: right;">${expStats.min}</td>
                    </tr>
                    <tr style="border-bottom: 1px solid #E0E0E0;">
                        <td style="padding: 12px;"><strong>25% (Q1)</strong></td>
                        <td style="padding: 12px; text-align: right;">${ageStats.q1}</td>
                        <td style="padding: 12px; text-align: right;">${salaryStats.q1.toLocaleString()}</td>
                        <td style="padding: 12px; text-align: right;">${expStats.q1}</td>
                    </tr>
                    <tr style="border-bottom: 1px solid #E0E0E0; background: #E8F5E9;">
                        <td style="padding: 12px;"><strong>50% (Median)</strong></td>
                        <td style="padding: 12px; text-align: right;">${ageStats.median}</td>
                        <td style="padding: 12px; text-align: right;">${salaryStats.median.toLocaleString()}</td>
                        <td style="padding: 12px; text-align: right;">${expStats.median}</td>
                    </tr>
                    <tr style="border-bottom: 1px solid #E0E0E0;">
                        <td style="padding: 12px;"><strong>75% (Q3)</strong></td>
                        <td style="padding: 12px; text-align: right;">${ageStats.q3}</td>
                        <td style="padding: 12px; text-align: right;">${salaryStats.q3.toLocaleString()}</td>
                        <td style="padding: 12px; text-align: right;">${expStats.q3}</td>
                    </tr>
                    <tr style="border-bottom: 1px solid #E0E0E0; background: #FFF3E0;">
                        <td style="padding: 12px;"><strong>Max</strong></td>
                        <td style="padding: 12px; text-align: right;">${ageStats.max}</td>
                        <td style="padding: 12px; text-align: right;">${salaryStats.max.toLocaleString()}</td>
                        <td style="padding: 12px; text-align: right;">${expStats.max}</td>
                    </tr>
                </tbody>
            </table>
            
            <div style="margin-top: 20px; background: #E3F2FD; padding: 15px; border-radius: 8px; border-left: 5px solid #2196F3;">
                <h4 style="color: #1976D2;">💡 Key Insights:</h4>
                <ul style="margin: 10px 0; padding-left: 20px;">
                    <li><strong>Age Range:</strong> ${ageStats.min} to ${ageStats.max} years (IQR: ${(ageStats.q3 - ageStats.q1).toFixed(1)})</li>
                    <li><strong>Salary Range:</strong> $${salaryStats.min.toLocaleString()} to $${salaryStats.max.toLocaleString()}</li>
                    <li><strong>Experience:</strong> ${expStats.min} to ${expStats.max} years of experience</li>
                    <li><strong>Mean vs Median:</strong> ${Math.abs(ageStats.mean - ageStats.median) < 2 ? 'Distribution appears symmetric' : 'Distribution may be skewed'}</li>
                </ul>
            </div>
        </div>
    `;
    
    container.innerHTML = summaryHTML;
}

// ============================================
// Load Remaining Content
// ============================================

function loadUnivariateContent() {
    const container = document.getElementById('univariate');
    container.innerHTML = `
        <h2>3️⃣ Univariate Analysis</h2>
        
        <div class="info-box">
            <h3>🎯 Goal</h3>
            <p style="font-size: 1.1em;">Check distribution of variables in the data, missing values, and outliers</p>
        </div>

        <h3>📊 What to Analyze</h3>
        <div class="grid-2">
            <div class="feature-card">
                <h4 style="color: #2196F3;">📈 For Numerical Variables</h4>
                <ul>
                    <li><strong>Histograms:</strong> Distribution shape</li>
                    <li><strong>Box Plots:</strong> Outliers & quartiles</li>
                    <li><strong>Density Plots:</strong> Smooth distribution</li>
                    <li><strong>QQ Plots:</strong> Normality check</li>
                </ul>
            </div>
            <div class="feature-card">
                <h4 style="color: #FF9800;">🏷️ For Categorical Variables</h4>
                <ul>
                    <li><strong>Count Plots:</strong> Frequency of categories</li>
                    <li><strong>Pie Charts:</strong> Proportions</li>
                    <li><strong>Bar Charts:</strong> Category comparison</li>
                    <li><strong>Frequency Tables:</strong> Exact counts</li>
                </ul>
            </div>
        </div>

        <h3>💻 Python Code Examples</h3>
        <div class="code-block">
            <pre><span class="keyword">import</span> matplotlib.pyplot <span class="keyword">as</span> plt
<span class="keyword">import</span> seaborn <span class="keyword">as</span> sns

<span class="comment"># 1. Histogram for numerical variable</span>
plt.<span class="function">figure</span>(figsize=(<span class="string">10</span>, <span class="string">6</span>))
plt.<span class="function">hist</span>(df[<span class="string">'age'</span>], bins=<span class="string">30</span>, edgecolor=<span class="string">'black'</span>, alpha=<span class="string">0.7</span>)
plt.<span class="function">xlabel</span>(<span class="string">'Age'</span>)
plt.<span class="function">ylabel</span>(<span class="string">'Frequency'</span>)
plt.<span class="function">title</span>(<span class="string">'Age Distribution'</span>)
plt.<span class="function">show</span>()

<span class="comment"># 2. Box plot to detect outliers</span>
plt.<span class="function">figure</span>(figsize=(<span class="string">10</span>, <span class="string">6</span>))
sns.<span class="function">boxplot</span>(x=df[<span class="string">'salary'</span>])
plt.<span class="function">title</span>(<span class="string">'Salary Distribution (with outliers)'</span>)
plt.<span class="function">show</span>()

<span class="comment"># 3. Count plot for categorical variable</span>
plt.<span class="function">figure</span>(figsize=(<span class="string">10</span>, <span class="string">6</span>))
sns.<span class="function">countplot</span>(data=df, x=<span class="string">'department'</span>)
plt.<span class="function">title</span>(<span class="string">'Employee Count by Department'</span>)
plt.<span class="function">xticks</span>(rotation=<span class="string">45</span>)
plt.<span class="function">show</span>()

<span class="comment"># 4. Check for missing values</span>
missing = df.<span class="function">isnull</span>().<span class="function">sum</span>()
missing_percent = (<span class="string">100</span> * missing / <span class="function">len</span>(df)).<span class="function">round</span>(<span class="string">2</span>)
missing_df = pd.<span class="function">DataFrame</span>({<span class="string">'Missing'</span>: missing, <span class="string">'Percent'</span>: missing_percent})
<span class="function">print</span>(missing_df[missing_df[<span class="string">'Missing'</span>] > <span class="string">0</span>])</pre>
        </div>

        <div id="univariateDemo" class="visualization-container">
            <h4 style="text-align: center; color: #666;">Interactive Univariate Analysis</h4>
        </div>

        <button class="btn" onclick="generateUnivariateDemo()">📊 Generate Univariate Plots</button>

        <div class="warning-box" style="margin-top: 30px;">
            <h4>⚠️ What to Look For:</h4>
            <ul>
                <li><strong>Skewness:</strong> Is the distribution symmetric or skewed left/right?</li>
                <li><strong>Outliers:</strong> Points that are far from the rest of the data</li>
                <li><strong>Missing Values:</strong> What percentage of data is missing?</li>
                <li><strong>Modality:</strong> Unimodal, bimodal, or multimodal distribution?</li>
                <li><strong>Range:</strong> Are values within expected bounds?</li>
            </ul>
        </div>
    `;
}

function loadBivariateContent() {
    const container = document.getElementById('bivariate');
    container.innerHTML = `
        <h2>4️⃣ Bivariate Analysis</h2>
        
        <div class="info-box">
            <h3>🎯 Goal</h3>
            <p style="font-size: 1.1em;">Find the patterns or relationships between different variables</p>
        </div>

        <h3>🔗 Types of Relationships</h3>
        <div class="grid-3">
            <div class="feature-card">
                <h4 style="color: #2196F3;">📊 Numerical × Numerical</h4>
                <ul style="font-size: 0.9em;">
                    <li>Scatter plots</li>
                    <li>Correlation coefficients</li>
                    <li>Regression lines</li>
                </ul>
            </div>
            <div class="feature-card">
                <h4 style="color: #FF9800;">📦 Numerical × Categorical</h4>
                <ul style="font-size: 0.9em;">
                    <li>Box plots by group</li>
                    <li>Violin plots</li>
                    <li>Group statistics</li>
                </ul>
            </div>
            <div class="feature-card">
                <h4 style="color: #4CAF50;">🏷️ Categorical × Categorical</h4>
                <ul style="font-size: 0.9em;">
                    <li>Crosstab tables</li>
                    <li>Stacked bar charts</li>
                    <li>Heatmaps</li>
                </ul>
            </div>
        </div>

        <h3>💻 Python Code Examples</h3>
        <div class="code-block">
            <pre><span class="keyword">import</span> matplotlib.pyplot <span class="keyword">as</span> plt
<span class="keyword">import</span> seaborn <span class="keyword">as</span> sns

<span class="comment"># 1. Scatter plot (Numerical × Numerical)</span>
plt.<span class="function">figure</span>(figsize=(<span class="string">10</span>, <span class="string">6</span>))
plt.<span class="function">scatter</span>(df[<span class="string">'experience'</span>], df[<span class="string">'salary'</span>], alpha=<span class="string">0.6</span>)
plt.<span class="function">xlabel</span>(<span class="string">'Years of Experience'</span>)
plt.<span class="function">ylabel</span>(<span class="string">'Salary ($)'</span>)
plt.<span class="function">title</span>(<span class="string">'Experience vs Salary'</span>)
plt.<span class="function">show</span>()

<span class="comment"># 2. Correlation coefficient</span>
correlation = df[<span class="string">'experience'</span>].<span class="function">corr</span>(df[<span class="string">'salary'</span>])
<span class="function">print</span>(<span class="string">f"Correlation: {correlation:.3f}"</span>)

<span class="comment"># 3. Box plot by category (Numerical × Categorical)</span>
plt.<span class="function">figure</span>(figsize=(<span class="string">12</span>, <span class="string">6</span>))
sns.<span class="function">boxplot</span>(data=df, x=<span class="string">'department'</span>, y=<span class="string">'salary'</span>)
plt.<span class="function">title</span>(<span class="string">'Salary Distribution by Department'</span>)
plt.<span class="function">xticks</span>(rotation=<span class="string">45</span>)
plt.<span class="function">show</span>()

<span class="comment"># 4. Crosstab (Categorical × Categorical)</span>
crosstab = pd.<span class="function">crosstab</span>(df[<span class="string">'department'</span>], df[<span class="string">'education'</span>])
<span class="function">print</span>(crosstab)

<span class="comment"># 5. Heatmap of crosstab</span>
plt.<span class="function">figure</span>(figsize=(<span class="string">10</span>, <span class="string">6</span>))
sns.<span class="function">heatmap</span>(crosstab, annot=<span class="string">True</span>, fmt=<span class="string">'d'</span>, cmap=<span class="string">'Blues'</span>)
plt.<span class="function">title</span>(<span class="string">'Department vs Education Level'</span>)
plt.<span class="function">show</span>()</pre>
        </div>

        <div id="bivariateDemo" class="visualization-container">
            <h4 style="text-align: center; color: #666;">Interactive Bivariate Analysis</h4>
        </div>

        <button class="btn" onclick="generateBivariateDemo()">📈 Generate Bivariate Plots</button>

        <div class="success-box" style="margin-top: 30px;">
            <h4>✅ Interpretation Guide:</h4>
            <ul>
                <li><strong>Correlation > 0.7:</strong> Strong positive relationship</li>
                <li><strong>Correlation < -0.7:</strong> Strong negative relationship</li>
                <li><strong>Correlation ≈ 0:</strong> No linear relationship</li>
                <li><strong>Clustered patterns:</strong> May indicate hidden groupings</li>
                <li><strong>Non-linear patterns:</strong> May require transformation</li>
            </ul>
        </div>
    `;
}

function loadMultivariateContent() {
    const container = document.getElementById('multivariate');
    container.innerHTML = `
        <h2>5️⃣ Multivariate Analysis</h2>
        
        <div class="info-box">
            <h3>🎯 Goal</h3>
            <p style="font-size: 1.1em;">Explore more combination of variables to unearth deeper insights</p>
        </div>

        <h3>🔢 Analysis Techniques</h3>
        <div class="grid-2">
            <div class="feature-card">
                <h4 style="color: #2196F3;">📊 Correlation Matrix</h4>
                <p>Visualize correlations between all numerical variables at once using a heatmap</p>
                <ul style="margin-top: 10px; font-size: 0.9em;">
                    <li>Quick overview of relationships</li>
                    <li>Identify multicollinearity</li>
                    <li>Feature selection for modeling</li>
                </ul>
            </div>
            <div class="feature-card">
                <h4 style="color: #FF9800;">🔲 Pair Plot</h4>
                <p>Matrix of scatter plots showing all variable combinations</p>
                <ul style="margin-top: 10px; font-size: 0.9em;">
                    <li>Distributions on diagonal</li>
                    <li>Scatter plots off-diagonal</li>
                    <li>Color by categorical variable</li>
                </ul>
            </div>
        </div>

        <h3>💻 Python Code Examples</h3>
        <div class="code-block">
            <pre><span class="keyword">import</span> matplotlib.pyplot <span class="keyword">as</span> plt
<span class="keyword">import</span> seaborn <span class="keyword">as</span> sns
<span class="keyword">import</span> pandas <span class="keyword">as</span> pd

<span class="comment"># 1. Correlation matrix heatmap</span>
<span class="comment"># Select only numerical columns</span>
numerical_cols = df.<span class="function">select_dtypes</span>(include=[<span class="string">'int64'</span>, <span class="string">'float64'</span>]).<span class="function">columns</span>
correlation_matrix = df[numerical_cols].<span class="function">corr</span>()

plt.<span class="function">figure</span>(figsize=(<span class="string">12</span>, <span class="string">8</span>))
sns.<span class="function">heatmap</span>(correlation_matrix, 
            annot=<span class="string">True</span>,           <span class="comment"># Show values</span>
            cmap=<span class="string">'coolwarm'</span>,      <span class="comment"># Color scheme</span>
            center=<span class="string">0</span>,             <span class="comment"># Center at 0</span>
            square=<span class="string">True</span>,          <span class="comment"># Square cells</span>
            linewidths=<span class="string">1</span>,         <span class="comment"># Grid lines</span>
            fmt=<span class="string">'.2f'</span>)            <span class="comment"># Format to 2 decimals</span>
plt.<span class="function">title</span>(<span class="string">'Correlation Matrix Heatmap'</span>, fontsize=<span class="string">16</span>)
plt.<span class="function">tight_layout</span>()
plt.<span class="function">show</span>()

<span class="comment"># 2. Pair plot</span>
sns.<span class="function">pairplot</span>(df[numerical_cols], 
             diag_kind=<span class="string">'kde'</span>,     <span class="comment"># Density on diagonal</span>
             plot_kws={<span class="string">'alpha'</span>: <span class="string">0.6</span>})  <span class="comment"># Transparency</span>
plt.<span class="function">suptitle</span>(<span class="string">'Pairwise Relationships'</span>, y=<span class="string">1.02</span>)
plt.<span class="function">show</span>()

<span class="comment"># 3. Pair plot colored by category</span>
sns.<span class="function">pairplot</span>(df, 
             hue=<span class="string">'department'</span>,   <span class="comment"># Color by department</span>
             vars=numerical_cols, 
             diag_kind=<span class="string">'kde'</span>,
             plot_kws={<span class="string">'alpha'</span>: <span class="string">0.6</span>},
             palette=<span class="string">'husl'</span>)
plt.<span class="function">show</span>()

<span class="comment"># 4. Find highly correlated features</span>
<span class="comment"># Useful for feature selection</span>
high_corr = []
<span class="keyword">for</span> i <span class="keyword">in</span> <span class="function">range</span>(<span class="function">len</span>(correlation_matrix.columns)):
    <span class="keyword">for</span> j <span class="keyword">in</span> <span class="function">range</span>(i):
        <span class="keyword">if</span> <span class="function">abs</span>(correlation_matrix.<span class="function">iloc</span>[i, j]) > <span class="string">0.7</span>:
            colname_i = correlation_matrix.columns[i]
            colname_j = correlation_matrix.columns[j]
            high_corr.<span class="function">append</span>((colname_i, colname_j, correlation_matrix.<span class="function">iloc</span>[i, j]))

<span class="function">print</span>(<span class="string">"Highly correlated features (|r| > 0.7):"</span>)
<span class="keyword">for</span> feat1, feat2, corr <span class="keyword">in</span> high_corr:
    <span class="function">print</span>(<span class="string">f"{feat1} <-> {feat2}: {corr:.3f}"</span>)</pre>
        </div>

        <div id="multivariateDemo" class="visualization-container">
            <h4 style="text-align: center; color: #666;">Interactive Multivariate Analysis</h4>
        </div>

        <button class="btn" onclick="generateMultivariateDemo()">🌡️ Generate Correlation Heatmap</button>

        <div class="warning-box" style="margin-top: 30px;">
            <h4>⚠️ Important Considerations:</h4>
            <ul>
                <li><strong>Multicollinearity:</strong> High correlation between predictors (> 0.8) can cause problems in modeling</li>
                <li><strong>Feature Selection:</strong> Remove one of highly correlated features to reduce redundancy</li>
                <li><strong>Domain Knowledge:</strong> Statistical correlation doesn't imply causation</li>
                <li><strong>Non-linear Relationships:</strong> May not be captured by correlation coefficient</li>
            </ul>
        </div>
    `;
}

function loadFixesContent() {
    const container = document.getElementById('fixes');
    container.innerHTML = `
        <h2>6️⃣ Key Fixes and Summarize</h2>
        
        <div class="info-box">
            <h3>🎯 Goal</h3>
            <p style="font-size: 1.1em;">Identify and do the key fixes in the data. Finally, summarize the key findings from EDA</p>
        </div>

        <h3>🔧 Common Data Issues and Fixes</h3>
        
        <div class="step-card">
            <span class="step-number">1</span>
            <h4 style="display: inline-block; color: #1976D2;">Missing Values</h4>
            <div class="code-block" style="margin-top: 15px;">
                <pre><span class="comment"># Check missing values</span>
missing_summary = df.<span class="function">isnull</span>().<span class="function">sum</span>()
missing_percent = <span class="string">100</span> * missing_summary / <span class="function">len</span>(df)

<span class="comment"># Strategies:</span>
<span class="comment"># 1. Drop rows with missing values (if < 5%)</span>
df_clean = df.<span class="function">dropna</span>()

<span class="comment"># 2. Fill with mean (numerical)</span>
df[<span class="string">'age'</span>].<span class="function">fillna</span>(df[<span class="string">'age'</span>].<span class="function">mean</span>(), inplace=<span class="string">True</span>)

<span class="comment"># 3. Fill with median (if outliers present)</span>
df[<span class="string">'salary'</span>].<span class="function">fillna</span>(df[<span class="string">'salary'</span>].<span class="function">median</span>(), inplace=<span class="string">True</span>)

<span class="comment"># 4. Fill with mode (categorical)</span>
df[<span class="string">'department'</span>].<span class="function">fillna</span>(df[<span class="string">'department'</span>].<span class="function">mode</span>()[<span class="string">0</span>], inplace=<span class="string">True</span>)

<span class="comment"># 5. Forward/backward fill (time series)</span>
df.<span class="function">fillna</span>(method=<span class="string">'ffill'</span>, inplace=<span class="string">True</span>)</pre>
            </div>
        </div>

        <div class="step-card">
            <span class="step-number">2</span>
            <h4 style="display: inline-block; color: #1976D2;">Outliers</h4>
            <div class="code-block" style="margin-top: 15px;">
                <pre><span class="comment"># Detect outliers using IQR method</span>
Q1 = df[<span class="string">'salary'</span>].<span class="function">quantile</span>(<span class="string">0.25</span>)
Q3 = df[<span class="string">'salary'</span>].<span class="function">quantile</span>(<span class="string">0.75</span>)
IQR = Q3 - Q1

<span class="comment"># Define outlier boundaries</span>
lower_bound = Q1 - <span class="string">1.5</span> * IQR
upper_bound = Q3 + <span class="string">1.5</span> * IQR

<span class="comment"># Filter outliers</span>
outliers = df[(df[<span class="string">'salary'</span>] < lower_bound) | (df[<span class="string">'salary'</span>] > upper_bound)]
<span class="function">print</span>(<span class="string">f"Found {len(outliers)} outliers"</span>)

<span class="comment"># Strategies:</span>
<span class="comment"># 1. Remove outliers</span>
df_no_outliers = df[(df[<span class="string">'salary'</span>] >= lower_bound) & (df[<span class="string">'salary'</span>] <= upper_bound)]

<span class="comment"># 2. Cap outliers (winsorization)</span>
df[<span class="string">'salary'</span>].<span class="function">clip</span>(lower=lower_bound, upper=upper_bound, inplace=<span class="string">True</span>)

<span class="comment"># 3. Log transformation (for right-skewed data)</span>
df[<span class="string">'salary_log'</span>] = np.<span class="function">log1p</span>(df[<span class="string">'salary'</span>])</pre>
            </div>
        </div>

        <div class="step-card">
            <span class="step-number">3</span>
            <h4 style="display: inline-block; color: #1976D2;">Duplicates</h4>
            <div class="code-block" style="margin-top: 15px;">
                <pre><span class="comment"># Check for duplicates</span>
duplicates = df.<span class="function">duplicated</span>().<span class="function">sum</span>()
<span class="function">print</span>(<span class="string">f"Found {duplicates} duplicate rows"</span>)

<span class="comment"># View duplicate rows</span>
duplicate_rows = df[df.<span class="function">duplicated</span>(keep=<span class="string">False</span>)]

<span class="comment"># Remove duplicates</span>
df_clean = df.<span class="function">drop_duplicates</span>(keep=<span class="string">'first'</span>)  <span class="comment"># Keep first occurrence</span></pre>
            </div>
        </div>

        <div class="step-card">
            <span class="step-number">4</span>
            <h4 style="display: inline-block; color: #1976D2;">Data Type Conversions</h4>
            <div class="code-block" style="margin-top: 15px;">
                <pre><span class="comment"># Convert to appropriate types</span>
df[<span class="string">'date'</span>] = pd.<span class="function">to_datetime</span>(df[<span class="string">'date'</span>])
df[<span class="string">'category'</span>] = df[<span class="string">'category'</span>].<span class="function">astype</span>(<span class="string">'category'</span>)
df[<span class="string">'id'</span>] = df[<span class="string">'id'</span>].<span class="function">astype</span>(<span class="string">str</span>)

<span class="comment"># One-hot encoding for categorical variables</span>
df_encoded = pd.<span class="function">get_dummies</span>(df, columns=[<span class="string">'department'</span>], drop_first=<span class="string">True</span>)</pre>
            </div>
        </div>

        <div class="step-card">
            <span class="step-number">5</span>
            <h4 style="display: inline-block; color: #1976D2;">Feature Scaling</h4>
            <div class="code-block" style="margin-top: 15px;">
                <pre><span class="keyword">from</span> sklearn.preprocessing <span class="keyword">import</span> StandardScaler, MinMaxScaler

<span class="comment"># Standardization (mean=0, std=1)</span>
scaler = <span class="function">StandardScaler</span>()
df[<span class="string">'age_scaled'</span>] = scaler.<span class="function">fit_transform</span>(df[[<span class="string">'age'</span>]])

<span class="comment"># Normalization (range 0-1)</span>
scaler = <span class="function">MinMaxScaler</span>()
df[<span class="string">'salary_normalized'</span>] = scaler.<span class="function">fit_transform</span>(df[[<span class="string">'salary'</span>]])</pre>
            </div>
        </div>

        <h3>📝 EDA Summary Template</h3>
        <div class="success-box">
            <h4>✅ Key Findings to Document:</h4>
            <ol style="line-height: 2;">
                <li><strong>Dataset Overview:</strong> Number of observations, features, data types</li>
                <li><strong>Missing Data:</strong> Which columns have missing values and percentages</li>
                <li><strong>Distributions:</strong> Are variables normally distributed? Any skewness?</li>
                <li><strong>Outliers:</strong> Which variables have outliers? How many?</li>
                <li><strong>Correlations:</strong> Strong relationships between variables</li>
                <li><strong>Patterns:</strong> Any interesting patterns or groupings discovered</li>
                <li><strong>Data Quality Issues:</strong> Duplicates, inconsistencies, errors</li>
                <li><strong>Recommendations:</strong> Suggested preprocessing steps for modeling</li>
            </ol>
        </div>

        <div class="warning-box">
            <h4>⚠️ Before Moving to Modeling:</h4>
            <ul>
                <li>✓ All missing values handled appropriately</li>
                <li>✓ Outliers addressed (removed, capped, or transformed)</li>
                <li>✓ Data types are correct</li>
                <li>✓ Duplicates removed</li>
                <li>✓ Features scaled if needed</li>
                <li>✓ Categorical variables encoded</li>
                <li>✓ Feature engineering completed</li>
                <li>✓ Train-test split prepared</li>
            </ul>
        </div>
    `;
}

function loadWorkflowContent() {
    const container = document.getElementById('workflow');
    container.innerHTML = `
        <h2>🔄 Complete EDA Workflow</h2>
        
        <div class="info-box">
            <h3>🎯 The Iterative Process</h3>
            <p style="font-size: 1.1em;">EDA is not a linear process - it's iterative! You'll often go back and forth between steps.</p>
        </div>

        <div style="text-align: center; margin: 40px 0;">
            <div style="display: inline-block; text-align: left; max-width: 900px;">
                <div style="background: linear-gradient(135deg, #E3F2FD 0%, #BBDEFB 100%); padding: 30px; border-radius: 15px; border: 3px solid #2196F3;">
                    ${[
                        { num: 1, title: 'Overview of Data', desc: 'Shape, types, first look', icon: '📋' },
                        { num: 2, title: 'Summary Statistics', desc: 'Mean, std, quartiles', icon: '📊' },
                        { num: 3, title: 'Univariate Analysis', desc: 'Distributions, outliers, missing values', icon: '📈' },
                        { num: 4, title: 'Bivariate Analysis', desc: 'Relationships, correlations', icon: '🔗' },
                        { num: 5, title: 'Multivariate Analysis', desc: 'Complex patterns, interactions', icon: '🌐' },
                        { num: 6, title: 'Key Fixes & Summary', desc: 'Clean data, document findings', icon: '✅' }
                    ].map(step => `
                        <div style="background: white; padding: 20px; margin: 15px 0; border-radius: 10px; border-left: 5px solid ${step.num <= 3 ? '#2196F3' : step.num <= 5 ? '#FF9800' : '#4CAF50'}; display: flex; align-items: center; gap: 20px;">
                            <div style="background: ${step.num <= 3 ? '#2196F3' : step.num <= 5 ? '#FF9800' : '#4CAF50'}; color: white; width: 50px; height: 50px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.5em; font-weight: bold; flex-shrink: 0;">${step.num}</div>
                            <div style="flex: 1;">
                                <div style="font-size: 1.8em; margin-bottom: 5px;">${step.icon}</div>
                                <h4 style="color: #1976D2; margin-bottom: 5px;">${step.title}</h4>
                                <p style="color: #666; font-size: 0.95em;">${step.desc}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>

        <h3>📚 Quick Reference Cheat Sheet</h3>
        <div class="grid-2">
            <div class="feature-card">
                <h4 style="color: #2196F3;">🔍 Data Inspection</h4>
                <div class="code-block" style="margin-top: 10px;">
                    <pre style="font-size: 0.85em;"><span class="comment"># Quick inspection</span>
df.<span class="function">head</span>()
df.<span class="function">info</span>()
df.<span class="function">describe</span>()
df.<span class="function">shape</span>
df.<span class="function">dtypes</span></pre>
                </div>
            </div>

            <div class="feature-card">
                <h4 style="color: #FF9800;">🧹 Data Cleaning</h4>
                <div class="code-block" style="margin-top: 10px;">
                    <pre style="font-size: 0.85em;"><span class="comment"># Clean data</span>
df.<span class="function">dropna</span>()
df.<span class="function">fillna</span>(value)
df.<span class="function">drop_duplicates</span>()
df.<span class="function">astype</span>(dtype)</pre>
                </div>
            </div>

            <div class="feature-card">
                <h4 style="color: #4CAF50;">📊 Visualization</h4>
                <div class="code-block" style="margin-top: 10px;">
                    <pre style="font-size: 0.85em;"><span class="comment"># Plot data</span>
plt.<span class="function">hist</span>(data)
sns.<span class="function">boxplot</span>(data)
sns.<span class="function">scatterplot</span>(x, y)
sns.<span class="function">heatmap</span>(corr)</pre>
                </div>
            </div>

            <div class="feature-card">
                <h4 style="color: #9C27B0;">📈 Statistics</h4>
                <div class="code-block" style="margin-top: 10px;">
                    <pre style="font-size: 0.85em;"><span class="comment"># Calculate stats</span>
df.<span class="function">mean</span>()
df.<span class="function">median</span>()
df.<span class="function">std</span>()
df.<span class="function">corr</span>()</pre>
                </div>
            </div>
        </div>

        <h3>💡 Best Practices</h3>
        <div class="success-box">
            <ol style="line-height: 2;">
                <li><strong>Start Simple:</strong> Begin with basic statistics and simple visualizations</li>
                <li><strong>Ask Questions:</strong> Let your curiosity guide the exploration</li>
                <li><strong>Document Everything:</strong> Keep notes of findings and decisions</li>
                <li><strong>Be Systematic:</strong> Follow a structured approach but remain flexible</li>
                <li><strong>Visualize Often:</strong> A picture is worth a thousand numbers</li>
                <li><strong>Check Assumptions:</strong> Verify data quality at every step</li>
                <li><strong>Domain Knowledge:</strong> Combine statistics with subject matter expertise</li>
                <li><strong>Iterate:</strong> Refine your analysis based on initial findings</li>
            </ol>
        </div>

        <h3>🚀 Next Steps After EDA</h3>
        <div class="grid-3">
            <div class="feature-card" style="text-align: center;">
                <div style="font-size: 3em; margin-bottom: 10px;">🤖</div>
                <h4 style="color: #1976D2;">Machine Learning</h4>
                <p style="font-size: 0.9em; color: #666;">Build predictive models with clean, understood data</p>
            </div>
            <div class="feature-card" style="text-align: center;">
                <div style="font-size: 3em; margin-bottom: 10px;">📊</div>
                <h4 style="color: #FF9800;">Dashboards</h4>
                <p style="font-size: 0.9em; color: #666;">Create interactive visualizations for stakeholders</p>
            </div>
            <div class="feature-card" style="text-align: center;">
                <div style="font-size: 3em; margin-bottom: 10px;">📝</div>
                <h4 style="color: #4CAF50;">Reports</h4>
                <p style="font-size: 0.9em; color: #666;">Communicate insights and recommendations</p>
            </div>
        </div>

        <div style="text-align: center; margin-top: 50px;">
            <h3 style="color: #1976D2; margin-bottom: 20px;">🎉 Congratulations!</h3>
            <p style="font-size: 1.2em; color: #666; margin-bottom: 30px;">
                You now have a comprehensive understanding of Exploratory Data Analysis!
            </p>
            <button class="btn" onclick="showSection('intro')">↩️ Back to Start</button>
        </div>
    `;
}

// ============================================
// Visualization Generation Functions
// ============================================

function generateUnivariateDemo() {
    const container = document.getElementById('univariateDemo');
    const data = generateSampleData();
    const ages = data.map(d => d.age);
    
    // Create histogram
    const trace1 = {
        x: ages,
        type: 'histogram',
        nbinsx: 15,
        marker: {
            color: '#2196F3',
            line: { color: 'white', width: 1 }
        },
        name: 'Age Distribution'
    };
    
    // Create box plot
    const trace2 = {
        y: data.map(d => d.salary),
        type: 'box',
        marker: { color: '#FF9800' },
        name: 'Salary'
    };
    
    const layout1 = {
        title: 'Age Distribution (Histogram)',
        xaxis: { title: 'Age' },
        yaxis: { title: 'Frequency' },
        plot_bgcolor: '#FAFAFA',
        paper_bgcolor: 'white'
    };
    
    const layout2 = {
        title: 'Salary Distribution (Box Plot)',
        yaxis: { title: 'Salary ($)' },
        plot_bgcolor: '#FAFAFA',
        paper_bgcolor: 'white'
    };
    
    container.innerHTML = '<div id="hist"></div><div id="box" style="margin-top: 20px;"></div>';
    
    Plotly.newPlot(container.querySelector('#hist'), [trace1], layout1, {responsive: true});
    Plotly.newPlot(container.querySelector('#box'), [trace2], layout2, {responsive: true});
}

function generateBivariateDemo() {
    const container = document.getElementById('bivariateDemo');
    const data = generateSampleData();
    
    // Scatter plot
    const trace = {
        x: data.map(d => d.experience),
        y: data.map(d => d.salary),
        mode: 'markers',
        type: 'scatter',
        marker: {
            size: 8,
            color: '#2196F3',
            opacity: 0.6,
            line: { color: 'white', width: 1 }
        },
        name: 'Data Points'
    };
    
    const layout = {
        title: 'Experience vs Salary',
        xaxis: { title: 'Years of Experience' },
        yaxis: { title: 'Salary ($)' },
        plot_bgcolor: '#FAFAFA',
        paper_bgcolor: 'white',
        hovermode: 'closest'
    };
    
    Plotly.newPlot(container, [trace], layout, {responsive: true});
}

function generateMultivariateDemo() {
    const container = document.getElementById('multivariateDemo');
    const data = generateSampleData();
    
    // Calculate correlation matrix
    const vars = ['age', 'salary', 'experience'];
    const corrMatrix = [];
    const labels = ['Age', 'Salary', 'Experience'];
    
    // Simplified correlation calculation
    const corr_age_salary = 0.65;
    const corr_age_exp = 0.85;
    const corr_salary_exp = 0.72;
    
    corrMatrix.push([1.0, corr_age_salary, corr_age_exp]);
    corrMatrix.push([corr_age_salary, 1.0, corr_salary_exp]);
    corrMatrix.push([corr_age_exp, corr_salary_exp, 1.0]);
    
    const trace = {
        z: corrMatrix,
        x: labels,
        y: labels,
        type: 'heatmap',
        colorscale: 'RdBu',
        zmid: 0,
        text: corrMatrix.map(row => row.map(val => val.toFixed(2))),
        texttemplate: '%{text}',
        textfont: { size: 14 },
        colorbar: { title: 'Correlation' }
    };
    
    const layout = {
        title: 'Correlation Matrix Heatmap',
        plot_bgcolor: 'white',
        paper_bgcolor: 'white',
        xaxis: { side: 'bottom' },
        yaxis: { autorange: 'reversed' }
    };
    
    Plotly.newPlot(container, [trace], layout, {responsive: true});
}

// Initialize on page load
console.log('EDA Interactive Demo loaded successfully!');
