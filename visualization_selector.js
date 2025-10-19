// ============================================
// Visualization Selector - JavaScript
// Author: Venugopal Adep
// ============================================

// State Management
let currentState = {
    analysisType: null,
    variableTypes: null,
    purpose: null,
    step: 1
};

// Chart Database with comprehensive information
const chartDatabase = {
    // Univariate - Continuous
    'univariate-continuous-distribution': {
        name: 'Histogram / Distribution Plot',
        emoji: '📊',
        description: 'Shows how values of a continuous variable are distributed across different ranges',
        when: 'Use when you want to understand the frequency distribution of a single continuous variable',
        examples: [
            'Distribution of cholesterol levels in a population',
            'Distribution of horsepower in cars',
            'Age distribution of customers',
            'Income distribution'
        ],
        libraries: {
            matplotlib: 'plt.hist()',
            seaborn: 'sns.histplot()',
            plotly: 'go.Histogram()'
        },
        pythonCode: `import matplotlib.pyplot as plt
import seaborn as sns
import numpy as np

# Sample data
data = np.random.normal(100, 15, 1000)

# Matplotlib approach
plt.figure(figsize=(10, 6))
plt.hist(data, bins=30, edgecolor='black', alpha=0.7)
plt.xlabel('Value')
plt.ylabel('Frequency')
plt.title('Distribution of Variable')
plt.show()

# Seaborn approach (recommended)
plt.figure(figsize=(10, 6))
sns.histplot(data, bins=30, kde=True)
plt.title('Distribution with KDE')
plt.show()`,
        advantages: [
            'Easy to understand frequency patterns',
            'Shows shape of distribution (normal, skewed, etc.)',
            'Identifies outliers and data ranges',
            'Can overlay density curves (KDE)'
        ],
        bestPractices: [
            'Choose appropriate number of bins (30-50 for most datasets)',
            'Consider adding KDE for smooth distribution curve',
            'Label axes clearly with units',
            'Use appropriate bin width for your data scale'
        ]
    },

    // Univariate - Categorical
    'univariate-categorical-count': {
        name: 'Count Plot / Bar Chart',
        emoji: '📊',
        description: 'Displays the count or frequency of observations in each category',
        when: 'Use when you want to compare frequencies across different categories',
        examples: [
            'Count of employees by degree type',
            'Number of products sold by category',
            'Survey responses by option',
            'Customer distribution by region'
        ],
        libraries: {
            matplotlib: 'plt.bar()',
            seaborn: 'sns.countplot()',
            plotly: 'go.Bar()'
        },
        pythonCode: `import matplotlib.pyplot as plt
import seaborn as sns
import pandas as pd

# Sample data
categories = ['Bachelor', 'Master', 'PhD', 'High School']
counts = [150, 80, 30, 90]

# Matplotlib approach
plt.figure(figsize=(10, 6))
plt.bar(categories, counts, color='steelblue', edgecolor='black')
plt.xlabel('Degree Type')
plt.ylabel('Count')
plt.title('Employee Count by Degree Type')
plt.xticks(rotation=45)
plt.show()

# Seaborn approach with DataFrame
df = pd.DataFrame({'degree': categories * 10, 'value': range(40)})
plt.figure(figsize=(10, 6))
sns.countplot(data=df, x='degree', palette='viridis')
plt.title('Count Plot')
plt.show()`,
        advantages: [
            'Simple visual comparison of categories',
            'Easy to identify most/least frequent categories',
            'Clear representation of proportions',
            'Good for categorical data analysis'
        ],
        bestPractices: [
            'Sort bars by value for easier comparison (unless order matters)',
            'Use horizontal bars for long category names',
            'Add value labels on bars for exact counts',
            'Limit to reasonable number of categories (< 20)'
        ]
    },

    // Bivariate - Continuous vs Continuous
    'bivariate-continuous-continuous-correlation': {
        name: 'Scatter Plot',
        emoji: '⚫',
        description: 'Shows the relationship between two continuous variables using points',
        when: 'Use to identify correlations, patterns, and outliers between two variables',
        examples: [
            'How tip varies with total bill',
            'Relationship between price and quality',
            'Correlation between study hours and test scores',
            'Engine size vs fuel efficiency'
        ],
        libraries: {
            matplotlib: 'plt.scatter()',
            seaborn: 'sns.scatterplot()',
            plotly: 'go.Scatter()'
        },
        pythonCode: `import matplotlib.pyplot as plt
import seaborn as sns
import numpy as np

# Sample data
x = np.random.rand(100) * 100
y = 2 * x + np.random.randn(100) * 10

# Matplotlib approach
plt.figure(figsize=(10, 6))
plt.scatter(x, y, alpha=0.6, s=50, edgecolors='black')
plt.xlabel('Total Bill ($)')
plt.ylabel('Tip ($)')
plt.title('Tip vs Total Bill')
plt.grid(True, alpha=0.3)
plt.show()

# Seaborn with regression line
plt.figure(figsize=(10, 6))
sns.regplot(x=x, y=y, scatter_kws={'alpha':0.6})
plt.title('Scatter Plot with Regression Line')
plt.show()`,
        advantages: [
            'Reveals correlation patterns (positive, negative, none)',
            'Identifies outliers and clusters',
            'Shows strength of relationship',
            'Can add trend lines for clarity'
        ],
        bestPractices: [
            'Use transparency (alpha) when points overlap',
            'Add regression line to show trend',
            'Consider point size/color for additional dimensions',
            'Check for non-linear relationships'
        ]
    },

    // Bivariate - Time vs Continuous
    'bivariate-time-continuous-trend': {
        name: 'Line Plot',
        emoji: '📈',
        description: 'Displays how a continuous variable changes over time',
        when: 'Use to show trends, patterns, and changes in time-series data',
        examples: [
            'Sales variations across different days',
            'Stock prices over time',
            'Temperature changes throughout the year',
            'Website traffic over months'
        ],
        libraries: {
            matplotlib: 'plt.plot()',
            seaborn: 'sns.lineplot()',
            plotly: 'go.Scatter(mode="lines")'
        },
        pythonCode: `import matplotlib.pyplot as plt
import seaborn as sns
import pandas as pd
import numpy as np

# Sample time series data
dates = pd.date_range('2024-01-01', periods=100)
values = np.cumsum(np.random.randn(100)) + 100

# Matplotlib approach
plt.figure(figsize=(12, 6))
plt.plot(dates, values, linewidth=2, marker='o', markersize=3)
plt.xlabel('Date')
plt.ylabel('Sales ($)')
plt.title('Sales Over Time')
plt.xticks(rotation=45)
plt.grid(True, alpha=0.3)
plt.tight_layout()
plt.show()

# Seaborn approach with confidence interval
df = pd.DataFrame({'date': dates, 'sales': values})
plt.figure(figsize=(12, 6))
sns.lineplot(data=df, x='date', y='sales')
plt.title('Sales Trend with Confidence Interval')
plt.xticks(rotation=45)
plt.tight_layout()
plt.show()`,
        advantages: [
            'Clearly shows trends over time',
            'Identifies seasonal patterns',
            'Reveals anomalies and changes',
            'Effective for continuous time series'
        ],
        bestPractices: [
            'Ensure time axis is properly formatted',
            'Use appropriate time granularity (daily, monthly, etc.)',
            'Add markers for discrete time points',
            'Consider smoothing for noisy data',
            'Include grid for easier reading'
        ]
    },

    // Bivariate - Continuous vs Categorical
    'bivariate-continuous-categorical-range': {
        name: 'Box Plot / Violin Plot',
        emoji: '📦',
        description: 'Compares the distribution of a continuous variable across different categories',
        when: 'Use to compare ranges, medians, and distributions across groups',
        examples: [
            'Tip variations at lunch and dinner',
            'Tips by day of the week',
            'Salary distribution by department',
            'Test scores across different schools'
        ],
        libraries: {
            matplotlib: 'plt.boxplot()',
            seaborn: 'sns.boxplot() / sns.violinplot()',
            plotly: 'go.Box() / go.Violin()'
        },
        pythonCode: `import matplotlib.pyplot as plt
import seaborn as sns
import numpy as np
import pandas as pd

# Sample data
np.random.seed(42)
lunch_tips = np.random.normal(3, 1, 100)
dinner_tips = np.random.normal(5, 1.5, 100)

df = pd.DataFrame({
    'tip': np.concatenate([lunch_tips, dinner_tips]),
    'time': ['Lunch']*100 + ['Dinner']*100
})

# Box Plot
plt.figure(figsize=(10, 6))
sns.boxplot(data=df, x='time', y='tip', palette='Set2')
plt.title('Tip Distribution by Meal Time')
plt.ylabel('Tip Amount ($)')
plt.show()

# Violin Plot (shows distribution shape)
plt.figure(figsize=(10, 6))
sns.violinplot(data=df, x='time', y='tip', palette='Set3')
plt.title('Tip Distribution (Violin Plot)')
plt.ylabel('Tip Amount ($)')
plt.show()

# Swarm Plot (shows individual points)
plt.figure(figsize=(10, 6))
sns.swarmplot(data=df, x='time', y='tip', alpha=0.6)
plt.title('Individual Tip Values')
plt.ylabel('Tip Amount ($)')
plt.show()`,
        advantages: [
            'Shows median, quartiles, and outliers',
            'Compares distributions across categories',
            'Violin plots show distribution shape',
            'Identifies skewness and spread'
        ],
        bestPractices: [
            'Use violin plots for larger datasets',
            'Add swarm/strip plot for small datasets',
            'Order categories meaningfully',
            'Consider horizontal orientation for many categories',
            'Include sample size information'
        ]
    },

    // Bivariate - Categorical vs Categorical
    'bivariate-categorical-categorical-crosstab': {
        name: 'Stacked Bar Plot / Heatmap',
        emoji: '📊',
        description: 'Shows the relationship between two categorical variables',
        when: 'Use to display counts or percentages across category combinations',
        examples: [
            'Percentage of smokers vs non-smokers across fitness levels',
            'Product sales by region and category',
            'Survey responses by demographic group',
            'Customer segments by product preference'
        ],
        libraries: {
            matplotlib: 'plt.bar() with bottom parameter',
            seaborn: 'sns.heatmap() / sns.barplot()',
            plotly: 'go.Bar(barmode="stack")'
        },
        pythonCode: `import matplotlib.pyplot as plt
import seaborn as sns
import pandas as pd
import numpy as np

# Sample cross-tabulation data
data = {
    'Fitness': ['Low', 'Low', 'Medium', 'Medium', 'High', 'High'],
    'Smoker': ['Yes', 'No', 'Yes', 'No', 'Yes', 'No'],
    'Count': [45, 55, 30, 70, 10, 90]
}
df = pd.DataFrame(data)

# Pivot for stacked bar
pivot_df = df.pivot(index='Fitness', columns='Smoker', values='Count')

# Stacked Bar Plot
pivot_df.plot(kind='bar', stacked=True, figsize=(10, 6), 
              colormap='Set2', edgecolor='black')
plt.title('Smokers vs Non-Smokers by Fitness Level')
plt.xlabel('Fitness Level')
plt.ylabel('Count')
plt.legend(title='Smoker Status')
plt.xticks(rotation=45)
plt.tight_layout()
plt.show()

# Heatmap approach
pivot_percent = pivot_df.div(pivot_df.sum(axis=1), axis=0) * 100
plt.figure(figsize=(8, 6))
sns.heatmap(pivot_percent, annot=True, fmt='.1f', cmap='YlOrRd',
            cbar_kws={'label': 'Percentage'})
plt.title('Percentage Distribution Heatmap')
plt.tight_layout()
plt.show()`,
        advantages: [
            'Shows proportions clearly',
            'Compares multiple categories simultaneously',
            'Heatmap reveals patterns with color',
            'Good for cross-tabulation analysis'
        ],
        bestPractices: [
            'Use percentages for better comparison',
            'Choose contrasting colors for categories',
            'Add data labels for exact values',
            'Consider grouped bars for absolute counts',
            'Use heatmap when many categories'
        ]
    },

    // Multivariate - Multiple Continuous
    'multivariate-continuous-pairwise': {
        name: 'Pair Plot / Scatter Matrix',
        emoji: '🔲',
        description: 'Shows pairwise relationships between multiple continuous variables',
        when: 'Use to explore correlations and patterns across multiple variables',
        examples: [
            'Relationship between horsepower, weight, and acceleration',
            'Multivariate analysis of iris dataset features',
            'Financial indicators correlation analysis',
            'Health metrics relationships'
        ],
        libraries: {
            seaborn: 'sns.pairplot()',
            pandas: 'pd.plotting.scatter_matrix()',
            plotly: 'px.scatter_matrix()'
        },
        pythonCode: `import seaborn as sns
import matplotlib.pyplot as plt
import pandas as pd
import numpy as np

# Sample multivariate data
np.random.seed(42)
n = 100
df = pd.DataFrame({
    'horsepower': np.random.randint(70, 300, n),
    'weight': np.random.randint(2000, 5000, n),
    'acceleration': np.random.uniform(8, 20, n),
    'mpg': np.random.uniform(10, 40, n)
})

# Pair Plot with Seaborn
sns.pairplot(df, diag_kind='kde', plot_kws={'alpha':0.6})
plt.suptitle('Pairwise Relationships', y=1.02)
plt.tight_layout()
plt.show()

# With categorical coloring (if you have categories)
df['category'] = np.random.choice(['A', 'B'], n)
sns.pairplot(df, hue='category', diag_kind='kde', 
             plot_kws={'alpha':0.6}, palette='Set1')
plt.suptitle('Pairplot by Category', y=1.02)
plt.tight_layout()
plt.show()`,
        advantages: [
            'Comprehensive view of all variable relationships',
            'Identifies strong correlations quickly',
            'Shows distributions on diagonal',
            'Can color by categorical variable'
        ],
        bestPractices: [
            'Limit to 5-8 variables for readability',
            'Use categorical coloring for insights',
            'Consider correlation heatmap as alternative',
            'Large datasets may take time to render'
        ]
    },

    // Multivariate - Correlation Matrix
    'multivariate-continuous-correlation': {
        name: 'Correlation Heatmap',
        emoji: '🌡️',
        description: 'Visualizes correlation coefficients between multiple variables using color',
        when: 'Use to quickly identify strongly correlated variables',
        examples: [
            'Correlation matrix for horsepower, weight, and acceleration',
            'Financial portfolio correlation analysis',
            'Feature correlation in machine learning',
            'Survey question correlations'
        ],
        libraries: {
            seaborn: 'sns.heatmap()',
            matplotlib: 'plt.imshow()',
            plotly: 'go.Heatmap()'
        },
        pythonCode: `import seaborn as sns
import matplotlib.pyplot as plt
import pandas as pd
import numpy as np

# Sample data
np.random.seed(42)
n = 100
df = pd.DataFrame({
    'horsepower': np.random.randint(70, 300, n),
    'weight': np.random.randint(2000, 5000, n),
    'acceleration': np.random.uniform(8, 20, n),
    'mpg': np.random.uniform(10, 40, n),
    'cylinders': np.random.choice([4, 6, 8], n)
})

# Calculate correlation matrix
corr_matrix = df.corr()

# Create heatmap
plt.figure(figsize=(10, 8))
sns.heatmap(corr_matrix, 
            annot=True,           # Show values
            cmap='coolwarm',      # Color scheme
            center=0,             # Center colormap at 0
            square=True,          # Square cells
            linewidths=1,         # Grid lines
            cbar_kws={'label': 'Correlation Coefficient'})
plt.title('Correlation Heatmap', fontsize=16, pad=20)
plt.tight_layout()
plt.show()

# Alternative: Triangular heatmap (avoid redundancy)
mask = np.triu(np.ones_like(corr_matrix, dtype=bool))
plt.figure(figsize=(10, 8))
sns.heatmap(corr_matrix, mask=mask, annot=True, 
            cmap='RdBu_r', center=0, square=True,
            linewidths=1)
plt.title('Triangular Correlation Heatmap')
plt.tight_layout()
plt.show()`,
        advantages: [
            'Quick overview of all correlations',
            'Color-coded for easy interpretation',
            'Identifies multicollinearity',
            'Compact representation of many relationships'
        ],
        bestPractices: [
            'Use diverging colormap centered at 0',
            'Display correlation values on cells',
            'Consider triangular display to avoid redundancy',
            'Use with 3+ variables for maximum benefit',
            'Pay attention to strong correlations (> 0.7 or < -0.7)'
        ]
    }
};

// ============================================
// Main Functions
// ============================================

function selectAnalysisType(type) {
    currentState.analysisType = type;
    currentState.step = 2;
    updateProgress();
    
    // Update UI
    document.querySelectorAll('#step1 .option-card').forEach(card => {
        card.classList.remove('selected');
    });
    event.target.closest('.option-card').classList.add('selected');
    
    // Show step 2
    document.getElementById('step2').style.display = 'block';
    document.getElementById('resetBtn').style.display = 'inline-block';
    
    // Generate variable type options
    generateVariableTypeOptions(type);
}

function generateVariableTypeOptions(analysisType) {
    const container = document.getElementById('variableTypeOptions');
    
    if (analysisType === 'univariate') {
        container.innerHTML = `
            <div class="alert alert-info">
                <strong>💡 Single Variable:</strong> Choose whether your variable is continuous (numerical) or categorical (groups/labels).
            </div>
            <div class="options-grid">
                <div class="option-card" onclick="selectVariableType('continuous')">
                    <div class="emoji">📏</div>
                    <div class="title">Continuous</div>
                    <div class="description">Numerical values<br>(Age, Height, Price, Temperature)</div>
                    <span class="badge" style="background: #E3F2FD; color: #1565C0;">Numerical</span>
                </div>
                <div class="option-card" onclick="selectVariableType('categorical')">
                    <div class="emoji">🏷️</div>
                    <div class="title">Categorical</div>
                    <div class="description">Groups or labels<br>(Color, Type, Category, Region)</div>
                    <span class="badge" style="background: #FCE4EC; color: #C2185B;">Groups</span>
                </div>
            </div>
        `;
    } else if (analysisType === 'bivariate') {
        container.innerHTML = `
            <div class="alert alert-info">
                <strong>💡 Two Variables:</strong> Identify the type of your X and Y variables.
            </div>
            <div class="options-grid">
                <div class="option-card" onclick="selectVariableType('continuous-continuous')">
                    <div class="emoji">📊</div>
                    <div class="title">Continuous vs Continuous</div>
                    <div class="description">Both variables are numerical<br>Example: Price vs Quality</div>
                </div>
                <div class="option-card" onclick="selectVariableType('time-continuous')">
                    <div class="emoji">⏰</div>
                    <div class="title">Time vs Continuous</div>
                    <div class="description">Time on X-axis, numbers on Y<br>Example: Sales over months</div>
                </div>
                <div class="option-card" onclick="selectVariableType('continuous-categorical')">
                    <div class="emoji">📦</div>
                    <div class="title">Continuous vs Categorical</div>
                    <div class="description">Numbers across groups<br>Example: Salary by Department</div>
                </div>
                <div class="option-card" onclick="selectVariableType('categorical-categorical')">
                    <div class="emoji">🎯</div>
                    <div class="title">Categorical vs Categorical</div>
                    <div class="description">Two grouping variables<br>Example: Gender vs Product Preference</div>
                </div>
            </div>
        `;
    } else if (analysisType === 'multivariate') {
        container.innerHTML = `
            <div class="alert alert-info">
                <strong>💡 Multiple Variables:</strong> Analyzing 3 or more variables simultaneously.
            </div>
            <div class="options-grid">
                <div class="option-card" onclick="selectVariableType('continuous')">
                    <div class="emoji">🔢</div>
                    <div class="title">Multiple Continuous</div>
                    <div class="description">3+ numerical variables<br>Example: Height, Weight, Age</div>
                    <span class="badge" style="background: #F3E5F5; color: #7B1FA2;">3+ Variables</span>
                </div>
            </div>
        `;
    }
}

function selectVariableType(type) {
    currentState.variableTypes = type;
    currentState.step = 3;
    updateProgress();
    
    // Update UI
    document.querySelectorAll('#step2 .option-card').forEach(card => {
        card.classList.remove('selected');
    });
    event.target.closest('.option-card').classList.add('selected');
    
    // Show step 3
    document.getElementById('step3').style.display = 'block';
    
    // Generate purpose options
    generatePurposeOptions();
}

function generatePurposeOptions() {
    const container = document.getElementById('purposeOptions');
    const { analysisType, variableTypes } = currentState;
    
    let options = [];
    
    if (analysisType === 'univariate' && variableTypes === 'continuous') {
        options = [
            { key: 'distribution', title: 'Show Distribution', description: 'How values are spread', emoji: '📊' }
        ];
    } else if (analysisType === 'univariate' && variableTypes === 'categorical') {
        options = [
            { key: 'count', title: 'Count Observations', description: 'Frequency of each category', emoji: '🔢' }
        ];
    } else if (analysisType === 'bivariate' && variableTypes === 'continuous-continuous') {
        options = [
            { key: 'correlation', title: 'Show Correlation', description: 'Relationship between variables', emoji: '🔗' }
        ];
    } else if (analysisType === 'bivariate' && variableTypes === 'time-continuous') {
        options = [
            { key: 'trend', title: 'Show Trend Over Time', description: 'How values change', emoji: '📈' }
        ];
    } else if (analysisType === 'bivariate' && variableTypes === 'continuous-categorical') {
        options = [
            { key: 'range', title: 'Compare Ranges', description: 'Distribution across groups', emoji: '📦' }
        ];
    } else if (analysisType === 'bivariate' && variableTypes === 'categorical-categorical') {
        options = [
            { key: 'crosstab', title: 'Cross-tabulation', description: 'Counts/percentages across groups', emoji: '📊' }
        ];
    } else if (analysisType === 'multivariate' && variableTypes === 'continuous') {
        options = [
            { key: 'pairwise', title: 'Pairwise Relationships', description: 'All variable combinations', emoji: '🔲' },
            { key: 'correlation', title: 'Correlation Matrix', description: 'Color-coded correlations', emoji: '🌡️' }
        ];
    }
    
    let html = '<div class="options-grid">';
    options.forEach(opt => {
        html += `
            <div class="option-card" onclick="selectPurpose('${opt.key}')">
                <div class="emoji">${opt.emoji}</div>
                <div class="title">${opt.title}</div>
                <div class="description">${opt.description}</div>
            </div>
        `;
    });
    html += '</div>';
    
    container.innerHTML = html;
}

function selectPurpose(purpose) {
    currentState.purpose = purpose;
    currentState.step = 4;
    updateProgress();
    
    // Update UI
    document.querySelectorAll('#step3 .option-card').forEach(card => {
        card.classList.remove('selected');
    });
    event.target.closest('.option-card').classList.add('selected');
    
    // Show recommendation
    showRecommendation();
}

function showRecommendation() {
    const { analysisType, variableTypes, purpose } = currentState;
    
    // Build the key for chart database
    let chartKey = `${analysisType}-${variableTypes}-${purpose}`;
    
    const chart = chartDatabase[chartKey];
    
    if (!chart) {
        console.error('Chart not found for:', chartKey);
        return;
    }
    
    // Hide placeholder and show results
    document.getElementById('resultsPlaceholder').classList.add('hide');
    const resultsContainer = document.getElementById('resultsContainer');
    resultsContainer.classList.add('show');
    
    // Generate recommendation content
    const content = document.getElementById('recommendationContent');
    content.innerHTML = `
        <div class="result-card">
            <h3>${chart.emoji} ${chart.name}</h3>
            <p style="font-size: 1.1em; margin: 15px 0;">${chart.description}</p>
            
            <div class="chart-info">
                <div class="info-box">
                    <h4>📌 When to Use</h4>
                    <p>${chart.when}</p>
                </div>
                <div class="info-box">
                    <h4>📚 Available in</h4>
                    <p><strong>Matplotlib:</strong> ${chart.libraries.matplotlib}<br>
                    <strong>Seaborn:</strong> ${chart.libraries.seaborn}<br>
                    <strong>Plotly:</strong> ${chart.libraries.plotly}</p>
                </div>
            </div>
            
            <div class="visualization-preview" id="chartPreview">
                <div style="text-align: center; padding: 40px;">
                    <h4>📊 Live Example</h4>
                    <p style="color: #666;">Generating visualization...</p>
                </div>
            </div>
            
            <div style="margin: 20px 0;">
                <h4 style="color: #2E7D32; margin-bottom: 15px;">✅ Advantages</h4>
                <ul style="list-style: none; padding: 0;">
                    ${chart.advantages.map(adv => `
                        <li style="padding: 8px 0; border-bottom: 1px solid #E0E0E0;">
                            <strong>•</strong> ${adv}
                        </li>
                    `).join('')}
                </ul>
            </div>
            
            <div style="margin: 20px 0;">
                <h4 style="color: #2E7D32; margin-bottom: 15px;">💡 Best Practices</h4>
                <ul style="list-style: none; padding: 0;">
                    ${chart.bestPractices.map(bp => `
                        <li style="padding: 8px 0; border-bottom: 1px solid #E0E0E0;">
                            <strong>✓</strong> ${bp}
                        </li>
                    `).join('')}
                </ul>
            </div>
            
            <div class="code-block">
                <h4 style="color: white; margin-bottom: 15px;">🐍 Python Code Example</h4>
                <pre>${chart.pythonCode}</pre>
            </div>
            
            <div style="margin: 20px 0;">
                <h4 style="color: #2E7D32; margin-bottom: 15px;">📋 Example Use Cases</h4>
                <ul>
                    ${chart.examples.map(ex => `<li style="padding: 5px 0;">${ex}</li>`).join('')}
                </ul>
            </div>
        </div>
        
        <div class="btn-container">
            <button class="btn" onclick="generateSampleVisualization('${chartKey}')">
                🎨 Generate Sample Visualization
            </button>
            <button class="btn btn-secondary" onclick="resetSelector()">
                🔄 Try Another Chart
            </button>
        </div>
    `;
    
    // Auto-generate sample
    setTimeout(() => {
        generateSampleVisualization(chartKey);
    }, 500);
}

function generateSampleVisualization(chartKey) {
    const chart = chartDatabase[chartKey];
    const container = document.getElementById('chartPreview');
    
    // Generate appropriate sample data and visualization based on chart type
    if (chartKey.includes('histogram') || chartKey.includes('distribution')) {
        generateHistogram(container);
    } else if (chartKey.includes('count')) {
        generateCountPlot(container);
    } else if (chartKey.includes('scatter') && chartKey.includes('correlation')) {
        generateScatterPlot(container);
    } else if (chartKey.includes('trend')) {
        generateLinePlot(container);
    } else if (chartKey.includes('range')) {
        generateBoxPlot(container);
    } else if (chartKey.includes('crosstab')) {
        generateStackedBar(container);
    } else if (chartKey.includes('pairwise')) {
        generatePairPlot(container);
    } else if (chartKey.includes('correlation')) {
        generateHeatmap(container);
    }
}

// ============================================
// Visualization Generation Functions
// ============================================

function generateHistogram(container) {
    const data = [];
    for (let i = 0; i < 1000; i++) {
        data.push(Math.random() * 50 + Math.random() * 50 + 50); // Normal-ish distribution
    }
    
    const trace = {
        x: data,
        type: 'histogram',
        nbinsx: 30,
        marker: {
            color: '#43A047',
            line: { color: 'white', width: 1 }
        },
        name: 'Distribution'
    };
    
    const layout = {
        title: 'Sample Distribution',
        xaxis: { title: 'Value' },
        yaxis: { title: 'Frequency' },
        plot_bgcolor: '#fafafa',
        paper_bgcolor: 'white'
    };
    
    Plotly.newPlot(container, [trace], layout, {responsive: true});
}

function generateCountPlot(container) {
    const categories = ['Bachelor', 'Master', 'PhD', 'High School', 'Associate'];
    const counts = [150, 85, 30, 95, 60];
    
    const trace = {
        x: categories,
        y: counts,
        type: 'bar',
        marker: {
            color: '#43A047',
            line: { color: 'white', width: 2 }
        },
        text: counts,
        textposition: 'auto'
    };
    
    const layout = {
        title: 'Count by Category',
        xaxis: { title: 'Category' },
        yaxis: { title: 'Count' },
        plot_bgcolor: '#fafafa',
        paper_bgcolor: 'white'
    };
    
    Plotly.newPlot(container, [trace], layout, {responsive: true});
}

function generateScatterPlot(container) {
    const x = [];
    const y = [];
    for (let i = 0; i < 100; i++) {
        const xVal = Math.random() * 100;
        x.push(xVal);
        y.push(2 * xVal + (Math.random() - 0.5) * 30);
    }
    
    const trace = {
        x: x,
        y: y,
        mode: 'markers',
        type: 'scatter',
        marker: {
            size: 8,
            color: '#43A047',
            opacity: 0.7,
            line: { color: 'white', width: 1 }
        },
        name: 'Data Points'
    };
    
    const layout = {
        title: 'Scatter Plot - Correlation Example',
        xaxis: { title: 'Variable X' },
        yaxis: { title: 'Variable Y' },
        plot_bgcolor: '#fafafa',
        paper_bgcolor: 'white',
        hovermode: 'closest'
    };
    
    Plotly.newPlot(container, [trace], layout, {responsive: true});
}

function generateLinePlot(container) {
    const x = [];
    const y = [];
    let value = 100;
    for (let i = 0; i < 50; i++) {
        x.push(i);
        value += (Math.random() - 0.4) * 5;
        y.push(value);
    }
    
    const trace = {
        x: x,
        y: y,
        mode: 'lines+markers',
        type: 'scatter',
        line: { color: '#43A047', width: 2 },
        marker: { size: 6, color: '#2E7D32' },
        name: 'Trend'
    };
    
    const layout = {
        title: 'Line Plot - Trend Over Time',
        xaxis: { title: 'Time Period' },
        yaxis: { title: 'Value' },
        plot_bgcolor: '#fafafa',
        paper_bgcolor: 'white'
    };
    
    Plotly.newPlot(container, [trace], layout, {responsive: true});
}

function generateBoxPlot(container) {
    const group1 = Array.from({length: 50}, () => Math.random() * 20 + 30);
    const group2 = Array.from({length: 50}, () => Math.random() * 25 + 45);
    const group3 = Array.from({length: 50}, () => Math.random() * 15 + 55);
    
    const traces = [
        { y: group1, type: 'box', name: 'Group A', marker: {color: '#43A047'} },
        { y: group2, type: 'box', name: 'Group B', marker: {color: '#66BB6A'} },
        { y: group3, type: 'box', name: 'Group C', marker: {color: '#81C784'} }
    ];
    
    const layout = {
        title: 'Box Plot - Compare Distributions',
        yaxis: { title: 'Value' },
        plot_bgcolor: '#fafafa',
        paper_bgcolor: 'white'
    };
    
    Plotly.newPlot(container, traces, layout, {responsive: true});
}

function generateStackedBar(container) {
    const categories = ['Low', 'Medium', 'High'];
    
    const trace1 = {
        x: categories,
        y: [45, 30, 10],
        name: 'Yes',
        type: 'bar',
        marker: { color: '#43A047' }
    };
    
    const trace2 = {
        x: categories,
        y: [55, 70, 90],
        name: 'No',
        type: 'bar',
        marker: { color: '#81C784' }
    };
    
    const layout = {
        title: 'Stacked Bar - Cross-tabulation',
        xaxis: { title: 'Category' },
        yaxis: { title: 'Count' },
        barmode: 'stack',
        plot_bgcolor: '#fafafa',
        paper_bgcolor: 'white'
    };
    
    Plotly.newPlot(container, [trace1, trace2], layout, {responsive: true});
}

function generatePairPlot(container) {
    // Create a simplified pair plot matrix using Plotly subplots
    // We'll create a 3x3 grid showing 3 variables
    
    // Generate sample data for 3 variables
    const n = 100;
    const var1 = [];
    const var2 = [];
    const var3 = [];
    
    for (let i = 0; i < n; i++) {
        var1.push(Math.random() * 50 + 50);
        var2.push(Math.random() * 30 + 70);
        var3.push(Math.random() * 40 + 60);
    }
    
    // Create subplots - 3x3 matrix
    const traces = [];
    
    // Row 1
    // (1,1) - Var1 histogram
    traces.push({
        x: var1,
        type: 'histogram',
        name: 'Var1',
        marker: { color: '#43A047' },
        showlegend: false,
        xaxis: 'x1',
        yaxis: 'y1'
    });
    
    // (1,2) - Var1 vs Var2 scatter
    traces.push({
        x: var2,
        y: var1,
        mode: 'markers',
        type: 'scatter',
        marker: { color: '#43A047', size: 4, opacity: 0.6 },
        showlegend: false,
        xaxis: 'x2',
        yaxis: 'y2'
    });
    
    // (1,3) - Var1 vs Var3 scatter
    traces.push({
        x: var3,
        y: var1,
        mode: 'markers',
        type: 'scatter',
        marker: { color: '#43A047', size: 4, opacity: 0.6 },
        showlegend: false,
        xaxis: 'x3',
        yaxis: 'y3'
    });
    
    // Row 2
    // (2,1) - Var2 vs Var1 scatter
    traces.push({
        x: var1,
        y: var2,
        mode: 'markers',
        type: 'scatter',
        marker: { color: '#66BB6A', size: 4, opacity: 0.6 },
        showlegend: false,
        xaxis: 'x4',
        yaxis: 'y4'
    });
    
    // (2,2) - Var2 histogram
    traces.push({
        x: var2,
        type: 'histogram',
        name: 'Var2',
        marker: { color: '#66BB6A' },
        showlegend: false,
        xaxis: 'x5',
        yaxis: 'y5'
    });
    
    // (2,3) - Var2 vs Var3 scatter
    traces.push({
        x: var3,
        y: var2,
        mode: 'markers',
        type: 'scatter',
        marker: { color: '#66BB6A', size: 4, opacity: 0.6 },
        showlegend: false,
        xaxis: 'x6',
        yaxis: 'y6'
    });
    
    // Row 3
    // (3,1) - Var3 vs Var1 scatter
    traces.push({
        x: var1,
        y: var3,
        mode: 'markers',
        type: 'scatter',
        marker: { color: '#81C784', size: 4, opacity: 0.6 },
        showlegend: false,
        xaxis: 'x7',
        yaxis: 'y7'
    });
    
    // (3,2) - Var3 vs Var2 scatter
    traces.push({
        x: var2,
        y: var3,
        mode: 'markers',
        type: 'scatter',
        marker: { color: '#81C784', size: 4, opacity: 0.6 },
        showlegend: false,
        xaxis: 'x8',
        yaxis: 'y8'
    });
    
    // (3,3) - Var3 histogram
    traces.push({
        x: var3,
        type: 'histogram',
        name: 'Var3',
        marker: { color: '#81C784' },
        showlegend: false,
        xaxis: 'x9',
        yaxis: 'y9'
    });
    
    const layout = {
        title: 'Pair Plot Matrix (3 Variables)',
        plot_bgcolor: '#fafafa',
        paper_bgcolor: 'white',
        height: 600,
        
        // Grid layout - 3x3
        grid: {
            rows: 3,
            columns: 3,
            pattern: 'independent',
            roworder: 'top to bottom'
        },
        
        // X axes
        xaxis1: { domain: [0, 0.3], title: 'Variable 1', showticklabels: false },
        xaxis2: { domain: [0.35, 0.65], title: 'Variable 2', showticklabels: false },
        xaxis3: { domain: [0.7, 1], title: 'Variable 3', showticklabels: false },
        xaxis4: { domain: [0, 0.3], showticklabels: false },
        xaxis5: { domain: [0.35, 0.65], showticklabels: false },
        xaxis6: { domain: [0.7, 1], showticklabels: false },
        xaxis7: { domain: [0, 0.3], title: 'Variable 1' },
        xaxis8: { domain: [0.35, 0.65], title: 'Variable 2' },
        xaxis9: { domain: [0.7, 1], title: 'Variable 3' },
        
        // Y axes
        yaxis1: { domain: [0.7, 1], title: 'Var 1' },
        yaxis2: { domain: [0.7, 1], showticklabels: false },
        yaxis3: { domain: [0.7, 1], showticklabels: false },
        yaxis4: { domain: [0.35, 0.65], title: 'Var 2' },
        yaxis5: { domain: [0.35, 0.65], showticklabels: false },
        yaxis6: { domain: [0.35, 0.65], showticklabels: false },
        yaxis7: { domain: [0, 0.3], title: 'Var 3' },
        yaxis8: { domain: [0, 0.3], showticklabels: false },
        yaxis9: { domain: [0, 0.3], showticklabels: false },
        
        annotations: [
            {
                text: '📝 Diagonal shows distributions, off-diagonal shows correlations',
                xref: 'paper',
                yref: 'paper',
                x: 0.5,
                y: -0.1,
                xanchor: 'center',
                yanchor: 'top',
                showarrow: false,
                font: { size: 12, color: '#666' }
            }
        ]
    };
    
    Plotly.newPlot(container, traces, layout, { responsive: true });
}

function generateHeatmap(container) {
    const labels = ['Var1', 'Var2', 'Var3', 'Var4'];
    const corr = [
        [1.0, 0.8, -0.3, 0.5],
        [0.8, 1.0, -0.4, 0.6],
        [-0.3, -0.4, 1.0, -0.2],
        [0.5, 0.6, -0.2, 1.0]
    ];
    
    const trace = {
        z: corr,
        x: labels,
        y: labels,
        type: 'heatmap',
        colorscale: 'RdBu',
        zmid: 0,
        text: corr.map(row => row.map(val => val.toFixed(2))),
        texttemplate: '%{text}',
        textfont: { size: 14 },
        colorbar: { title: 'Correlation' }
    };
    
    const layout = {
        title: 'Correlation Heatmap',
        plot_bgcolor: 'white',
        paper_bgcolor: 'white',
        xaxis: { side: 'bottom' },
        yaxis: { autorange: 'reversed' }
    };
    
    Plotly.newPlot(container, [trace], layout, {responsive: true});
}

// ============================================
// Utility Functions
// ============================================

function updateProgress() {
    const progressBar = document.getElementById('progressBar');
    const percentage = (currentState.step / 3) * 100;
    progressBar.style.width = percentage + '%';
    progressBar.textContent = `Step ${currentState.step} of 3`;
}

function resetSelector() {
    currentState = {
        analysisType: null,
        variableTypes: null,
        purpose: null,
        step: 1
    };
    
    // Reset UI
    document.querySelectorAll('.option-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    document.getElementById('step2').style.display = 'none';
    document.getElementById('step3').style.display = 'none';
    document.getElementById('resultsContainer').classList.remove('show');
    document.getElementById('resultsPlaceholder').classList.remove('hide');
    document.getElementById('resetBtn').style.display = 'none';
    
    updateProgress();
}

console.log('Visualization Selector loaded successfully!');
