import {
  BookOpen,
  Users,
  Target,
  Laptop,
  TrendingUp,
  ArrowDown,
} from "lucide-react";
const stages = [
  [
    BookOpen,
    "Poznaj moje podejście",
    "Zobacz, jak ćwiczymy rozmowę na zajęciach.",
  ],
  [
    Users,
    "Wybierz formę nauki",
    "Dla firmy, indywidualnie lub w małej grupie.",
  ],
  [
    Target,
    "Określ swoje potrzeby",
    "W jakiej sytuacji najczęściej brakuje Ci słów?",
  ],
  [
    Laptop,
    "Ustalmy plan nauki",
    "Dobierzemy tematy i ćwiczenia do Twoich celów.",
  ],
  [
    TrendingUp,
    "Rozwijaj swój angielski",
    "Wracaj do poznanych zwrotów w pracy i na co dzień.",
  ],
];
export default function LearningPath() {
  return (
    <section id="droga" aria-labelledby="path-title">
      <div className="wrap">
        <h2 id="path-title">Jak zacząć naukę?</h2>
        <ol>
          {stages.map(([Icon, title, desc], i) => (
            <li key={title}>
              {i > 0 && <ArrowDown className="down" aria-hidden="true" />}
              <span>
                <Icon strokeWidth={1.65} aria-hidden="true" />
              </span>
              <div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
