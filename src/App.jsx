import { useMemo, useState } from "react";
import "./App.css";

const translations = {
  fr: {
    appTitle: "FitTrack Dashboard",
    subtitle: "Tableau de bord interactif bilingue sur les habitudes santé d’étudiants",
    syntheticNote:
      "Note : les données présentées sont synthétiques et générées pour ce devoir.",
    language: "Langue",
    french: "Français",
    english: "Anglais",
    overview: "Résumé",
    student: "Étudiant",
    week: "Semaine",
    activityTitle: "Minutes d’activité physique par jour",
    activityDescription:
      "Ce graphique à barres compare les minutes d’activité physique pour chaque jour de la semaine.",
    sleepTitle: "Qualité du sommeil pendant la semaine",
    sleepDescription:
      "Ce graphique linéaire montre l’évolution de la qualité du sommeil sur 10 pendant la semaine.",
    chooseStudent: "Choisir un étudiant",
    chooseMetric: "Choisir une mesure",
    activity: "Activité",
    steps: "Pas",
    minutes: "minutes",
    sleepScore: "Score de sommeil",
    averageActivity: "Moyenne activité",
    averageSleep: "Moyenne sommeil",
    bestDay: "Meilleure journée",
    dashboardDesign: "Choix de visualisation",
    context: "Contexte",
    clutterFree: "Clutter-free",
    contrast: "Contraste",
    contextText:
      "Les graphiques montrent des habitudes hebdomadaires simples afin d’aider l’utilisateur à comparer l’activité et le sommeil.",
    clutterText:
      "Les graphiques gardent seulement les éléments importants : titres, axes, données et légendes simples.",
    contrastText:
      "Les couleurs distinguent les graphiques, les cartes de résumé et les éléments interactifs.",
    monday: "Lun",
    tuesday: "Mar",
    wednesday: "Mer",
    thursday: "Jeu",
    friday: "Ven",
    saturday: "Sam",
    sunday: "Dim",
    footer: "Conçu par Luca Ferriss",
  },
  en: {
    appTitle: "FitTrack Dashboard",
    subtitle: "Bilingual interactive dashboard about student health habits",
    syntheticNote:
      "Note: the data shown is synthetic and generated for this assignment.",
    language: "Language",
    french: "French",
    english: "English",
    overview: "Overview",
    student: "Student",
    week: "Week",
    activityTitle: "Physical activity minutes per day",
    activityDescription:
      "This bar chart compares physical activity minutes for each day of the week.",
    sleepTitle: "Sleep quality during the week",
    sleepDescription:
      "This line chart shows the evolution of sleep quality out of 10 during the week.",
    chooseStudent: "Choose a student",
    chooseMetric: "Choose a metric",
    activity: "Activity",
    steps: "Steps",
    minutes: "minutes",
    sleepScore: "Sleep score",
    averageActivity: "Average activity",
    averageSleep: "Average sleep",
    bestDay: "Best day",
    dashboardDesign: "Visualization choices",
    context: "Context",
    clutterFree: "Clutter-free",
    contrast: "Contrast",
    contextText:
      "The charts show simple weekly habits to help users compare activity and sleep.",
    clutterText:
      "The charts keep only important elements: titles, axes, data, and simple legends.",
    contrastText:
      "Colours separate charts, summary cards, and interactive elements.",
    monday: "Mon",
    tuesday: "Tue",
    wednesday: "Wed",
    thursday: "Thu",
    friday: "Fri",
    saturday: "Sat",
    sunday: "Sun",
    footer: "Designed by Luca Ferriss",
  },
};

const rawData = {
  "Étudiant A": [
    { day: "monday", activity: 35, steps: 6200, sleep: 7 },
    { day: "tuesday", activity: 45, steps: 7800, sleep: 6 },
    { day: "wednesday", activity: 20, steps: 4100, sleep: 8 },
    { day: "thursday", activity: 50, steps: 8500, sleep: 5 },
    { day: "friday", activity: 30, steps: 5900, sleep: 7 },
    { day: "saturday", activity: 60, steps: 9400, sleep: 9 },
    { day: "sunday", activity: 40, steps: 7000, sleep: 8 },
  ],
  "Étudiant B": [
    { day: "monday", activity: 20, steps: 3800, sleep: 6 },
    { day: "tuesday", activity: 25, steps: 4600, sleep: 7 },
    { day: "wednesday", activity: 35, steps: 6100, sleep: 6 },
    { day: "thursday", activity: 30, steps: 5400, sleep: 8 },
    { day: "friday", activity: 45, steps: 8200, sleep: 7 },
    { day: "saturday", activity: 50, steps: 8800, sleep: 8 },
    { day: "sunday", activity: 25, steps: 4500, sleep: 6 },
  ],
  "Étudiant C": [
    { day: "monday", activity: 55, steps: 9200, sleep: 8 },
    { day: "tuesday", activity: 60, steps: 9800, sleep: 7 },
    { day: "wednesday", activity: 40, steps: 7400, sleep: 7 },
    { day: "thursday", activity: 35, steps: 6900, sleep: 6 },
    { day: "friday", activity: 70, steps: 11000, sleep: 8 },
    { day: "saturday", activity: 80, steps: 12500, sleep: 9 },
    { day: "sunday", activity: 45, steps: 8100, sleep: 8 },
  ],
};

function BarChart({ data, metric, labels }) {
  const maxValue = Math.max(...data.map((item) => item[metric]));

  return (
    <div className="chartArea">
      <div className="barChart">
        {data.map((item) => {
          const height = (item[metric] / maxValue) * 100;

          return (
            <div className="barGroup" key={item.day}>
              <div className="barValue">{item[metric]}</div>
              <div className="barTrack">
                <div className="bar" style={{ height: `${height}%` }}></div>
              </div>
              <div className="axisLabel">{labels[item.day]}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function LineChart({ data, labels }) {
  const width = 700;
  const height = 260;
  const padding = 35;

  const points = data.map((item, index) => {
    const x = padding + (index * (width - padding * 2)) / (data.length - 1);
    const y = height - padding - (item.sleep / 10) * (height - padding * 2);
    return { x, y, label: item.day, value: item.sleep };
  });

  const linePoints = points.map((point) => `${point.x},${point.y}`).join(" ");

  return (
    <div className="lineChartWrapper">
      <svg viewBox={`0 0 ${width} ${height}`} className="lineChart">
        <line x1={padding} y1={padding} x2={padding} y2={height - padding} className="axis" />
        <line
          x1={padding}
          y1={height - padding}
          x2={width - padding}
          y2={height - padding}
          className="axis"
        />

        {[2, 4, 6, 8, 10].map((value) => {
          const y = height - padding - (value / 10) * (height - padding * 2);
          return (
            <g key={value}>
              <line x1={padding} y1={y} x2={width - padding} y2={y} className="gridLine" />
              <text x={8} y={y + 4} className="chartText">
                {value}
              </text>
            </g>
          );
        })}

        <polyline points={linePoints} className="sleepLine" />

        {points.map((point) => (
          <g key={point.label}>
            <circle cx={point.x} cy={point.y} r="7" className="linePoint" />
            <text x={point.x - 10} y={point.y - 14} className="chartText">
              {point.value}
            </text>
            <text x={point.x - 16} y={height - 8} className="chartText">
              {labels[point.label]}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

function App() {
  const [language, setLanguage] = useState("fr");
  const [student, setStudent] = useState("Étudiant A");
  const [metric, setMetric] = useState("activity");

  const t = translations[language];
  const selectedData = rawData[student];

  const labels = {
    monday: t.monday,
    tuesday: t.tuesday,
    wednesday: t.wednesday,
    thursday: t.thursday,
    friday: t.friday,
    saturday: t.saturday,
    sunday: t.sunday,
  };

  const summary = useMemo(() => {
    const averageActivity =
      selectedData.reduce((sum, item) => sum + item.activity, 0) / selectedData.length;

    const averageSleep =
      selectedData.reduce((sum, item) => sum + item.sleep, 0) / selectedData.length;

    const bestDay = selectedData.reduce((best, item) =>
      item.activity > best.activity ? item : best
    );

    return {
      averageActivity: Math.round(averageActivity),
      averageSleep: averageSleep.toFixed(1),
      bestDay: labels[bestDay.day],
    };
  }, [selectedData, labels]);

  return (
    <div className="dashboard">
      <header className="header">
        <div>
          <p className="eyebrow">SEG3525 · Devoir 5</p>
          <h1>{t.appTitle}</h1>
          <p>{t.subtitle}</p>
        </div>

        <div className="languageBox">
          <label>{t.language}</label>
          <select value={language} onChange={(event) => setLanguage(event.target.value)}>
            <option value="fr">{t.french}</option>
            <option value="en">{t.english}</option>
          </select>
        </div>
      </header>

      <main>
        <section className="notice">
          <strong>{t.syntheticNote}</strong>
        </section>

        <section className="controls">
          <div className="controlCard">
            <label>{t.chooseStudent}</label>
            <select value={student} onChange={(event) => setStudent(event.target.value)}>
              <option>Étudiant A</option>
              <option>Étudiant B</option>
              <option>Étudiant C</option>
            </select>
          </div>

          <div className="controlCard">
            <label>{t.chooseMetric}</label>
            <select value={metric} onChange={(event) => setMetric(event.target.value)}>
              <option value="activity">{t.activity}</option>
              <option value="steps">{t.steps}</option>
            </select>
          </div>
        </section>

        <section className="summaryGrid">
          <article className="summaryCard">
            <span>{t.averageActivity}</span>
            <strong>{summary.averageActivity} min</strong>
          </article>

          <article className="summaryCard">
            <span>{t.averageSleep}</span>
            <strong>{summary.averageSleep} / 10</strong>
          </article>

          <article className="summaryCard">
            <span>{t.bestDay}</span>
            <strong>{summary.bestDay}</strong>
          </article>
        </section>

        <section className="chartsGrid">
          <article className="chartCard">
            <div className="chartHeader">
              <div>
                <h2>{metric === "activity" ? t.activityTitle : `${t.steps} par jour`}</h2>
                <p>{t.activityDescription}</p>
              </div>
              <span className="tag">Bar chart</span>
            </div>

            <BarChart data={selectedData} metric={metric} labels={labels} />
          </article>

          <article className="chartCard">
            <div className="chartHeader">
              <div>
                <h2>{t.sleepTitle}</h2>
                <p>{t.sleepDescription}</p>
              </div>
              <span className="tag">Line chart</span>
            </div>

            <LineChart data={selectedData} labels={labels} />
          </article>
        </section>

        <section className="designSection">
          <h2>{t.dashboardDesign}</h2>

          <div className="designGrid">
            <article>
              <h3>{t.context}</h3>
              <p>{t.contextText}</p>
            </article>

            <article>
              <h3>{t.clutterFree}</h3>
              <p>{t.clutterText}</p>
            </article>

            <article>
              <h3>{t.contrast}</h3>
              <p>{t.contrastText}</p>
            </article>
          </div>
        </section>
      </main>

      <footer>{t.footer}</footer>
    </div>
  );
}

export default App;