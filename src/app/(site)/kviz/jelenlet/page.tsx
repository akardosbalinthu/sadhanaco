import { PageHeader } from "@/components/ornaments";
import { Quiz, type QuizQuestion } from "@/components/quiz";

/**
 * A Jelenlét modul záró kvíze az Upāya Társaság tagjainak (a Skool-tananyagból linkelve).
 * Nem indexelt, a menüből nem érhető el. 6 kérdés, a sikerhez legalább 80% (5 helyes válasz) kell.
 */
export const metadata = {
  title: "Jelenlét kvíz · Upāya Társaság",
  robots: { index: false, follow: false },
};

const QUESTIONS: QuizQuestion[] = [
  {
    question: "Miért a légzés a legközvetlenebb út az idegrendszer felé?",
    options: [
      "Mert a légzést teljes egészében a szimpatikus idegrendszer irányítja.",
      "Mert a légzés magától is működik, de akaratlagosan is irányíthatod, és rajta keresztül közvetlenül hatsz a szívritmusra és az idegrendszer állapotára.",
      "Mert a légzés gyorsításával lehet a leggyorsabban megnyugodni.",
      "Mert a tüdő közvetlen idegi kapcsolatban áll az agykéreggel, a szív viszont nem.",
    ],
    correct: 1,
    explanation:
      "A légzés kettős irányítású: az agytörzs magától is működteti, de bármikor tudatosan is alakíthatod. Ezért rajta keresztül tudsz a legközvetlenebbül hatni az autonóm idegrendszeredre.",
  },
  {
    question: "Miért nyugtat meg a hosszú kilégzés?",
    options: [
      "Mert kilégzéskor a szívverés természetes módon lassul, és ha a kilégzés hosszabb, a test a megnyugvás felé billen.",
      "Mert hosszú kilégzés közben több oxigén jut a vérbe.",
      "Mert a hosszú kilégzés a szimpatikus idegrendszert, a test gázpedálját erősíti.",
      "Mert kilégzés közben az agy nem tud gondolkodni.",
    ],
    correct: 0,
    explanation:
      "Belégzéskor a szívverés kissé gyorsul, kilégzéskor lassul. A hosszabb kilégzés a paraszimpatikus, vagyis a megnyugtató ág felé billenti az idegrendszert. A kilégzés a fék.",
  },
  {
    question: "Hogyan végzed a fiziológiás sóhajt, és hányszor ismétled vészfékként?",
    options: [
      "Egy mély belégzés szájon át, 7 másodperc visszatartás, kilégzés orron át. Vészfékként 10-szer.",
      "Gyors, egymást követő be- és kilégzések orron át. Vészfékként 1 percig.",
      "Kettős belégzés orron át, visszatartás, majd rövid kilégzés. Vészfékként 5-ször.",
      "Kettős belégzés orron át (egy mély és egy rövid rátöltés), utána hosszú, lassú kilégzés szájon át, visszatartás nélkül. Vészfékként 1-3-szor.",
    ],
    correct: 3,
    explanation:
      "Mély belégzés orron át, azonnal egy rövid rátöltés, majd hosszú kilégzés szájon át. Nincs visszatartás. Feszült helyzetben 1-3 sóhaj elég, napi gyakorlásként 5 perc.",
  },
  {
    question: "Mi a különbség a légzőgyakorlatok és az ánápánaszati között?",
    options: [
      "Nincs különbség, mindkettőben lassítod a légzést.",
      "A légzőgyakorlatokban csak figyeled a légzést, az ánápánaszatiban tudatosan irányítod.",
      "A légzőgyakorlatokban tudatosan irányítod a légzést, az ánápánaszatiban nem avatkozol bele, csak figyeled.",
      "Az ánápánaszatiban szájon át lélegzel, a légzőgyakorlatokban orron át.",
    ],
    correct: 2,
    explanation:
      "A teljes jógikus légzés, a fiziológiás sóhaj és a bhrámarí aktív gyakorlatok: alakítod a légzést. Az ánápánaszatiban úgy hagyod a légzést, ahogy van, és csak figyeled.",
  },
  {
    question: "Mit teszel, ha meditáció közben elkalandozol?",
    options: [
      "Észreveszed, kedvesen elengeded a gondolatot, és visszahozod a figyelmed a légzéshez. Akárhányszor.",
      "Abbahagyod a meditációt, mert aznap nem megy.",
      "Erőfeszítéssel kiszorítod a gondolatokat, hogy üres legyen a fejed.",
      "Végiggondolod a gondolatot, hogy utána ne térjen vissza.",
    ],
    correct: 0,
    explanation:
      "Az elkalandozás nem hiba, hanem a gyakorlás része. Minden visszatérés egy ismétlés, amely erősíti a figyelmedet. A cél nem az üres fej, hanem a visszatérés.",
  },
  {
    question: "Milyen sorrendben épül fel az előkészítő protokoll, és miért ebben a sorrendben?",
    options: [
      "Bhrámarí, utána fiziológiás sóhaj, végül meditáció: először az érzékek, utána a test.",
      "3-5 fiziológiás sóhaj, utána 9 kör bhrámarí, végül ánápánaszati: kívülről befelé haladsz, először a test, utána az érzékek, végül az elme.",
      "Előbb meditáció, utána légzőgyakorlatok, hogy a végén felfrissülj.",
      "3-5 fiziológiás sóhaj, utána ánápánaszati, végül bhrámarí, hogy a zümmögés zárja a meditációt.",
    ],
    correct: 1,
    explanation:
      "A fiziológiás sóhaj megnyugtatja a testet, a bhrámarí befelé fordítja az érzékeket, így az elme már nyugodtabban kezdi a meditációt. A gondolatokat nehéz közvetlenül lecsendesíteni, a test és az érzékek felől könnyebb.",
  },
];

export default function JelenletQuizPage() {
  return (
    <main className="mx-auto max-w-2xl py-16">
      <PageHeader
        eyebrow="Upāya Társaság · Jelenlét"
        title="A Jelenlét modul kvíze"
      >
        <p>
          6 kérdés a modul legfontosabb gondolatairól. Minden kérdésre egy helyes válasz van. A sikeres vizsgához
          legalább 80%, vagyis 5 helyes válasz kell. Bármikor újrapróbálhatod.
        </p>
      </PageHeader>
      <div className="mt-10">
        <Quiz id="jelenlet" questions={QUESTIONS} />
      </div>
    </main>
  );
}
