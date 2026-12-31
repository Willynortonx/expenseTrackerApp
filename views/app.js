import Chart from "chart.js/auto"



const ctx = document
    .getElementById('myChart')
    .getContext('2d');

new Chart(ctx, {

    type: 'line',

    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],

        datasets: [{
            label: 'Revenue',

            data: [100, 200, 150, 300, 250],

            borderColor: '#2196F3',
            backgroundColor: 'rgba(33, 150, 243, 0.2)',

            fill: true,
            tension: 0.4
        }]
    },

    options: {
        responsive: true
    }

});