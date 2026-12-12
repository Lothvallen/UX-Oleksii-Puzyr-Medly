import { useMemo, useState } from "react";

type Screen = "home" | "calendar" | "add" | "search" | "added" | "detail";
type MedicineKind = "tablet" | "capsule" | "liquid" | "injection";
type Language = "SK" | "EN" | "RU";
type DoseStatus = "required" | "optional" | "done";

type Medicine = {
  id: string;
  kind: MedicineKind;
  name: Record<Language, string>;
  description: Record<Language, string>;
  use: Record<Language, string>;
  missed: Record<Language, string>;
  caution: Record<Language, string>;
  source: string;
  sourceLabel: string;
};

type NewMedicinePayload = {
  medicine: Medicine;
  days: number[];
  status: Exclude<DoseStatus, "done">;
};

const A = "/assets";

const ui = {
  SK: {
    adviceTitle: "Užitočné rady pre vás dnes",
    advice: "Ak si nie ste istí, či ste dávku užili, neužívajte ďalšiu bez overenia záznamu alebo pokynov pre konkrétny liek.",
    back: "Späť",
    addMedicine: "Pridať liek",
    previousWeek: "Predchádzajúci týždeň",
    nextWeek: "Nasledujúci týždeň",
    week: "týždeň",
    take: "Užiť",
    skip: "Preskočiť",
    allDone: "Všetky naplánované lieky pre tento deň sú označené.",
    name: "Názov",
    medicineName: "Názov lieku",
    chooseAdded: "Vyberte z pridaných",
    dosage: "Dávkovanie",
    medicineType: "Druh lieku",
    tablet: "Tableta",
    capsule: "Kapsula",
    liquid: "Tekutina",
    injection: "Injekcia",
    repeat: "Opakovať",
    once: "Jednorazovo",
    daily: "Každý deň",
    everyOther: "Každý druhý deň",
    byWeekday: "Podľa dňa v týždni",
    start: "Štart",
    end: "Koniec",
    taper: "Postupne znižovať dávku",
    steps: "Počet krokov",
    interval: "Interval",
    days7: "7 dní",
    days14: "14 dní",
    appointment: "Pripomienka lekárskej prehliadky",
    appointmentHint: "Napr. po ukončení liečby",
    save: "Uložiť zmeny",
    scan: "Skenovať čiarový kód",
    scanHint: "Umiestnite čiarový kód balenia do rámčeka.",
    scanDemo: "Použiť ukážkový výsledok",
    added: "Pridané",
    search: "Vyhľadať liek",
    details: "Podrobný popis",
    notFound: "Liek sa nenašiel",
    notFoundHint: "Skontrolujte názov. Nespoliehajte sa na neoverené informácie.",
    contact: "Kontaktovať odborníka",
    allInfo: "Informácie o lieku",
    verified: "Dôveryhodná informácia",
    missedDose: "Vynechaná dávka",
    uncertainty: "Nie ste si istí, či ste liek užili?",
    uncertaintyText: "Neužívajte ďalšiu dávku len na základe odhadu. Overte záznam a kontaktujte lekárnika alebo lekára.",
    source: "Oficiálny zdroj",
    specialist: "Požiadajte o pomoc špecialistu",
    expertHelp: "Odborná pomoc",
    emergency: "Naliehavý stav: 155",
    pharmacist: "Zavolať lekárnikovi",
    emergencyHint: "Pri strate vedomia, ťažkostiach s dýchaním alebo inom závažnom stave volajte tiesňovú linku.",
    notificationsOn: "Vypnúť pripomienky",
    notificationsOff: "Zapnúť pripomienky",
    noSuggestions: "Žiadny zodpovedajúci liek",
    skipChoiceTitle: "Možno túto dávku preskočiť?",
    skipChoiceHint: "Toto určí, či bude liek v kalendári označený bielym alebo červeným bodom.",
    maySkip: "Áno, možno preskočiť",
    mustTake: "Nie, dávka je povinná",
    tabletUnit: ["1/4 tablety", "1/2 tablety", "3/4 tablety", "1 tableta", "2 tablety"],
    capsuleUnit: ["1 kapsula", "2 kapsuly", "3 kapsuly"],
    liquidUnit: ["1 porcia", "2 porcie", "3 porcie"],
    injectionUnit: ["1 injekcia", "2 injekcie", "3 injekcie"],
  },
  EN: {
    adviceTitle: "Useful advice for today",
    advice: "If you are unsure whether you took a dose, do not take another one until you check your record or the instructions for that medicine.",
    back: "Back",
    addMedicine: "Add medicine",
    previousWeek: "Previous week",
    nextWeek: "Next week",
    week: "week",
    take: "Take",
    skip: "Skip",
    allDone: "All scheduled medicines for this day have been marked.",
    name: "Name",
    medicineName: "Medicine name",
    chooseAdded: "Choose from added medicines",
    dosage: "Dosage",
    medicineType: "Medicine type",
    tablet: "Tablet",
    capsule: "Capsule",
    liquid: "Liquid",
    injection: "Injection",
    repeat: "Repeat",
    once: "Once",
    daily: "Every day",
    everyOther: "Every other day",
    byWeekday: "By day of week",
    start: "Start",
    end: "End",
    taper: "Gradually reduce the dose",
    steps: "Number of steps",
    interval: "Interval",
    days7: "7 days",
    days14: "14 days",
    appointment: "Medical appointment reminder",
    appointmentHint: "For example, after treatment",
    save: "Save changes",
    scan: "Scan barcode",
    scanHint: "Place the package barcode inside the frame.",
    scanDemo: "Use demo result",
    added: "Added",
    search: "Search medicine",
    details: "Detailed description",
    notFound: "Medicine not found",
    notFoundHint: "Check the name. Do not rely on unverified information.",
    contact: "Contact a professional",
    allInfo: "Medicine information",
    verified: "Trusted information",
    missedDose: "Missed dose",
    uncertainty: "Not sure whether you took it?",
    uncertaintyText: "Do not take another dose based on a guess. Check your record and contact a pharmacist or doctor.",
    source: "Official source",
    specialist: "Ask a healthcare professional",
    expertHelp: "Professional help",
    emergency: "Emergency: 112",
    pharmacist: "Call a pharmacist",
    emergencyHint: "Call emergency services for loss of consciousness, trouble breathing, or another serious condition.",
    notificationsOn: "Turn reminders off",
    notificationsOff: "Turn reminders on",
    noSuggestions: "No matching medicine",
    skipChoiceTitle: "Can this dose be skipped?",
    skipChoiceHint: "This determines whether the medicine has a white or red dot in the calendar.",
    maySkip: "Yes, it may be skipped",
    mustTake: "No, the dose is required",
    tabletUnit: ["1/4 tablet", "1/2 tablet", "3/4 tablet", "1 tablet", "2 tablets"],
    capsuleUnit: ["1 capsule", "2 capsules", "3 capsules"],
    liquidUnit: ["1 portion", "2 portions", "3 portions"],
    injectionUnit: ["1 injection", "2 injections", "3 injections"],
  },
  RU: {
    adviceTitle: "Полезный совет на сегодня",
    advice: "Если вы не уверены, приняли ли дозу, не принимайте ещё одну, пока не проверите запись или инструкцию конкретного лекарства.",
    back: "Назад",
    addMedicine: "Добавить лекарство",
    previousWeek: "Предыдущая неделя",
    nextWeek: "Следующая неделя",
    week: "неделя",
    take: "Принять",
    skip: "Пропустить",
    allDone: "Все запланированные лекарства на этот день отмечены.",
    name: "Название",
    medicineName: "Название лекарства",
    chooseAdded: "Выбрать из добавленных",
    dosage: "Дозировка",
    medicineType: "Тип лекарства",
    tablet: "Таблетка",
    capsule: "Капсула",
    liquid: "Жидкость",
    injection: "Инъекция",
    repeat: "Повторять",
    once: "Однократно",
    daily: "Каждый день",
    everyOther: "Через день",
    byWeekday: "По дням недели",
    start: "Начало",
    end: "Конец",
    taper: "Постепенно снижать дозу",
    steps: "Количество этапов",
    interval: "Интервал",
    days7: "7 дней",
    days14: "14 дней",
    appointment: "Напоминание о визите к врачу",
    appointmentHint: "Например, после завершения лечения",
    save: "Сохранить изменения",
    scan: "Сканировать штрихкод",
    scanHint: "Поместите штрихкод упаковки внутрь рамки.",
    scanDemo: "Использовать пример",
    added: "Добавленные",
    search: "Поиск лекарства",
    details: "Подробное описание",
    notFound: "Лекарство не найдено",
    notFoundHint: "Проверьте название. Не полагайтесь на непроверенную информацию.",
    contact: "Связаться со специалистом",
    allInfo: "Информация о лекарстве",
    verified: "Надёжная информация",
    missedDose: "Пропущенная доза",
    uncertainty: "Не уверены, приняли ли лекарство?",
    uncertaintyText: "Не принимайте ещё одну дозу наугад. Проверьте запись и свяжитесь с фармацевтом или врачом.",
    source: "Официальный источник",
    specialist: "Обратиться за помощью к специалисту",
    expertHelp: "Помощь специалиста",
    emergency: "Экстренная помощь: 112",
    pharmacist: "Позвонить фармацевту",
    emergencyHint: "При потере сознания, затруднении дыхания или другом тяжёлом состоянии вызывайте экстренную помощь.",
    notificationsOn: "Выключить напоминания",
    notificationsOff: "Включить напоминания",
    noSuggestions: "Совпадений не найдено",
    skipChoiceTitle: "Можно пропустить эту дозу?",
    skipChoiceHint: "От этого зависит, будет лекарство отмечено белой или красной точкой в календаре.",
    maySkip: "Да, можно пропустить",
    mustTake: "Нет, приём обязателен",
    tabletUnit: ["1/4 таблетки", "1/2 таблетки", "3/4 таблетки", "1 таблетка", "2 таблетки"],
    capsuleUnit: ["1 капсула", "2 капсулы", "3 капсулы"],
    liquidUnit: ["1 порция", "2 порции", "3 порции"],
    injectionUnit: ["1 инъекция", "2 инъекции", "3 инъекции"],
  },
} as const;

const weekDays: Record<Language, string[]> = {
  SK: ["Po", "Ut", "St.", "Št", "Pi", "So", "Ne"],
  EN: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"],
  RU: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"],
};

const medicines: Medicine[] = [
  {
    id: "paracetamol",
    kind: "tablet",
    name: { SK: "Paracetamol 500 mg", EN: "Paracetamol 500 mg", RU: "Парацетамол 500 мг" },
    description: { SK: "Liek proti bolesti a horúčke", EN: "Pain and fever medicine", RU: "Средство от боли и жара" },
    use: {
      SK: "Paracetamol sa používa na krátkodobú liečbu miernej až strednej bolesti a horúčky.",
      EN: "Paracetamol is used for short-term relief of mild to moderate pain and fever.",
      RU: "Парацетамол применяют для кратковременного облегчения лёгкой и умеренной боли и снижения температуры.",
    },
    missed: {
      SK: "Vynechanú dávku užite, keď si spomeniete, ak sa už neblíži čas ďalšej dávky. Neužívajte dvojnásobnú dávku a dodržte odstup uvedený v príbalovom letáku.",
      EN: "Take the missed dose when you remember unless it is nearly time for the next dose. Do not take a double dose and keep the interval stated in the leaflet.",
      RU: "Примите пропущенную дозу, когда вспомните, если уже не приближается время следующей. Не принимайте двойную дозу и соблюдайте интервал из инструкции.",
    },
    caution: {
      SK: "Neprekračujte dávku na obale. Súbežné užívanie viacerých prípravkov s paracetamolom môže poškodiť pečeň.",
      EN: "Do not exceed the dose on the package. Taking several paracetamol-containing products can damage the liver.",
      RU: "Не превышайте дозу на упаковке. Одновременный приём нескольких средств с парацетамолом может повредить печень.",
    },
    source: "https://www.nhs.uk/medicines/paracetamol-for-adults/how-and-when-to-take-paracetamol-for-adults/",
    sourceLabel: "NHS — Paracetamol for adults",
  },
  {
    id: "ibuprofen",
    kind: "capsule",
    name: { SK: "Ibuprofén 400 mg", EN: "Ibuprofen 400 mg", RU: "Ибупрофен 400 мг" },
    description: { SK: "Protizápalový liek proti bolesti", EN: "Anti-inflammatory painkiller", RU: "Противовоспалительное обезболивающее" },
    use: {
      SK: "Ibuprofen je nesteroidový protizápalový liek na bolesť, zápal a horúčku.",
      EN: "Ibuprofen is a non-steroidal anti-inflammatory medicine for pain, inflammation, and fever.",
      RU: "Ибупрофен — нестероидное противовоспалительное средство от боли, воспаления и жара.",
    },
    missed: {
      SK: "Ak ho užívate pravidelne, užite dávku po spomenutí, pokiaľ sa neblíži ďalšia. Neužívajte dve dávky naraz.",
      EN: "If taking it regularly, take the dose when remembered unless the next one is due soon. Do not take two doses together.",
      RU: "При регулярном приёме примите дозу, когда вспомните, если следующая не должна быть скоро. Не принимайте две дозы вместе.",
    },
    caution: {
      SK: "Nie je vhodný pre každého, najmä pri žalúdočnom vrede, niektorých ochoreniach srdca a v neskorom tehotenstve. Overte si vhodnosť u lekárnika.",
      EN: "It is not suitable for everyone, especially with stomach ulcers, some heart conditions, or late pregnancy. Check with a pharmacist.",
      RU: "Подходит не всем, особенно при язве желудка, некоторых болезнях сердца и на поздних сроках беременности. Уточните у фармацевта.",
    },
    source: "https://www.nhs.uk/medicines/ibuprofen-for-adults/",
    sourceLabel: "NHS — Ibuprofen for adults",
  },
  {
    id: "amoxicillin",
    kind: "capsule",
    name: { SK: "Amoxicilín 500 mg", EN: "Amoxicillin 500 mg", RU: "Амоксициллин 500 мг" },
    description: { SK: "Penicilínové antibiotikum", EN: "Penicillin antibiotic", RU: "Антибиотик пенициллинового ряда" },
    use: {
      SK: "Amoxicilín je antibiotikum na liečbu vybraných bakteriálnych infekcií. Užívajte ho presne podľa predpisu.",
      EN: "Amoxicillin is an antibiotic for selected bacterial infections. Take it exactly as prescribed.",
      RU: "Амоксициллин — антибиотик для лечения определённых бактериальных инфекций. Принимайте строго по назначению.",
    },
    missed: {
      SK: "Užite vynechanú dávku hneď, ako si spomeniete, potom pred ďalšou dávkou počkajte približne 4 hodiny. Neužívajte dvojnásobnú dávku.",
      EN: "Take the missed dose as soon as you remember, then wait about 4 hours before the next dose. Do not take a double dose.",
      RU: "Примите пропущенную дозу, как только вспомните, затем подождите около 4 часов до следующей. Не принимайте двойную дозу.",
    },
    caution: {
      SK: "Dokončite predpísaný cyklus. Pri opuchu tváre, hrdla alebo ťažkostiach s dýchaním vyhľadajte okamžitú pomoc.",
      EN: "Finish the prescribed course. Seek urgent help for swelling of the face or throat, or difficulty breathing.",
      RU: "Завершите назначенный курс. При отёке лица или горла либо затруднении дыхания срочно обратитесь за помощью.",
    },
    source: "https://www.nhs.uk/medicines/amoxicillin/how-and-when-to-take-amoxicillin/",
    sourceLabel: "NHS — Amoxicillin",
  },
  {
    id: "atorvastatin",
    kind: "tablet",
    name: { SK: "Atorvastatín 20 mg", EN: "Atorvastatin 20 mg", RU: "Аторвастатин 20 мг" },
    description: { SK: "Liek na zníženie cholesterolu", EN: "Cholesterol-lowering medicine", RU: "Средство для снижения холестерина" },
    use: {
      SK: "Atorvastatín znižuje cholesterol a pomáha predchádzať srdcovo-cievnym ochoreniam.",
      EN: "Atorvastatin lowers cholesterol and helps prevent cardiovascular disease.",
      RU: "Аторвастатин снижает холестерин и помогает предотвращать сердечно-сосудистые заболевания.",
    },
    missed: {
      SK: "Ak zabudnete dávku, vynechajte ju a ďalšiu užite v obvyklom čase nasledujúci deň. Neužívajte dvojnásobnú dávku.",
      EN: "If you forget a dose, skip it and take the next dose at the usual time the following day. Do not take a double dose.",
      RU: "Если пропустили дозу, не принимайте её, а следующую примите в обычное время на следующий день. Не удваивайте дозу.",
    },
    caution: {
      SK: "Nevysvetliteľná svalová bolesť alebo slabosť môže vyžadovať konzultáciu s lekárom.",
      EN: "Unexplained muscle pain or weakness may require medical advice.",
      RU: "Необъяснимая мышечная боль или слабость требует консультации врача.",
    },
    source: "https://www.nhs.uk/medicines/atorvastatin/how-and-when-to-take-atorvastatin/",
    sourceLabel: "NHS — Atorvastatin",
  },
  {
    id: "levothyroxine",
    kind: "tablet",
    name: { SK: "Levotyroxín 50 μg", EN: "Levothyroxine 50 μg", RU: "Левотироксин 50 мкг" },
    description: { SK: "Hormón štítnej žľazy", EN: "Thyroid hormone medicine", RU: "Препарат гормона щитовидной железы" },
    use: {
      SK: "Levotyroxín nahrádza hormón štítnej žľazy pri zníženej funkcii štítnej žľazy.",
      EN: "Levothyroxine replaces thyroid hormone in an underactive thyroid.",
      RU: "Левотироксин восполняет гормон щитовидной железы при гипотиреозе.",
    },
    missed: {
      SK: "Užite dávku, keď si spomeniete, ak už nie je takmer čas na ďalšiu. Neužívajte dve dávky naraz bez pokynu lekára.",
      EN: "Take it when remembered unless it is nearly time for the next dose. Do not take two doses together unless your doctor says so.",
      RU: "Примите дозу, когда вспомните, если уже не близко время следующей. Не принимайте две дозы вместе без указания врача.",
    },
    caution: {
      SK: "Užívajte konzistentne nalačno podľa pokynov a oddeľte od niektorých doplnkov, napríklad vápnika a železa.",
      EN: "Take consistently on an empty stomach as directed and separate it from some supplements such as calcium and iron.",
      RU: "Принимайте натощак по инструкции и отдельно от некоторых добавок, например кальция и железа.",
    },
    source: "https://www.nhs.uk/medicines/levothyroxine/",
    sourceLabel: "NHS — Levothyroxine",
  },
  {
    id: "metformin",
    kind: "tablet",
    name: { SK: "Metformín 500 mg", EN: "Metformin 500 mg", RU: "Метформин 500 мг" },
    description: { SK: "Liek na cukrovku 2. typu", EN: "Type 2 diabetes medicine", RU: "Препарат при диабете 2 типа" },
    use: {
      SK: "Metformín pomáha znižovať hladinu cukru v krvi pri cukrovke 2. typu.",
      EN: "Metformin helps lower blood sugar in type 2 diabetes.",
      RU: "Метформин помогает снижать сахар в крови при диабете 2 типа.",
    },
    missed: {
      SK: "Vynechanú dávku preskočte a ďalšiu užite v obvyklom čase. Neužívajte dvojnásobnú dávku.",
      EN: "Skip the missed dose and take the next one at the usual time. Do not take a double dose.",
      RU: "Пропустите забытую дозу и примите следующую в обычное время. Не принимайте двойную дозу.",
    },
    caution: {
      SK: "Zvyčajne sa užíva s jedlom. Pri výraznej dehydratácii alebo závažnom ochorení kontaktujte lekára.",
      EN: "It is usually taken with food. Contact a doctor during significant dehydration or serious illness.",
      RU: "Обычно принимается с пищей. При сильном обезвоживании или серьёзном заболевании свяжитесь с врачом.",
    },
    source: "https://www.nhs.uk/medicines/metformin/how-and-when-to-take-metformin/",
    sourceLabel: "NHS — Metformin",
  },
];

const scheduleByDay = [
  ["levothyroxine", "paracetamol"],
  ["metformin", "atorvastatin"],
  ["ibuprofen", "metformin"],
  ["amoxicillin", "paracetamol", "metformin"],
  ["amoxicillin", "ibuprofen", "metformin", "atorvastatin"],
  ["levothyroxine", "metformin"],
  ["paracetamol", "atorvastatin"],
];

const initialStatuses: Record<number, DoseStatus[]> = {
  0: ["done", "optional"],
  1: ["required", "done"],
  2: ["required", "optional"],
  3: ["required", "optional", "optional"],
  4: ["done", "done", "required", "optional"],
  5: ["done", "required"],
  6: ["optional", "optional"],
};

function Icon({ file, className = "" }: { file: string; className?: string }) {
  return <img alt="" className={className} draggable={false} src={`${A}/${file}`} />;
}

function BackButton({ onClick, label }: { onClick: () => void; label: string }) {
  return <button className="back-button" onClick={onClick} type="button">{label}</button>;
}

function DotRow({ statuses }: { statuses: DoseStatus[] }) {
  return (
    <span className="dots" aria-hidden="true">
      {statuses.map((status, index) => <i className={status} key={`${status}-${index}`} />)}
    </span>
  );
}

function WeekStrip({
  language,
  selected,
  onSelect,
  statuses,
  dates,
}: {
  language: Language;
  selected: number;
  onSelect: (day: number) => void;
  statuses: Record<number, DoseStatus[]>;
  dates: Date[];
}) {
  return (
    <div className="week-strip">
      {weekDays[language].map((day, index) => (
        <button
          aria-label={`${day} ${dates[index].getDate()}`}
          className={`day ${selected === index ? "selected" : ""}`}
          key={day}
          onClick={() => onSelect(index)}
          type="button"
        >
          <strong>{day}</strong>
          <span>{dates[index].getDate()}</span>
          <DotRow statuses={statuses[index]} />
        </button>
      ))}
    </div>
  );
}

function getWeekDates(weekOffset: number) {
  const monday = new Date(2026, 10, 9 + weekOffset * 7);
  return Array.from({ length: 7 }, (_, index) => new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + index));
}

function Home({
  language,
  onLanguage,
  onCalendar,
  statuses,
}: {
  language: Language;
  onLanguage: (language: Language) => void;
  onCalendar: (day: number) => void;
  statuses: Record<number, DoseStatus[]>;
}) {
  const [bell, setBell] = useState(true);
  const t = ui[language];
  const dates = getWeekDates(0);
  return (
    <section className="screen home-screen" aria-label="Medly">
      <header className="home-header">
        <h1>Medly</h1>
        <div className="header-actions">
          <label className="language-picker">
            <span className="sr-only">Language</span>
            <select value={language} onChange={(event) => onLanguage(event.target.value as Language)}>
              <option>SK</option><option>EN</option><option>RU</option>
            </select>
          </label>
          <span className="profile-dot"><Icon file="9247a.svg" /></span>
        </div>
      </header>

      <nav className="mode-tabs" aria-label="Navigation">
        <button className="active" type="button"><Icon file="8fe08.svg" /></button>
        <button type="button"><Icon file="f50ac.svg" /></button>
        <button type="button"><Icon file="bc1c6.svg" /></button>
        <button type="button"><Icon file="fd1d8.svg" /></button>
        <button type="button"><Icon file="6b6db.svg" /></button>
      </nav>

      <article className="advice-card">
        <h2>{t.adviceTitle}</h2>
        <div className="advice-content"><p>{t.advice}</p></div>
        <Icon className="more-icon" file="13606.svg" />
      </article>

      <div className="home-calendar">
        <WeekStrip dates={dates} language={language} onSelect={onCalendar} selected={-1} statuses={statuses} />
      </div>

      <div className="dashboard-grid">
        <div className="quick-card">
          <button
            aria-label={bell ? t.notificationsOn : t.notificationsOff}
            aria-pressed={!bell}
            className={`round-icon bell-button ${bell ? "" : "off"}`}
            onClick={() => setBell((value) => !value)}
            type="button"
          >
            <Icon file="3abcd.svg" />
            {!bell && <span className="bell-slash" />}
          </button>
          <button aria-label="Shopping list" className="round-icon" type="button"><Icon file="fb023.svg" /></button>
          <button aria-label="Settings" className="round-icon" type="button"><Icon file="88534.svg" /></button>
          <button aria-label="Bluetooth" className="round-icon" type="button"><Icon file="6c3f1.svg" /></button>
        </div>
        <div className="chart-card" aria-label="Adherence overview">
          {[104, 57, 52, 75, 94, 113, 104, 42].map((height, index) => (
            <i className={index === 0 || (index >= 4 && index <= 6) ? "green" : ""} key={height + index} style={{ height: `${height / 1.12}px` }} />
          ))}
        </div>
      </div>
    </section>
  );
}

function MedicineCard({
  medicine,
  language,
  status = "optional",
  action,
  onAction,
  onOpen,
}: {
  medicine: Medicine;
  language: Language;
  status?: DoseStatus;
  action?: string;
  onAction?: () => void;
  onOpen?: () => void;
}) {
  return (
    <article
      className={`medicine-card ${status}`}
      onClick={onOpen}
      onKeyDown={(event) => event.key === "Enter" && onOpen?.()}
      role={onOpen ? "button" : undefined}
      tabIndex={onOpen ? 0 : undefined}
    >
      <div>
        <h3>{medicine.name[language]}</h3>
        <p>{medicine.description[language]}</p>
      </div>
      {action && (
        <button
          className={status === "required" ? "danger-button" : "light-button"}
          onClick={(event) => { event.stopPropagation(); onAction?.(); }}
          type="button"
        >
          {action}
        </button>
      )}
    </article>
  );
}

function CalendarScreen({
  language,
  initialDay,
  schedule,
  statuses,
  onStatuses,
  onBack,
  onAdd,
  onDetail,
}: {
  language: Language;
  initialDay: number;
  schedule: Record<number, Medicine[]>;
  statuses: Record<number, DoseStatus[]>;
  onStatuses: (statuses: Record<number, DoseStatus[]>) => void;
  onBack: () => void;
  onAdd: () => void;
  onDetail: (medicine: Medicine) => void;
}) {
  const [selected, setSelected] = useState(initialDay);
  const [week, setWeek] = useState(0);
  const t = ui[language];
  const dates = getWeekDates(week);
  const selectedDate = dates[selected];
  const locale = language === "SK" ? "sk-SK" : language === "RU" ? "ru-RU" : "en-GB";
  const dateText = new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric" }).format(selectedDate);
  const dayMedicines = schedule[selected] ?? [];

  const markDone = (medicineIndex: number) => {
    onStatuses({ ...statuses, [selected]: statuses[selected].map((status, index) => index === medicineIndex ? "done" : status) });
  };

  return (
    <section className="screen calendar-screen">
      <div className="calendar-title">{dateText} · {8 + week}. {t.week}</div>
      <button className="week-arrow left" aria-label={t.previousWeek} onClick={() => setWeek((value) => value - 1)} type="button"><Icon file="877b3.svg" /></button>
      <button className="week-arrow right" aria-label={t.nextWeek} onClick={() => setWeek((value) => value + 1)} type="button"><Icon file="3bc10.svg" /></button>
      <WeekStrip dates={dates} language={language} onSelect={setSelected} selected={selected} statuses={statuses} />

      <div className="medicine-stack">
        {dayMedicines.map((medicine, index) => {
          const status = statuses[selected][index] ?? "optional";
          return (
            <MedicineCard
              action={status === "done" ? undefined : status === "required" ? t.take : t.skip}
              key={`${selected}-${medicine.id}-${index}`}
              language={language}
              medicine={medicine}
              onAction={() => markDone(index)}
              onOpen={() => onDetail(medicine)}
              status={status}
            />
          );
        })}
        {statuses[selected].every((status) => status === "done") && (
          <div className="all-done"><span>✓</span><p>{t.allDone}</p></div>
        )}
      </div>

      <BackButton label={t.back} onClick={onBack} />
      <button className="floating-add" aria-label={t.addMedicine} onClick={onAdd} type="button"><Icon file="28c0b.svg" /></button>
    </section>
  );
}

function MedicineTypeIcon({ type }: { type: MedicineKind }) {
  return <span className={`medicine-type-icon ${type}`} aria-hidden="true"><i /></span>;
}

function AddMedicine({
  language,
  defaultDay,
  initialMedicine,
  onBack,
  onSearch,
  onSave,
}: {
  language: Language;
  defaultDay: number;
  initialMedicine: Medicine | null;
  onBack: () => void;
  onSearch: () => void;
  onSave: (payload: NewMedicinePayload) => void;
}) {
  const t = ui[language];
  const initialKind = initialMedicine?.kind ?? "tablet";
  const initialDoseOptions = t[`${initialKind}Unit` as "tabletUnit" | "capsuleUnit" | "liquidUnit" | "injectionUnit"];
  const [kind, setKind] = useState<MedicineKind>(initialKind);
  const [dose, setDose] = useState(initialDoseOptions[initialKind === "tablet" ? Math.min(3, initialDoseOptions.length - 1) : 0]);
  const [repeat, setRepeat] = useState("once");
  const [selectedDays, setSelectedDays] = useState<number[]>([defaultDay]);
  const [taper, setTaper] = useState(false);
  const [scanOpen, setScanOpen] = useState(false);
  const [saveChoiceOpen, setSaveChoiceOpen] = useState(false);
  const [name, setName] = useState(initialMedicine?.name[language] ?? "");
  const [selectedPreset, setSelectedPreset] = useState<Medicine | null>(initialMedicine);
  const doseOptions = t[`${kind}Unit` as "tabletUnit" | "capsuleUnit" | "liquidUnit" | "injectionUnit"];
  const suggestions = name.trim().length > 0
    ? medicines.filter((medicine) =>
        `${Object.values(medicine.name).join(" ")} ${Object.values(medicine.description).join(" ")}`
          .toLowerCase()
          .includes(name.toLowerCase()),
      ).slice(0, 4)
    : [];

  const chooseKind = (next: MedicineKind) => {
    setKind(next);
    const options = t[`${next}Unit` as "tabletUnit" | "capsuleUnit" | "liquidUnit" | "injectionUnit"];
    setDose(options[next === "tablet" ? Math.min(3, options.length - 1) : 0]);
  };

  const toggleDay = (day: number) => setSelectedDays((current) => current.includes(day) ? current.filter((value) => value !== day) : [...current, day]);
  const repeats = [{ id: "once", label: t.once }, { id: "daily", label: t.daily }, { id: "other", label: t.everyOther }];

  const medicineToSave = () => {
    if (selectedPreset) return selectedPreset;
    const normalized = name.trim().toLowerCase();
    const knownMedicine = medicines.find((medicine) => Object.values(medicine.name).some((value) => value.toLowerCase() === normalized));
    if (knownMedicine) return knownMedicine;
    const enteredName = name.trim();
    return {
      id: `custom-${Date.now()}`,
      kind,
      name: { SK: enteredName, EN: enteredName, RU: enteredName },
      description: {
        SK: "Používateľom pridaný liek",
        EN: "User-added medicine",
        RU: "Лекарство, добавленное пользователем",
      },
      use: {
        SK: "Riaďte sa príbalovým letákom a pokynmi lekára alebo lekárnika.",
        EN: "Follow the package leaflet and instructions from your doctor or pharmacist.",
        RU: "Следуйте инструкции к препарату и рекомендациям врача или фармацевта.",
      },
      missed: {
        SK: "Pokyny pre vynechanú dávku sa líšia podľa lieku. Overte ich v príbalovom letáku alebo u odborníka.",
        EN: "Missed-dose instructions vary by medicine. Check the package leaflet or ask a healthcare professional.",
        RU: "Правила при пропуске дозы зависят от препарата. Проверьте инструкцию или обратитесь к специалисту.",
      },
      caution: {
        SK: "Neužívajte dvojnásobnú dávku bez výslovného pokynu odborníka.",
        EN: "Do not take a double dose unless a healthcare professional specifically tells you to.",
        RU: "Не принимайте двойную дозу без прямого указания специалиста.",
      },
      source: "",
      sourceLabel: "",
    } satisfies Medicine;
  };

  const finishSave = (status: Exclude<DoseStatus, "done">) => {
    onSave({
      medicine: medicineToSave(),
      days: selectedDays.length ? selectedDays : [defaultDay],
      status,
    });
  };

  return (
    <section className="screen form-screen">
      <header className="form-header">
        <button className="top-back" onClick={onBack} type="button" aria-label={t.back}>‹</button>
        <h1>{t.addMedicine}</h1>
        <button className="scan-button" onClick={() => setScanOpen(true)} type="button" aria-label={t.scan}><span /></button>
      </header>

      <div className="autocomplete">
        <label className="field">
          <span>{t.name}</span>
          <input
            autoComplete="off"
            enterKeyHint="search"
            inputMode="search"
            placeholder={t.medicineName}
            value={name}
            onChange={(event) => { setName(event.target.value); setSelectedPreset(null); }}
            onKeyDown={(event) => {
              if (event.key === "Enter" && suggestions[0]) {
                event.preventDefault();
                setName(suggestions[0].name[language]);
                setSelectedPreset(suggestions[0]);
              }
            }}
          />
        </label>
        {name && !selectedPreset && (
          <div className="suggestions">
            {suggestions.map((medicine) => (
              <button key={medicine.id} onClick={() => { setName(medicine.name[language]); setSelectedPreset(medicine); }} type="button">
                <strong>{medicine.name[language]}</strong><small>{medicine.description[language]}</small>
              </button>
            ))}
            {!suggestions.length && <p>{t.noSuggestions}</p>}
          </div>
        )}
      </div>

      <button className="added-link" onClick={onSearch} type="button"><Icon file="8e57c.svg" />{t.chooseAdded}</button>

      <label className="field">
        <span>{t.dosage}</span>
        <select value={dose} onChange={(event) => setDose(event.target.value)}>
          {doseOptions.map((value) => <option key={value}>{value}</option>)}
        </select>
      </label>

      <fieldset>
        <legend>{t.medicineType}</legend>
        <div className="type-grid">
          {(["tablet", "capsule", "liquid", "injection"] as MedicineKind[]).map((type) => (
            <button className={kind === type ? "selected" : ""} key={type} onClick={() => chooseKind(type)} type="button">
              <span>{t[type]}</span><MedicineTypeIcon type={type} />
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend>{t.repeat}</legend>
        <div className="choice-row">
          {repeats.map((value) => <button className={repeat === value.id ? "selected" : ""} key={value.id} onClick={() => setRepeat(value.id)} type="button">{value.label}</button>)}
        </div>
      </fieldset>

      <div className="weekday-settings">
        <span>{t.byWeekday}</span>
        <div className="mini-week">
          {weekDays[language].map((day, index) => (
            <button className={selectedDays.includes(index) ? "selected" : ""} key={day} onClick={() => toggleDay(index)} type="button">
              <small>{day}</small><strong>{index + 1}</strong>
            </button>
          ))}
        </div>
      </div>

      <div className="date-row">
        <label><span>{t.start}</span><input defaultValue="2026-11-15" type="date" /></label>
        <label><span>{t.end}</span><input defaultValue="2026-11-16" type="date" /></label>
      </div>

      <label className="taper-row">
        <input checked={taper} onChange={(event) => setTaper(event.target.checked)} type="checkbox" />
        <span>{t.taper}</span>
      </label>
      {taper && (
        <div className="taper-panel">
          <label>{t.steps}<input defaultValue="3" min="2" type="number" /></label>
          <label>{t.interval}<select defaultValue="7"><option value="7">{t.days7}</option><option value="14">{t.days14}</option></select></label>
        </div>
      )}

      <label className="field appointment-field">
        <span>{t.appointment}</span>
        <input placeholder={t.appointmentHint} /><input type="datetime-local" />
      </label>
      <button className="primary-save" disabled={!name.trim()} onClick={() => setSaveChoiceOpen(true)} type="button">{t.save}</button>

      {scanOpen && (
        <div className="overlay" role="dialog" aria-modal="true" aria-label={t.scan}>
          <div className="scan-dialog">
            <button className="close" onClick={() => setScanOpen(false)} type="button" aria-label={t.back}>×</button>
            <div className="scan-frame"><i /><i /><i /><i /><span /></div>
            <h2>{t.scan}</h2><p>{t.scanHint}</p>
            <button onClick={() => { setName(medicines[0].name[language]); setSelectedPreset(medicines[0]); setScanOpen(false); }} type="button">{t.scanDemo}</button>
          </div>
        </div>
      )}
      {saveChoiceOpen && (
        <div className="overlay" role="dialog" aria-modal="true" aria-label={t.skipChoiceTitle}>
          <div className="save-choice-dialog">
            <button className="close" onClick={() => setSaveChoiceOpen(false)} type="button" aria-label={t.back}>×</button>
            <h2>{t.skipChoiceTitle}</h2>
            <p>{t.skipChoiceHint}</p>
            <button className="optional-choice" onClick={() => finishSave("optional")} type="button"><i />{t.maySkip}</button>
            <button className="required-choice" onClick={() => finishSave("required")} type="button"><i />{t.mustTake}</button>
          </div>
        </div>
      )}
    </section>
  );
}

function ListScreen({
  language,
  added,
  selectMode = false,
  onBack,
  onDetail,
  onSelect,
}: {
  language: Language;
  added: boolean;
  selectMode?: boolean;
  onBack: () => void;
  onDetail: (medicine: Medicine) => void;
  onSelect?: (medicine: Medicine) => void;
}) {
  const [query, setQuery] = useState("");
  const t = ui[language];
  const filtered = medicines.filter((medicine) =>
    `${Object.values(medicine.name).join(" ")} ${Object.values(medicine.description).join(" ")}`
      .toLowerCase()
      .includes(query.toLowerCase()),
  );
  return (
    <section className="screen list-screen">
      <h1>{selectMode ? t.chooseAdded : added ? t.added : t.search}</h1>
      {(!added || selectMode) && (
        <label className="search-field">
          <input
            aria-label={t.medicineName}
            autoFocus
            enterKeyHint="search"
            inputMode="search"
            placeholder={t.medicineName}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <span />
        </label>
      )}
      <div className="list-cards">
        {filtered.map((medicine) => (
          <div className="selectable-medicine-row" key={medicine.id}>
            <MedicineCard
              language={language}
              medicine={medicine}
              onOpen={() => selectMode ? onSelect?.(medicine) : onDetail(medicine)}
            />
            <button
              aria-label={`${t.details}: ${medicine.name[language]}`}
              className="medicine-details-button"
              onClick={() => onDetail(medicine)}
              type="button"
            >
              <span /><span /><span />
            </button>
          </div>
        ))}
        {!filtered.length && (
          <div className="not-found">
            <h2>{t.notFound}</h2><p>{t.notFoundHint}</p>
            <button onClick={() => onDetail(medicines[0])} type="button">{t.contact}</button>
          </div>
        )}
      </div>
      <BackButton label={t.back} onClick={onBack} />
    </section>
  );
}

function DetailScreen({ language, medicine, onBack }: { language: Language; medicine: Medicine; onBack: () => void }) {
  const [help, setHelp] = useState(false);
  const t = ui[language];
  return (
    <section className="screen detail-screen">
      <h1>{t.allInfo}</h1>
      <article className="official-info">
        <span>{t.verified}</span>
        <h2>{medicine.name[language]}</h2>
        <p>{medicine.use[language]}</p>
        <h3>{t.missedDose}</h3>
        <p>{medicine.missed[language]}</p>
        <h3>{t.uncertainty}</h3>
        <p>{t.uncertaintyText}</p>
        <p className="caution">{medicine.caution[language]}</p>
        {medicine.source && <a href={medicine.source} rel="noreferrer" target="_blank">{t.source}: {medicine.sourceLabel}</a>}
      </article>
      <button className="specialist-button" onClick={() => setHelp(true)} type="button">{t.specialist}</button>
      <BackButton label={t.back} onClick={onBack} />
      {help && (
        <div className="overlay" role="dialog" aria-modal="true">
          <div className="help-dialog">
            <button className="close" onClick={() => setHelp(false)} type="button" aria-label={t.back}>×</button>
            <h2>{t.expertHelp}</h2>
            <a href="tel:112">{t.emergency}</a>
            <a href="tel:+421800123456">{t.pharmacist}</a>
            <p>{t.emergencyHint}</p>
          </div>
        </div>
      )}
    </section>
  );
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [history, setHistory] = useState<Screen[]>([]);
  const [language, setLanguage] = useState<Language>("SK");
  const [transitionKey, setTransitionKey] = useState(0);
  const [selectedDay, setSelectedDay] = useState(4);
  const [selectedMedicine, setSelectedMedicine] = useState<Medicine>(medicines[0]);
  const [selectedFromAdded, setSelectedFromAdded] = useState<Medicine | null>(null);
  const [statuses, setStatuses] = useState<Record<number, DoseStatus[]>>(initialStatuses);
  const [schedule, setSchedule] = useState<Record<number, Medicine[]>>(() =>
    Object.fromEntries(
      scheduleByDay.map((ids, day) => [
        day,
        ids.map((id) => medicines.find((medicine) => medicine.id === id)!).filter(Boolean),
      ]),
    ),
  );

  const scrollPhoneToTop = () => {
    requestAnimationFrame(() => {
      document.querySelector<HTMLElement>(".app-shell")?.scrollTo({ top: 0, behavior: "smooth" });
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

  const addMedicine = ({ medicine, days, status }: NewMedicinePayload) => {
    setSchedule((current) => {
      const next = { ...current };
      days.forEach((day) => { next[day] = [...(next[day] ?? []), medicine]; });
      return next;
    });
    setStatuses((current) => {
      const next = { ...current };
      days.forEach((day) => { next[day] = [...(next[day] ?? []), status]; });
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
    if (screen === "home") return <Home language={language} onCalendar={openCalendar} onLanguage={setLanguage} statuses={statuses} />;
    if (screen === "calendar") return <CalendarScreen initialDay={selectedDay} language={language} onAdd={() => { setSelectedFromAdded(null); navigate("add"); }} onBack={back} onDetail={openDetail} onStatuses={setStatuses} schedule={schedule} statuses={statuses} />;
    if (screen === "add") return <AddMedicine defaultDay={selectedDay} initialMedicine={selectedFromAdded} language={language} onBack={back} onSave={addMedicine} onSearch={() => navigate("search")} />;
    if (screen === "search") return <ListScreen added language={language} onBack={back} onDetail={openDetail} onSelect={chooseFromAdded} selectMode />;
    if (screen === "added") return <ListScreen added language={language} onBack={back} onDetail={openDetail} />;
    return <DetailScreen language={language} medicine={selectedMedicine} onBack={back} />;
  }, [screen, language, history, selectedDay, selectedMedicine, selectedFromAdded, statuses, schedule]);

  return <main className="app-shell"><div className="screen-transition" key={transitionKey}>{content}</div></main>;
}
