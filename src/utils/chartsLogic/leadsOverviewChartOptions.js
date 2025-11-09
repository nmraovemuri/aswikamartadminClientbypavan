export const leadsOverviewChartOptions = {
   dataLabels: {
    enabled: true,
    formatter: function (val, opts) {
      const name = opts.w.globals.labels[opts.seriesIndex];
      const value = opts.w.config.series[opts.seriesIndex];
      return `${name}: ${value}`;
    },
    style: {
      fontSize: '12px',
      fontWeight: 'bold',
      colors: ['#fff'], // label text color on the pie
    },
    dropShadow: {
      enabled: true,
    },
  },
    //series: [20, 15, 10, 18, 10, 15, 16, 14, 10],
    labels: ["New", "Processing", "Closed", "Cancelled"],
    //colors: ["#e53935", "#43a047", "#fbc02d", "#1e88e5"],
    colors: ["#3454d1", "#1565c0", "#1976d2", "#1e88e5"],
    stroke: {
        width: 0, lineCap: "round"
    },
    legend: {
        show: !1,
        position: "bottom",
        fontFamily: "Inter",
        fontWeight: 500,
        labels: {
            colors: "#A0ACBB", fontFamily: "Inter"
        },
        markers: {
            width: 10, height: 10
        },
        itemMargin: {
            horizontal: 20, vertical: 5
        }
    },
    plotOptions: {
        pie: {
            donut: {
                size: "85%",
                labels: {
                    show: !1,
                    name: {
                        show: !1, fontSize: "16px", colors: "#A0ACBB", fontFamily: "Inter"
                    },
                    value: {
                        show: !1, fontSize: "30px", fontFamily: "Inter", color: "#A0ACBB", formatter: function (e) {
                            return e
                        }
                    }
                }
            }
        }
    },
    responsive: [{
        breakpoint: 380,
        options: {
            chart: {
                width: 280
            },
            legend: {
                show: !1
            }
        }
    }
    ],
    tooltip: {
        y: {
            formatter: function (e) {
                return +e 
            }
        },
        style: {
            colors: "#A0ACBB", fontFamily: "Inter"
        }
    }
}