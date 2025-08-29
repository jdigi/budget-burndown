import './style.css'

let burndownChart = null;

function calculateBurndown() {
  const startingBalance = parseFloat(document.getElementById('startingBalance').value) || 0;
  const months = parseInt(document.getElementById('months').value) || 6;
  
  const expenses = {
    rent: parseFloat(document.getElementById('rent').value) || 0,
    insurance: parseFloat(document.getElementById('insurance').value) || 0,
    gym: parseFloat(document.getElementById('gym').value) || 0,
    food: parseFloat(document.getElementById('food').value) || 0,
    gas: parseFloat(document.getElementById('gas').value) || 0,
    misc: parseFloat(document.getElementById('misc').value) || 0
  };
  
  const monthlyTotal = Object.values(expenses).reduce((sum, expense) => sum + expense, 0);
  
  const labels = ['Start'];
  const data = [startingBalance];
  let currentBalance = startingBalance;
  
  for (let month = 1; month <= months; month++) {
    currentBalance -= monthlyTotal;
    labels.push(`Month ${month}`);
    data.push(Math.max(0, currentBalance));
  }
  
  document.getElementById('monthlyTotal').textContent = `$${monthlyTotal.toFixed(2)}`;
  document.getElementById('finalBalance').textContent = `$${Math.max(0, currentBalance).toFixed(2)}`;
  
  const warningMessage = document.getElementById('warningMessage');
  if (currentBalance < 0) {
    warningMessage.style.display = 'block';
  } else {
    warningMessage.style.display = 'none';
  }
  
  return { labels, data, monthlyTotal };
}

function updateChart() {
  const { labels, data } = calculateBurndown();
  
  const ctx = document.getElementById('burndownChart').getContext('2d');
  
  if (burndownChart) {
    burndownChart.destroy();
  }
  
  burndownChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [{
        label: 'Remaining Balance',
        data: data,
        borderColor: '#4f46e5',
        backgroundColor: 'rgba(79, 70, 229, 0.1)',
        borderWidth: 3,
        fill: true,
        tension: 0.2,
        pointRadius: 6,
        pointHoverRadius: 8,
        pointBackgroundColor: '#4f46e5',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointHoverBackgroundColor: '#4338ca',
        pointHoverBorderColor: '#fff',
        pointHoverBorderWidth: 3
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: 'top',
          labels: {
            font: {
              size: 14,
              weight: '600'
            },
            padding: 20
          }
        },
        tooltip: {
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          padding: 12,
          titleFont: {
            size: 14,
            weight: '600'
          },
          bodyFont: {
            size: 13
          },
          callbacks: {
            label: function(context) {
              return 'Balance: $' + context.parsed.y.toFixed(2);
            }
          }
        }
      },
      scales: {
        x: {
          grid: {
            display: false
          },
          ticks: {
            font: {
              size: 12
            }
          }
        },
        y: {
          beginAtZero: true,
          grid: {
            color: 'rgba(0, 0, 0, 0.05)'
          },
          ticks: {
            font: {
              size: 12
            },
            callback: function(value) {
              return '$' + value.toFixed(0);
            }
          }
        }
      },
      interaction: {
        intersect: false,
        mode: 'index'
      }
    }
  });
}

function initializeApp() {
  updateChart();
  
  document.getElementById('calculateBtn').addEventListener('click', updateChart);
  
  const inputs = document.querySelectorAll('input[type="number"]');
  inputs.forEach(input => {
    input.addEventListener('change', updateChart);
    input.addEventListener('keyup', (e) => {
      if (e.key === 'Enter') {
        updateChart();
      }
    });
  });
  
  const storageKey = 'budgetBurndownData';
  
  function saveToLocalStorage() {
    const data = {
      startingBalance: document.getElementById('startingBalance').value,
      months: document.getElementById('months').value,
      rent: document.getElementById('rent').value,
      insurance: document.getElementById('insurance').value,
      gym: document.getElementById('gym').value,
      food: document.getElementById('food').value,
      gas: document.getElementById('gas').value,
      misc: document.getElementById('misc').value
    };
    localStorage.setItem(storageKey, JSON.stringify(data));
  }
  
  function loadFromLocalStorage() {
    const savedData = localStorage.getItem(storageKey);
    if (savedData) {
      const data = JSON.parse(savedData);
      Object.keys(data).forEach(key => {
        const element = document.getElementById(key);
        if (element) {
          element.value = data[key];
        }
      });
    }
  }
  
  loadFromLocalStorage();
  
  inputs.forEach(input => {
    input.addEventListener('input', saveToLocalStorage);
  });
}

document.addEventListener('DOMContentLoaded', initializeApp);