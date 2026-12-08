const steps = [
  [
    "goal",
    "What is your primary goal?",
    {
      automation: "Automate repetitive tasks",
      web: "Build a website or application",
      marketing: "Increase online visibility",
      cloud: "Improve infrastructure",
    },
  ],
  [
    "industry",
    "Which industry are you in?",
    {
      retail: "Retail / e-commerce",
      education: "Education",
      healthcare: "Healthcare",
      property: "Real estate",
      technology: "Technology",
      other: "Other",
    },
  ],
  [
    "budget",
    "What is your indicative budget?",
    {
      low: "Below INR 25,000",
      medium: "INR 25,000–100,000",
      high: "Above INR 100,000",
    },
  ],
  [
    "timeline",
    "What is your target timeline?",
    {
      fast: "Under one month",
      normal: "One to three months",
      long: "Three or more months",
    },
  ],
];
const $ = (id) => document.getElementById(id);
let answers = {},
  step = 0;
try {
  answers = JSON.parse(localStorage.getItem("cynbit-draft")) || {};
} catch {}
function save() {
  try {
    localStorage.setItem("cynbit-draft", JSON.stringify(answers));
  } catch {}
}
function render() {
  const [key, title, options] = steps[step];
  $("progress").textContent = `Step ${step + 1} of 4`;
  $("bar").value = step + 1;
  $("question").textContent = title;
  $("choices").replaceChildren();
  for (const [value, text] of Object.entries(options)) {
    const label = document.createElement("label"),
      input = document.createElement("input");
    input.type = "radio";
    input.name = key;
    input.value = value;
    input.required = true;
    input.checked = answers[key] === value;
    input.onchange = () => {
      answers[key] = value;
      save();
    };
    label.append(input, document.createTextNode(text));
    $("choices").append(label);
  }
  $("back").disabled = step === 0;
  $("next").textContent = step === 3 ? "Generate blueprint" : "Continue";
  $("question").focus();
}
$("wizard").onsubmit = (e) => {
  e.preventDefault();
  if (step < 3) {
    step++;
    render();
    return;
  }
  const r = recommend(answers);
  $("wizard").hidden = true;
  $("result").hidden = false;
  $("service").textContent = r.service;
  $("details").replaceChildren();
  for (const [k, v] of Object.entries({
    Scope: r.scope,
    "Target timeline": r.timeline,
    "Suggested stack": r.stack,
    "Core features": r.features.join(" • "),
    "Industry consideration": r.industry,
    "Next steps": r.risk,
  })) {
    const p = document.createElement("p"),
      b = document.createElement("strong");
    b.textContent = k + ": ";
    p.append(b, document.createTextNode(v));
    $("details").append(p);
  }
  $("service").setAttribute("tabindex", "-1");
  $("service").focus();
};
$("back").onclick = () => {
  if (step > 0) {
    step--;
    render();
  }
};
$("restart").onclick = () => {
  answers = {};
  save();
  step = 0;
  $("result").hidden = true;
  $("wizard").hidden = false;
  render();
};
$("print").onclick = () => window.print();
render();
