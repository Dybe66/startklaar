# Ecosysteem en klantreis

[Projectcontext](README.md)

**Ontwerp vastgesteld op 4 december 2026.** De Lean-businesscase van 8 december gebruikt lagere pakketprijzen. Hieronder staan het aanbod en de processen uit het ontwerp, met die actuele rekenprijzen. De koppelingen staan als voorstel beschreven (Designteam C3, 2026b, 2026f, 2026c).

## Aanbod en uitvoering

| Onderdeel | Ontwerpkeuze |
| --- | --- |
| Basis · € 499 in Lean | Gecontroleerd bedframe (90 × 200 cm), bureau, bureaustoel en kledingkast, plus nieuw verzegeld matras (90 × 200 cm). |
| Compleet · € 699 in Lean | Basis plus nachtkastje of bijzettafel, wandplank of boekenkastje, nieuw beddengoed, lamp, spiegel en prullenbak. |
| Voorraad | Startklaar koopt vooraf in bij kringlooppartners of partijen en beheert de voorraad centraal in Boxtel. Den Bosch, Eindhoven en Tilburg vormen de beoogde bezorgregio. |
| Renovatie | Gecontroleerde meubels kunnen direct worden verkocht. Voor licht beschadigde meubels is opknappen via een sociale werkplaats voorzien. Het ontwerp rekent met een optie van € 99–€ 125. |
| Showhoek | Een compacte voorbeeldopstelling in een kringloop met twee woonstijlen, een proefmatras en QR-codes. Bestellingen worden vanuit de loods afgehandeld. |
| Bezorging | Gratis afhalen in Boxtel. Het ontwerp rekent voor bezorgen en monteren op vaste rijdagen met € 99 op de begane grond of met lift en € 129 zonder lift. Een verhuislift is op aanvraag. |
| Nazorg | Gepland zijn een check-in na levering, 12 maanden aanvullende garantie op constructie en een terugkoopportaal. Na 2–4 jaar volgt een fotocheck en, bij acceptatie, gratis ophalen op een vaste rijdag en 30% uitbetaling bij goede staat of 20% bij lichte gebruikssporen. Matras en beddengoed vallen buiten terugkoop. Zie [juridische uitwerking](recht.md). |

## SEE–THINK–DO–CARE

| Fase | Wat het gezin doet | Kanalen en ondersteuning |
| --- | --- | --- |
| SEE | Oriënteert zich op stijl en budget zodra een kamer in beeld komt. | Google, Instagram, Pinterest, Marktplaats, kringloop, huisvesters en scholen. |
| THINK | Meet de kamer, vergelijkt pakketten, beoordeelt de staat en kiest samen. | Webshop, inrichtingshulp, showhoek met QR-paspoort en een WhatsApp-deellink. In het ontwerp houdt een reservering de geselecteerde meubels 48 uur vast. |
| DO | Kiest afhalen of bezorgen met montage en controleert de totaalprijs. | Checkout met postcode, etage, gekozen service en tijdslot. De loods verwerkt de bestelling en de bezorgplanning. |
| CARE | Krijgt hulp na levering en meldt later meubels aan voor terugkoop. | CRM, klantcontact, portaal met fotocheck en ophaalplanning. Goedgekeurde meubels gaan terug naar de voorraad. |

## Systemen en API’s

```mermaid
flowchart TD
    Instroom["Google, socials en lokale partners"] --> Webshop
    Showhoek["Showhoek en QR"] <--> Webshop
    Webshop <--> Voorraad["Producten en loodsvoorraad"]
    Webshop --> Orders["Orders en betaling"]
    Orders --> Logistiek["Afhalen, bezorgen en montage"]
    Logistiek --> CRM["CRM en nazorg"]
    CRM --> Terugkoop["Terugkoop met fotocheck"]
    Terugkoop --> Voorraad
```

| Onderdeel | Voorgestelde gegevensuitwisseling |
| --- | --- |
| Product- en voorraadbeheer | Eén ID per meubel met foto’s, maten, conditie, locatie en status. Webshop en QR-paspoort gebruiken dezelfde gegevens. |
| Inrichtingshulp en reservering | Match kamermaten, budget en stijl (*Warm Hout* of *Licht & Rustig*) met beschikbare artikelen. Leg de keuze uit en controleer voorraad bij reserveren en bestellen. |
| Orders, betaling en logistiek | Geef totaalprijs, betaalstatus, voorraadmutatie en gekozen tijdslot door. Laat levering en montage terugkomen in de orderstatus. |
| CRM en terugkoop | Verbind de order met klantcontact, reminders, garantievragen en de terugkoopaanvraag. Laat een opgehaald meubel na controle weer instromen. |
| Rapportage | Gebruik in jaar 1 geaggregeerde, geanonimiseerde patronen om gerichter in te kopen. Betaalde B2B-trendrapporten voor bijvoorbeeld huisvesters vormen een groeivoorstel voor jaar 2–3. |

Het ontwerp beoogt minder regelwerk voor gezinnen, betere grip op voorraad en inkoop, langer gebruik van meubels en werk voor de sociale werkplaats. Dit zijn beoogde effecten. De [website](website.md) laat onderdelen daarvan zien als demo (Designteam C3, 2026b, 2026c).

[Bronnen](README.md#bronnen).
