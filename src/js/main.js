import "@picocss/pico/css/pico.min.css";
import { drawHorizontalBarChart } from "./drawChart.js";

drawHorizontalBarChart("myChart", [
  { label: "Label 1", value: 10 },
  { label: "Label 2", value: 20 },
  { label: "Label 3", value: 30 },
]);
