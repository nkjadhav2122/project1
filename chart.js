var options = {
  series: [
    {
      name: 'Revenue ($k)',
      data: [80, 60, 50, 40, 30, 20],
    },
  ],
  chart: {
    height: 350,
    type: 'radar',
  },
  
  yaxis: {
    stepSize: 10,
  },
  xaxis: {
    categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  },
}

var chart = new ApexCharts(document.querySelector('#chart1'), options)
chart.render()
