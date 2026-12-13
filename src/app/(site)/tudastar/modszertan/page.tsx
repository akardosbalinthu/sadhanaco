import Link from "next/link";
import { PageHeader, linkClass } from "@/components/ornaments";
import { pageMeta } from "@/lib/seo";
import { EVIDENCE as BREATH_EVIDENCE, CAUTION as BREATH_CAUTION } from "@/data/breathwork/taxonomy";
import { ASANA_CAUTION } from "@/data/asanas/taxonomy";
import { REVISIONS, huDate } from "@/data/revisions";

/** A Tudástár módszertana (2026. december 10.): hogyan készülnek az adatlapok, mit jelentenek a jelölések, mire nem valók. */
export const metadata = pageMeta({
  title: "Hogyan készülnek az adatlapok? A Tudástár módszertana",
  description:
    "Források, bizonyítékszintek, óvatossági jelölések és javítási elvek: így készül az ászana-, légzéstechnikai, meditációs és mantragyűjtemény.",
  path: "/tudastar/modszertan",
});

const h2 = "font-serif text-2xl text-forest sm:text-3xl";
const p = "mt-3 leading-relaxed text-ink-soft";

export default function MethodologyPage() {
  return (
    <main className="py-16">
      <PageHeader eyebrow="Tudástár" eyebrowHref="/tudastar" title="Hogyan készülnek az adatlapok?">
        <p>
          A Tudástár négy gyűjteménye a jóga és a kontemplatív hagyományok gyakorlatait mutatja be: honnan erednek, hogyan működnek,
          mit tudunk róluk a kutatásból, és kinek kell óvatosnak lennie. Ezen az oldalon leírom, milyen elvek szerint készülnek az
          adatlapok, hogy tudd, mennyire támaszkodhatsz rájuk.
        </p>
      </PageHeader>

      <div className="mt-12 max-w-3xl space-y-14">
        <section aria-labelledby="forrasok">
          <h2 id="forrasok" className={h2}>
            Források
          </h2>
          <p className={p}>
            Minden adatlap két forrástípusra épül. A hagyományról és az eredetről a gyakorlat saját klasszikus szövegei és elismert
            tanítói szólnak (például a Hatha-jóga-pradípiká, a Ghéranda-szamhitá vagy a páli kánon), a hatásokról pedig a lektorált
            tudományos irodalom: elsősorban összefoglaló vizsgálatok (metaanalízisek, szisztematikus áttekintések) és randomizált
            kontrollált vizsgálatok. A tudományos részben a fontosabb vizsgálatokat szerzővel és évszámmal nevezem meg, hogy
            visszakereshetők legyenek.
          </p>
          <p className={p}>
            Ahol a hagyomány és a kutatás mást mond, mindkettőt leírom, és jelzem, melyik melyik. Hagyományos állítást (például egy
            gyakorlat energetikai hatását) nem mutatok be tudományos tényként.
          </p>
        </section>

        <section aria-labelledby="bizonyitek">
          <h2 id="bizonyitek" className={h2}>
            Bizonyítékszintek
          </h2>
          <p className={p}>
            Mind a négy gyűjtemény adatlapján egy négyfokú jelölés mutatja, mennyire erős a kutatási háttér. A
            besorolás a legjobb elérhető bizonyítékot veszi alapul, nem a legkedvezőbb egyedi vizsgálatot.
          </p>
          <dl className="mt-5 space-y-4">
            {(Object.keys(BREATH_EVIDENCE) as (keyof typeof BREATH_EVIDENCE)[]).map((k) => (
              <div key={k} className="rounded-lg border border-line bg-paper p-4">
                <dt className="font-semibold text-forest">{BREATH_EVIDENCE[k].label}</dt>
                <dd className="mt-1 leading-relaxed text-ink-soft">{BREATH_EVIDENCE[k].description}</dd>
              </div>
            ))}
          </dl>
          <p className={p}>
            Az ászanáknál külön figyelek arra, hogy a kutatások többsége teljes jógaprogramokat vizsgál, nem egyetlen testhelyzetet.
            Ezért egy önmagában ritkán vizsgált ászana akkor is legfeljebb mérsékelt jelölést kap, ha a jóga egészére erős a
            bizonyíték. A mantráknál ugyanígy: a jelölés arra vonatkozik, mit tudunk az adott mantra vagy a hozzá hasonló hangzó
            ismétlés hatásáról, nem a mantra hagyományos jelentőségére.
          </p>
        </section>

        <section aria-labelledby="ovatossag">
          <h2 id="ovatossag" className={h2}>
            Óvatossági jelölések
          </h2>
          <p className={p}>
            Minden légzéstechnika és ászana háromfokú óvatossági jelölést kap, és külön felsorolom azokat a helyzeteket (például
            magas vérnyomás, várandósság, friss műtét), amelyekben módosítani kell, vagy kerülni a gyakorlatot.
          </p>
          <dl className="mt-5 space-y-4">
            {(Object.keys(BREATH_CAUTION) as (keyof typeof BREATH_CAUTION)[]).map((k) => (
              <div key={k} className="rounded-lg border border-line bg-paper p-4">
                <dt className="font-semibold text-forest">{BREATH_CAUTION[k].label}</dt>
                <dd className="mt-1 leading-relaxed text-ink-soft">
                  Légzéstechnikánál: {BREATH_CAUTION[k].description} Ászanánál: {ASANA_CAUTION[k].description}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="biztonsag">
          <h2 id="biztonsag" className={h2}>
            Biztonsági elvek az eszközökben
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-ink-soft">
            <li>A légzésütemező csak a biztonsági tájékoztató elfogadása után indul, és a felügyeletet igénylő technikáknál nem jelenik meg.</li>
            <li>
              Minden légzéstechnika adatlapján ott áll, mikor kell azonnal abbahagyni a gyakorlást (például szédülés, zsibbadás a kéz
              vagy a száj körül, mellkasi szorítás, légszomj), minden ászana adatlapján pedig az, hogyan különböztesd meg a nyúlás
              érzését a fájdalomtól, és mikor állj meg.
            </li>
            <li>Minden meditáció adatlapján leírom, mit tegyél, ha a gyakorlás túl sokat hoz fel: nyitott szem, mozgás, külső horgony.</li>
            <li>Az ászana-gyakorlástervező felügyeletet igénylő helyzetet soha nem tesz a tervbe, a megjelölt panaszhoz tartozó terhelő helyzeteket kihagyja, várandósságnál pedig nem készít tervet.</li>
            <li>A kapcsolódó gyakorlatok ajánlásánál kezdő adatlap mellé nem kerül haladó, meditáció és mantra mellé pedig nem kerül magas kockázatú légzéstechnika.</li>
            <li>Az Életmód-térkép kezdőlépései között csak kezdőknek is biztonságos, alap óvatosságú gyakorlat szerepel.</li>
          </ul>
        </section>

        <section aria-labelledby="mire-nem">
          <h2 id="mire-nem" className={h2}>
            Mire nem való a Tudástár
          </h2>
          <p className={p}>
            A Tudástár ismeretterjesztő gyűjtemény. Nem orvosi tanács, nem diagnózis, és nem helyettesíti a kezelést. Nem ad
            lépésről lépésre vezetett gyakorlást, és nem írja le, mi szerepel az Upāya Társaság programjában. A haladó és felügyeletet
            igénylő gyakorlatokat képzett oktatótól érdemes tanulni. Ha egészségi panaszod van, a gyakorlás előtt beszélj az
            orvosoddal.
          </p>
          <p className={p}>
            A Mantrák Gyűjteményébe csak nyílt mantrák kerülnek: olyanok, amelyeket a saját hagyományuk beavatás és személyes átadás
            nélkül is mindenkinek tanít. Minden adatlapon leírom, miért tekintem nyíltnak, a vitatott vagy beavatáshoz kötött mantrák
            pedig kimaradnak.
          </p>
        </section>

        <section aria-labelledby="eletmod">
          <h2 id="eletmod" className={h2}>
            Az életmódorvoslás pillérlapjai
          </h2>
          <p className={p}>
            A hat pillér lapjain az ajánlások a WHO és a szakmai társaságok (például az amerikai alvásorvosi társaság vagy a brit
            NICE) nyilvános irányelveiből származnak, a kutatási állítások pedig a Kutatástár azonosított közleményeiből. A
            táplálkozási és életmódkutatások nagy része megfigyeléses, ezért ezeknél együttjárásról írok, nem bizonyított okról. A
            témalapok bizonyítékszintje ugyanazt a skálát követi, mint az adatlapoké.
          </p>
          <p className={p}>
            Életmódorvoslás-alapú életmód-tanácsadó vagyok, nem orvos: a lapok általános ismereteket adnak, gyógyulást nem ígérnek,
            és mindegyik alján orvosi felelősségkizárás áll. A kapcsolódó gyakorlások között csak kezdőknek való, nem magas
            óvatosságú adatlap szerepel. A recept-ízelítő egyszerű, növényi ételeket mutat, allergénjelöléssel, egészségi ígéret
            nélkül.
          </p>
        </section>

        <section aria-labelledby="tevhit-itelet">
          <h2 id="tevhit-itelet" className={h2}>
            Hogyan ítélem meg a tévhiteket?
          </h2>
          <p className={p}>
            A Tévhitek gyűjteményében négy ítélet van. Igaz: a kutatások jellemzően alátámasztják. Részben igaz: van benne
            igazság, de túlzó vagy pontatlan. Nem igaz: a kutatások nem támasztják alá, vagy ellentmondanak neki. Nem tudjuk:
            kevés vagy gyenge a bizonyíték. Minden ítélet mögött legalább egy azonosított forrás áll a Kutatástárból, és új
            bizonyítéknál az ítélet változhat.
          </p>
        </section>

        <section aria-labelledby="mudrak-elv">
          <h2 id="mudrak-elv" className={h2}>
            Mudrák és bandhák
          </h2>
          <p className={p}>
            A mudrák adatlapjai a klasszikus szövegek (például a Hatha-jóga-pradípiká és a Ghéranda-szamhitá) és az ikonográfia
            alapján írják le az eredetet és a hagyományos jelentést. A szövegek egészségi ígéreteit hagyományos állításként
            jelölöm, és ahol nincs kutatás, ott a bizonyítékszint „nincs célzott kutatás”.
          </p>
          <p className={p}>
            A bandhák nyomásfokozó hatásúak, ezért mindegyiknél kötelező tiltó helyzet a magas vérnyomás, a szívbetegség, a
            zöldhályog, a várandósság és a hasi műtét utáni időszak. A bandháknál csak az élettani történést és a tiltó
            helyzeteket írom le, végrehajtási lépések nélkül: tanárral tanulandók. A légzésvisszatartással járó bandhák magas
            kockázatúak.
          </p>
        </section>

        <section aria-labelledby="szovegek-elv">
          <h2 id="szovegek-elv" className={h2}>
            Klasszikus szövegek
          </h2>
          <p className={p}>
            A szövegkalauz saját összefoglalókból áll; a fordításokat nem idézem, és rövid szövegközlésnél saját, szó szerinti
            fordítást adok. A keletkezési időknél a mai filológiai kutatás becslését követem, és jelzem, ha vitatott. Ajánlott
            kiadásként csak valóban megjelent, ellenőrzött fordítást nevezek meg, és jelzem, ha a magyarázat egy adott hagyomány
            szemléletét tükrözi. A szövegekben leírt technikák mai tudnivalói és kockázatai a kapcsolódó adatlapokon vannak.
          </p>
        </section>

        <section aria-labelledby="idovonal-elv">
          <h2 id="idovonal-elv" className={h2}>
            Idővonal
          </h2>
          <p className={p}>
            Az idővonal eseményei a meglévő adatlapokból, a Klasszikus szövegekből és a Kutatástárból származnak, és mindegyik
            oda mutat. Egy ellenőrző szkript minden eseménynél összeveti az évszámot és a megnevezett személyeket a hivatkozott
            lappal, így az idővonal nem állíthat mást, mint az adatlap. A régi korokban évszázadot vagy korszakot adok meg.
          </p>
        </section>

        <section aria-labelledby="napi-elv">
          <h2 id="napi-elv" className={h2}>
            Napi összeállítás
          </h2>
          <p className={p}>
            A napi összeállítás csak általános óvatossági szintű, kezdőknek való (1. és 2. nehézségű) adatlapokat ajánl; fokozott
            vagy magas óvatosságú tétel soha nem kerül bele. Este nem ajánl élénkítő légzéstechnikát. A választás a mai dátumból
            számolódik, ezért napon belül állandó; nem kell hozzá regisztráció, és semmilyen adatot nem tárol. Az összeállítás
            csak az adatlapokra linkel, a légzésütemezőt nem indítja el: az adatlap óvatossági részét előbb el kell olvasni.
          </p>
        </section>

        <section aria-labelledby="javitas">
          <h2 id="javitas" className={h2}>
            Javítás és frissítés
          </h2>
          <p className={p}>
            Az adatlapokat folyamatosan átnézem. Ha hibát, elavult adatot vagy hiányzó forrást találsz, írd meg az adatlapok alján
            lévő visszajelző űrlapon: minden üzenetet elolvasok, és a jogos javítást átvezetem. Tartalmi változásnál a gyűjtemény
            átdolgozási dátuma is frissül.
          </p>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[28rem] border-collapse text-left text-[15px]">
              <thead>
                <tr className="border-b border-line text-sm text-ink-soft">
                  <th className="py-2 pr-4 font-normal">Gyűjtemény</th>
                  <th className="py-2 pr-4 font-normal">Első közzététel</th>
                  <th className="py-2 font-normal">Utolsó tartalmi átdolgozás</th>
                </tr>
              </thead>
              <tbody>
                {REVISIONS.map((r) => (
                  <tr key={r.href} className="border-b border-line">
                    <td className="py-2 pr-4">
                      <Link href={r.href} className={linkClass}>
                        {r.name}
                      </Link>
                    </td>
                    <td className="py-2 pr-4 text-ink-soft">{huDate(r.first)}</td>
                    <td className="py-2 text-ink-soft">{huDate(r.date)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="ki">
          <h2 id="ki" className={h2}>
            Ki írja?
          </h2>
          <p className={p}>
            A nevem Kardos Bálint. Jógaoktató (RYT-500, Rishikesh) és életmódorvoslás-alapú életmód-tanácsadó vagyok (Lifestyle Medicine
            Consultant, LifestylePro Academy). Az adatlapokat én állítom össze és ellenőrzöm; orvos nem vagyok, ezért orvosi kérdésben mindig az orvosod szava
            a döntő.
          </p>
          <p className="mt-6">
            <Link href="/tudastar" className={linkClass}>
              Vissza a Tudástárba
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
