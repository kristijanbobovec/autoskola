# Autoškola — Tehnologije weba 2, projektni zadatak

Jednostranična aplikacija u Reactu nad zadanim REST API-jem. Odabrana domena je
**Autoškola** (glavni entitet `/candidates`): evidencija kandidata, instruktora,
vožnji i kategorija vozila.

| | |
|---|---|
| Klijentska aplikacija (predmet ocjenjivanja) | `frontend/` |
| Zadani poslužitelj (nije mijenjan) | `backend/` |
| Opis API-ja | `design.md`, `backend/README.md` |

## Pokretanje

Potreban je Node.js 20 ili noviji. Poslužitelj i klijent pokreću se u dva terminala.

### 1. Poslužitelj

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Radi na `http://localhost:4100`. Naredba `npm run reset` vraća podatke u početno stanje.

### 2. Klijentska aplikacija

```bash
cd frontend
cp .env.example .env
npm ci
npm run dev
```

Radi na `http://localhost:5173`.

Provjera produkcijske izgradnje (kako se ocjenjuje na čistom klonu):

```bash
cd frontend
npm ci
npm run build
npm run preview
```

### Datoteka .env

U repozitoriju su samo `.env.example` datoteke; `.env` se izrađuje kopiranjem.

| Datoteka | Postavka | Značenje |
|---|---|---|
| `frontend/.env` | `VITE_BASE_URL` | bazna adresa API-ja, npr. `http://localhost:4100` |
| `backend/.env` | `PORT`, `REQUIRE_AUTH`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `CORS_ORIGIN` | postavke poslužitelja, opisane u `backend/README.md` |

Bazna adresa API-ja nigdje se ne nalazi u kodu, nego se čita iz varijable okoline
(`frontend/src/services/ApiClient.ts:8`).

## Ispitni računi

Lozinka je za oba računa `lozinka123`.

| Adresa e-pošte | Lozinka | Uloga | Što smije |
|---|---|---|---|
| `nikolina.radic@autoskola.hr` | `lozinka123` | `staff` | sve, uključujući instruktore i kategorije |
| `test@autoskola.hr` | `lozinka123` | `user` | kandidate i vožnje |

Čitanje je javno, pa se popisi i detalji vide i bez prijave. Neprijavljenom
korisniku akcije za izmjenu nisu prikazane.

## Zasloni i rute

Rute su definirane u `frontend/src/App.tsx`. Sve rade pri izravnom upisu i osvježavanju.

| Ruta | Zaslon | Datoteka | Pristup |
|---|---|---|---|
| `/` | preusmjerava na `/candidates` | `src/App.tsx:41` | javno |
| `/login` | Prijava | `src/pages/Login.tsx` | samo gost |
| `/register` | Registracija | `src/pages/Register.tsx` | samo gost |
| `/candidates` | Popis kandidata (pretraga, filtri, sortiranje, straničenje) | `src/pages/Candidates.tsx` | javno |
| `/candidates/:id` | Detalj kandidata s vožnjama | `src/pages/CandidateView.tsx` | javno |
| `/candidates/new` | Unos kandidata | `src/pages/CandidateFormPage.tsx` | prijavljen |
| `/candidates/:id/edit` | Uređivanje kandidata | `src/pages/CandidateFormPage.tsx` | prijavljen |
| `/instructors` | Popis instruktora | `src/pages/Instructors.tsx` | javno |
| `/instructors/:id` | Detalj instruktora s kandidatima i vožnjama | `src/pages/InstructorView.tsx` | javno |
| `/instructors/new`, `/instructors/:id/edit` | Obrazac instruktora | `src/pages/InstructorFormPage.tsx` | `staff` |
| `/lessons` | Popis vožnji (filtri po statusu, instruktoru i datumu) | `src/pages/Lessons.tsx` | javno |
| `/lessons/:id` | Detalj vožnje | `src/pages/LessonView.tsx` | javno |
| `/lessons/new`, `/lessons/:id/edit` | Obrazac vožnje | `src/pages/LessonFormPage.tsx` | prijavljen |
| `/categories` | Popis kategorija | `src/pages/Categories.tsx` | javno |
| `/categories/:id` | Detalj kategorije s kandidatima i instruktorima | `src/pages/CategoryView.tsx` | javno |
| `/categories/new`, `/categories/:id/edit` | Obrazac kategorije | `src/pages/CategoryFormPage.tsx` | `staff` |
| bilo koja druga | 404 | `src/pages/NotFound.tsx` | javno |

## Osnovne funkcionalnosti

| # | Značajka | Gdje |
|---|---|---|
| 1 | Popis zapisa, dostupan i neprijavljenom korisniku | `frontend/src/pages/Candidates.tsx:112` |
| 2 | Pretraga po imenu, prezimenu i broju kandidata | `frontend/src/store/candidatesSelectors.ts:65` |
| 3 | Sortiranje po svim prikazanim stupcima, u oba smjera | `frontend/src/store/candidatesSlice.ts:138` |
| 4 | Straničenje s izborom 10 / 20 / 50 zapisa | `frontend/src/logic/listUtils.ts:62`, `frontend/src/config/config.ts:42` |
| 5 | Filtriranje po kategoriji i položenim propisima | `frontend/src/store/candidatesSelectors.ts:53` |
| 6 | Detaljni prikaz s povezanim zapisima (vožnje kandidata) | `frontend/src/pages/CandidateView.tsx:217` |
| 7 | Unos uz provjeru unosa | `frontend/src/pages/CandidateFormPage.tsx:55` |
| 8 | Uređivanje istim obrascem, popunjenim postojećim podacima | `frontend/src/pages/CandidateFormPage.tsx:122` |
| 9 | Brisanje uz potvrdu | `frontend/src/components/ConfirmDialog.tsx:19` |
| 10 | Prijava i odjava; izmjene samo prijavljenom korisniku | `frontend/src/context/AuthContext.tsx:50` |

Tablica, pretraga, sortiranje i straničenje vlastita su implementacija
(`src/components/candidates/CandidateTable.tsx`, `src/logic/listUtils.ts`); gotove
tablične komponente nisu upotrijebljene. Za izgled se koristi Tailwind CSS.

## Ispunjenost ishoda

Putanje su relativne na `frontend/`.

| Ishod | Zahtjev | Gdje |
|-------|---------|------|
| I1 | Funkcionalna obrada: `sort` nad kopijom polja | `src/logic/listUtils.ts:45` |
| I1 | Funkcionalna obrada: `filter` pri filtriranju popisa | `src/store/candidatesSelectors.ts:53` |
| I1 | Funkcionalna obrada: `reduce` pri izračunu sažetka vožnji | `src/hooks/useCandidate.ts:20` |
| I1 | Nepromjenjivost: nove vrijednosti spread operatorom | `src/store/candidatesSelectors.ts:23` |
| I1 | Modularna struktura: `components`, `hooks`, `services`, `store`, `logic` | `src/` |
| I1 | Vlastiti hook na tri mjesta (`Candidates`, `CandidateFormPage`, `useCandidate`) | `src/hooks/useCandidatesData.ts:16` |
| I1 | Vlastiti hook na tri mjesta (`Lessons`, `LessonView`, `InstructorView`) | `src/hooks/useLessonActions.ts:10` |
| I1 | Čiste funkcije, ispitljive bez iscrtavanja | `src/logic/lessonValidation.ts:71`, `src/logic/plural.ts:11` |
| I2 | Moderni JavaScript: moduli, arrow funkcije, destrukturiranje, template literals | `src/store/candidatesSelectors.ts:17` |
| I2 | Servisni sloj: `fetch` samo ovdje, nijedan poziv u komponenti | `src/services/ApiClient.ts:48` |
| I2 | Bazna adresa iz varijable okoline | `src/services/ApiClient.ts:8` |
| I2 | GET | `src/services/ApiClient.ts:115` |
| I2 | POST | `src/services/ApiClient.ts:131` |
| I2 | PUT | `src/services/ApiClient.ts:140` |
| I2 | PATCH (prijelaz statusa vožnje) | `src/services/ApiClient.ts:236` |
| I2 | DELETE | `src/services/ApiClient.ts:152` |
| I2 | Pet stanja zahtjeva: mirovanje i učitavanje | `src/store/types.ts:1`, `src/pages/Candidates.tsx:64` |
| I2 | Pet stanja zahtjeva: pogreška (odvojena od praznog rezultata) | `src/pages/Candidates.tsx:66` |
| I2 | Pet stanja zahtjeva: prazan rezultat i uspjeh | `src/pages/Candidates.tsx:78` |
| I2 | Obrada pogrešaka: razlikovanje nedostupnog poslužitelja, 401 i 5xx | `src/services/ApiClient.ts:37` |
| I2 | Tehnički tekst pogreške u konzoli, razumljiva poruka korisniku | `src/services/ApiClient.ts:68`, `src/services/ApiClient.ts:75` |
| I3 | Rute uz zajednički raspored, ugniježđene pod `MainLayout` | `src/App.tsx:40` |
| I3 | Parametrizirana ruta `/candidates/:id` | `src/App.tsx:45` |
| I3 | Obrada nepostojeće adrese | `src/App.tsx:104` |
| I3 | Vlastite komponente s propsima (više od šest) | `src/components/` |
| I3 | Komponenta koja prima `children` | `src/components/EmptyState.tsx:25` |
| I3 | `key` je identifikator zapisa, ne indeks | `src/components/candidates/CandidateTable.tsx:59` |
| I3 | Obrazac: provjera unosa na klijentu | `src/pages/CandidateFormPage.tsx:61` |
| I3 | Obrazac: pogreške poslužitelja uz odgovarajuće polje | `src/pages/CandidateFormPage.tsx:87` |
| I3 | Obrazac: zaštita od dvostruke predaje | `src/pages/CandidateFormPage.tsx:57` |
| I3 | Zaštićene rute uz pamćenje tražene adrese | `src/components/ProtectedRoute.tsx:20` |
| I3 | Povratak na traženu adresu nakon prijave | `src/components/GuestRoute.tsx:14` |
| I3 | Pristupačnost: svako polje ima povezanu oznaku | `src/components/form/FormField.tsx:26` |
| I4 | Redux Toolkit, četiri slicea | `src/store/store.ts:8` |
| I4 | Asinkrone radnje kroz stanje: `pending`, `fulfilled`, `rejected` | `src/store/candidatesSlice.ts:176` |
| I4 | Perzistencija prijave preko osvježavanja stranice | `src/context/AuthContext.tsx:35` |
| I4 | Istek tokena obrađen na jednom mjestu | `src/services/ApiClient.ts:82`, `src/context/AuthContext.tsx:71` |
| I4 | Mehanizam: optimistično ažuriranje statusa vožnje | `src/store/lessonsSlice.ts:215` |
| I4 | Mehanizam: povratak na staro ako zahtjev padne | `src/store/lessonsSlice.ts:226` |
| I4 | Keširanje: dohvaćeno se ne dohvaća ponovno | `src/store/candidatesSlice.ts:62` |
| I4 | Jedan izvor istine: izvedene vrijednosti se računaju selektorima | `src/store/candidatesSelectors.ts:75` |

## Struktura

```
frontend/src/
  components/   komponente sučelja, po resursu (candidates, instructors, lessons, categories)
  config/       popisi stupaca za sortiranje, navigacija, veličine stranice
  context/      AuthContext: prijava, token, istek sesije
  hooks/        vlastiti hookovi za dohvat podataka i radnje nad vožnjama
  layout/       okviri stranica (navigacija, prijava)
  logic/        čiste funkcije: validacije, sortiranje, straničenje, formatiranje
  pages/        zasloni povezani s rutama
  services/     ApiClient: jedino mjesto s pozivom fetch
  store/        Redux slice-ovi i selektori po resursu
  types/        tipovi zapisa
  utils/        obavijesti (toast), jedini pomoćnik sa sporednim učinkom
```

Popisi se dohvaćaju cijeli, a pretraga, filtriranje, sortiranje i straničenje rade se
na klijentu u Redux selektorima. Nakon izmjene store se ažurira odgovorom
poslužitelja, pa se popis ne dohvaća ponovno.

## Upotreba jezičnih modela

Pri izradi je korišten Claude (Claude Code), i to za:

| Što | Gdje |
|---|---|
| Izradu HTML skica zaslona i opisa dizajna prema kojima je pisano sučelje | `frontend/.claude/design/` (nije dio predaje) |
| Pisanje modula instruktora, kategorija i vožnji po uzoru na ranije napisan modul kandidata | `src/pages/`, `src/store/`, `src/hooks/` |
| Obavijesti (toast), obradu isteka sesije i obradu pogrešaka u servisnom sloju | `src/components/Toasts.tsx`, `src/context/AuthContext.tsx`, `src/services/ApiClient.ts` |
| Preslikavanje poslovnih pravila poslužitelja u klijentsku validaciju | `src/logic/lessonValidation.ts` |
| Sastavljanje ove datoteke | `README.md` |

## Tehnologije

React 19, TypeScript, Vite, React Router (deklarativni router), Redux Toolkit,
Tailwind CSS 4, Heroicons, React Toastify.
