import React from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Check, Gamepad2, Shield, Users, MessageSquare, Crown, Server } from "lucide-react"

const features = [
  { icon: <Shield className="w-6 h-6" aria-hidden />, title: "Whitelist / Pravidla", desc: "Vyvážený RP zážitek, jasná pravidla a férový staff tým." },
  { icon: <Users className="w-6 h-6" aria-hidden />, title: "Komunita", desc: "Aktivní CZ/SK hráči, eventy, frakce i legální/ilegální práce." },
  { icon: <Gamepad2 className="w-6 h-6" aria-hidden />, title: "Ekonomika & Joby", desc: "Vyvážená ekonomika, brigády, podnikání a custom systémy." },
  { icon: <MessageSquare className="w-6 h-6" aria-hidden />, title: "Discord Support", desc: "Ticket systém, WL pohovory a oznámení jen pár kliků." },
]

const perks = [
  "Vyvážená meta a tuning",
  "Optimalizovaný server (stabilní FPS)",
  "Custom vozidla a oblečení",
  "Pravidelné updaty a eventy",
]

const faqs = [
  { q: "Jak se připojit?", a: "Otevři FiveM a do F8 napiš CFX kód (viz tlačítko Připojit). Nebo použij odkaz níže." },
  { q: "Jak získám WL?", a: "Připoj se na Discord, přečti pravidla a otevři WL ticket. Formát a pokyny najdeš v #how-to-wl." },
  { q: "Máte VIP?", a: "Ano. VIP je dobrovolná podpora serveru s kosmetickými výhodami. Nic pay‑to‑win." },
  { q: "Minimální věk?", a: "Doporučujeme 15+, hlavní je však slušné chování a znalost pravidel RP." },
]

const nav = [
  { label: "Domů", href: "#home" },
  { label: "O serveru", href: "#about" },
  { label: "Funkce", href: "#features" },
  { label: "VIP", href: "#vip" },
  { label: "Zákoník", href: "#laws" },
  { label: "FAQ", href: "#faq" },
]

export default function App() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* NAVBAR */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-slate-950/60 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-white/10 grid place-items-center">
              <Server className="w-5 h-5" />
            </div>
            <span className="font-bold tracking-tight">ElevateRP</span>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="hover:text-white/80">
                {n.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a href="DISCORD_URL" target="_blank" rel="noreferrer">
              <Button variant="secondary" className="rounded-2xl">Discord</Button>
            </a>
            <a href="CFX_JOIN_OR_CONNECT_URL" target="_blank" rel="noreferrer">
              <Button className="rounded-2xl">Připojit</Button>
            </a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section id="home" className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(1200px_600px_at_50%_-200px,rgba(59,130,246,0.25),transparent_70%)]" />
        <div className="mx-auto max-w-7xl px-4 pt-16 pb-24 grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Badge className="mb-4">CZ/SK FiveM Roleplay</Badge>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
              Vstup do města, kde <span className="text-blue-400">tvoje rozhodnutí</span> mění příběh
            </h1>
            <p className="mt-4 text-white/80 max-w-prose">
              Vybuduj si kariéru, frakci nebo byznys. Hraj čestně, respektuj pravidla a užij si kvalitní RP s aktivní komunitou.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a href="CFX_JOIN_OR_CONNECT_URL" target="_blank" rel="noreferrer">
                <Button size="lg" className="rounded-2xl">Připojit přes FiveM</Button>
              </a>
              <a href="DISCORD_URL" target="_blank" rel="noreferrer">
                <Button size="lg" variant="secondary" className="rounded-2xl">Vstoupit na Discord</Button>
              </a>
            </div>
            <div className="mt-6 text-sm text-white/60">
              <span className="inline-flex items-center gap-2"><Shield className="w-4 h-4" /> WL‑OFF / WL‑ON podle eventů</span>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}>
            <Card className="backdrop-blur">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Server className="w-5 h-5" /> Stav serveru</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-white/60">Hráči online</p>
                    <p className="text-2xl font-bold">—</p>
                  </div>
                  <div>
                    <p className="text-xs text-white/60">Sloty</p>
                    <p className="text-2xl font-bold">—</p>
                  </div>
                </div>
                <div className="text-sm text-white/70">
                  <p>IP / CFX:</p>
                  <code className="text-white">CFX_JOIN_OR_CONNECT_URL</code>
                </div>
                <div className="text-xs text-white/60">(Napojení na reálné API můžeš doplnit snadno – viz komentáře v kódu.)</div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <h2 className="text-3xl font-bold">O serveru</h2>
            <p className="mt-3 text-white/80">
              Tohle je originální šablona pro RP projekt – čistý design, rychlé načítání a struktura, kterou si upravíš.
              Texty, pravidla i obrázky si dopiš podle sebe. Žádné cizí logo ani kopírovaný obsah.
            </p>
            <ul className="mt-6 grid sm:grid-cols-2 gap-3">
              {perks.map((p) => (
                <li key={p} className="flex items-start gap-2">
                  <Check className="w-5 h-5 mt-0.5" /> <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5">
            <Card>
              <CardHeader>
                <CardTitle>Rychlé odkazy</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex gap-2">
                  <Input readOnly value="CFX_JOIN_OR_CONNECT_URL" className="bg-slate-950/60" />
                  <a href="CFX_JOIN_OR_CONNECT_URL" target="_blank" rel="noreferrer"><Button className="rounded-2xl">Připojit</Button></a>
                </div>
                <div className="flex gap-2">
                  <Input readOnly value="DISCORD_URL" className="bg-slate-950/60" />
                  <a href="DISCORD_URL" target="_blank" rel="noreferrer"><Button variant="secondary" className="rounded-2xl">Discord</Button></a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-3xl font-bold mb-8">Funkce a gameplay</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f) => (
            <Card key={f.title}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">{f.icon} {f.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-white/80">{f.desc}</CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* VIP */}
      <section id="vip" className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid lg:grid-cols-3 gap-6">
          {[
            { tier: 'VIP Bronze', desc: 'Ideální na podporu serveru a drobné bonusy.', list: ['Základní kosmetické výhody', 'VIP role na Discordu', 'Žádné P2W prvky'] },
            { tier: 'VIP Silver', desc: 'Vyvážený balíček pro aktivní hráče.', list: ['Vše z Bronze', 'Extra kosmetika / animace', 'Přednostní WL termíny'] },
            { tier: 'VIP Gold', desc: 'Pro největší srdcaře komunity.', list: ['Vše ze Silver', 'Exkluzivní badge ve hře', 'Speciální Discord kanál'] },
          ].map((v) => (
            <Card key={v.tier} className={v.tier.includes('Silver') ? 'ring-1 ring-blue-500/20' : ''}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Crown className="w-5 h-5" /> {v.tier}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-white/80">
                <p>{v.desc}</p>
                <ul className="list-disc ml-5 space-y-1">
                  {v.list.map((li) => <li key={li}>{li}</li>)}
                </ul>
                <Button className="mt-2 rounded-2xl w-full">Podpořit</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* ZÁKONÍK */}
      <section id="laws" className="mx-auto max-w-5xl px-4 py-16">
        <h2 className="text-3xl font-bold mb-8">Zákoník státu San Andreas</h2>

        <Accordion type="single" collapsible className="w-full space-y-4">
          <AccordionItem value="constitution" className="bg-white/5 border border-white/10 rounded-2xl px-4">
            <AccordionTrigger className="text-left text-lg font-semibold">Ústava státu San Andreas</AccordionTrigger>
            <AccordionContent className="text-white/80 whitespace-pre-line">
{`Preambule
My, lid státu San Andreas, abychom vytvořili dokonalejší jednotu, nastolili spravedlnost, upevnili domácí klid, podporovali růst všeobecného blahobytu a zabezpečili svobodu sobě i svému potomstvu, sepisujeme tuto Ústavu státu San Andreas.

Tento dokument slouží jako hlavní dokument státu San Andreas, s působností na celém území státu. Jeho účelem je ujasnit práva a pravomoci všech obyvatel, jejich zastupitelů a státních institucí.

Oficiální měnou státu San Andreas je San Andreas Dolar (SAD).

ČÁST PRVNÍ - ZÁKLADNÍ PRÁVA A SVOBODY
ČLÁNEK 1
Lidé jsou svobodní a rovní v důstojnosti i v právech. Základní práva a svobody jsou nezadatelné, nezcizitelné, nepromlčitelné a nezrušitelné.

ČLÁNEK 2
Stát je založen na demokratických hodnotách a nesmí se vázat ani na výlučnou ideologii, ani na náboženské vyznání.
Státní moc lze uplatňovat jen v případech a v mezích stanovených zákonem, a to způsobem, který zákon stanoví.

ČLÁNEK 3
Základní práva a svobody se zaručují všem bez rozdílu rasy, barvy pleti, pohlaví, jazyka, náboženství, politického nebo jiného smýšlení, národnostního nebo sociálního původu, majetku, rodu nebo jiného postavení.
Nikomu nesmí být způsobena újma na právech pro uplatňování jeho základních práv a svobod.

ČLÁNEK 4
Každý má právo na život.
Každý má právo na svobodu pohybu.

ČLÁNEK 5
Osobní svoboda je zaručena.
Nikdo nesmí být stíhán nebo zbaven svobody či soukromí jinak než z důvodů a způsobem, který stanoví zákon.
Nikdo nesmí být podroben nuceným pracím nebo službám.

ČLÁNEK 6
Nikdo nesmí být mučen nebo podrobován krutému, nelidskému nebo ponižujícímu zacházení nebo trestu.

ČLÁNEK 7
Všichni jsou si před zákonem rovni a mají právo na stejnou ochranu zákona bez jakéhokoli rozlišování.
Základní práva a svobody jsou pod ochranou soudní moci.

ČLÁNEK 8
Každý má právo na spravedlivý soudní proces.
Každý má právo na právní pomoc v řízení před soudy, a jinými státními orgány, a to od počátku řízení.
Obžalovaný má právo, aby mu byl poskytnut přiměřený čas a možnost k přípravě obhajoby.

ČLÁNEK 9
Každý je považován za nevinného, pokud pravomocným rozsudkem soudu, ve zkráceném řízení nebo dohodou o vině a trestu dle zákona nebyla jeho vina vyslovena.

ČLÁNEK 10
Soukromí každého, jeho života, rodiny, domova nebo korespondence, nesmí být svévolně narušeno.

ČLÁNEK 11
Každý má právo na svobodu přesvědčení, myšlení, vyznání a projevu, současně však musí být zachováno právo ochrany cti a pověsti ostatních.
Každý má právo na svobodný vstup do manželství a na založení rodiny.

ČLÁNEK 12
Každému je zaručena svoboda pokojného shromažďování a sdružování.

ČLÁNEK 13
Právo volit zastupitele státu do sněmovny reprezentantů nesmí být občanům státu odepřeno.

ČLÁNEK 14
Každý má právo na sociální zabezpečení a nárok na to, aby mu byla zajištěna hospodářská, sociální a kulturní práva.
Práva k výsledkům tvůrčí činnosti duševního vlastnictví jsou chráněna zákonem.

ČLÁNEK 15
Zaměstnanci mají právo na spravedlivou odměnu za práci a na důstojné pracovní podmínky.

ČLÁNEK 16
Každý má právo na vzdělání.

ČLÁNEK 17
Práv a svobod uvedených v Ústavě nesmí být zneužito proti druhému.

ČLÁNEK 18
Každý člen společnosti má právo na sociální zabezpečení a nárok na to, aby mu byla zajištěna hospodářská, sociální a kulturní práva.

ČLÁNEK 19
Každý má právo na důstojné pracovní podmínky.

ČÁST DRUHÁ - DĚLBA MOCI
HLAVA PRVNÍ - MOC VÝKONNÁ
§ 1 Vláda státu San Andreas
Guvernér státu San Andreas
Je hlavním představitelem výkonné moci a zastupitel všech občanů státu San Andreas, do funkce je jmenován a z funkce odvoláván Vrchním soudem státu San Andreas. Guvernérem státu San Andreas může být každý občan státu San Andreas, který v den jmenování dosáhl věku nejméně 40 let.
Jmenuje a odvolává vedoucí funkce státem zřízených institucí.
Odvolává Komisaře a ve shodě se Senátem San Andreas jmenuje Komisaře.
Jmenuje a odvolává Soudce státního soudu a Státní zástupce.
Má pravomoc vetovat jakékoliv usnesení Senátu do 5 dnů od jeho vyhlášení.
Má přednostní právo vystoupit na jednání Senátu nebo Sněmovny reprezentantů.
V případě ohrožení bezpečnosti státu má pravomoc vyhlásit výjimečný stav.
V případě potřeby má pravomoc vyhlásit stav legislativní nouze. Ve stavu legislativní nouze smí tvořit a schvalovat zákony a ústavní změny s okamžitou účinností vyjma změn v § 1 Ústavy státu San Andreas.
Má pravomoc vyhlásit obecně závazné vyhlášky s právní silou zákona s okamžitou účinností, platností a celostátní působností.
Po dobu funkce pojímá plné imunity proti řízení za protiprávní jednání.
Je vrchním velitelem složek národní obrany.
Viceguvernér státu San Andreas
Je druhým nejvyšším představitelem výkonné moci, do své funkce je jmenován Guvernérem státu San Andreas, z funkce jej odvolává Guvernér nebo Vrchní soud státu San Andreas.
Pojímá stejných pravomocí jako Guvernér.
Zodpovídá za funkci Komisařství.
Po dobu funkce pojímá plné imunity proti řízení za protiprávní jednání.

§ 2 Státní zastupitelství
Je orgánem veřejné žaloby v trestním řízení.
Dozoruje nad přípravným řízením státních ozbrojených složek.
Jedná v souladu se zákonem č. 005-25.

HLAVA DRUHÁ - MOC ZÁKONODÁRNÁ
§ 3 Kongres státu San Andreas
Má zákonodárnou moc.
Skládá se ze dvou komor:
Senát státu San Andreas
Členové Senátu státu San Andreas (dále senátor) jsou jmenování Guvernérem státu San Andreas.
Funkce v kongresu státu San Andreas je neslučitelná s výkonem funkce guvernéra, viceguvernéra nebo státního soudce.
Odvolat senátora může Guvernér nebo Vrchní soud.
Senát státu San Andreas má zákonodárnou iniciativu a jeho usnesení mají sílu zákona a jsou právně závazná a vymahatelná při souhlasu nejméně 2 senátorů.
Zasedání Senátu státu San Andreas je svoláno pravidelně každý týden předsedou Senátu či mimořádně na žádost Guvernéra státu San Andreas nebo nejméně 2 senátorů.
Předseda Senátu vede zasedání Senátu státu San Andreas a v případě nerozhodného hlasování má rozhodující hlas. Je volen Senátory, jeho funkční období končí se zánikem mandátu Senátora či při zvolení nového předsedy Senátu státu San Andreas.
Senátor nesmí být trestně stíhán za pronesená slova během zasedání některé z komor Kongresu státu San Andreas.
Senátor se může vzdát svého mandátu osobním prohlášením na zasedání Senátu státu San Andreas či písemně k rukám Guvernéra státu San Andreas nebo předsedy Senátu.

Sněmovna reprezentantů státu San Andreas
Členové Sněmovny reprezentantů (dále reprezentant) jsou voleni přímou volbou lidem státu San Andreas či jmenování Guvernérem státu San Andreas.
Odvolat reprezentanta může pouze Guvernér státu San Andreas.
Sněmovna reprezentantů má zákonodárnou iniciativu, jejich návrhy zákonů jsou poslány k odhlasování Senátem. Pokud Senát tento návrh zamítne, Sněmovna reprezentantů bude o návrhu hlasovat znovu a při vyslovení souhlasu 2/3 reprezentantů je zamítnutí Senátem přehlasováno a zákon je postoupen Guvernérovi. Senát může taktéž zákon s poznámkami na úpravy poslat zpět do Sněmovny reprezentantů.
Zasedání Sněmovny reprezentantů je svoláno pravidelně každý týden či na žádost Guvernéra státu San Andreas nebo ⅓ reprezentantů.
Volby do Sněmovny reprezentantů vyhlašuje Guvernér státu San Andreas.
Reprezentant nesmí být trestně stíhán za pronesená slova během zasedání některé z komor Kongresu státu San Andreas.
Reprezentant se může vzdát svého mandátu osobním prohlášením na zasedání Sněmovny reprezentantů či písemně k rukám Guvernéra státu San Andreas.
Sněmovna reprezentantů může být rozpuštěna pouze rozhodnutím ⅔ všech úřadujících reprezentantů. Nové volby se musí uskutečnit nejpozději do 1 měsíce od rozpuštění sněmovny reprezentantů.
Volební období reprezentantů jsou čtyři měsíce.

HLAVA TŘETÍ - MOC SOUDNÍ
§ 4 Soustava soudů San Andreas
Soudní moc je rozdělena mezi:
Státní soud
Státní soud rozhoduje veškeré spory v první instanci, pokud se některá ze stran sporu rozhodne svěřit rozhodnutí soudu jakožto rozhodci.
Rozhoduje ve věcech dle zák. č. 005-25 Sb.
Vrchní soud
Odvolací orgán pro rozhodnutí Státního soudu.
Rozhoduje ve věcech dle zák. č. 005-25 Sb.
Dává souhlas s trestním stíháním státních soudců a státních zástupců.
Proti rozhodnutí Vrchního soudu se nelze odvolat a je konečné.

HLAVA ČTVRTÁ - STÁTNÍ INSTITUCE
§ 5 Státem zřízené instituce
Státem zřízenými institucemi jsou:
Instituce státní moci jsou:
Kancelář Guvernéra
Kancelář státního zástupce
Komisařství
State Aviation Administration
State Maritime Administration

Státní složky jsou:
Ozbrojené složky
Záchranné složky
Složky národní obrany

Státní ozbrojené složky jsou:
San Andreas State Police

Záchranné složky jsou:
San Andreas Medical Services
San Andreas Fire Rescue

Složky národní obrany jsou:
Naval Air Force

Příslušníci, členové a zaměstnanci těchto institucí jsou vázáni Ústavou a zákony státu San Andreas.
Spory mezi státními složkami jsou řešeny:
V první instanci mezi státními složkami.
V druhé instanci příslušným komisařstvím.
Ve třetí instanci závazným rozhodnutím Vrchního soudu státu San Andreas.`}
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="criminal" className="bg-white/5 border border-white/10 rounded-2xl px-4">
            <AccordionTrigger className="text-left text-lg font-semibold">Trestní zákoník státu San Andreas</AccordionTrigger>
            <AccordionContent className="text-white/80 whitespace-pre-line">
{`ZÁKON Č. 001-25
ČÁST 1 - OBECNÁ USTANOVENÍ
HLAVA I. - ZÁKLADNÍ DEFINICE
§ 1
Preambule
Tento zákon je základním předpisem trestního práva. Stanoví, které chování je protiprávní, a jak za něj bude pachatel potrestán.
§ 2
Působnost trestního zákona
Dle tohoto zákona se posuzuje trestnost činů, jejich přípravy a pokusu. Vztahuje se pouze na jednání spáchané na území státu San Andreas.
§ 3
Základy trestní odpovědnosti
a) Trestně odpovědná je každá osoba ve věku minimálně 14 let, která se pohybuje na území státu San Andreas, je v době spáchání trestného činu příčetná a nejedná v krajní nouzi či nutné obraně.
b) Příčetností se rozumí schopnost rozpoznat protiprávnost spáchaného činu v době spáchání. O příčetnosti vždy rozhoduje soudem stanovená osoba.
c) Přestupkem je protiprávní čin, který tento zákon označuje za přestupek.
d) Trestným činem je protiprávní čin, který tento zákon označuje za trestný čin/zločin.
e) Pokus, příprava či spolupachatelství jsou trestné tak jako dokonaný protiprávní čin.
§ 4
Úřední osoba
Úřední osobou jsou pro účely tohoto zákona rozuměny soudci, státní zástupci a členové vlády, komisaři a senátoři státu San Andreas.
§ 5
Zánik trestnosti činu
Trestnost činu může zaniknout v případě
a) nutné obrany - kdo v rámci nutné obrany sebe, či osoby jiné, užije proti jinému násilí, případně útočníka usmrtí, pozbývá trestní odpovědnosti za toto jednání. Obrana nesmí být zcela zjevně nepřiměřená způsobu útoku.
b) krajní nouze - kdo v rámci krajní nouze při ohrožení života či zdraví osoby své, či jiné, spáchá trestný čin či přestupek majetkového charakteru, pozbývá trestní odpovědnosti za toto jednání. Ohrožení života či zdraví musí být přímé a zdravotní péče neodkladná.
§ 6
Zločin v organizaci či skupině
Kdo se dopustí dlouhodobé trestné činnosti v hierarchicky uspořádané organizaci či skupině
a) je trestný čin, který se trestá odnětím svobody od 15 let po doživotí.
b) v případě naplnění skutkové podstaty § 9, § 11, § 12, § 13, § 18 nebo § 57, je trestný čin, který se trestá odnětím svobody na doživotí.
ČÁST 2 - PROTIPRÁVNÍ JEDNÁNÍ A TRESTY
HLAVA I. - ČINY PROTI ŽIVOTU A ZDRAVÍ
§ 7
Ublížení na zdraví
Zranění osoby, či pokus o zranění osoby
a) neúmyslně a zbraní, je trestný čin, který se trestá se odnětím svobody od 2 roku do 6 let.
b) úmyslně a zbraní, je trestný čin, který se trestá odnětím svobody od 3 roku do 7 let.
c) úmyslně a zbraní střelnou, je trestný čin, který se trestá odnětím svobody od 5 let do 10 let.
d) úmyslně a zbraní proti úřední osobě nebo členům záchranných složek je trestný čin, který se trestá odnětím svobody od 5 let do 15 let.
e) úmyslně a zbraní proti členům záchranných složek při výkonu povolání je trestný čin, který se trestá odnětím svobody od 10 let do 20 let.
§ 8
Napadení
Násilí na osobě bez použití zbraně
a) je přestupek, který se trestá pokutou ve výši do $10,000.
b) proti úřední osobě je přestupek, který se trestá pokutou do výše $50,000.
c) které způsobí vážnou újmu na zdraví, je trestný čin, který se trestá odnětím svobody od 2 roku na 8 let.
§ 9
Mučení a jiné nelidské a kruté zacházení
Kruté či jiné zacházení působící jinému tělesné nebo duševní utrpení je trestný čin, který se trestá odnětím svobody od 5 let do 15 let.
§ 10
Zabití
Neúmyslné usmrcení osoby v silném rozrušení, strachu, úleku, zmatku (a)nebo v důsledku předchozího zavrženíhodného jednání poškozeného je trestný čin, který se trestá odnětím svobody od 8 roku do 15 let.
§ 11
Pokus o vraždu (Pokus o CK)
Plánování či neúspěšně plánovaný a úmyslný pokus o usmrcení jiné osoby je trestný čin, který se trestá odnětím svobody od 15 let do 25 let.
§ 12
Vražda (CK jiného hráče)
a) Úmyslné usmrcení jiné osoby je trestný čin, který se trestá odnětím svobody od 25 let po doživotí.
b) Úmyslné a plánované usmrcení jiné osoby je trestný čin, který se trestá odnětím svobody od 25 let po doživotí.
HLAVA II. - ČINY PROTI SVOBODĚ A SOUKROMÍ
§ 13
Obchodování s lidmi
Úmyslné odepření osobních svobod jedné nebo více osob za účelem jejich prodeje, nákupu či zneužití k nucené práci nebo poskytování služeb je trestný čin, který se trestá odnětím svobody od 5 roku do 10 let.
§ 14
Omezování nebo zbavení osobní svobody
Nezákonné bránění či zamezení osobě ve volném pohybu, manipulace s touto osobou
a) je trestný čin a pokud nedošlo k transportu osoby se trestá odnětím svobody o 1 roku do 3 let nebo peněžitým trestem ve výši do $50,000.
b) je trestný čin, který se trestá odnětím svobody od 5 let do 10 let.
c) zaměstnanců státních institucí z důvodu výkonu povolání je trestný čin, který se trestá odnětím svobody od 10 do 20 let.
§ 15
Vyhrožování
Vyhrožování usmrcením, těžkou újmou na zdraví či majetku, takovým způsobem, že to může vzbudit důvodnou obavu druhého
a) je přestupek, který se trestá pokutou ve výši do 2$5,000.
b) s cílem působit na úřední osobu, je trestný čin, který se trestá odnětím svobody od 2 let do 10 let.
§ 16
Vydírání
Použití násilí, případně pohrůžky násilí či jiné těžké újmy na právech druhého tak, že je donucen něco konat, opomenout nebo strpět je trestný čin, který se trestá odnětím svobody od 1 roku do 5 let.
§ 17
Neoprávněné nakládání s osobními údaji
Neoprávněné zveřejnění, sdělení, zpřístupnění či přisvojení osobních údajů
a) je přestupek, který se trestá pokutou ve výši do $20,000.
b) způsobí-li vážnou újmu na právech nebo oprávněných zájmech osoby nebo za použití tisku, filmu, rozhlasu, televize, sociální sítě nebo jiného obdobně účinného způsobu, je trestný čin, který se trestá odnětím svobody ve výši od 1 roku do 5 let.
c) zaměstnancem státem zřízené instituce v souvislosti se svým povoláním, je trestný čin, který se trestá odnětím svobody od 1 roku do 10 let.
§ 18
Zneužití pravomoci
Sjednání či poskytnutí výhody nebo ústupku, překročení pravomocí, nevykonání své zákonné povinnosti dle z.č. 005-25, napomáhání v nebo k protiprávní činnosti, nebo nátlak na druhého, a to v rámci zneužití svého postavení nebo funkce vůči státu či veřejnosti je trestný čin, který se trestá:
a) odnětím svobody od 5 let do 20 let;
b) v případě, že v důsledku tohoto jednání dojde k těžké újmě na zdraví, se trestá odnětím svobody od 20 let po doživotí.
§ 19
Pomluva
Záměrné a vědomé rozšíření nepravdy o jiné osobě či společnosti
a) v úmyslu způsobit majetkovou škodu nebo společenské znevážení je přestupek, který se trestá pokutou ve výši do 10.000$.
b) v úmyslu způsobit trestní stíhání je trestný čin, který se trestá odnětím svobody od 1 roku do 5 let.
§ 20
Narušení občanského soužití
Hrubé narušení občanského soužití je přestupek, který se trestá pokutou ve výši do 5.000$.
§ 21
Stalking
Dlouhodobé pronásledování, sledování a obtěžování jiné osoby
a) je přestupek, který se trestá pokutou do výše 10.000$
b) v případě, kdy toto jednání způsobí důvodnou obavu o svůj život nebo zdraví nebo o život a zdraví osob blízkých, je trestný čin, který se trestá odnětím svobody od 1 roku do 5 let.
§ 22
Násilí proti skupině obyvatel a proti jednotlivci
Vyhrožování způsobení škody velkého rozsahu, usmrcením, ublížením na zdraví nebo podněcování či používání násilí proti skupině obyvatel nebo jednotlivci pro jejich skutečnou nebo domnělou rasu, příslušnost k etnické skupině, národnost, politické přesvědčení, vyznání nebo proto, že jsou skutečně nebo domněle bez vyznání, je trestný čin, který se trestá odnětím svobody od 1 roku do 5 let.
HLAVA III. - ČINY PROTI LIDSKÉ DŮSTOJNOSTI V SEXUÁLNÍ OBLASTI
§ 23
Nedovolený pohlavní styk a jiné sexuální aktivity
Nedovolený pohlavní styk a jiné sexuální aktivity jako
a) vědomé poskytnutí nebo sjednání sexuálních služeb za úplatu nebo jinou protihodnotu aniž by osoba byla držitelem licence, či zaměstnancem držitele licence BSC-69 je přestupek, který se trestá pokutou ve výši do 50.000$.
b) incest, tedy jakýkoliv sexuální vztah nebo intimní chování mezi příbuznými v přímé rodinné vazbě je trestný čin, který se trestá odnětím svobody od 1 roku do 5 let.
c) zoofilie, tedy jakákoliv sexuální interakce se zvířaty je trestný čin, který se trestá odnětím svobody od 5 let do 10 let.
d) nekrofilie, tedy jakákoliv sexuální interakce s mrtvým tělem je trestný čin, který se trestá odnětím svobody od 5 let do 10 let.
e) pedofilní jednání, tedy jakákoliv sexuální interakce s dětmi a mladistvými do dovršení 14.roku věku je trestný čin, který se trestá odnětím svobody od 5 let do 10 let.
§ 24
Znásilnění
Pohlavní styk, jiná obdobná sexuální aktivita, či sexuální nátlak proti vůli jiné osoby
a) je trestný čin, který se trestá odnětím svobody od 5 let do 15 let.
b) způsobí-li těžkou újmu na zdraví, je trestný čin, který se trestá odnětím svobody od 15 let do 20 let.
HLAVA IV. - ČINY PROTI MAJETKU
§ 25
Krádež
Přisvojení si cizí věci za účelem osobního obohacení
a) v hodnotě do 20.000$ je přestupek, který se trestá pokutou ve výši do 5.000$.
b) v hodnotě od 20.001$ do 200.000$ je trestný čin, který se trestá odnětím svobody od 1 roku do 3 let nebo peněžitým trestem od 2.000$ do 8.000$.
c) v hodnotě od 200.001$ je trestný čin, který se trestá odnětím svobody od 1 roku do 5 let.
§ 26
Loupež
Získání cizí věci násilím či pohrůžkou násilí je
a) trestný čin, pokud jsou poškozené samoobslužné obchody, který se trestá odnětím svobody od 1 roku do 3 let nebo peněžitým trestem do 5.000$.
b) trestný čin, pokud jsou poškozené finančních instituce nebo klenotnictví, který se trestá odnětím svobody od 1 roku do 5 let.
c) trestný čin, který se trestá odnětím svobody od 1 roku do 10 let.
d) trestný čin, pokud je poškozená centrální banka, který se trestá odnětím svobody od 15 let do 30 let.
§ 27
Nedovolené používání vozidla
Vloupání se do vozidla nebo zmocnění se vozidla bez ohledu na hodnotu je přestupek, který se trestá pokutou ve výši až 3.000$.
§ 28
Zpronevěra
Přisvojení si cizího majetku, svěřených do péče nebo správy.
a) v hodnotě do 20.000$ je přestupek, který se trestá pokutou ve výši od 1.000 $ do 5.000$.
b) v hodnotě od 20.001$ do 200.000$ je trestný čin, který se trestá odnětím svobody od 1 roku do 5 let.
c) v hodnotě od 200.001$ je trestný čin, který se trestá odnětím svobody od 1 roku do 10 let.
§ 29
Neoprávněný vstup
Neoprávněné vniknutí do uzavřeného prostoru, na pozemek, či do nemovitosti
a) je přestupek, který se trestá pokutou ve výši do 3.000$.
b) opakovaně v krátké době // 14 dní IRL // je trestný čin, který se trestá odnětím svobody od 1 roku do 3 let nebo peněžitým trestem ve výši od 1.000$ do 5.000$.
c) s překonáním překážky pokud se jedná o uzavřený prostor, pozemek či nemovitost registrovanou dle z.č. 004-21 je trestný čin, který se trestá odnětím svobody od 1 roku do 10 let.
d) státních institucí je trestný čin, který se trestá odnětím svobody od 5 let do 10 let.
§ 30
Podvod
Uvedení v omyl nebo využití nevědomosti k získání prospěchu či obohacení
a) v pracovněprávním vztahu je přestupek, který se trestá pokutou ve výši do 20.000 $.
b) je trestný čin, který se trestá odnětím svobody od 1 roku do 5 let.
c) s úmyslem poškodit výdělečnou činnost dle z.č. 006-20 je trestný čin, který se trestá odnětím svobody od 1 roku do 10 let.
d) s úmyslem předstírat příslušnost ke státní složce je trestný čin, který se trestá odnětím svobody od 5 let do 15 let.
§ 31
Smluvní podvod
Uvedení nepravdivých nebo hrubě zkreslených údajů a nebo zamlčení podstatných údajů při sjednání smlouvy je trestný čin, který se trestá odnětím svobody od 1 roku do 10 let nebo peněžitým trestem ve výši do 10.000 $.
§ 32
Vandalismus
Svévolné poškozování a ničení veřejného či soukromého majetku a způsobení
a) škody v hodnotě do 20.000 $ je přestupek, který se trestá pokutou ve výši do 5.000 $.
b) škody v hodnotě od 20.001 $ je trestný čin, který se trestá odnětím svobody od 1 roku do 5 let.
§ 33
Žhářství
Úmyslné založení požáru je trestný čin, který se trestá odnětím svobody od 1 roku do 10 let.
HLAVA V. - ČINY PROTI BEZPEČNOSTI SILNIČNÍHO PROVOZU
§ 34
Zavinění dopravní nehody
Zavinění dopravní nehody
a) bez zranění je přestupek, který se trestá pokutou ve výši od 500 $ do 2.000 $.
b) se zraněním jiné osoby je přestupek, který se trestá pokutou ve výši od 2.000 $ do 10.000 $.
c) s těžkou újmou na zdraví jiné osoby je trestný čin, který se trestá odnětím svobody od 1 roku do 5 let a odebráním všech řidičských oprávnění.
d) pod vlivem alkoholu, omamné nebo psychotropní látky je trestný čin, který se trestá odnětím svobody od 1 roku do 5 let, pokutou ve výši do 10.000 $ a odebráním řidičského oprávnění.
§ 35
Řízení vozidla bez řidičského oprávnění
Řízení vozidla bez příslušného oprávnění
a) je přestupek, který se trestá pokutou ve výši až 3.000$.
b) je trestný čin pokud k němu došlo opakovaně v krátké době // 14 dní IRL //, který se trestá peněžitým trestem ve výši do 10.000$.
§ 36
Řízení pod vlivem alkoholu, omamných a psychotropních látek
Řízení vozidla pod vlivem alkoholu, omamné nebo psychotropní látky je přestupek, který se trestá pokutou ve výši od 3.000 $ do 7.000 $ a odebráním řidičského oprávnění.
§ 37
Překročení rychlostního limitu
Překročení nejvyšší povolené rychlosti
a) do 15 mph je přestupek, který se trestá pokutou ve výši 500$.
b) od 16 mph do 30 mph je přestupek, který se trestá pokutou ve výši 1.000$.
c) od 31 mph je přestupek, který se trestá pokutou ve výši 2.000$ a odebráním řidičského oprávnění dle zákona č. 001-20 §26.
Povolené překročení rychlostního limitu při předjíždění druhého vozidla je 5 mph.
§ 38
Držení hovorového nebo jiného komunikačního zařízení za jízdy
Manipulování s hovorovým nebo jiným komunikačním zařízením během řízení vozidla, pokud se nejedná o úřední osoby při výkonu povolání, je přestupek, který se trestá pokutou ve výši 200$.
§ 39
Jízda ve vozidle bez použití bezpečnostních prvků
Jízda ve vozidle
a) kategorie A bez přilby nebo kategorie B, C a D bez použití bezpečnostních pásů je přestupek, který se trestá pokutou ve výši do 500$.
b) s nedostatečným osvětlením je přestupek, který se trestá pokutou ve výši do 400$. Tohoto přestupku se může dopustit pouze řidič vozidla.
§ 40
Řízení technicky nezpůsobilého vozidla
Řízení vozidla, které nepodléhá technickým požadavkům na provoz na pozemních komunikacích dle z. č. 001-20 je přestupek, který se trestá pokutou ve výši od 200 $ do 25.000 $.
§ 41
Převážení nepovoleného počtu osob
Převážení více osob než k čemuž je vozidlo technicky přizpůsobeno je přestupek, který se trestá pokutou ve výši od 200$ do 1.000$.
§ 42
Nerespektování dopravního značení
Porušení pravidel silničního provozu stanovených značkami, světelnými signály a značením na vozovce je přestupek, který se trestá pokutou ve výši od 200$ do 5.000$.
§ 43
Zneužití zvukové výstrahy vozidla
Využívání zvukové výstrahy vozidla v rozporu s jejím účelem je přestupek, který se trestá pokutou ve výši 200$.
HLAVA VI. - ČINY OBECNĚ NEBEZPEČNÉ
§ 44
Obecné ohrožení
Vydání pěti a více osob v nebezpečí smrti nebo těžké újmy na zdraví
a) pokud k němu došlo při řízení vozidla je přestupek, který se trestá pokutou ve výši až 3.000$.
b) pokud k němu došlo střelnou či jinou zbraní je trestný čin, který se trestá odnětím svobody od 1 roku do 5 let.
§ 45
Neposkytnutí první pomoci
Neposkytnutí první pomoci nebo ujetí od místa nehody je trestný čin, který se trestá odnětím svobody od 1 roku do 5 let.
§ 46
Nedovolené ozbrojování
Vlastnictví a užívání zbraně, výbušniny, střeliva nebo nedovoleného oděvního doplňku či jeho zprostředkování bez příslušného oprávnění dle z. č. 003-25
a) je trestný čin pokud se jedná o zbraň nebo/a střelivo v kategorii ZP T1 dle z. č. 003-25, který se trestá peněžitým trestem ve výši do 5.000 $.
b) je trestný čin, který se trestá odnětím svobody od 1 roku do 15 let nebo peněžitým trestem ve výši do 10.000 $.
c) za účelem prodeje a distribuce v množství větším než zanedbatelným, je trestný čin, který se trestá odnětím svobody od 20 let po doživotí.
§ 47
Delikty na úseku zbraní a střeliva
Porušení předpisu stanoveného v zák. č. 003-25 nespadající pod §46 je přestupek který se trestá pokutou ve výši do 10.000$.
§ 48
Výroba drog
Nelegální výroba nebo pěstování léků, látek a chemických látek A, B, C, D, E s výjimkou marihuany
a) do 50 kusů je trestný čin, který se trestá odnětím svobody od 1 roku do 5 let nebo peněžitým trestem ve výši do 10.000 $ a zabavením věcí k výrobě či pěstování.
b) od 50 kusů je trestný čin, který se trestá odnětím svobody od 1 roku do 10 let, peněžitým trestem ve výši do 50.000$ a zabavením věcí k výrobě či pěstování.
c) od 100 kusů je trestný čin, který se trestá odnětím svobody od 10 let po doživotí, peněžitým trestem ve výši do 500.000$ a zabavením věcí k výrobě či pěstování.
§ 49
Pěstování marihuany
Nelegální pěstování a zpracování marihuany
je trestný čin, který se trestá odnětím svobody od 1 roku do 5 let nebo peněžitým trestem ve výši do 10.000$ a zabavením věcí k výrobě či pěstování.
§ 50
Držení drog
Nelegální držení léků, látek a chemických látek kategorie A, B, C, D, E s výjimkou marihuany
a) do 5 kusů je přestupek, který se trestá pokutou ve výši 1.000$ a zabavením.
b) od 5 gramů je trestný čin, který se trestá odnětím svobody od 1 roku do 5 let nebo peněžitým trestem ve výši do 5.000 $, a zabavením.
c) od 50 kusů je trestný čin, který se trestá odnětím svobody od 1 do 10 let, peněžitým trestem ve výši do 25.000$ a zabavením.
d) od 100 kusů gramů je trestný čin, který se trestá odnětím svobody od 10 let po doživotí, peněžitým trestem ve výši do 250.000$ a zabavením.
§ 51
Držení marihuany
Nelegální držení nebo přechovávání marihuany
a) od 6 kusů je přestupek, který se trestá pokutou ve výši 500$ a zabavením.
b) od 12 kusů je trestný čin, který se trestá odnětím svobody od 1 roku do 5 let nebo peněžitým trestem ve výši do 5.000 $, a zabavením.
c) od 20 kusů je trestný čin, který se trestá odnětím svobody od 1 do 10 let, peněžitým trestem ve výši do 25.000$ a zabavením.
d) od 50 kusů je trestný čin, který se trestá odnětím svobody od 10 let po doživotí, peněžitým trestem ve výši do 250.000$ a zabavení.
§ 52
Dealing a prodej
Nelegální distribuování a prodej léků, látek a chemických látek kategorie A, B, C, D, E
a) do 10 kusů je trestný čin, který se trestá odnětím svobody od 1 do 5 let nebo peněžitým trestem ve výši do 10.000$ a zabavením.
b) od 10 gramů do 20 gramů je trestný čin, který se trestá odnětím svobody od 5 do 20 let a peněžitým trestem ve výši do 100.000$ a zabavením.
c) od 20 gramů je trestný čin, který se trestá odnětím svobody od 20 let po doživotí, peněžitým trestem ve výši do 1.000.000$ a zabavením.
d) od 5 kusů a zároveň je pachatel zaměstnancem státem zřizované organizace je trestný čin, který se trestá odnětím svobody od 5 let po doživotí.
HLAVA VII. - TRESTNÉ ČINY PROTI SPRAVEDLNOSTI A STÁTU
§ 53
Korupce
Přijetí, nabídnutí, slíbení nebo žádání úplatku je trestný čin, který se trestá odnětím svobody od 1 roku do 10 let.
§ 54
Nezaplacení pokuty
Nezaplacení pokuty či poplatku přiděleného státní institucí státu San Andreas do 14-ti dnů od rozhodnutí v celkové výši
a) do 10.000$ je přestupek, který se trestá pokutou ve výši 5.000$.
b) od 10.001$ do 100.000$ je trestný čin, který se trestá odnětím svobody od 1 roku do 10 let.
c) od 100.001$ je trestný čin, který se trestá odnětím svobody od 10 roku do 20 let.
Vykonáním trestu odnětí svobody dle písmene b) a c) se doba pro uhrazení posouvá o 14 dní od vykonání trestu.
§ 55
Opovrhování soudem
Úmyslné vyrušování během jednání soudu, nerespektování soudního řádu či přísahy, nerespektování nařízení, příkazu či rozhodnutí soudu je trestný čin, který se trestá odnětím svobody od 1 roku do 10 let nebo peněžitým trestem ve výši do 100.000 $.
§ 56
Maření omezení
Útěk mimo prostory, určené k výkonu trestu, vazby či zadržení, je trestný čin, který se trestá odnětím svobody od 1 roku do 5 let.
§ 57
Ovlivňování spravedlnosti
a) úmyslně klást odpor, zdržovat nebo bránit výkonu zákonných povinností příslušníků státní ozbrojené nebo záchranné složky je trestný čin, který se trestá odnětím svobody ve výši od 1 roku do 5 let, peněžitým trestem ve výši do 10.000$.
b) úmyslné ovlivňování účastníků řízení či skutečností důležitých pro rozhodnutí dle §43 nebo §44 z.č. 006/2019 je trestný čin, který se trestá odnětím svobody od 1 roku do 10 let, peněžitým trestem ve výši do 25.000$.
c) úmyslně ztěžovat nebo znemožňovat identifikaci pachatele protiprávního jednání je trestný čin, který se trestá odnětím svobody ve výši od 1 roku do 10 let, peněžitým trestem ve výši do 250.000$ a může za něj být odpovědná i právnická osoba.
Obvinění z tohoto paragrafu nesmí být vzneseno bez souhlasu státního zástupce nebo soudce.
§ 58
Útěk
Unikání před příslušníky státních ozbrojených složek přes výzvu k zanechání protiprávního jednání je
a) přestupek který se trestá pokutou ve výši do 3.000 $.
b) trestný čin, který se trestá odnětím svobody od 1 roku do 3 let nebo peněžitým trestem ve výši do 5.000$, pokud se jej osoba dopustí v přímém souběhu s dalším tr. činem.
V případě, že se útěku dopustí řidič vozidla, bude mu odebráno příslušné řidičské oprávnění se kterým se činu dopustil
§ 59
Neuposlechnutí výzvy úřední osoby
Neuposlechnutí zákonné výzvy či nařízení úřední osoby či státní instituce je přestupek, který se trestá pokutou ve výši do 3.000 $.
§ 60
Vyhýbání se spravedlnosti
Úmyslné vyhýbání se trestu je trestný čin, který se trestá odnětím svobody od 1 roku do 5 let.
§ 61
Zneužití tísňové linky
Záměrné telefonáty či SMS na tísňovou linku aniž by byl ohrožen život, zdraví, majetek nebo veřejný pořádek je přestupek, který se trestá pokutou do 10.000$.
§ 62
Zahalování
Částečné nebo úplné zahalování obličeje za účelem skrytí identity na veřejných shromážděních a prostorách státních institucí je přestupek, který se trestá pokutou ve výši 2.500$.
HLAVA IX. - ČINY PROTI OCHRANĚ ŽIVOTNÍHO PROSTŘEDÍ
§ 68
Pytláctví
a) usmrcení zvěře bez povolení k lovu či rybolovu, je přestupek, který se trestá pokutou ve výši 2.500 $.
b) usmrcení více jak 5 kusů lovné zvěře bez povolení k lovu či rybolovu, je trestný čin který se trestá odnětím svobody od 1 roku do 3 let.
c) zranění či pokus o usmrcení lovné zvěře bez povolení k lovu či rybolovu, je přestupek, který se trestá pokutou ve výši 2.000 $.
d) usmrcení chráněné zvěře, je přestupek, který se trestá pokutou ve výši 2.500 $ a odebráním povolení k lovu.
e) usmrcení více jak 3 kusů chráněné zvěře, je trestný čin, který se trestá odnětím svobody od 1 roku do 5 let.
f) lovení zvěře mimo oblasti k tomu určené dle vyhlášek je přestupek, který se trestá pokutou do 3.000 $.
§ 69
Nezodpovědný lov a rybolov
Nezodpovědný lov nebo rybolov je trestán
a) usmrcení nebo pokus o usmrcení zvěře jinou zbraní než loveckou je přestupek, který se trestá pokutou do 3.500 $.
b) lov a usmrcení zvěře bez účelu získání masa, kůže či jiného produktu, je přestupek, který se trestá pokutou ve výši 1.200 $ a odebráním povolení k lovu.
c) Lovení směrem k obytné části je přestupek, který se trestá pokutou do 5.000 $.
d) Lovení bez reflexních prvků je přestupek, který se trestá pokutou do 500 $.
§ 70
Násilí na zvířatech
a) úmyslné ublížení na zdraví zvířete, je trestný čin, který se trestá odnětím svobody od 1 roku do 5 let.
b) úmyslné týrání, způsobení těžké újmy na zdraví nebo smrti zvířete, je trestný čin, který se trestá odnětím svobody od 1 roku do 7 let.
c) úmyslné ublížení na zdraví zvířeti, které je ve službách státní instituce, je trestný čin, který se trestá odnětím svobody od 5 let do 10 let.
V případě, že zvíře podstoupí odůvodněnou eutanazii od akreditovaného veterináře, zaniká tím trestnost tohoto činu.
HLAVA X. - ČINY PROTI BEZPEČNOSTI NÁMOŘNÍHO PROVOZU
§ 71
Nedovolené používání vodního plavidla
Vloupání se nebo zmocnění se vodního plavidla bez ohledu na hodnotu je přestupek, který se trestá pokutou ve výši až 5.000$.
§ 72
Zavinění námořní nehody
a) je přestupek, pokud k ní došlo bez zranění, se trestá pokutou ve výši do 30.000 $.
b) je přestupek, pokud došlo ke zranění jiné osoby se trestá pokutou ve výši do 60.000 $.
c) V případě, že v důsledku tohoto jednání dojde k těžké újmě na zdraví, státní ozbrojená složka ve spolupráci s SMA kontaktuje státní zastupitelství, které určí trest dotyčného, je trestným činem.
d) V případě že osoba byla pod vlivem omamné nebo psychotropní látky, státní ozbrojená složka ve spolupráci s SMA kontaktuje státní zastupitelství, které určí trest dotyčného, je trestným činem.
§ 73
Řízení lodě bez příslušného oprávnění
Řízení vodního plavidla bez příslušného oprávnění, typové zkoušky nebo neplatným přezkoušením dle §6.
a) je přestupek, který se trestá pokutou ve výši od 2.000$ do 10.000$.
b) je přestupek, pokud k němu došlo opakovaně v krátké době // 14 dní IRL //, se trestá pokutou od 5.000$ do 15.000$.
§ 74
Užívání vodního plavidla bez technické způsobilosti
Řízení vodního plavidla s neplatnou nebo propadlou technickou prohlídkou dle §4.
a) je přestupek, který se trestá pokutou ve výši do 5.000 $ pro kapitána a pokutou ve výši do 20.000 $ pro provozovatele vodního plavidla.
b) je přestupek, pokud k tomu došlo opakovaně v krátké době // 14 dní IRL //, se trestá pokutou ve výši do 15.000 $ pro kapitána a pokutou ve výši do 50.000 $ pro provozovatele plavidla.
§ 75
Řízení plavidla pod vlivem alkoholu, omamných a psychotropních látek
Řízení pod vlivem alkoholu, omamné nebo psychotropní látky je přestupek, který se trestá pokutou ve výši do 20.000 $ a odebráním příslušného oprávnění.
§ 76
Nepovolený počet přepravovaných osob
Převážení více osob než k čemuž je plavidlo technicky přizpůsobeno je přestupek, který se trestá pokutou ve výši od 500$ do 2.000$.
§ 77
Nedovolené ukotvení lodě
Ukotvení lodě v oblastech, kde se nacházejí mušle a korály je přestupkem, který se trestá pokutou do 5.000$
HLAVA XXII. - OSTATNÍ ČINY
§ 100
Maření přípravy a průběhu voleb
Maření přípravy a průběhu voleb dle z. č. 002-20 je trestný čin, který se trestá odnětím svobody od 1 do 5 let..
§ 101
Agitace
Agitace ve volební místnosti a jejím bezprostředním okolí dle z. č. 002-20 je přestupek, který se trestá pokutou ve výši od 10.000$ do 25.000$.
§ 102
Terorismus
Jakákoliv forma terorismu dle z. č. 018-25 je trestný čin, který se trestá odnětím svobody od 20 let po doživotí.`}
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="roads" className="bg-white/5 border border-white/10 rounded-2xl px-4">
            <AccordionTrigger className="text-left text-lg font-semibold">Zákon o provozu na pozemních komunikacích</AccordionTrigger>
            <AccordionContent className="text-white/80 whitespace-pre-line">
{`ZÁKON Č. 002-25
Zákon o provozu na pozemních komunikacích zajišťuje standarty pro provoz motorových i nemotorových vozidel na pozemních komunikacích po celém území státu San Andreas.
§ 1
Definice
A) Pozemní komunikace je dopravní cesta určená k užití silničními a jinými vozidly a chodci, včetně pevných zařízení nutných pro zajištění tohoto užití a jeho bezpečnosti.
B) Účastník provozu je každý, kdo se přímým způsobem účastní provozu na pozemních komunikacích státu San Andreas.
C) Přepravovaná osoba je osoba, kterou řidič vozidla přepravuje.
D) Provozovatel vozidla je osoba či společnost, která je v registru zapsána jako vlastník vozidla.
E) Řidič vozidla je účastník provozu, který řídí motorové nebo nemotorové vozidlo.
F) Motorové vozidlo je vozidlo poháněné vlastní pohonnou jednotkou.
G) Nemotorové vozidlo je vozidlo pohybující se pomocí lidské síly.
H) Stát znamená uvést vozidlo do klidu nad dobu povolenou pro zastavení.
I) Zastavit znamená uvést vozidlo do klidu na dobu nezbytně nutnou k neprodlenému nastoupení nebo vystoupení přepravovaných osob anebo k neprodlenému naložení nebo složení nákladu.
J) Zastavit vozidlo znamená přerušit jízdu z důvodu nezávislého na vůli řidiče.
K) Dát přednost v jízdě znamená povinnost řidiče nezahájit jízdu nebo jízdní úkon nebo v nich nepokračovat, jestliže by řidič, který má přednost v jízdě, musel náhle změnit směr nebo rychlost jízdy.
L) Dálnice je pozemní komunikace pro motorové vozidla označená příslušnou dopravní značkou.
M) Jízdní pruh je část vozovky dovolující jízdu vozidel v jednom jízdním proudu za sebou.
N) Krajnice je část povrchu pozemní komunikace ležící mezi okrajem přilehlého jízdního pruhu a hranou koruny pozemní komunikace, skládá se zpravidla ze zpevněné a nezpevněné části.
O) Křižovatka je místo, v němž se pozemní komunikace protínají nebo spojují, za křižovatku se nepovažuje vyústění polní nebo lesní cesty nebo jiné účelové pozemní komunikace na jinou pozemní komunikaci.
P) Průběžný pruh je jízdní pruh probíhající v původním směru (bez odbočení) křižovatkou nebo v místě, kde se mění počet jízdních pruhů
Q) Tramvajový pás je část pozemní komunikace určená především pro provoz tramvají.
R) Železniční přejezd je místo, kde se úrovňově kříží pozemní komunikace se železnicí.
S) Přechod pro chodce je místo na pozemní komunikaci určené pro přecházení chodců.
T) Překážka provozu na pozemních komunikacích je vše, co by mohlo ohrozit bezpečnost nebo plynulost provozu na pozemních komunikacích.
U) Zádržný bezpečnostní systém je bezpečnostní pás.
V) Speciálním znakem se rozumí každý znak, který není číslice nebo písmeno.
§ 2
Základní podmínky účasti na provozu na pozemních komunikacích
A) Provozu na pozemních komunikacích se nesmí účastnit osoba, která by vzhledem k věku nebo ke sníženým tělesným nebo duševním schopnostem mohla ohrozit bezpečnost tohoto provozu.
B) Řídit vozidlo může pouze osoba, která je dostatečně tělesně a duševně způsobilá k řízení vozidla a v potřebném rozsahu ovládá řízení vozidla a předpisy o provozu na pozemních komunikacích.
C) Řídit motorové vozidlo může pouze
osoba, která vlastní platný řidičský průkaz vydaný státem San Andreas.
osoba, která se podrobuje výcviku v autoškole.
§ 3
Povinnosti účastníka provozu na pozemních komunikacích
A) Při účasti na provozu na pozemních komunikacích je každý povinen
chovat se ohleduplně a ukázněně, aby svým jednáním neohrožoval život, zdraví nebo majetek jiných osob ani svůj vlastní.
řídit se pravidly provozu na pozemních komunikacích upravenými tímto zákonem, zákonnými pokyny příslušníka státní ozbrojené složky, zákonnými pokyny osob oprávněných k řízení provozu na pozemních komunikacích.
řídit se světelnými, případně i doprovodnými akustickými signály, dopravními značkami, vodorovným dopravním značením, dopravními zařízeními a zařízeními pro provozní informace.
§ 4
Povinnosti řidiče
A) Řidič vozidla je kromě povinností uvedených v § 3. dále povinen
užít pouze vozidlo, které splňuje technické požadavky stanovené zákonem.
věnovat se plně řízení a sledovat situaci na pozemní komunikaci.
dbát zvýšené opatrnosti v místech, kde je častý výskyt dopravních nehod.
po zjištění vážné závady tuto závadu okamžitě odstranit.
podrobit se na výzvu příslušníka státní ozbrojené složky testu ke zjištění, zda není ovlivněn alkoholem nebo jinou omamnou a psychotropní látkou. Nepodrobí-li se řidič testu na zjištění intoxikace, je na něj nahlíženo jako na řidiče pod vlivem.
být za jízdy připoután na sedadle bezpečnostním pásem, pokud jím je sedadlo vybaveno, toto neplatí pro příslušníky státní ozbrojené složky.
B) Řidič vozidla nesmí
požít při jízdě alkoholický nápoj nebo návykovou látku.
řídit vozidlo po požití alkoholického nápoje nebo návykové látky a to do doby, než bude opět způsobilý k řízení vozidla.
řídit vozidlo, jestliže jeho zdravotní stav může ohrozit bezpečnost nebo plynulost provozu na pozemních komunikacích.
ohrozit nebo omezit chodce na přechodu pro chodce.
vyhazovat předměty z vozidla.
řídit vozidlo, které je znečištěno takovým způsobem, že by řidič vozidla neměl dostatečný výhled z oken.
připustit, aby počet přepravovaných osob překročil počet povolených míst určených k přepravě osob.
C) Řidič vozidla zodpovídá za jeho obsah včetně zavazadlového a jiného prostoru.
§ 5
Povinnosti přepravované osoby
A) Přepravovaná osoba je povinna
být za jízdy připoutána na sedadle bezpečnostním pásem, toto neplatí pro příslušníky státních složek.
užívat za jízdy na motocyklu nebo mopedu řádně připevněnou ochrannou přilbu.
neohrožovat svým chováním bezpečnost provozu na pozemních komunikacích, především neomezovat řidiče za jízdy.
§ 6
Povinnosti provozovatele vozidla
A) Provozovatel vozidla nesmí
přikázat ani dovolit, aby bylo v provozu na pozemních komunikacích užito vozidlo, které nesplňuje podmínky dané zákonem.
svěřit řízení vozidla osobě, která nesplňuje podmínky dané §2.
svěřit řízení vozidla osobě, o které nezná údaje potřebné k určení její totožnosti.
B) Provozovatel vozidla musí zajistit, aby jeho vozidlo nebylo opatřeno polepy nebo barevným provedením, které využívají státní složky.
C) Provozovatel vozidla musí zajistit, aby při užití vozidla na pozemních komunikacích nedocházelo k porušení povinností řidiče.
§ 7
Směr a způsob jízdy
A) Na pozemních komunikacích se jezdí vpravo, a pokud tomu nebrání stav pozemní komunikace, při pravém okraji vozovky.
B) Na krajnici smí řidič vozidla vjet pouze tehdy, pokud je to nutné pro zastavení nebo stání, objíždění překážky, vyhýbání, odbočování nebo otáčení.
§ 8
Jízda v jízdních pruzích
A) Mimo město Los Santos se na pozemní komunikaci o dvou a více jízdních pruzích vyznačených na vozovce v jednom směru jízdy jezdí v pravém jízdním pruhu. Ostatní pruhy se smí využívat pouze k předjíždění, objíždění, otáčení nebo odbočování.
B) Ve městě Los Santos se na pozemní komunikaci o dvou a více jízdních pruzích vyznačených na vozovce v jednom směru jízdy jezdí v ve všech jízdních pruzích, přičemž se předjíždění zprava nebere jako podjíždění.
C) Přejíždět z jednoho jízdního pruhu do druhého smí řidič jen tehdy, neohrozí-li a neomezí-li řidiče jedoucího v jízdním pruhu, do kterého přejíždí, přitom musí dávat znamení o změně směru jízdy.
D) Je-li pro zařazování do průběžného jízdního pruhu zřízen připojovací pruh, je řidič povinen před zařazením do průběžného pruhu užít připojovacího pruhu.
§ 9
Objíždění
A) Řidič, který při objíždění vozidla, jež zastavilo nebo stojí, nebo při objíždění překážky provozu na pozemních komunikacích anebo chodce vybočuje ze směru své jízdy, nesmí ohrozit ani omezit protijedoucí řidiče a ohrozit ostatní účastníky provozu na pozemních komunikacích. Přitom musí dávat znamení o změně směru jízdy.
§ 10
Předjíždění
A) Předjíždí se vlevo. Vpravo se předjíždí vozidlo, které se chystá odbočit.
B) Řidič při předjíždění musí dávat znamení o změně směru jízdy.
C) Řidič, který se po předjetí zařazuje před vozidlo, které předjel, musí dávat znamení o změně směru jízdy a nesmí ohrozit ani omezit řidiče vozidla, které předjel.
D) Řidič předjížděného vozidla nesmí zvyšovat rychlost ani jinak bránit předjíždění.
E) Řidič nesmí předjíždět
nemá-li před sebe dostatečný rozhled potřebný pro bezpečné předjetí.
jestliže se nemůže bezpečně zařadit před předjížděné vozidlo.
jestliže by omezil nebo ohrozil předjížděné vozidlo.
ve křižovatce a v těsné blízkosti před ní.
na železničním přejezdu a v těsné blízkosti před ním.
F) Kolonou vozidel se rozumí souvislý proud více vozidel, u kterého nelze předjíždět každé vozidlo jednotlivě, rozestup mezi jednotlivými vozidly při předjíždění nebo objíždění neumožňuje bezpečné zařazení.
§ 11
Rychlostní limity
A) Ve městě Los Santos je rychlostní limit 60 KM/H.
B) V Los Santos County a Blaine County je rychlostní limit 80 KM/H.
C) Na dálnicích ve městě Los Santos, v Los Santos County a Blaine County je rychlostní limit 120 KM/H.
D) Řidič vozidla nesmí překročit rychlostní limit.
E) Dopravní značky určující rychlost ve městě, county nebo na dálnicích jsou neplatné, pokud nekorespondují s tímto zákonem.
§ 12
Vzdálenost mezi vozidly
A) Řidič vozidla jedoucí za jiným vozidlem musí ponechat za ním dostatečnou bezpečnostní vzdálenost, aby se mohl vyhnout srážce.
§ 13
Vyhýbání
A) Řidiči protijedoucích vozidel se vyhýbají vpravo, včas a v dostatečné míře. Nemohou-li se bezpečně vyhnout, musí dát přednost v jízdě ten, na jehož straně jízdy je překážka nebo zúžená vozovka. Musí-li jeden z nich couvat, učiní tak ten, pro něhož je to snazší nebo méně nebezpečné.
§ 14
Odbočování
A) Při odbočování řidič nesmí ohrozit řidiče jedoucí za ním a musí dbát zvýšené opatrnosti.
B) Před odbočováním vpravo se musí řidič zařadit co nejblíže k pravému okraji vozovky.
C) Před odbočováním vlevo se musí řidič zařadit co nejblíže k levému okraji vozovky.
§ 15
Jízda křižovatkou
A) Při odbočování na křižovatce řidič nesmí ohrozit řidiče jedoucí za ním a musí dbát zvýšené opatrnosti.
B) Řidič nesmí vjet do křižovatky, nedovoluje-li mu situace pokračovat v jízdě v křižovatce a za křižovatkou, takže by byl nucen zastavit vozidlo v křižovatce.
C) Na příkaz dopravní značky "STOP" musí řidič zastavit vozidlo na takovém místě, odkud má do křižovatky náležitý rozhled.
D) Na příkaz dopravní značky "YIELD" musí řidič dát přednost v jízdě vozidlům, kteří pokračují po hlavní pozemní komunikaci.
§ 16
Otáčení a couvání
A) Při couvání řidič nesmí ohrozit ostatní účastníky provozu na pozemních komunikacích.
B) Vyžadují-li to okolnosti, zejména nedostatečný rozhled, musí řidič zajistit bezpečné otáčení nebo couvání pomocí způsobilé a náležitě poučené osoby.
C) Řidič nesmí otáčet a couvat
Na nepřehledných nebo nebezpečných místech.
Na křižovatce nebo v její těsné blízkosti.
Na přechodu pro chodce.
na železničním přejezdu nebo v jeho těsné blízkosti.
§ 17
Zastavení a stání
A) Řidič smí zastavit a stát jen
vpravo ve směru jízdy co nejblíže k okraji pozemní komunikace.
v jedné řadě a rovnoběžně s okrajem pozemní komunikace, nedojde-li k ohrožení bezpečnosti a plynulosti silničního provozu, smí řidič vozidla zastavit a stát kolmo k okraji vozovky.
B) Při stání musí zůstat alespoň jeden jízdní pruh průjezdný pro každý směr jízdy, při zastavení musí zůstat průjezdný alespoň jeden jízdní pruh pro oba směry jízdy.
C) Při zastavení a stání nesmí řidič znemožnit ostatním řidičům vyjetí z řady stojících vozidel.
D) Zajíždí-li řidič za účelem zastavení nebo stání k okraji pozemní komunikace nebo k chodníku, musí dbát patřičné opatrnosti k ostatním účastníkům provozu na pozemních komunikacích.
E) Řidič vozidla, které zastavilo nebo stálo a opět vyjíždí od okraje pozemní komunikace nebo od chodníku, musí dávat znamení o změně směru jízdy a nesmí ohrozit ostatní účastníky provozu na pozemních komunikacích.
F) Otevírat dveře nebo boční stěny vozidla, jakož i nastupovat do vozidla nebo vystupovat z něho se smí jen tehdy, není-li tím ohrožena bezpečnost nastupujících nebo vystupujících osob ani jiných účastníků provozu na pozemních komunikacích.
G) Řidič, který se hodlá vzdálit od vozidla tak, že nemůže v případě potřeby okamžitě zasáhnout, musí učinit taková opatření, aby vozidlo nemohlo ohrozit bezpečnost provozu na pozemních komunikacích a nemohla je neoprávněně užít jiná osoba.
H) Řidič nesmí zastavit a stát
v nepřehledné zatáčce a v její těsné blízkosti.
před nepřehledným vrcholem stoupání pozemní komunikace, na něm a za ním.
na přechodu pro chodce nebo a ve vzdálenosti méně než 5 m před ním.
na křižovatce a ve vzdálenosti kratší než 5 m před hranicí křižovatky a 5 m za ní.
v připojovacím nebo odbočovacím pruhu.
u zastávky tramvaje nebo autobusu.
na železničním přejezdu, v podjezdu a v tunelu.
v místě, kde by vozidlo zakrývalo svislou dopravní značku nebo vodorovnou dopravní značku.
v jízdních pruzích vyznačených na vozovce mimo pravého jízdního pruhu.
na mostě.
na místě sloužícím pro zajíždění a vyjíždění vozidel.
na tramvajovém pásu.
na silniční vegetaci.
u zpevněné krajnice která je označena červenou barvou v případě. Parkování u zpevněné krajnice která je označena červenou barvou je možné v případě, že se u krajnice nachází parkovací hodiny. Tento pododstavec neplatí pro příslušníky státních složek při výkonu služby.
I) O odtažení vozidla, které stojí nebo zastavilo na zakázaném místě, rozhodne příslušník státní ozbrojené složky.
J) Stání na parkovacích místech a parkovištích ve vlastnictví státu, která jsou vybavena parkovacími hodinami, je zcela bezplatné. Řidiči nejsou povinni platit žádné poplatky.
§ 18
Železniční přejezd
A) Před železničním přejezdem si musí řidič počínat zvlášť opatrně, zejména se přesvědčit, zda může železniční přejezd bezpečně přejet.
B) Dojde-li k zastavení vozidla na železničním přejezdu, musí jeho řidič odstranit vozidlo mimo železniční trať, a nemůže-li tak učinit, musí neprodleně učinit vše, aby řidiči kolejových vozidel byli před nebezpečím včas varováni.
C) Před železničním přejezdem, musí řidič zastavit vozidlo na takovém místě, odkud má náležitý rozhled na trať.
D) Řidič nesmí vjíždět na železniční přejezd
je-li dávána výstraha dvěma bílými nebo červenými střídavě přerušovanými světly signálu přejezdového zabezpečovacího zařízení.
je-li dávána výstraha přerušovaným zvukem houkačky nebo zvonku přejezdového zabezpečovacího zařízení.
sklápějí-li se, jsou-li sklopeny nebo zdvihají-li se závory.
je-li již vidět nebo slyšet přijíždějící vlak nebo jiné drážní vozidlo nebo je-li slyšet jeho houkání nebo pískání.
nedovoluje-li situace za železničním přejezdem jeho bezpečné přejetí a pokračování v jízdě.
§ 19
Osvětlení vozidla
A) Motorové vozidlo musí mít za jízdy rozsvícena potkávací světla od 07:00 PM do 07:00 AM.
B) Motorová vozidla nemusí mít za jízdy rozsvícena potkávací světla od 07:00 AM do 07:00 PM.
C) Motorové vozidlo nesmí být užito v případě, že má zakrytá přední nebo zadní světla.
§ 20
Jízda vozidel s právem přednosti v jízdě
A) Výstražným zvukovým a rozhlasovým zařízením, dále jako VRZ, s výrazným světlem modré či červené barvy nebo jejich kombinací mohou být vybavena vozidla ozbrojených složek, záchranných složek a San Andreas State Government.
B) VRZ s výrazným světlem oranžové barvy mohou být vybavena vozidla státních institucí.
na vozidla z této kategorie se nevztahuje 2c) a 3c)
C) VRZ je možné použít pouze v následujících případech:
Výjezd státních ozbrojených složek, záchranných složek a státních institucí k řešení povinností spojených s výkonem služby nebo jiných situací definovaných interními předpisy dané státní složky nebo instituce.
Transportování osob do příslušného zařízení státní složky, budovy státní složky či budovy ve vlastnictví státu San Andreas.
Transportování osob vykonávající úřad ve vládě státu San Andreas.
D) Řidič vozidla s právem přednosti v jízdě musí být osoba starší 18 let, která drží platná řidičská oprávnění v souladu se zákonem.
E) Řidič vozidla s právem přednosti v jízdě má povinnost se plně věnovat řízení vozidla.
F) Řidič vozidla s právem přednosti v jízdě má při použití VRZ absolutní přednost v dopravě, stále je však povinen dbát patřičné opatrnosti. Pokud VRZ není aktivní, platí pro vozidlo stejná pravidla jako pro ostatní účastníky silničního provozu.
G) Je zakázáno neoprávněně využívat VRZ nebo jej jakkoliv napodobovat.
H) San Andreas State Government může určit další vozidla nebo osoby, které budou oprávněny k využívání VRZ. San Andreas State Government je také oprávněn udělit právo přednostní jízdy.
I) Svítí-li VRZ na stojícím vozidle, jsou řidiči ostatních vozidel povinni projíždět okolo tohoto vozidla s maximální opatrností, případně jsou povinni zastavit své vozidlo.
J) Vozidla s oranžovým světelným výstražným zařízením jsou oprávněna k použití tohoto zařízení pouze v případě, kdy je jeho činností ohrožena bezpečnost nebo plynulost provozu.
K) Řidiči vozidel s právem přednostní jízdy mají při čerpání pohonných hmot přednost. Přitom nepoužívají zvláštních výstražných znamení.
§ 21
Překážka provozu na pozemních komunikacích
A) Kdo způsobil překážku provozu na pozemních komunikacích, musí ji neprodleně odstranit.
B) Není-li možno překážku provozu na pozemních komunikacích neprodleně odstranit, musí ji její původce označit a ohlásit státní ozbrojené složce.
C) Překážka provozu na pozemních komunikacích musí být označena tak, aby ji jiný účastník provozu na pozemních komunikacích mohl včas a z dostatečné vzdálenosti zpozorovat.
D) Pokud nemůže původce odstranit překážku provozu na pozemních komunikacích sám, rozhodne o odstranění překážky provozu na pozemních komunikacích příslušník státní ozbrojené složky.
§ 22
Dopravní nehoda
A) Dopravní nehoda je událost v provozu na pozemních komunikacích, například havárie nebo srážka, která se stala nebo byla započata na pozemní komunikaci a při níž dojde k usmrcení nebo zranění osoby nebo ke škodě na majetku v přímé souvislosti s provozem vozidla v pohybu.
B) Účastníky dopravní nehody jsou řidiči, spolujezdci, oběti a svědci nehody.
C) Účastníci dopravní nehody jsou povinni:
Neprodleně zastavit vozidlo a učinit vhodná opatření, aby nebyla ohrožena bezpečnost provozu na pozemních komunikacích v místě dopravní nehody, vyžadují-li to okolnosti, jsou oprávněni zastavit jiná vozidla.
Oznámit nehodu ozbrojeným a záchranným složkám a spolupracovat s nimi na místě nehody.
Poskytnout první pomoc osobám na místě nehody.
Řidiči jsou povinni zdržet se požití alkoholického nápoje a užití jiné návykové látky po nehodě po dobu, do kdy by to bylo na újmu zjištění, zda před jízdou nebo během jízdy požil alkoholický nápoj nebo užil jinou návykovou látku.
Prokázat si na požádání navzájem svou totožnost a sdělit údaje o vozidlech, která měla účast na dopravní nehodě.
§ 23
Dopravní značení
A) Dopravní značení je platné pouze v případě, že není v rozporu s tímto zákonem.
B) Řidič vozidla je povinen řídit se dopravním značením.
§ 24
Řízení provozu světelnými signály
A) Při řízení provozu na křižovatce se užívá zejména světelných signálů tříbarevné soustavy s plnými signály nebo se směrovými signály.
B) Při řízení provozu na křižovatce znamená pro řidiče.
signál s červeným světlem "Stůj!" povinnost zastavit vozidlo.
signál se zeleným plným kruhovým světlem "Volno" možnost pokračovat v jízdě.
signál se žlutým světlem "Pozor!" povinnost zastavit vozidlo. Je-li však vozidlo při rozsvícení tohoto signálu již tak blízko, že by řidič nemohl vozidlo bezpečně zastavit, smí pokračovat v jízdě.
C) Při odbočování vpravo je možné projet signál s červeným světlem "Stůj!". Řidič vozidla však musí umožnit jízdu vozidlům, kteří projíždí na signál se zeleným plným kruhovým světlem "Volno".
§ 25
Měření rychlosti vozidel
A) Za účelem zvýšení bezpečnosti provozu na pozemních komunikacích je SASP oprávněna měřit rychlost vozidel.
B) Měření rychlosti vozidel nesmí probíhat z neoznačeného vozidla státní ozbrojené složky.
§ 26
Řidičská oprávnění
A) Nabytí
Zaplacení administrativního poplatku a úspěšné složení teoretické zkoušky.
Zaplacení administrativního poplatku a úspěšné složení praktické zkoušky pro danou skupinu.
B) Zájemce o nabytí řidičského oprávnění musí v době skládání zkoušky v autoškole:
Být starší 16 let.
Být zdravotně způsobilý k řízení motorového vozidla.
Být bez platného zákazu řízení motorových vozidel daného typu.
C) Skupiny
A jsou zařazeny motocykly a čtyřkolky.
B jsou zařazeny motorová vozidla pod 7.716 liber.
C jsou zařazeny motorová vozidla nad 7.716 liber, vyjma vozidel pro hromadnou přepravu osob
D jsou zařazeny motorová vozidla nad 7.716 liber pro hromadnou přepravu osob
D) Odebrání řidičského oprávnění se řídí dle z. č. 001-25.
Vždy se odebírá řidičské oprávnění na konkrétní skupinu vozidel.
Řidičské oprávnění se odebírá vždy na dobu neurčitou.
E) Obnovení řidičského oprávnění.
Žádost o obnovení ŘP je možné podat po 5 dnech od odebrání, pokud žadatel nespáchal v této době žádný dopravní přestupek.
Pokud došlo k odebrání řidičského oprávnění dle § 36 z. č. 001-25, je nutné k žádosti přiložit psychologický posudek, které vyhotoví akreditované pracoviště a nesmí být starší více jak 5 dní.
Žádosti o obnovení ŘP se podává u státní ozbrojené složky.
Žadatel vždy musí zaplatit administrativní poplatek 5,000$.
Složit příslušné zkoušky v rámci autoškoly.
§ 27
Technický stav vozidel na pozemních komunikacích
A) Provozu na pozemních komunikacích se nesmí účastnit vozidlo, které
svým technickým stavem ohrožuje bezpečnost provozu na pozemních komunikacích.
má ztmavená okna na úrovni Pure Black nebo vyšší.
má na vozidle umístěn funkční zbraňový systém.
nemá vpředu nebo vzadu umístěnou platnou poznávací značku. Neplatí pro nezpevněné cesty v oblasti Los Santos County a Blaine County a pro vozidla zaregistrované u státní ozbrojené složky. Registrace podléhá poplatku ve výši **5000$**.
má na vozidle nainstalované zařízení, které mění barvu předních nebo zadních světlometů. Nevztahuje se na xenonové výbojky se základní, bílo-modrou barvou světla.
má nainstalované pancéřování. Neplatí pro vozidla státních ozbrojených složek.
má nainstalovaný zvuk klaksonu státní ozbrojené složky.
nemá VIN kód.
§ 28
Registrační značka na přání
A) Registrační značka na přání musí být umístěna na každém motorovém vozidle, popřípadě přípojném vozidle stejně jako registrační značka státem přidělená.
B) Registrační značka na přání musí obsahovat
minimálně 4 a maximálně 8 znaků.
C) Registrační značka na přání nesmí obsahovat
speciální znaky.
mezery mezi písmeny a čísly
vulgární a hanlivé výrazy.
názvy a zkratky státních institucí.`}
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="weapons" className="bg-white/5 border border-white/10 rounded-2xl px-4">
            <AccordionTrigger className="text-left text-lg font-semibold">Zákon o střelných zbraních</AccordionTrigger>
            <AccordionContent className="text-white/80 whitespace-pre-line">
{`ZÁKON Č. 003-25
Zákon o střelních zbraních zajišťuje standarty pro držení a manipulaci se střelnými zbraněmi, střelivem a příslušenstvím ke střelným zbraním.
§ 1
Právo na držbu střelné zbraně, střeliva a příslušenství ke střelným zbraním
A) Na držbu střelné zbraně, střeliva a příslušenství má právo každý občan státu San Andreas, který je držitelem platného zbrojního průkazu vydaného jednou ze státních ozbrojených složek či splňuje jiné tímto zákonem uvedené podmínky.
§ 2
Zbrojní průkaz
A) Zbrojní průkaz je veřejná listina, která fyzickou osobu opravňuje k nabývání, vlastnictví a držení střelné zbraně nebo střeliva v rozsahu stanoveným zákonem.
§ 3
Typy zbrojních průkazů
A) Zbrojní průkazy se dle potřeb státu San Andreas dělí na:
ZP T1, opravňující nositele k nabývání, vlastnictví a držení Combat pistol, Pistol, Pistol MK II a SNS Pistol, včetně střeliva.
ZP T2, opravňující nositele k nabývání, vlastnictví a držení Vintage Pistol, Perrico Pistol, Navy Revolver a Double Action Revolver a Gusenberg Sweeper, včetně střeliva.
ZP T3, opravňující nositele k nabývání, vlastnictví a držení Pump Shotgun, Musket a Sniper Rifle, včetně střeliva.
§ 4
Podmínky držení zbrojního průkazu ZP T1, ZP T2 a ZP T3
A) Zbrojní průkaz ZP T1, ZP T2 a ZP T3 může být držen pouze osobou, která
nemá záznam v rejstříku trestů,
je starší 18ti let,
neléčí se ze závislosti na alkoholu nebo drogách,
je občanem státu San Andreas a
je plně způsobilá k právním úkonům.
V případě nenaplnění těchto podmínek platnost zbrojního průkazu ZP T1, ZP T2 či ZP T3 automaticky zaniká a státní ozbrojená složka jej bez zbytečného odkladu osobě odebere.

§ 5
Nedovolené střelné zbraně, střelivo, příslušenství ke zbraním a oděvní doplňky.
A) Jakékoliv nabývání, vlastnictví a držení střelné zbraně vyjma zbraní dle § 3 je považováno za naplnění skutkové podstaty dle §46 Nedovolené ozbrojování TZSA (Testní zákoník SA).
B) Jakékoliv nabývání, vlastnictví a držení střeliva pro střelné zbraně vyjma střeliva pro zbraně dle §3. je považováno za naplnění skutkové podstaty dle §46 Nedovolené ozbrojování TZSA (Testní zákoník SA).
C) Jakékoliv nabývání, vlastnictví a držení příslušenství ke zbraním vyjma příslušenství baterka pro zbraně je považováno za naplnění skutkové podstaty dle §46 Nedovolené ozbrojování TZSA (Testní zákoník SA).
D) Jakékoliv nabývání, vlastnictví, používání a držení oděvních doplňků typu podkošilová vesta, plátová vesta, balistická vesta a taktická vesta je považováno za naplnění skutkové podstaty dle §46 Nedovolené ozbrojování TZSA (Testní zákoník SA).
E) Výjimku pro nabývání, vlastnictví a držení uvedené v pís. a), b), c) a d) mají zaměstnanci státních ozbrojených složek ve službě a osoby s povolením státních ozbrojených složek.
§ 6
Doklady k žádosti
A) Státní ozbrojená složka má možnost požadovat pro hodnocení žadatele tyto přílohy k žádosti
vypracovaný psychologický posudek, který nesmí být starší více než 7 dní, a který bude vypracován a potvrzený akreditovaným psychologem a nebude negativně vypovídat o psychickém zdraví žadatele.
vypracovaný toxikologický rozbor, který nesmí být starší více než *7 dní, a který bude vypracován a potvrzený akreditovaným zdravotnickým pracovištěm a nebude negativně vypovídat o požívání omamných látek.
doklad o absolvování proškolení na užívání zbraní pro licenci ZP T3 vydaný a potvrzený výdělečnou činností s licencí H-45, která má akreditaci Vlády San Andreas na vydávání dokladu o absolvování proškolení na užívání zbraní pro licenci ZP T3.
§ 7
Vydání zbrojního průkazu ZP T1
A) Zbrojní průkaz ZP T1 vydává státní ozbrojená složka za předpokladu že žadatel splňuje podmínky dle § 4. a žadatel
si žádá o vydání ZP T1 poprvé pak žadatel platí poplatek 500$ státní ozbrojené složce a ZP T1 je mu vydán.
si žádá o vydání ZP T1 opakovaně pak žadatel k žádosti přiloží doklady dle § 6 a) a b), platí poplatek 2.000$ státní ozbrojené složce a ZP T1 je mu vydán.
§ 8
Vydání zbrojního průkazu ZP T2
A) Zbrojní průkaz ZP T2 vydává státní ozbrojená složka za předpokladu že žadatel splňuje podmínky dle § 4. a žadatel
si žádá o vydání ZP T2 poprvé pak žadatel k žádosti přiloží doklady dle § 6 b), platí poplatek 5.000$ státní ozbrojené složce a ZP T2 je mu vydán.
si žádá o vydání ZP T2 opakovaně pak žadatel k žádosti přiloží doklady dle § 6 a) a b), platí poplatek 20.000$ státní ozbrojené složce a ZP T2 je mu vydá.
§ 9
Vydání zbrojního průkazu ZP T3
A) Zbrojní průkaz ZP T3 vydává státní ozbrojená složka za předpokladu že žadatel splňuje podmínky dle § 4. a žadatel.
si žádá o vydání ZP T3 poprvé pak žadatel k žádosti přiloží doklady dle § 6 a), b) a c) , platí poplatek 5.000$ státní ozbrojené složce a ZP T3 je mu vydán.
si žádá o vydání ZP T3 opakovaně pak žadatel k žádosti přiloží doklady dle § 6 a), b) a c), platí poplatek 20.000$ státní ozbrojené složce a ZP T3 je mu vydán.
§ 10
Povinnosti držitele zbrojního průkazu
A) Držitel zbrojního průkazu je povinen
předložit tento, popřípadě licenci opravňující k viditelnému nošení zbraně na žádost příslušníka státní ozbrojené složky.
zabezpečit zbraň proti krádeži nebo nedovolené manipulaci.
neprodleně oznámit ztrátu nebo krádež zbraně, střeliva, příslušenství ke zbraní či zbrojního průkazu státním ozbrojeným složkám.
při nošení zbraně nebo při manipulaci se zbraní mít u sebe zbrojní průkaz.
ohlásit bez zbytečného odkladu státním ozbrojeným složkám použití zbraně na obranu svou či jiných osob.
§ 11
Viditelné nošení zbraně
A) Viditelně nosit zbraň smí soukromá osoba, která je zaměstnancem státní ozbrojené složky a vykonává činnost spojenou se svou funkcí nebo povoláním. Pro tyto osoby neplatí omezení z bodů b) až e).
B) Viditelně nosit zbraň smí soukromá osoba, která je držitelem oprávnění a splňuje podmínky dle zákona Zákon o podnikání § 15 Open Carry License (OC-01)
C) Viditelně nosit zbraň smí soukromá osoba, která je pracovníkem či majitelem společnosti, která vlastní licenci Č. 004-25 § 16 Security Agency License a zároveň splňuje podmínky oprávnění dle zákona Č. 004-25, § 15 Open Carry License (OC-01), přičemž se musí chovat a zajistit zbraň tak, aby nevznikla újma na zdraví a majetku a musí se řídit nařízeními správců či majitelů objektů, pozemků.
D) Vstup s viditelnou zbraní je zakázán do budov státem zřízených institucí s výjimkou kdy tato státem zřízená instituce povolí konkrétní společnosti, která vlastní licenci Č. 004-25 § 16 Security Agency License, jejichž zaměstnanci jsou smluvně přiřazení k výkonu své práce v tomto objektu či bezprostřední blízkosti, t.j. 100 yardů kolem hranice objektu či pozemku a zároveň je tento zaměstnanec držitelem oprávnění dle zákona Č. 004-25, § 15 Open Carry License (OC-01) a je ve výkonu služby v dané budově a je jasně rozpoznatelný, t.j. má stejnokroj s nápisem Security.
E) Osoba se vždy musí řídit nařízeními správců či majitelů objektů a pozemků, zda je či není povolen vstup se zbraní.
§ 12
Skryté nošení zbraně
A) Skrytě nosit zbraň smí každý držitel zbrojního průkazu, který při skrytém nošení zbraně není pod vlivem alkoholu nebo jiných psychotropních látek.
B) Při skrytém nošení zbraně musí být zbraň skryta částí oblečení či ne průhledným obalem nebo pouzdrem.
§ 13
Střelba v obydlených oblastech
A) Držitel zbrojního průkazu nesmí aktivně využívat střelnou zbraň v obydlených oblastech a poblíž komunikací s výjimkou ochrany zdraví a majetku.
B) Držitel zbrojního průkazu smí aktivně využívat střelnou zbraň v obydlených oblastech pouze na místech s povolením od San Andreas State Government.
§ 14
Registrace střelných zbraní
A) Jakákoliv nabývání, vlastnictví a držení střelné zbraně podléhá kontrole a registraci státních ozbrojených složek, vyjma registrace při koupi ve společnosti AmmuNation, kdy je tato provedena na kupujícího.
B) Vlastník střelné zbraně má povinnost mít svoji střelnou zbraň registrovanou a vždy mít kontrolu nad jejím držením.
C) Úkon registrace u státní ozbrojené složky je zpoplatněn 1.000$.`}
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="business" className="bg-white/5 border border-white/10 rounded-2xl px-4">
            <AccordionTrigger className="text-left text-lg font-semibold">Zákon o podnikání</AccordionTrigger>
            <AccordionContent className="text-white/80 whitespace-pre-line">
{`ZÁKON Č. 004-25
Zákon o podnikání stanovuje právní rámec pro veškeré podnikání a související záležitosti v San Andreas.
§ 1
Definice
A) Podnikání je soustavná činnost prováděná samostatně, pod vlastním jménem a na vlastní odpovědnost za účelem dosažení zisku.
B) Občan státu San Andreas či fyzická osoba je člověk, který je svéprávný, způsobilý k právním úkonům a dosáhl již hranice 18ti let.
C) Právnická osoba je organizovaný útvar, který má právní osobnost a může vstupovat do právních vztahů.
D) Samostatně výdělečná činnost je činnost fyzické či právnické osoby na základě státem vydaných licencí.
E) Vlastník je osoba, která vlastní většinový podíl v právnické osobě (LLC nebo INC).
F) Spoluvlastník je osoba, která disponuje vlastnickými právy k právnické osobě.
§ 2
Typy výdělečných činností
A) Self Employment je samostatná výdělečná činnost bez zaměstnávání dalších osob.
B) Incorporated Company (Inc.) je obchodní kapitálová společnost, jejíž základní kapitál je rozdělen na podíly. Obchodní jméno musí obsahovat zkratku “Inc.”. Incorporated Company je ze zákona právnickou osobou. Incorporated Company má právo vlastnit podíl do výše 100% Limited Liability Company.
C) Limited Liability Company (LLC) je obchodní kapitálová společnost, jejíž základní kapitál je rozdělen na podíly. Obchodní jméno musí obsahovat zkratku “LLC.”. Limited Liability Company je ze zákona právnickou osobou.
§ 3
Povinnosti Self Employment, Incorporated Company, Limited Liability Company v průběhu provozování činnosti
A) Výdělečné činnosti jsou povinny udržovat svá licenční oprávnění a jiná povolení platná a pravidelně je obnovovat. V případě, že nebude mít výdělečná činnost obnovené licence více jak 30 dní, rozhodne SEC o jejím ukončení.
B) Výdělečné činnosti nesmí své licenční oprávnění převádět na jiné výdělečné činnosti.
C) Výdělečné činnosti jsou povinny informovat SEC o aktuálním čísle firemního bankovního účtu.
§ 4
Podmínky pro založení Self Employment
A) Občan státu San Andreas je oprávněn k založení Self Employment v případě, že uhradí San Andreas State Government jednorázový poplatek 50,000$.
§ 5
Podmínky pro založení Incorporated Company
A) Občan státu San Andreas je oprávněn k založení Incorporated Company v případě, že uhradí San Andreas State Government jednorázový poplatek 500,000$.
B) Incorporated Company je vlastněna fyzickou osobou či fyzickými osobami.
C) Incorporated Company je povinen udržovat aktualizované společnosti, které jsou v jejich vlastnictví, správě či ve kterých mají svůj podíl.
§ 6
Podmínky pro založení Limited Liability Company
A) Občan státu San Andreas je oprávněn k založení Limited Liability Company v případě, že uhradí San Andreas State Government jednorázový poplatek 250,000$.
B) Limited Liability Company je vlastněno fyzickou osobou, fyzickými osobami či Incorporated Company.
§ 7
Vyvlastnění státem San Andreas
A) Výdělečné činnosti mohou být vyvlastněny státem San Andreas v případě, že byla výdělečná činnost zapletena do trestního jednání či tak rozhodne Guvernér Státu San Andreas nebo DOJ.
§ 8
Změna statusu a jména výdělečné činnosti
A) Samostatně výdělečný občan nebo výdělečná činnost státu San Andreas může zažádat komisařství SEC o změnu statusu či názvu u jím vlastněné právní formy výdělečné činnosti, pokud:
uhradí Komisařství SEC jednorázový administrativní poplatek 25,000$ za první žádost či 100,000$ za každou další žádost.
uhradí Komisařství SEC doplatek rozdílu mezi poplatky za založení původní právní formy výdělečné činnosti a poplatky za založení u nové právní formy výdělečné činnosti.
není v rozporu s §3 A
Komisařství SEC provede tyto změny v rejstříku a veškeré licence převede s novým statusem a názvem.
B) O konečné výši poplatku a jeho navýšení či snížení rozhoduje Komisařství SEC.
§ 9
Definice
A) Žadatel je fyzická osoba, která byla oprávněná jednat jménem výdělečné činnosti.
B) Držitel je fyzická osoba nebo právnická osoba, která smí vykonávat výdělečnou činnost na základě potřebných licencí.
C) Licence
Fire Safety License (P-17) je licenční oprávnění, které potvrzuje, že nemovitost, kterou výdělečná činnost využívá, má dostatečnou požární ochranu a neohrožuje život a zdraví občanů státu San Andreas
Food Service and Liquor License (FSL-54) je licenční oprávnění, které umožňuje výdělečné činnosti státu San Andreas provozovat výdělečnou činnost v oblasti poskytování stravovacích služeb, prodeji alkoholu a tabákových výrobků.
Media and Music Production License (J-27) je licenční oprávnění, které umožňuje výdělečným činnostem státu San Andreas provozovat produkci médií.
Lawyer License (L-76) je licenční oprávnění, které umožňuje výdělečným činnostem státu San Andreas vykonávat právní služby.
Vehicle Repair and Chemical License (VRCH-88) je licenční oprávnění, které umožňuje výdělečným činnostem státu San Andreas provádět opravy, úpravy, prodeje vozidel a služby spojené s manipulací s chemickými látkami.
Open Carry License (OC-01) je licenční oprávnění, které umožňuje fyzické osobě nosit zbraň na viditelném místě.
Security Agency License (SA-01) je licenční oprávnění, které umožňuje výdělečným činnostem státu San Andreas provozovat bezpečnostní agenturu.
Exporting License (E-01) je licenční oprávnění, které umožňuje výdělečným činnostem státu San Andreas exportovat produkty ze státu San Andreas.
§ 10
Povinnosti a odpovědnosti
A) Komisařství SEC má povinnost vyřídit žádost o vydání a obnovení licenčního oprávnění do sedmi pracovních dnů od podání žádosti.
B) Žadatel má povinnost v žádosti uvádět pravdivé informace, v opačném případě se vystavuje postihu dle § 30 Podvod z.č. 002-19.
C) Držitel licenčního oprávnění má povinnost si obnovit licenční oprávnění do sedmi dnů od jeho skončení platnosti. Pokud tak neučiní, vystavuje se nebezpečí odebrání licenčního oprávnění.
D) Držitel licenčního oprávnění P-17 má povinnost předložit licenční oprávnění ke kontrole zaměstnancům Los Santos Fire Department, pokud si o to požádali.
E) Držitel licenčního oprávnění OC-01 má povinnost předložit licenční oprávnění ke kontrole příslušníkům státních ozbrojených složek, pokud si o to požádali.
F) Povinností Komisařství SEC je potvrzení nabytí nebo znovuobnovení licence elektronicky majiteli výdělečné činnosti nebo osobě jím pověřené.
G) Žadatel, či držitel licenčního oprávnění má povinnost doložit potvrzení o zaplacení nákupu, či prodloužení platnosti licencí. Toto potvrzení musí obsahovat podrobnosti o platbě, včetně čísla účtu příjemce, data transakce a uhrazené částky.
§ 11
Platnost licenčního oprávnění
A) Platnost všech licenčních oprávnění je 90 dnů.
B) Po uplynutí platnosti licenčního oprávnění si držitel licenčního oprávnění musí zažádat o obnovení platnosti licenčního oprávnění a to do sedmi pracovních dnů.
C) Pokud si držitel licenčního oprávnění nepožádá o obnovení platnosti licenčního oprávnění do sedmi pracovních dnů, může být jeho licence zrušena a případně si bude muset žádat o vydání nového licenčního oprávnění.
D) Cena za obnovení platnosti všech licenčních oprávnění je stanovena na fixní částku 5.000$.
§ 12
Security Agency License (SA-01)
A) Security Agency License vydává Komisařství SEC za cenu, kterou stanoví zákon.
B) Security Agency License musí vlastnit každá výdělečná činnost státu San Andreas, která chce provozovat bezpečnostní agenturu.
C) Částka pro vydání Security Agency License je stanovena na:
10.000$ pro Self Employment, Limited Liability Company (LLC) a Incorporated Company (Inc).
§ 13
Fire Safety License (P-17)
A) Fire Safety License vydává Komisařství SEC za cenu, kterou stanoví zákon.
B) Fire Safety licence nabývá platnosti po úspěšné požární kontrole od San Andreas Fire Rescue.
C) Držitel Fire Safety License je povinen splňovat všechny body požární ochrany dle zákona č. 008-20.
D) San Andreas Fire Rescue má pravomoc tuto licenci odebrat. O tomto odebrání má San Andreas Fire Rescue povinnost neprodleně nahlásit komisařství SEC.
E) Částka pro vydání Fire Safety License je stanovena na:
10.000$ pro Self Employment, Limited Liability Company (LLC) a Incorporated Company (Inc).
§ 14
Food Service and Liquor License (FSL-54)
A) Food Service and Liquor License vydává Komisařství SEC za cenu, kterou stanoví zákon.
B) Food Service and Liquor License musí vlastnit každá výdělečná činnost státu San Andreas, která chce poskytovat stravovací služby nebo prodávat alkohol a tabákové výrobky.
C) Částka pro vydání Food Service and Liquor License je stanovena na:
10,000$ pro Self Employment, Limited Liability Company (LLC) a Incorporated Company (Inc).
§ 15
Media Production License (J-27)
A) Media Production License vydává Komisařství SEC za cenu, kterou stanoví zákon.
B) Media Production License musí vlastnit každá výdělečná činnost státu San Andreas, která chce provozovat produkci médií.
C) Částka pro vydání Media Production License je stanovena na:
10,000$ pro Self Employment, Limited Liability Company (LLC) a Incorporated Company (Inc).
§ 16
Lawyer License (L-76)
A) Lawyer License vydává Komisařství SEC za cenu, kterou stanoví zákon.
B) Lawyer License musí vlastnit každá výdělečná činnost státu San Andreas, která chce vykonávat právní služby.
C) Částka pro vydání Lawyer License je stanovena na:
10,000$ pro Self Employment, Limited Liability Company (LLC) a Incorporated Company (Inc).
§ 17
Vehicle Repair and Chemical License (VRCH-88)
A) Vehicle Repair and Chemical License vydává Komisařství SEC za cenu, kterou stanoví zákon.
B) Vehicle Repair and Chemical License musí vlastnit každá výdělečná činnost státu San Andreas, která chce provádět opravy, úpravy, prodeje vozidel a služby spojené s manipulací chemickými látkami.
C) Částka pro vydání Vehicle Repair and Chemical License je stanovena na:
10,000$ pro Self Employment, Limited Liability Company (LLC) a Incorporated Company (Inc).
§ 18
Open Carry License (OC-01)
A) Open Carry License vydává Komisařství SEC za cenu, kterou stanoví zákon.
B) Open Carry License musí vlastnit každá fyzická osoba, která chce v rámci státu San Andreas nosit zbraň viditelně.
C) Státní ozbrojená složka má pravomoc odebrat fyzické osobě povolení, pokud k tomu má patřičný důvod. O tomto odebrání je povinna neprodleně informovat komisařství SEC.
D) Částka pro vydání Open Carry License je stanovena na:
10,000$ pro Fyzickou osobu.
§ 19
Exporting License (E-01)
A) Exporting License vydává Komisařství SEC za cenu, kterou stanoví zákon.
B) Exporting License musí vlastnit každá fyzická osoba, která chce produkty exportovat mimo stát San Andreas.
D) Částka pro vydání Exporting License je stanovena na:
50,000$ pro Self Employment, Limited Liability Company (LLC) a Incorporated Company (Inc).
§ 20
Odebrání licenčního oprávnění
A) Licenční oprávnění může výdělečné činnost státu San Andreas nebo fyzické osobě odebrat Komisařství SEC v případě,
že si držitel licenčního oprávnění o odebrání licenčního oprávnění sám požádá.
že si držitel licenčního oprávnění v zákonné lhůtě nepožádá o obnovení licenčního oprávnění.
že držitel licenčního oprávnění poruší podmínky držitele licenčního oprávnění.
§ 21
Pokuty
A) Komisařství SEC má oprávnění udělit finanční sankci v případě,
že držitel licenčního oprávnění si včas nepožádal o obnovení licenčního oprávnění a v činnosti s ním spojené dále pokračuje.
že výdělečná činnost státu San Andreas či fyzická osoba nevlastní potřebná licenční oprávnění k vykonávání určité činnosti a přesto ji provozuje.
B) Komisařství SEC má oprávnění udělit pokutu dle svého uvážení.`}
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="fines" className="bg-white/5 border border-white/10 rounded-2xl px-4">
            <AccordionTrigger className="text-left text-lg font-semibold">Seznam pokut za dopravní přestupky</AccordionTrigger>
            <AccordionContent className="text-white/80 whitespace-pre-line">
{`Rychlost
Jízda nevhodnou rychlostí vzhledem k podmínkám (porušení) $5,000
Překročení rychlosti o 10-20KMH (porušení) $5,000
Překročení rychlosti o 21-40KMH (porušení) $10,000
Překročení rychlosti o 41KMH a více (porušení) $15,000
Kamion, tahač nebo přívěs překračující rychlostní limit (porušení) $15,000

Dopravní značení
Parkování v zakázané zóně / stání tam, kde není dovoleno (porušení) $2,500
Parkování v prostoru pro osoby se zdravotním postižením (porušení) $5,000
Nezastavení nebo vjezd přes koleje (porušení) $5,000
Jízda na červenou (porušení) $5,000
Nezastavení na STOP (porušení) $2,500
Nedání přednosti v jízdě (porušení) $2,500
Jízda v zóně jen pro chodce (porušení) $7,500
Přejetí plné čáry/u-turn (porušení) $5,000
Jízda v protisměru (porušení) $15,000

Vozidlo
Zatmavení "Pure Black" - nelze prosvítit světlem z venku (porušení) $7,500
Parkování v prostoru pro osoby se zdravotním postižením (porušení) $5,000
Vozidlo bez platné registrace (porušení) $5,000 + odtažení
Padělání registračních (SPZ) / majetkových dokladů nebo parkovacích průkazů (přestupek/zločin) $15,000 + odtažení (+ v krajním případě až 6 měsíců)

Chování na vozovce
Řízení pod vlivem alkoholu / s následkem zranění (přestupek/zločin) $12,500/+ až 6 měsíců
Řízení bez platného oprávnění (ŘP) (přestupek) $25,000
Hit & Run / únik z místa nehody (zločin) $50,000 + odtažení + 2 roky
Uspořádání nebo účast na ilegálním závodu (přestupek) $15,000 + odtažení
Reckless Driving / nebezpečná jízda (přestupek) $25,000
Nadměrný hluk, zbytečné troubení (porušení) $5,000
Vyhazování věcí / odpadků z auta (porušení) $2,000`}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-3xl px-4 py-16">
        <h2 className="text-3xl font-bold mb-4">FAQ</h2>
        <Accordion className="p-2">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
              <AccordionContent>{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-10 grid md:grid-cols-3 gap-8 text-sm">
          <div>
            <div className="font-semibold">ElevateRP</div>
            <p className="mt-2 text-white/70">Originální šablona. Uprav si texty, barvy, pozadí a doplň vlastní logo.</p>
          </div>
          <div>
            <div className="font-semibold mb-2">Odkazy</div>
            <ul className="space-y-1">
              <li><a className="hover:underline" href="#rules">Pravidla</a></li>
              <li><a className="hover:underline" href="#changelog">Changelog</a></li>
              <li><a className="hover:underline" href="#support">Support</a></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold mb-2">Zůstaň v kontaktu</div>
            <div className="flex gap-2">
              <a href="DISCORD_URL" target="_blank" rel="noreferrer"><Button variant="secondary" className="rounded-2xl">Discord</Button></a>
              <a href="YOUTUBE_URL" target="_blank" rel="noreferrer"><Button variant="secondary" className="rounded-2xl">YouTube</Button></a>
            </div>
          </div>
        </div>
        <div className="text-center text-xs text-white/50 pb-8">© {new Date().getFullYear()} ElevateRP — Všechna práva vyhrazena.</div>
      </footer>
    </div>
  )
}