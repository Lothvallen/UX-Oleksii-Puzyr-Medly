
import { useMemo, useState } from "react";
import type {
  Screen,
  Language,
  Medicine,
  DoseStatus,
  NewMedicinePayload,
} from "./types";

import {
  medicines,
  scheduleByDay,
  initialStatuses,
} from "./data";

import Home from "./pages/Home";
import CalendarScreen from "./pages/CalendarScreen";
import AddMedicine from "./pages/AddMedicine";
import ListScreen from "./pages/ListScreen";
import DetailScreen from "./pages/DetailScreen";

function getWeekDates(weekOffset: number) {
  const monday = new Date(2026, 10, 9 + weekOffset * 7);

  return Array.from(
    { length: 7 },
    (_, index) =>
      new Date(
        monday.getFullYear(),
        monday.getMonth(),
        monday.getDate() + index
      )
  );
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [history, setHistory] = useState<Screen[]>([]);
  const [language, setLanguage] = useState<Language>("SK");
  const [transitionKey, setTransitionKey] = useState(0);
  const [selectedDay, setSelectedDay] = useState(4);
  const [selectedMedicine, setSelectedMedicine] = useState<Medicine>(
    medicines[0]
  );
  const [selectedFromAdded, setSelectedFromAdded] =
    useState<Medicine | null>(null);

  const [statuses, setStatuses] =
    useState<Record<number, DoseStatus[]>>(initialStatuses);

  const [schedule, setSchedule] = useState<Record<number, Medicine[]>>(
    () =>
      Object.fromEntries(
        scheduleByDay.map((ids, day) => [
          day,
          ids
            .map(
              (id) =>
                medicines.find((medicine) => medicine.id === id)!
            )
            .filter(Boolean),
        ])
      )
  );

  const scrollPhoneToTop = () => {
    requestAnimationFrame(() => {
      document
        .querySelector<HTMLElement>(".app-shell")
        ?.scrollTo({ top: 0, behavior: "smooth" });
    });
  };

  const navigate = (next: Screen) => {
    setHistory((current) => [...current, screen]);
    setScreen(next);
    setTransitionKey((value) => value + 1);
    scrollPhoneToTop();
  };

  const openCalendar = (day: number) => {
    setSelectedDay(day);
    navigate("calendar");
  };

  const openDetail = (medicine: Medicine) => {
    setSelectedMedicine(medicine);
    navigate("detail");
  };

  const addMedicine = ({
    medicine,
    days,
    status,
  }: NewMedicinePayload) => {
    setSchedule((current) => {
      const next = { ...current };

      days.forEach((day) => {
        next[day] = [...(next[day] ?? []), medicine];
      });

      return next;
    });

    setStatuses((current) => {
      const next = { ...current };

      days.forEach((day) => {
        next[day] = [...(next[day] ?? []), status];
      });

      return next;
    });

    setSelectedDay(days[0]);
    setSelectedFromAdded(null);
    navigate("calendar");
  };

  const chooseFromAdded = (medicine: Medicine) => {
    setSelectedFromAdded(medicine);
    back();
  };

  const back = () => {
    const previous = history.at(-1) ?? "home";

    setHistory((current) => current.slice(0, -1));
    setScreen(previous);
    setTransitionKey((value) => value + 1);
    scrollPhoneToTop();
  };

  const content = useMemo(() => {
    if (screen === "home") {
      return (
        <Home
          language={language}
          onCalendar={openCalendar}
          onLanguage={setLanguage}
          statuses={statuses}
          getWeekDates={getWeekDates}
        />
      );
    }

    if (screen === "calendar") {
      return (
        <CalendarScreen
          initialDay={selectedDay}
          language={language}
          onAdd={() => {
            setSelectedFromAdded(null);
            navigate("add");
          }}
          onBack={back}
          onDetail={openDetail}
          onStatuses={setStatuses}
          schedule={schedule}
          statuses={statuses}
          getWeekDates={getWeekDates}
        />
      );
    }

    if (screen === "add") {
      return (
        <AddMedicine
          defaultDay={selectedDay}
          initialMedicine={selectedFromAdded}
          language={language}
          onBack={back}
          onSave={addMedicine}
          onSearch={() => navigate("search")}
        />
      );
    }

    if (screen === "search") {
      return (
        <ListScreen
          added
          language={language}
          onBack={back}
          onDetail={openDetail}
          onSelect={chooseFromAdded}
          selectMode
        />
      );
    }

    if (screen === "added") {
      return (
        <ListScreen
          added
          language={language}
          onBack={back}
          onDetail={openDetail}
        />
      );
    }

    return (
      <DetailScreen
        language={language}
        medicine={selectedMedicine}
        onBack={back}
      />
    );
  }, [
    screen,
    language,
    history,
    selectedDay,
    selectedMedicine,
    selectedFromAdded,
    statuses,
    schedule,
  ]);

  return (
    <main className="app-shell">
      <div className="screen-transition" key={transitionKey}>
        {content}
      </div>
    </main>
  );
}
