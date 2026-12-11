/* =========================================
   TOTAL ATTENDANCE
========================================= */

const attendanceChart =
    document.getElementById("attendanceChart");

new Chart(attendanceChart, {

    type: "line",

    data: {

        labels: [
            "Jan 1",
            "Jan 4",
            "Jan 7",
            "Jan 10",
            "Jan 13",
            "Jan 16",
            "Jan 19",
            "Jan 22",
            "Jan 25",
            "Jan 28"
        ],

        datasets: [

            {
                data: [
                    44,
                    45,
                    42,
                    44,
                    45,
                    45,
                    44,
                    46,
                    47,
                    45
                ],

                borderColor: "#2ed58a",

                backgroundColor:
                    "rgba(46,213,138,0.08)",

                borderWidth: 2,

                fill: true,

                tension: 0.45,

                pointRadius: 3,

                pointBackgroundColor:
                    "#ffffff",

                pointBorderColor:
                    "#2ed58a",

                pointBorderWidth: 2
            }

        ]
    },

    options: {

        responsive: true,

        maintainAspectRatio: false,

        plugins: {
            legend: {
                display: false
            }
        },

        scales: {

            y: {
                min: 38,
                max: 48,

                ticks: {
                    stepSize: 2,

                    font: {
                        size: 9
                    },

                    color: "#999"
                },

                grid: {
                    color: "#edf0f1"
                }
            },

            x: {

                ticks: {
                    font: {
                        size: 8
                    },

                    color: "#999"
                },

                grid: {
                    color: "#f0f2f3"
                }
            }
        }
    }

});


/* =========================================
   STUDENTS BY CLASS
========================================= */

const classChart =
    document.getElementById("classChart");

new Chart(classChart, {

    type: "bar",

    data: {

        labels: [
            "I",
            "II",
            "III",
            "IV",
            "V",
            "VI",
            "VII",
            "VIII",
            "IX",
            "X"
        ],

        datasets: [

            {
                data: [
                    17,
                    18,
                    17,
                    18,
                    19,
                    17,
                    16,
                    20,
                    19,
                    17
                ],

                backgroundColor: [
                    "#e9eded",
                    "#e9eded",
                    "#e9eded",
                    "#e9eded",
                    "#e9eded",
                    "#2ed58a",
                    "#e9eded",
                    "#e9eded",
                    "#e9eded",
                    "#e9eded"
                ],

                borderRadius: 5,

                borderSkipped: false
            }

        ]
    },

    options: {

        responsive: true,

        maintainAspectRatio: false,

        plugins: {
            legend: {
                display: false
            }
        },

        scales: {

            y: {
                min: 10,
                max: 20,

                ticks: {
                    stepSize: 2,

                    font: {
                        size: 8
                    },

                    color: "#999"
                },

                grid: {
                    display: false
                }
            },

            x: {

                grid: {
                    display: false
                },

                ticks: {
                    font: {
                        size: 8
                    },

                    color: "#999"
                }
            }
        }
    }

});


/* =========================================
   STUDENTS BY GENDER
========================================= */
/*
const genderChart =
    document.getElementById("genderChart");

new Chart(genderChart, {

    type: "doughnut",

    data: {

        labels: [
            "Male",
            "Female"
        ],

        datasets: [

            {
                data: [
                    55,
                    45
                ],

                backgroundColor: [
                    "#2ed58a",
                    "#172535"
                ],

                borderWidth: 0,

                spacing: 0
            }

        ]
    },

    options: {

        responsive: true,

        maintainAspectRatio: false,

        cutout: "0%",

        plugins: {

            legend: {
                display: false
            }
        }
    }

});


/* =========================================
   WEEKLY ABSENT
========================================= */

const weeklyChart =
    document.getElementById("weeklyChart");

new Chart(weeklyChart, {

    type: "radar",

    data: {

        labels: [
            "Mon",
            "Tue",
            "Wed",
            "Thu",
            "Fri",
            "Sat",
            "Sun"
        ],

        datasets: [

            {
                data: [
                    7,
                    6,
                    6,
                    3,
                    4,
                    8,
                    2
                ],

                borderColor: "#2ed58a",

                backgroundColor:
                    "rgba(46,213,138,0.20)",

                borderWidth: 2,

                pointRadius: 0
            }

        ]
    },

    options: {

        responsive: true,

        maintainAspectRatio: false,

        plugins: {
            legend: {
                display: false
            }
        },

        scales: {

            r: {

                min: 0,
                max: 8,

                ticks: {
                    stepSize: 2,

                    font: {
                        size: 8
                    },

                    color: "#777",

                    backdropColor: "transparent"
                },

                grid: {
                    color: "#e5e8e9"
                },

                angleLines: {
                    color: "#e5e8e9"
                },

                pointLabels: {
                    font: {
                        size: 9
                    },

                    color: "#555"
                }
            }
        }
    }

});
