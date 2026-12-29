
# BarnehageHub

Et digitalt medlemsadministrasjonssystem for barnehager, utviklet som et selvstendig demonstrasjonsprosjekt med fokus på datakvalitet, sikkerhet, brukervennlighet og ansvarlig bruk av kunstig intelligens.

Prosjektet demonstrerer hvordan moderne webteknologi kan brukes til å effektivisere medlemsadministrasjon, rapportering og analyse av medlemsdata.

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
| Git | Versjonskontroll |
| Vercel | Planlagt produksjonsplattform |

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

- `fylker` – geografiske regioner.
- `kommuner` – kommuner med referanse til fylke.
- `barnehager` – medlemsinformasjon.
- `profiles` – brukerroller.
- `ai_requests` – registrering av AI-forespørsler.

Dataintegritet ivaretas gjennom primærnøkler, fremmednøkler, unike verdier, CHECK-begrensninger og obligatoriske felter.

En database-trigger oppdaterer `updated_at` automatisk ved endring av medlemsdata.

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
- Tømming av Nuxt-data ved utlogging.
- Begrensning av AI-forespørsler i databasen.

AI-forespørsler begrenses til tre per minutt og tjue per 24 timer per administrator.

En transaksjonsbasert advisory lock brukes for å hindre at samtidige forespørsler omgår begrensningen.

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

### 1. Installer avhengigheter

```bash
npm ci
```

### 2. Konfigurer miljøvariabler

Opprett en lokal `.env`-fil basert på `.env.example`.

```dotenv
NUXT_PUBLIC_SUPABASE_URL=
NUXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
NUXT_OPENAI_API_KEY=
NUXT_APP_ORIGIN=http://localhost:3000
```

Supabase URL og publishable key brukes av applikasjonen for autentisering og datatilgang under brukerens egne rettigheter.

OpenAI API-nøkkelen skal kun være tilgjengelig på serversiden.

### 3. Opprett databasen

Kjør følgende SQL-filer i Supabase SQL Editor på en ny database:

1. `database/schema.sql`
2. `database/seed.sql`
3. `database/auth.sql`
4. `database/constraints.sql`
5. `database/reports.sql`
6. `database/ai_rate_limit.sql`

`database/queries.sql` inneholder eksempler på SQL-spørringer og brukes ikke til å opprette databasestrukturen.

Seed-filen inneholder 30 fiktive barnehager og skal kun kjøres én gang på en ny database.

### 4. Opprett brukere

Opprett brukere gjennom Supabase Authentication.

Registrer deretter brukerens UUID og ønsket rolle i `public.profiles`.

Eksempel:

```sql
INSERT INTO public.profiles (id, role)
VALUES ('<USER_UUID>', 'admin');
```

Tilgjengelige roller er `admin` og `employee`.

Passord og andre innloggingsopplysninger skal ikke lagres i Git-repositoriet.

### 5. Start utviklingsserveren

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

Kjør alle tester:

```bash
npm test
```

Kjør tester i watch-modus:

```bash
npm run test:watch
```

Kontroller TypeScript:

```bash
npx nuxt typecheck
```

Kontroller kjente sårbarheter i avhengigheter:

```bash
npm audit
```

Bygg applikasjonen:

```bash
npm run build
```

Forhåndsvis produksjonsbygget:

```bash
npx nuxt preview
```

I tillegg er sentrale funksjoner testet manuelt, inkludert CRUD-operasjoner, rollebasert tilgang, RLS, CSRF-beskyttelse, databasebegrensninger, rapportering og samtidige AI-forespørsler.

## Designprinsipper

Prosjektet er utviklet med fokus på:

- Gjenbrukbare komponenter.
- Tydelig ansvarsfordeling.
- Typesikkerhet.
- Dataintegritet.
- Minste privilegiums prinsipp.
- Responsivt og tilgjengelig brukergrensesnitt.
- Vedlikeholdbar kode.
- Ansvarlig bruk av kunstig intelligens.

## Avgrensninger og videreutvikling

BarnehageHub er en demonstrasjonsapplikasjon, ikke et ferdig produksjonssystem.

Mulige områder for videreutvikling:

- Integrasjon med Brønnøysundregistrene.
- Validering av kontrollsiffer i organisasjonsnummer.
- Import og eksport av medlemsdata.
- Endringshistorikk og revisjonslogg.
- Administrasjon av brukere og roller.
- Mer omfattende integrasjons- og ende-til-ende-tester.
- Sentral overvåking og logging.
- Global kostnadskontroll for AI-tjenesten.
- Automatisk opprydding av eldre AI-forespørsler.
- Ytterligere sikkerhets- og tilgjengelighetstesting.

## Om prosjektet

BarnehageHub er utviklet som et selvstendig prosjekt for å demonstrere praktisk kompetanse innen fullstack-utvikling, relasjonsdatabaser, datakvalitet, rapportering, sikkerhet og AI-integrasjon.

**Utviklet av Katarzyna Bachur.**

Bachur Webdesign  
https://bachurweb.no
