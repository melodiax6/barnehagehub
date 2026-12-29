# BarnehageHub

Et digitalt medlemsadministrasjonssystem for barnehager, utviklet som et selvstendig demonstrasjonsprosjekt med fokus på datakvalitet, sikkerhet, brukervennlighet og ansvarlig bruk av kunstig intelligens.

Prosjektet demonstrerer hvordan moderne webteknologi kan brukes til å effektivisere medlemsadministrasjon, rapportering og analyse av medlemsdata.

![Vue](https://img.shields.io/badge/Vue-3-42b883)
![Nuxt](https://img.shields.io/badge/Nuxt-4-00DC82)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1)
![Vitest](https://img.shields.io/badge/Tests-36%20passed-brightgreen)

## Live demo

**[Åpne BarnehageHub](https://barnehagehub.vercel.app/)**

Applikasjonen er tilgjengelig på Vercel.

Innlogging kreves for å få tilgang til medlemsregisteret. Demotilgang kan gis ved forespørsel.

Alle medlemsdata i applikasjonen er fiktive.

## Funksjonalitet

### Medlemsoversikt

- Dynamisk dashboard med nøkkeltall.
- Oversikt over aktive og inaktive medlemskap.
- Statistikk over ansatte og barn.
- Visualisering av geografisk fordeling.
- Oversikt over manglende kontaktinformasjon.

### Medlemsregister

- Søk, filtrering og sortering.
- Detaljvisning av den enkelte barnehagen.
- Oppretting, redigering og sletting av medlemsdata.
- Validering av brukerinput på klient- og serversiden.
- Automatisk registrering av siste oppdatering.
- Responsivt brukergrensesnitt.

### Rapportering og datakvalitet

- Regional statistikk basert på SQL-spørringer.
- Aggregering av medlemsdata per fylke.
- Kontroll av manglende og ugyldige e-postadresser.
- Identifisering av potensielt utdaterte opplysninger.
- Identifisering av mulige duplikater.
- Beregning av e-postfullstendighet.

### AI-assistert analyse

Applikasjonen kombinerer deterministisk databehandling med kunstig intelligens.

Statistikk og observasjoner beregnes fra databasen. OpenAI brukes kun til å generere anbefalinger basert på aggregerte kvalitetsindikatorer.

Denne tilnærmingen reduserer risikoen for feilaktige statistiske opplysninger generert av språkmodellen.

- Strukturert AI-respons med JSON Schema.
- Validering av genererte anbefalinger.
- Ingen individuelle medlemsopplysninger sendes til AI-tjenesten.
- Begrensning av antall forespørsler per bruker.
- AI-analyse genereres på forespørsel.
- AI-genererte anbefalinger bør kvalitetssikres før bruk.

## Teknologi

| Teknologi | Bruksområde |
|---|---|
| Vue 3 | Reaktivt brukergrensesnitt |
| Nuxt 4 | Fullstack-rammeverk og server-side rendering |
| TypeScript | Typesikkerhet |
| Tailwind CSS | Styling og responsivt design |
| Nitro / H3 | Server og API-endepunkter |
| PostgreSQL | Relasjonell database |
| Supabase | Database og autentisering |
| OpenAI API | AI-assisterte anbefalinger |
| Vitest | Automatiserte enhetstester |
| Git / GitHub | Versjonskontroll og kildekode |
| Vercel | Produksjonsplattform |

## Arkitektur

Applikasjonen er organisert i separate lag med tydelig ansvarsfordeling.

```mermaid
flowchart TD
    A[Vue-komponenter og sider] --> B[Composables]
    B --> C[Nuxt Server API]
    C --> D[Autentisering og autorisasjon]
    D --> E[Supabase / PostgreSQL]
    E --> F[SQL-rapporter og datakvalitet]
    F --> C
    C --> G[OpenAI API]
    G --> C
```

### Frontend

Vue-komponenter brukes til presentasjon og brukerinteraksjon. Composables håndterer gjenbrukbar logikk, API-kommunikasjon og reaktiv tilstand.

Brukergrensesnittet er utviklet med Tailwind CSS og tilpasset både desktop og mobile enheter.

### Backend

Nuxt Server API håndterer autentisering, autorisasjon, validering, databaseoperasjoner og kommunikasjon med OpenAI.

Sensitive API-nøkler håndteres på serversiden.

### Database

PostgreSQL brukes til strukturert lagring, relasjoner, dataintegritet, tilgangskontroll og rapportering.

SQL-views brukes til å beregne statistikk og kvalitetsindikatorer direkte fra medlemsregisteret.

## Databasemodell

```mermaid
erDiagram
    FYLKER ||--o{ KOMMUNER : inneholder
    KOMMUNER ||--o{ BARNEHAGER : inneholder
    AUTH_USERS ||--o| PROFILES : har
    AUTH_USERS ||--o{ AI_REQUESTS : genererer
```

Databasen består av følgende sentrale tabeller:

| Tabell | Formål |
|---|---|
| `fylker` | Geografiske regioner |
| `kommuner` | Kommuner med referanse til fylke |
| `barnehager` | Medlemsinformasjon |
| `profiles` | Brukerroller |
| `ai_requests` | Registrering av AI-forespørsler |

Dataintegritet ivaretas gjennom:

- Primærnøkler.
- Fremmednøkler.
- Unike verdier.
- CHECK-begrensninger.
- Obligatoriske felter.

En database-trigger oppdaterer `updated_at` automatisk ved endring av medlemsdata.

### SQL-views

| View | Formål |
|---|---|
| `fylke_rapport` | Aggregering av medlemsstatistikk per fylke |
| `datakvalitet_rapport` | Beregning av kvalitetsindikatorer |

Begge views bruker `security_invoker` for å respektere tilgangsrettighetene til brukeren som utfører spørringen.

## Demonstrasjonsdata

Databasen inneholder et fiktivt medlemsregister med følgende utgangspunkt:

| Nøkkeltall | Verdi |
|---|---:|
| Barnehager | 30 |
| Aktive medlemskap | 22 |
| Inaktive medlemskap | 8 |
| Ansatte | 427 |
| Barn | 1688 |
| Fylker | 5 |
| Kommuner | 8 |
| Manglende e-postadresser | 8 |

Demonstrasjonsdataene inkluderer bevisst manglende kontaktinformasjon for å illustrere hvordan applikasjonen identifiserer og rapporterer kvalitetsavvik.

Verdiene oppdateres dynamisk når medlemsregisteret endres.

## API-endepunkter

| Metode | Endepunkt | Tilgang |
|---|---|---|
| GET | `/api/health` | Offentlig |
| GET | `/api/auth/me` | Innlogget |
| GET | `/api/barnehager` | Innlogget |
| GET | `/api/barnehager/:id` | Innlogget |
| POST | `/api/barnehager` | Administrator |
| PATCH | `/api/barnehager/:id` | Administrator |
| DELETE | `/api/barnehager/:id` | Administrator |
| GET | `/api/kommuner` | Innlogget |
| GET | `/api/rapporter/fylker` | Innlogget |
| GET | `/api/rapporter/datakvalitet` | Innlogget |
| POST | `/api/rapporter/analyse` | Administrator |

## Autentisering og sikkerhet

Applikasjonen bruker Supabase Auth og rollebasert tilgangskontroll.

### Brukerroller

| Funksjonalitet | Administrator | Ansatt |
|---|---|---|
| Se dashboard | Ja | Ja |
| Lese medlemsdata | Ja | Ja |
| Se rapporter | Ja | Ja |
| Opprette medlemmer | Ja | Nei |
| Redigere medlemmer | Ja | Nei |
| Slette medlemmer | Ja | Nei |
| Generere AI-analyse | Ja | Nei |

### Sikkerhetstiltak

- Autentisering på beskyttede API-endepunkter.
- Serverbasert kontroll av brukerroller.
- Row Level Security (RLS) i PostgreSQL.
- Begrensede databaseprivilegier.
- SQL-views med `security_invoker`.
- Validering av brukerinput på serversiden.
- CSRF-beskyttelse gjennom kontroll av forespørselens Origin.
- Sensitive API-nøkler lagres utenfor klientkoden.
- Databaseoperasjoner utføres med brukerens egne tilgangsrettigheter.
- Tømming av Nuxt-data ved utlogging.
- Begrensning av AI-forespørsler i databasen.

Tilgangskontrollen er ikke avhengig av at knapper og funksjoner skjules i brukergrensesnittet. Rettighetene kontrolleres også på server- og databasenivå.

### Begrensning av AI-forespørsler

AI-forespørsler begrenses til:

- Tre forespørsler per minutt per administrator.
- Tjue forespørsler per 24 timer per administrator.

Begrensningen håndheves i PostgreSQL før OpenAI API-et kalles.

En transaksjonsbasert advisory lock brukes for å hindre at samtidige forespørsler omgår begrensningen.

Dette bidrar til å redusere risikoen for misbruk og unødvendige API-kostnader.

### Behandling av AI-data

```mermaid
flowchart TD
    A[Administrator ber om analyse] --> B[Autentisering og rollekontroll]
    B --> C[Kontroll av forespørselsgrense]
    C --> D[SQL-rapporter]
    D --> E[Deterministisk statistikk og observasjoner]
    D --> F{Registrerte kvalitetsavvik?}
    F -->|Ja| G[OpenAI genererer anbefalinger]
    F -->|Nei| H[Ingen anbefalinger nødvendig]
    G --> I[Validering av AI-respons]
    I --> J[Samlet analyseresultat]
    H --> J
    E --> J
```

AI-tjenesten får kun aggregerte kvalitetsindikatorer. Statistiske opplysninger og observasjoner genereres deterministisk, uavhengig av språkmodellen.

## Prosjektstruktur

```text
barnehagehub/
├── app/
│   ├── assets/
│   ├── components/
│   ├── composables/
│   ├── layouts/
│   ├── middleware/
│   ├── pages/
│   └── plugins/
├── database/
│   ├── schema.sql
│   ├── seed.sql
│   ├── auth.sql
│   ├── constraints.sql
│   ├── reports.sql
│   ├── ai_rate_limit.sql
│   └── queries.sql
├── server/
│   ├── api/
│   ├── middleware/
│   └── utils/
├── shared/
│   └── types/
├── tests/
├── .env.example
├── nuxt.config.ts
├── vitest.config.ts
└── README.md
```

## Lokal installasjon

### Forutsetninger

- Node.js 24, i en versjon som støttes av prosjektets avhengigheter.
- npm.
- Et Supabase-prosjekt.
- En OpenAI API-nøkkel for AI-funksjonaliteten.

### 1. Klon repositoriet

```bash
git clone https://github.com/melodiax6/barnehagehub.git
cd barnehagehub
```

### 2. Installer avhengigheter

```bash
npm ci
```

### 3. Konfigurer miljøvariabler

Opprett en lokal `.env`-fil basert på `.env.example`.

```dotenv
NUXT_PUBLIC_SUPABASE_URL=
NUXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
NUXT_OPENAI_API_KEY=
NUXT_APP_ORIGIN=http://localhost:3000
```

Supabase URL og publishable key brukes av applikasjonen for autentisering og datatilgang under brukerens egne rettigheter.

OpenAI API-nøkkelen skal kun være tilgjengelig på serversiden.

`.env` skal ikke inkluderes i Git-repositoriet.

### 4. Opprett databasen

Kjør følgende SQL-filer i Supabase SQL Editor på en ny database:

1. `database/schema.sql`
2. `database/seed.sql`
3. `database/auth.sql`
4. `database/constraints.sql`
5. `database/reports.sql`
6. `database/ai_rate_limit.sql`

`database/queries.sql` inneholder eksempler på SQL-spørringer og brukes ikke til å opprette databasestrukturen.

Seed-filen inneholder 30 fiktive barnehager og skal kun kjøres én gang på en ny database.

### 5. Opprett brukere

Opprett brukere gjennom Supabase Authentication.

Registrer deretter brukerens UUID og ønsket rolle i `public.profiles`.

Eksempel:

```sql
INSERT INTO public.profiles (id, role)
VALUES ('<USER_UUID>', 'admin');
```

Tilgjengelige roller er `admin` og `employee`.

For et lukket demonstrasjonsmiljø anbefales det å deaktivere offentlig brukerregistrering.

Passord og andre innloggingsopplysninger skal ikke lagres i Git-repositoriet.

### 6. Start utviklingsserveren

```bash
npm run dev
```

Applikasjonen er tilgjengelig på:

http://localhost:3000

## Testing

Prosjektet inneholder 36 automatiserte enhetstester fordelt på to testfiler.

| Testfil | Antall tester | Område |
|---|---:|---|
| `validateBarnehage.test.ts` | 26 | Validering og normalisering |
| `auth.test.ts` | 10 | Autentisering og autorisasjon |
| **Totalt** | **36** | |

### Automatiserte tester

Kjør alle tester:

```bash
npm test
```

Kjør tester i watch-modus:

```bash
npm run test:watch
```

### Typekontroll

```bash
npx nuxt typecheck
```

### Kontroll av avhengigheter

```bash
npm audit
```

### Manuell testing

Sentrale funksjoner er også testet manuelt i utviklingsmiljøet:

- CRUD-operasjoner.
- Søk, filtrering og sortering.
- Autentisering og utlogging.
- Rollebasert tilgangskontroll.
- Row Level Security.
- CSRF-beskyttelse.
- Databasebegrensninger.
- Automatisk oppdatering av tidsstempel.
- Dynamisk rapportering.
- AI-genererte anbefalinger.
- Samtidige AI-forespørsler og forespørselsbegrensning.

### Resultater fra lokal kvalitetskontroll

| Kontroll | Resultat |
|---|---|
| Vitest | 36 av 36 tester bestått |
| TypeScript | Ingen typefeil |
| npm audit | Ingen kjente sårbarheter rapportert |
| Produksjonsbygg | Vellykket |

Resultatene gjelder kontrollene gjennomført under utviklingen og er ikke en garanti for at applikasjonen er fri for feil eller sikkerhetssårbarheter.

## Produksjonsbygg og deployment

Bygg applikasjonen:

```bash
npm run build
```

Forhåndsvis produksjonsbygget lokalt:

```bash
npx nuxt preview
```

Applikasjonen er distribuert på Vercel med GitHub som kildekoderepositorium.

Miljøvariablene konfigureres i Vercel og lagres utenfor kildekoden.

I produksjonsmiljøet må `NUXT_APP_ORIGIN` samsvare med applikasjonens offentlige adresse:

```dotenv
NUXT_APP_ORIGIN=https://barnehagehub.vercel.app
```

Dette er nødvendig for at CSRF-beskyttelsen skal fungere korrekt.

Produksjonsmiljø:

https://barnehagehub.vercel.app/

## Designprinsipper

Prosjektet er utviklet med fokus på:

- Gjenbrukbare komponenter.
- Tydelig ansvarsfordeling.
- Typesikkerhet.
- Dataintegritet.
- Minste privilegiums prinsipp.
- Responsivt brukergrensesnitt.
- Tilgjengelighet.
- Vedlikeholdbar kode.
- Ansvarlig bruk av kunstig intelligens.

Et sentralt arkitekturvalg er å bruke tradisjonell programmeringslogikk og SQL der resultatene må være presise og etterprøvbare, og kunstig intelligens der teknologien kan bidra med relevante anbefalinger.

## Avgrensninger og videreutvikling

BarnehageHub er en demonstrasjonsapplikasjon, ikke et ferdig produksjonssystem.

Mulige områder for videreutvikling:

### Integrasjoner og funksjonalitet

- Integrasjon med Brønnøysundregistrene.
- Validering av kontrollsiffer i organisasjonsnummer.
- Import og eksport av medlemsdata.
- Administrasjon av brukere og roller.
- Endringshistorikk og revisjonslogg.

### Kvalitet og sikkerhet

- Mer omfattende integrasjons- og ende-til-ende-tester.
- Automatisert testing i CI/CD-pipeline.
- Sentral overvåking og logging.
- Global kostnadskontroll for AI-tjenesten.
- Automatisk opprydding av eldre AI-forespørsler.
- Ytterligere sikkerhets- og tilgjengelighetstesting.

### Databehandling

- Mer omfattende regler for datakvalitet.
- Automatisert kontroll mot eksterne datakilder.
- Historiske rapporter og trendanalyse.

## Om prosjektet

BarnehageHub er utviklet som et selvstendig prosjekt for å demonstrere praktisk kompetanse innen:

- Fullstack-utvikling med Vue, Nuxt og TypeScript.
- Relasjonsdatabaser og SQL.
- API-utvikling og integrasjoner.
- Datakvalitet og rapportering.
- Autentisering og informasjonssikkerhet.
- Ansvarlig AI-integrasjon.
- Automatisert testing.
- Deployment og versjonskontroll.

Prosjektet kombinerer teknisk utvikling med forståelse for hvordan digitale løsninger kan støtte administrative arbeidsprosesser og bidra til bedre datakvalitet.

## Utvikler

**Katarzyna Bachur**

Webutvikler | Bachur Webdesign

- Nettside: [bachurweb.no](https://bachurweb.no)
- GitHub: [melodiax6](https://github.com/melodiax6)
- Live demo: [BarnehageHub](https://barnehagehub.vercel.app/)

