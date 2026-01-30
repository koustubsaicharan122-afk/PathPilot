let chartInstance = null;

async function generatePath() {
  const interest = document.getElementById("interest").value.trim();
  const skills = document.getElementById("skills").value.trim();
  const goal = document.getElementById("goal").value.trim();

  if (!interest || !skills || !goal) {
    alert("Please fill all fields");
    return;
  }

  const response = await fetch("http://127.0.0.1:5000/generate-path", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ interest, skills, goal })
  });

  const data = await response.json();

  /* ROADMAP */
  const roadmap = document.getElementById("roadmap");
  roadmap.innerHTML = "";

  let completed = 0;
  const total = data.roadmap.length;

  data.roadmap.forEach(step => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.innerText = step;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    checkbox.addEventListener("change", () => {
      completed += checkbox.checked ? 1 : -1;
      updateProgress(Math.round((completed / total) * 100));
    });

    li.appendChild(span);
    li.appendChild(checkbox);
    roadmap.appendChild(li);
  });

  updateProgress(0);

  /* GRAPH */
  drawGraph(data.roadmap);

  /* EXPLANATION */
  document.getElementById("aiReason").innerText = data.explanation;

  /* RESOURCES */
  document.getElementById("bookList").innerHTML = "";
  data.resources.books.forEach(book => {
    const li = document.createElement("li");
    li.innerText = book;
    document.getElementById("bookList").appendChild(li);
  });

  document.getElementById("videoList").innerHTML = "";
  data.resources.videos.forEach(link => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = link;
    a.target = "_blank";
    a.innerText = "Watch Video";
    li.appendChild(a);
    document.getElementById("videoList").appendChild(li);
  });
}

/* PROGRESS CHART */
function updateProgress(percent) {
  if (chartInstance) chartInstance.destroy();

  chartInstance = new Chart(
    document.getElementById("progressChart"),
    {
      type: "doughnut",
      data: {
        labels: ["Completed", "Remaining"],
        datasets: [{
          data: [percent, 100 - percent],
          backgroundColor: ["#3b82f6", "#f87171"]
        }]
      }
    }
  );
}

/* GRAPH */
function drawGraph(steps) {
  const graph = document.getElementById("graph");
  graph.innerHTML = "";

  steps.forEach((step, index) => {
    const node = document.createElement("div");
    node.className = "node";
    node.innerText = step;
    graph.appendChild(node);

    if (index < steps.length - 1) {
      const arrow = document.createElement("div");
      arrow.className = "arrow";
      arrow.innerText = "↓";
      graph.appendChild(arrow);
    }
  });
}
