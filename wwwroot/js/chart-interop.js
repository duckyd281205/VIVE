window.renderChart = (canvasId, type, data, options) => {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    
    if (window.charts && window.charts[canvasId]) {
        window.charts[canvasId].destroy();
    } else {
        if (!window.charts) window.charts = {};
    }

    // Default styling for dark mode
    Chart.defaults.color = '#8ea1b8';
    Chart.defaults.borderColor = '#1a3055';

    window.charts[canvasId] = new Chart(ctx, {
        type: type,
        data: data,
        options: {
            ...options,
            responsive: true,
            maintainAspectRatio: false
        }
    });
};
