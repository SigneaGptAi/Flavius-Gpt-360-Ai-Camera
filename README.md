# FLAVIUS 360 CAMERA — MVP

Aplicație web instalabilă (PWA-ready) pentru telefon și PC.

## Funcții incluse
- Previzualizare cameră și comutare față/spate (dacă dispozitivul permite).
- Fotografiere și înregistrare video prin camera dispozitivului.
- Încărcarea unei imagini panoramice și controlul perspectivei prin atingere/mouse și zoom cu rotița mouse-ului.
- Galerie temporară în sesiunea browserului, descărcare și partajare prin meniul nativ când este disponibil.
- Layout adaptiv pentru mobil și desktop.

## Pornire și permisiuni
1. Extrage arhiva ZIP.
2. Publică folderul pe un hosting HTTPS (de exemplu GitHub Pages) sau rulează local pe `localhost`.
3. Deschide `index.html` în browserul modern.
4. Apasă „Pornește camera” și acordă permisiunea pentru cameră/microfon.

Accesul la cameră în browser necesită HTTPS sau localhost. Pe unele telefoane, browserul poate cere permisiuni separate pentru cameră și microfon.

## Limitări importante — versiune MVP
- Această versiune NU unește automat cadre într-o panoramă 360° și NU captează video sferic 360°. Înregistrează fluxul normal al camerei.
- Vizualizatorul oferă panoramare/zoom 2D pentru imagini panoramice încărcate; nu este încă un viewer sferic equirectangular complet.
- Nu controlează mecanic camera și nu poate roti fizic webcam-ul.
- Fișierele din galerie sunt temporare și se pierd la închiderea/reîncărcarea paginii; descarcă sau distribuie fișierele pentru a le păstra.
- Publicarea/repostarea automată în conturi sociale sau muzicale necesită API-uri oficiale, autentificare și aprobările fiecărei platforme. Versiunea actuală folosește partajarea nativă/descărcarea.

## Următoarele etape pentru versiunea completă
1. Cusătură panoramică (image stitching) cu ghidaj de captură și detecție de suprapunere.
2. Viewer sferic 360° cu randare WebGL.
3. Export equirectangular și metadate compatibile cu platformele care acceptă 360°.
4. Salvare persistentă în IndexedDB și management galerie.
5. Integrare API-uri sociale numai unde platformele permit oficial.

Proiectul este un prototip funcțional de bază, nu o certificare de stabilitate pe toate dispozitivele.
