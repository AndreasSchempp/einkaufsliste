# Einkaufsliste – Einrichtung (Version 1.33)

Dauer ca. 20 Minuten, am besten am Computer.

## 1. Firebase (gemeinsame Daten)
1. console.firebase.google.com öffnen, **Projekt erstellen**, Name z. B. "Einkaufsliste". Analytics kann aus bleiben.
2. **Firestore Database** > Datenbank erstellen > falls gefragt **Standard Edition** > Standort Europa (z. B. eur3 oder europe-west3 Frankfurt) > **Produktionsmodus**.
3. Reiter **Regeln**: alles ersetzen durch den Inhalt von `firestore.rules`, dann **Veröffentlichen**.
4. Projektübersicht > Web-Symbol `</>` > App registrieren (ohne Firebase Hosting). Den Block `const firebaseConfig = {...}` kopieren.

## 2. GitHub (App ins Netz)
1. github.com > **New repository**, Name `einkaufsliste`, **Public**.
2. **Add file > Upload files**: alle Dateien aus dem entpackten Ordner hochladen, dann **Commit changes**.
3. **Settings > Pages** > Source "Deploy from a branch", Branch `main`, Ordner `/ (root)`, **Save**.
4. Nach 1–2 Minuten läuft die App unter `https://DEINNAME.github.io/einkaufsliste/`.

## 3. Dein Handy
1. Adresse öffnen. iPhone: Safari > Teilen > **Zum Home-Bildschirm**. Android: Chrome > Menü > **App installieren**.
2. **Die App über das neue Symbol öffnen**, "Andreas" wählen, Firebase-Konfiguration einfügen, **Liste anlegen**.

## 4. Herdis
1. Bei dir: **Mehr > Einladungscode kopieren** und ihr zusammen mit der Adresse schicken.
2. Bei ihr: Adresse öffnen, zum Home-Bildschirm hinzufügen, App über das Symbol öffnen, "Herdis" wählen, Code unter **Einer Liste beitreten** einfügen.

Auf dem iPhone teilen Safari und die installierte App ihren Speicher nicht. Deshalb erst installieren, dann verbinden.

## Gut zu wissen
- Wer Link oder Code hat, kann alles lesen, ändern und löschen. Es gibt kein Passwort.
- Der Code des Repositorys ist öffentlich, eure Liste und der Raumcode stehen nicht darin.
- Update: neue Dateien im Repository ersetzen. Die Daten in Firebase bleiben erhalten.
