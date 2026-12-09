var options = {
  series: [
    {
      name: 'Present',
      data: [20,35,30,40,50,52,60,70,74,79],
    },
  ],
  chart: {
    height: 350,
    type: 'line',
    zoom: {
      enabled: false,
    },
  },
  dataLabels: {
    enabled: false,
  },
  stroke: {
    curve: 'straight',
  },
  xaxis: {
    categories: [
      'Jan1',
      'Jan2',
      'Jan3',
      'Jan4',
      'Jan5',
      'Jan6',
      'Jan7',
      'Jan6',
      'Jan7',
      'Jan8',
      'Jan9',
      'Jan10',
    ],
  },
}

var chart = new ApexCharts(document.querySelector('#chart'), options)
chart.render()
