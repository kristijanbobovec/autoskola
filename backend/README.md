# Autoškola — REST API

Poslužitelj za projekt iz kolegija Tehnologije weba 2. Evidencija kandidata autoškole, instruktora, vožnji i kategorija vozila.

## Pokretanje

Potreban je Node.js 20 ili noviji. Poslužitelj nema vanjskih ovisnosti.

```bash
npm install
npm run dev
```

Poslužitelj radi na adresi http://localhost:4100. Naredba `npm run reset` vraća podatke u početno stanje.

## Postavke (.env)

| Postavka | Značenje |
|---|---|
| `PORT` | vrata poslužitelja (zadano 4100) |
| `REQUIRE_AUTH` | `true`: izmjene zahtijevaju token; `false`: izmjene su dopuštene bez prijave |
| `JWT_SECRET` | tajni ključ za potpisivanje tokena |
| `JWT_EXPIRES_IN` | trajanje tokena u sekundama (zadano 7200) |
| `CORS_ORIGIN` | `localhost` dopušta svaku adresu na localhostu; može se navesti popis adresa odvojenih zarezom ili `*` |
| `DELAY_MS` | umjetno kašnjenje svakog odgovora u milisekundama, za isprobavanje stanja učitavanja |

Izmjene podataka zahtijevaju prijavu (REQUIRE_AUTH=true).

## Ispitni računi

Svi računi imaju lozinku `lozinka123`.

| Adresa e-pošte | Uloga | Opis |
|---|---|---|
| nikolina.radic@autoskola.hr | `staff` | voditeljica |
| test@autoskola.hr | `user` | korisnik |

Popis svih korisnika dostupan je djelatniku na ruti `GET /users`.

## Prijava

```http
POST /login
Content-Type: application/json

{ "email": "test@autoskola.hr", "password": "lozinka123" }
```

Odgovor sadrži token i podatke o korisniku:

```json
{ "token": "eyJhbGciOi…", "user": { "id": 3, "name": "Ispitni korisnik", "email": "test@autoskola.hr", "role": "user" } }
```

Token se šalje u zaglavlju svakog sljedećeg zahtjeva: `Authorization: Bearer <token>`. Ruta `GET /me` vraća prijavljenog korisnika, a `POST /register` s poljima `name`, `email` i `password` izrađuje novi račun i odmah vraća token. Neispravan ili istekao token uvijek vraća status 401.

## Resursi

### `/categories` (5 zapisa u početnim podacima)

| Polje | Vrsta | Obavezno | Pravila | Opis |
|---|---|---|---|---|
| `id` | broj | — | dodjeljuje poslužitelj | identifikator |
| `code` | tekst | da | oblik `^[A-Z]{1,2}[0-9]?$`, jedinstveno | oznaka, npr. B ili CE |
| `name` | tekst | da | 2–60 znakova | naziv kategorije |

### `/instructors` (8 zapisa u početnim podacima)

| Polje | Vrsta | Obavezno | Pravila | Opis |
|---|---|---|---|---|
| `id` | broj | — | dodjeljuje poslužitelj | identifikator |
| `firstName` | tekst | da | 2–40 znakova | ime |
| `lastName` | tekst | da | 2–40 znakova | prezime |
| `email` | tekst | da | oblik `^[^\s@]+@[^\s@]+\.[^\s@]+$`, jedinstveno | adresa e-pošte |
| `phone` | tekst | ne | oblik `^\+?[0-9 ]{8,16}$` | telefon |
| `categoryId` | identifikator | da | → /categories | kategorija koju poučava |

### `/candidates` (46 zapisa u početnim podacima)

| Polje | Vrsta | Obavezno | Pravila | Opis |
|---|---|---|---|---|
| `id` | broj | — | dodjeljuje poslužitelj | identifikator |
| `firstName` | tekst | da | 2–40 znakova | ime |
| `lastName` | tekst | da | 2–40 znakova | prezime |
| `candidateNumber` | tekst | da | oblik `^AK-\d{4}-\d{3}$`, jedinstveno | broj kandidata, npr. AK-2026-001 |
| `categoryId` | identifikator | da | → /categories | kategorija |
| `instructorId` | identifikator | ne | → /instructors | dodijeljeni instruktor |
| `dateOfBirth` | datum GGGG-MM-DD | da |  | datum rođenja |
| `email` | tekst | ne | oblik `^[^\s@]+@[^\s@]+\.[^\s@]+$` | adresa e-pošte |
| `phone` | tekst | ne | oblik `^\+?[0-9 ]{8,16}$` | telefon |
| `enrolledAt` | datum GGGG-MM-DD | da |  | datum upisa |
| `theoryPassed` | da/ne | ne | zadano: `false` | položen ispit iz propisa |

### `/lessons` (130 zapisa u početnim podacima)

| Polje | Vrsta | Obavezno | Pravila | Opis |
|---|---|---|---|---|
| `id` | broj | — | dodjeljuje poslužitelj | identifikator |
| `candidateId` | identifikator | da | → /candidates | kandidat |
| `instructorId` | identifikator | da | → /instructors | instruktor |
| `date` | datum GGGG-MM-DD | da |  | datum |
| `startTime` | vrijeme HH:MM | da |  | vrijeme početka, npr. 14:30 |
| `durationMinutes` | broj | da | 45 ili 90 | trajanje: 45 ili 90 minuta |
| `status` | tekst (popis) | ne | zadano: `"scheduled"` | `scheduled`, `completed` ili `cancelled` |
| `note` | tekst | ne | najviše 300 znakova | napomena |

### Pravila poslovanja

- Kandidat mora imati najmanje 16 godina.
- Vožnja se ne može zakazati u prošlosti i mora biti između 7 i 20 sati.
- Isti instruktor ni isti kandidat ne mogu imati dvije vožnje koje se vremenski preklapaju (pogreška uz polje `startTime`).
- Nova vožnja ima status `scheduled`. Dopušteni prijelazi: `scheduled` → `completed` ili `cancelled`.
- Brisanjem kandidata brišu se i njegove vožnje. Kategorija ili instruktor s povezanim zapisima ne mogu se obrisati.

### Ovlasti

Čitanje je javno. Kandidate i vožnje mijenja svaki prijavljeni korisnik, a kategorije i instruktore samo djelatnik (`staff`).

## Rute

Za svaki resurs vrijede iste rute:

| Metoda i ruta | Opis | Uspješan odgovor |
|---|---|---|
| `GET /resurs` | svi zapisi | 200, polje |
| `GET /resurs?_page=1&_per_page=10` | jedna stranica | 200, objekt s poljem `data` |
| `GET /resurs/:id` | jedan zapis | 200, objekt |
| `GET /roditelj/:id/dijete` | zapisi povezani s roditeljem | 200, polje |
| `POST /resurs` | novi zapis | 201, izrađeni zapis |
| `PUT /resurs/:id` | zamjena cijelog zapisa | 200, zapis |
| `PATCH /resurs/:id` | izmjena dijela zapisa | 200, zapis |
| `DELETE /resurs/:id` | brisanje | 204, bez tijela |

### Upitni parametri

| Parametar | Primjer | Značenje |
|---|---|---|
| polje | `?categoryId=2` | točna vrijednost; ponavljanjem parametra dobiva se „ili” |
| `_gte`, `_lte`, `_gt`, `_lt`, `_ne`, `_like` | `?dailyPrice_gte=20` | usporedba; isto vrijedi zapis `dailyPrice:gte=20` |
| `q` | `?q=canon` | pretraga po svim tekstnim poljima |
| `_sort` | `?_sort=-dailyPrice,name` | sortiranje; znak minus označava silazni redoslijed |
| `_page`, `_per_page` | `?_page=2&_per_page=20` | straničenje |
| `_embed` | `?_embed=category` | uključuje nadređeni zapis ili popis povezanih zapisa |

Odgovor sa straničenjem:

```json
{ "first": 1, "prev": 1, "next": 3, "last": 5, "pages": 5, "items": 46, "data": [ … ] }
```

Primjeri:

```http
GET /candidates?_page=1&_per_page=10
GET /candidates?categoryId=2&_sort=lastName,firstName
GET /candidates?q=horvat
GET /candidates/5?_embed=category&_embed=instructor
GET /candidates/5/lessons
POST /lessons
```

## Pogreške

Svaka pogreška vraća objekt s porukom na hrvatskom jeziku, prikladnom za prikaz korisniku.

| Status | Kada | Tijelo |
|---|---|---|
| 400 | neispravni podaci | `{ "message": "Podaci nisu ispravni.", "fields": { "polje": "poruka" } }` |
| 401 | nema tokena, ili je neispravan ili istekao | `{ "message": "…" }` |
| 403 | korisnik nema ovlasti | `{ "message": "Nemate ovlasti za ovu radnju." }` |
| 404 | zapis ili ruta ne postoji | `{ "message": "Zapis ne postoji." }` |
| 409 | zapis se ne može obrisati zbog povezanih zapisa | `{ "message": "…" }` |

Objekt `fields` sadrži po jednu poruku za svako neispravno polje, pa se poruka može prikazati uz odgovarajuće polje obrasca.
