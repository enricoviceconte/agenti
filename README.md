# Coach AI per la formazione

Cataloghi di coach AI di Enrico Viceconte, pubblicati come app installabili sul telefono (PWA).

- **Making Tomorrow** · Rete degli ITS Academy della Campania: https://enricoviceconte.github.io/agenti/making-tomorrow/
- **Stoà · Biblioteca dei coach** · un coach per ogni lezione dei corsi di Enrico Viceconte (ASIA Napoli, EAV): https://enricoviceconte.github.io/agenti/biblioteca/

La biblioteca usa lo stesso motore del catalogo Making Tomorrow, con i corsi al posto delle Academy e un QR per ogni coach (apre `?coach=<id>`). Non è una PWA. I DNA sono in `dna/biblioteca/`.

Per aggiornare un catalogo si sostituisce il suo `index.html`. Se cambiano icone o manifest, aumentare `VERSION` in `sw.js`.

La cartella `dna/` conserva i DNA dei coach pubblicati, con le linee guida per scriverli.
