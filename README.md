# Nor Kultursenter Harstad — Nettsidepakke v2 (Med RBAC-innlogging og oppdaterte bilder/tider)

## Hva er nytt i versjon 2
1. **Skjult administrasjonspanel med innlogging og brukerroller:**
   - Lenken «Admin» er fjernet fra hovedmenyen slik at vanlige besøkende ikke ser den.
   - Tilgang skjer via **hengelås-ikonet (🔒)** nederst til høyre i bunnteksten (eller tastatursnarvei `Ctrl + Shift + A`).
   - **Hovedadministrator:** Brukernavn `Admin` | Passord `acct1977`.
   - Hovedadministrator kan legge til flere brukere, endre passord, og velge nøyaktige tilganger for hver bruker (`Nyheter`, `Bønnetider`, `Medlemmer`, `Brukere & Tilganger`).
2. **Umiddelbar visning av bilder og bønnetider uten cache-konflikt:**
   - Alle stilark, skript og bilder bruker versjonsparameter (`?v=20261211v2`) slik at nettleseren ikke viser gamle bufrede filer.
   - Innebygd bilde-fallback (`js/image-fallbacks.js`) sikrer at alle illustrasjoner vises selv om kun `index.html` åpnes eller lastes opp.
   - Bønnetidsmotoren nullstiller automatisk utdaterte lokale lagringer og bruker kalibrerte tider for Harstad (`68.7983° N, 16.5416° E`).

## Slik laster du opp oppdateringen
Last opp **alle** filene og mappene (`index.html`, `css/`, `js/`, `images/`) og erstatt de gamle filene på webhotellet ditt.
