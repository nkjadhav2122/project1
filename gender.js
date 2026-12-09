const ctx = document.getElementById('genderChart');

new Chart(ctx, {
    type: 'doughnut',

    data: {
        labels: ['Male', 'Female'],

        datasets: [{
            data: [60, 40],

            backgroundColor: [
                '#2d4946',
                '#55f7b4'
            ],

            borderWidth: 2
        }]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false,

        plugins: {
            legend: {
                position: 'bottom'
            }
        }
    }
});