"use client";
import { useEffect } from "react";
import { Chart } from "chart.js/auto";

export default function DashboardChart() {
  useEffect(() => {
    const ctx = document.getElementById("myChart");
    new Chart(ctx, {
      type: "bar",
      data: {
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri"],
        datasets: [
          {
            label: "Users",
            data: [12, 19, 3, 5, 2],
            backgroundColor: "rgba(54, 162, 235, 0.5)",
          },
        ],
      },
    });
  }, []);

  return <canvas id="myChart" width="400" height="200"></canvas>;
}
