const API_URL = 'http://localhost:8080/api/expenses'; // Spring Boot backend URL

// Get DOM elements
const form = document.getElementById('expense-form');
const listContainer = document.getElementById('expense-list');
const categorySummary = document.getElementById('category-summary');
const monthlyChartCtx = document.getElementById('monthlyChart').getContext('2d');

// Initialize chart
let monthlyChart = new Chart(monthlyChartCtx, {
    type: 'line',
    data: {
        labels: [],
        datasets: [{
            label: 'Monthly Expenditure Trend (AUD)',
            data: [],
            borderColor: '#4a90e2',
            tension: 0.1,
            fill: false
        }]
    },
    options: {
        responsive: false, // Fixed width and height
        plugins: {
            legend: {
                display: true
            }
        }
    }
});

// --- Core Functions ---

// 1. Fetch and render all data
async function fetchExpenses() {
    try {
        const res = await fetch(API_URL);
        const data = await res.json();

        if (data.length === 0) {
            listContainer.innerHTML = '<p>No expense records yet...</p>';
            return;
        }

        // Render list
        listContainer.innerHTML = data.map(item => `
            <div class="expense-item" data-id="${item.id}">
                <div>
                    <h3>${item.title} <span style="color:#666;font-size:0.8rem">(${item.category})</span></h3>
                    <p>${item.description || ''}</p>
                    <small>${item.date}</small>
                </div>
                <div class="actions">
                    <span class="amount">$${item.amount}</span>
                    <button class="edit-btn" data-id="${item.id}">✏️</button>
                    <button class="delete-btn" data-id="${item.id}">🗑️</button>
                </div>
            </div>
        `).join('');

        // Rebind delete button events
        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', handleDelete);
        });

        document.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', handleEdit);
        });

    } catch (error) {
        console.error('Failed to fetch data', error);
    }
}

// 2. Submit form (Create)
form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const newExpense = {
        title: document.getElementById('title').value,
        category: document.getElementById('category').value,
        amount: document.getElementById('amount').value,
        date: document.getElementById('date').value,
        description: document.getElementById('description').value
    };

    try {
        await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newExpense)
        });

        // Clear form
        form.reset();
        // Reload data
        fetchExpenses();
        fetchSummary(); // Update statistics
    } catch (error) {
        console.error('Submission failed', error);
    }
});

// 3. Delete expense
async function handleDelete(e) {
    const id = e.target.dataset.id;
    if (confirm('Are you sure you want to delete this record?')) {
        try {
            await fetch(`${API_URL}/${id}`, {
                method: 'DELETE'
            });
            fetchExpenses();
            fetchSummary();
        } catch (error) {
            console.error('Deletion failed', error);
        }
    }
}

// 4. Edit expense (Simple implementation: prompt or pre-fill)
async function handleEdit(e) {
    const id = e.target.dataset.id;
    const item = document.querySelector(`.expense-item[data-id="${id}"]`);

    // Simple implementation: prompt dialog (modal box is usually used in actual projects)
    const newAmount = prompt('Please enter the new amount', item.querySelector('.amount').textContent);
    if (newAmount) {
        try {
            const res = await fetch(`${API_URL}/${id}`);
            const expense = await res.json();
            expense.amount = newAmount.replace('$', '');

            await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(expense)
            });
            fetchExpenses();
            fetchSummary();
        } catch (error) {
            console.error('Update failed', error);
        }
    }
}

// 5. Get statistics (Summary by category)
async function fetchSummary() {
    try {
        // Category summary
        const resCat = await fetch(`${API_URL}/summary/category`);
        const catData = await resCat.json();

        categorySummary.innerHTML = catData.map(item => `
            <li>
                <strong>${item.category}:</strong> 
                <span style="color:var(--success-color)">$${item.total.toFixed(2)}</span>
            </li>
        `).join('');

        // Monthly trend chart
        const resTrend = await fetch(`${API_URL}/trend/monthly`);
        const trendData = await resTrend.json();

        const labels = trendData.map(d => d.month);
        const values = trendData.map(d => d.total);

        monthlyChart.data.labels = labels;
        monthlyChart.data.datasets[0].data = values;
        monthlyChart.update();

    } catch (error) {
        console.error('Failed to fetch statistics', error);
    }
}

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    fetchExpenses();
    fetchSummary();
});