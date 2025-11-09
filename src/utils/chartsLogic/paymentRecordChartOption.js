import { useGetCountmonthsCustomersQuery } from "src/services/customerApi";

export const paymentRecordChartOption = () => {
    const { isLoading, data } = useGetCountmonthsCustomersQuery();

    // Fallback to prevent errors before data is loaded
    const customerDetails = data?.customer_details || [];

    // Sort months chronologically if needed
    const sortedDetails = [...(data?.customer_details || [])].sort((a, b) => {
        const getDate = (str) => new Date('1 ' + str.replace('/', ' '));
        return getDate(a.month) - getDate(b.month);
    });


    // Extract x-axis categories and data series
    const categories = sortedDetails.map(item => item.month);
    const customerCounts = sortedDetails.map(item => item.customer_count);

    const chartOptions = {
        chart: {
            type: "bar",
            width: "100%",
            stacked: false,
            toolbar: {
                show: false
            },
        },
        stroke: {
            width: [1, 2, 3],
            curve: "smooth",
            lineCap: "round"
        },
        plotOptions: {
            bar: {
                borderRadius: 4,
                borderRadiusApplication: "end",
                columnWidth: "29%"
            }
        },
        colors: ["#3454d1", "#a2acc7", "#E1E3EA"],
        series: [
            {
                name: "Customers",
                type: "bar",
                data: customerCounts
            }
        ],
        fill: {
            opacity: [0.85, 0.25, 1, 1],
            gradient: {
                inverseColors: false,
                shade: "light",
                type: "vertical",
                opacityFrom: 0.5,
                opacityTo: 0.1,
                stops: [0, 100, 100, 100]
            }
        },
        markers: {
            size: 0
        },
        xaxis: {
            categories: categories,
            axisBorder: {
                show: false
            },
            axisTicks: {
                show: false
            },
            labels: {
                style: {
                    fontSize: "10px",
                    colors: "#A0ACBB"
                }
            },
        },
        yaxis: {
            labels: {
                formatter: (val) => `${val}`,
                offsetX: 0,
                offsetY: 0,
                style: {
                    colors: "#A0ACBB"
                }
            }
        },
        grid: {
            xaxis: {
                lines: {
                    show: false
                }
            },
            yaxis: {
                lines: {
                    show: false
                }
            },
            padding: {
                left: 35,
                right: 28
            },
        },
        dataLabels: {
            enabled: false
        },
        tooltip: {
            y: {
                formatter: (val) => `${val}`
            },
            style: {
                fontSize: "12px",
                fontFamily: "Inter"
            }
        },
        legend: {
            show: false,
            labels: {
                fontSize: "12px",
                colors: "#A0ACBB"
            },
            fontSize: "12px",
            fontFamily: "Inter"
        }
    };

    return chartOptions;
};
