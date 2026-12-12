(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const rt={VERSION:"0.8.0-m7-3d",MILESTONE:"M7",TILE:32,MINUTES_PER_SECOND:1,START_MINUTE:420,START_MONEY:412,SAVE_KEY:"akte-betreuung-save-v2-3d",SETTINGS_KEY:"akte-betreuung-settings-v1",PIXEL_LOOK:!0,RENDER_HEIGHTS:{pixel:360,medium:540,sharp:0},DEFAULT_RENDER:"pixel",SHADOW_SIZES:{off:0,low:1024,medium:2048,high:4096},DEFAULT_SHADOWS:"medium",TEXTURE_FILTER:"nearest",CAMERA_FOV:36,CAMERA_OUTSIDE:{up:330,back:400},CAMERA_INSIDE:{up:540,back:320},RAIN_OUTSIDE:!0};function nu(){return{version:2,clock:{minutes:rt.START_MINUTE},timeScale:1,mode:"world",player:{x:null,y:null},inCar:!1,car:{x:null,y:null,angle:0},interior:null,character:null,stats:{money:rt.START_MONEY},flags:{}}}const M={};function Ea(){for(const n of Object.keys(M))delete M[n];Object.assign(M,nu())}Ea();function iu(){return JSON.parse(JSON.stringify(M))}function ru(n){Ea(),Object.assign(M,JSON.parse(JSON.stringify(n))),(!M.stats||M.stats.money==null)&&(M.stats={...M.stats||{},money:rt.START_MONEY})}const Qr=new Map,he={on(n,e){return Qr.has(n)||Qr.set(n,new Set),Qr.get(n).add(e),()=>he.off(n,e)},off(n,e){var t;(t=Qr.get(n))==null||t.delete(e)},emit(n,...e){for(const t of[...Qr.get(n)||[]])t(...e)}},su={"lang.name":"Deutsch","title.name":"AKTE BETREUUNG","title.subtitle":`Ein Betreuer-Lebenssimulator
Meilenstein 2 (3D) – Charakter, Werte, Zeit · Platzhaltergrafik`,"title.stamp":"PROTOTYP","title.fileno":"Az. XVII 0001/27 · Betreuungssache","title.new":"Neues Spiel","title.load":"Laden","title.noSave":"Laden (kein Spielstand)","title.lang":"Sprache: {lang}","title.controls":"Pfeile/WASD + Enter, Maus oder Controller","title.footer":"CryptomanX Games · Alle Fälle frei erfunden","pause.title":"PAUSE","pause.resume":"Weiter","pause.save":"Speichern","pause.load":"Laden","pause.toTitle":"Zum Titelbildschirm","wd.mon":"Montag","wd.tue":"Dienstag","wd.wed":"Mittwoch","wd.thu":"Donnerstag","wd.fri":"Freitag","wd.sat":"Samstag","wd.sun":"Sonntag","hud.day":"Tag {n}","loc.kreisstadt":"Kreisstadt","loc.landstrasse":"Staatsstraße","loc.dorf":"Dorf","bld.gericht":"Amtsgericht","bld.amt":"Landratsamt · Betreuungsbehörde","bld.rathaus":"Rathaus","bld.tabak":"Tabakladen","bld.bar":"Gasthaus „Zum Hirsch“","bld.parkgarage":"Parkgarage","bld.wohnblock":"Wohnblock (deine Wohnung)","bld.imbiss":"Imbiss","bld.supermarkt":"Supermarkt","bld.kirche":"Kirche","bld.wohnhaus":"Wohnhaus","bld.tankstelle":"Tankstelle","bld.rathaus_dorf":"Rathaus (Dorf)","bld.hof":"Bauernhof","bld.bauernhaus":"Bauernhaus","bld.pflegeheim":"Pflegeheim","bld.kapelle":"Kapelle","floor.single":"Erdgeschoss","floor.gericht.0":"EG – Eingangshalle","floor.gericht.1":"1. OG – Sitzungssaal","floor.gericht.2":"2. OG – Betreuungsgericht","floor.amt.0":"EG – Bürgerbüro","floor.amt.1":"1. OG – Betreuungsbehörde","floor.garage.0":"Ebene 0","floor.garage.1":"Ebene 1 (Dach)","floor.wohnblock.0":"EG – Hausflur","floor.wohnblock.1":"3. OG – Deine Wohnung","floor.heim.0":"EG – Empfang & Speisesaal","floor.heim.1":"1. OG – Wohnbereich","room.pforte":"Pforte","room.wartebereich":"Wartebereich","room.geschaeftsstelle":"Geschäftsstelle","room.rechtsantragstelle":"Rechtsantragstelle","room.flur":"Flur","room.sitzungssaal":"Sitzungssaal","room.richter":"Richterin","room.rechtspfleger":"Rechtspfleger","room.akten":"Aktenraum","room.buergerbuero":"Bürgerbüro","room.behoerde_leitung":"Leitung","room.behoerde_sachbearb":"Sachbearbeitung","room.kopierraum":"Kopierraum","room.einwohnermeldeamt":"Einwohnermeldeamt","room.trausaal":"Trausaal","room.tabak":"Lotto & Tabak","room.tresen":"Tresen","room.briefkaesten":"Briefkästen","room.hausflur":"Hausflur","room.kueche":"Küche","room.schlafzimmer":"Schlafzimmer","room.zimmer":"Bewohnerzimmer","room.aufenthalt":"Aufenthaltsraum","room.buergermeister":"Bürgermeister","room.stall":"Stall","room.parkdeck":"Parkdeck","prompt.enter":"[E] {name} betreten","prompt.closed":"[E] {name} (geschlossen)","prompt.car_enter":"[E/F] Ins Auto steigen","prompt.car_exit":"[E/F] Aussteigen","prompt.exit":"[E] Gebäude verlassen","prompt.elevator":"[E] Fahrstuhl rufen","prompt.ramp_up":"[E] Rampe hoch","prompt.ramp_down":"[E] Rampe runter","prompt.desk":"[E] An den Schreibtisch setzen","toast.closed":"{name}: noch geschlossen (kommt später).","toast.saved":"Spiel gespeichert.","toast.loaded":"Spielstand geladen.","toast.elevator":"Ding! {name}","toast.blocked":"Hier ist kein Platz zum Aussteigen.","menu.elevator":"Fahrstuhl – Etage wählen","menu.cancel":"Abbrechen","menu.current":"(hier)","hint.foot":"WASD/Pfeile/Stick: Gehen · Shift/A: Rennen · E/F/X/Y: Interagieren · C: Personalakte · H: Handy · Esc/P/Start: Pause","hint.car":"W/S/RT/LT: Gas/Bremse/Rückwärts · A/D/Stick: Lenken · Leertaste/B: Handbremse · E/F: Aussteigen · Esc/P: Pause","hint.interior":"WASD/Pfeile/Stick: Gehen · E/X/Y: Tür/Fahrstuhl/Aktion · C: Personalakte · H: Handy · Esc/P/Start: Pause","hint.menu":"↑/↓ oder 1–9: Wählen · Enter/A: Bestätigen · Esc/B: Abbrechen","desk.title":"Schreibtisch","desk.stub":`Hier liegen bald Akten, Post und Fristen.
(Kommt in Meilenstein 3.)`,"desk.close":"[E/Esc] Zurück","phone.title":"Handy","phone.mail":"Posteingang: 0 neue Mails","phone.stub":"Mails, Anrufe, Kalender und Bank-App kommen in Meilenstein 3.","phone.close":"[H] Handy wegstecken","hud.money":"Konto: {n} €","pause.render":"Darstellung: {v}","pause.shadows":"Schatten: {v}","render.pixel":"Pixel-Look (360p)","render.medium":"Mittel (540p)","render.sharp":"Scharf (volle Auflösung)","shadows.off":"Aus (schnellste)","shadows.low":"Niedrig","shadows.medium":"Mittel","shadows.high":"Hoch","create.title":"PERSONALBOGEN","create.az":"Antrag auf Zulassung als Berufsbetreuer · Az. XVII 0001/27 · Anlage 1","create.tab1":"Person","create.tab2":"Eigenschaften","create.tab3":"Fachwissen","create.personInfo":`Frisch studierter Sozialarbeiter, Vater eines Babys, Bruchbude im Wohnblock.
Name und Aussehen wählen (◀ ▶ ändern).`,"create.perkInfo":`Wähle genau {n} Eigenschaften ({k} von {n} gewählt). Jede bringt einen Vorteil UND einen Nachteil.
Eigenschaften gibt es nur jetzt – später nicht mehr änderbar.`,"create.skillInfo":`Verteile deine Startpunkte auf die Fachgebiete (noch {n} Punkte frei, max. 3 je Gebiet).
Skills steigen später durch Benutzung – unabhängig von den Eigenschaften.`,"create.name":"Name","create.look.skin":"Haut","create.look.hair":"Haarfarbe","create.look.hairStyle":"Frisur","create.look.coat":"Jacke","create.look.pants":"Hose","look.style.short":"kurz","look.style.long":"lang","look.style.bald":"Glatze","look.style.bun":"Dutt","create.picked":"GEWÄHLT","create.fromPerk":"durch Eigenschaft","create.back":"◂ Zurück","create.next":"Weiter ▸","create.done":"Unterschreiben & loslegen","create.stamp":"ZUGELASSEN","create.keys":"↑/↓ Zeile · ◀/▶ ändern · Enter wählen · Esc zurück · Maus geht auch","perk.charmant.name":"Charmant","perk.charmant.bonus":"Gesprächsführung +1, Ruf bei Klienten und Angehörigen +5","perk.charmant.malus":"Spendabel: Essen und Getränke kosten 30 % mehr (du gibst gern einen aus)","perk.fruehaufsteher.name":"Frühaufsteher","perk.fruehaufsteher.bonus":"Schlaf erholt 30 % mehr Energie","perk.fruehaufsteher.malus":"Ab 20 Uhr sinkt die Energie 70 % schneller","perk.dickesFell.name":"Dickes Fell","perk.dickesFell.bonus":"Belastung steigt 40 % langsamer","perk.dickesFell.malus":"Wirkt kalt: Gesprächsführung −1, Ruf bei Klienten −5","perk.sparfuchs.name":"Sparfuchs","perk.sparfuchs.bonus":"Alles kostet 20 % weniger","perk.sparfuchs.malus":"Kein Genießer: Essen, Getränke und Laster heben die Stimmung nur halb so viel","perk.aktenfresser.name":"Aktenfresser","perk.aktenfresser.bonus":"Recht & Verwaltung +1, lernt dort 50 % schneller","perk.aktenfresser.malus":"Bewegungsmuffel: Rennen kostet doppelt Energie, draußen sinkt die Stimmung","perk.strassenkind.name":"Straßenkind","perk.strassenkind.bonus":"Unterwelt +2 (kennt die richtigen Leute)","perk.strassenkind.malus":"Ruf bei Gericht −10 und Behörde −5","perk.feinesGehoer.name":"Feines Gehör","perk.feinesGehoer.bonus":"Stimmung sinkt 30 % langsamer, Gesprächsführung lernt 25 % schneller","perk.feinesGehoer.malus":"Schlager unerträglich: im Gasthaus sinkt die Stimmung","perk.kaffeejunkie.name":"Kaffeejunkie","perk.kaffeejunkie.bonus":"Kaffee gibt doppelt Energie","perk.kaffeejunkie.malus":"Hunger kommt 20 % schneller, jeder Kaffee +2 Belastung","perk.stammtisch.name":"Stammtischbruder","perk.stammtisch.bonus":"Im Gasthaus +50 % Stimmung, Netzwerk lernt 25 % schneller, Angehörige +5","perk.stammtisch.malus":"Chart-Radio unerträglich: im Tabakladen und im Amt sinkt die Stimmung","music.schlager":"Schlager","music.charts":"Chart-Radio","music.volksmusik":"Volksmusik","skill.talk":"Gesprächsführung","skill.clinical":"Klinisches Wissen","skill.law":"Recht & Verwaltung","skill.finance":"Finanzen","skill.network":"Netzwerk & Behörden","skill.underworld":"Unterwelt","val.money":"Geld","val.energy":"Energie","val.mood":"Stimmung","val.satiety":"Sättigung","val.strain":"Belastung","val.partner":"Partnerin","val.kids":"Kind","rep.court":"Gericht","rep.authority":"Betreuungsbehörde","rep.offices":"Ämter","rep.colleagues":"Kollegen","rep.clients":"Klienten","rep.relatives":"Angehörige","unit.min":"{n} Min","unit.h":"{n} Std","spot.bed":"Bett","spot.kitchen":"Küche","spot.family":"Wohnzimmer (Familie)","spot.desk":"Schreibtisch","spot.bar":"Tresen im Gasthaus","spot.coffee":"Kaffeeküche im Amt","spot.tabak":"Ladentheke","spot.court_office":"Geschäftsstelle Betreuungsgericht","spot.court_board":"Pforte & Aushang","spot.heim_dining":"Speisesaal","prompt.spot":"[E] {name}","action.sleep":"Schlafen (bis 7 Uhr, max. 10 Std)","action.nap":"Nickerchen","action.cook":"Etwas kochen","action.snack":"Schnell ein Brot","action.family":"Zeit mit Partnerin und Baby","action.study_law":"Betreuungsrecht pauken","action.study_clinical":"Fachbuch Psychiatrie lesen","action.finance_news":"Börsenkurse und Konto checken","action.desk_view":"Schreibtisch-Nahansicht","action.desk_view.hint":"Akten, Post, Fristen (Platzhalter, kommt in Meilenstein 3)","action.roast":"Schweinebraten essen","action.beer":"Ein Bier trinken","action.stammtisch":"Zum Stammtisch setzen","action.coffee":"Kaffee vom Automaten","action.smalltalk":"Smalltalk mit Sachbearbeitern","action.cigarettes":"Zigaretten kaufen und eine rauchen","action.lotto":"Lottoschein spielen","action.newspaper":"Zeitung kaufen und lesen","action.introduce_court":"Bei der Geschäftsstelle vorstellen","action.court_notice":"Gerichtsaushang lesen","action.heim_lunch":"Mittagessen mitessen","block.closed":"geschlossen","block.today":"heute schon","block.money":"zu wenig Geld","block.energy":"zu erschöpft","block.mood":"zu fertig","note.title":"Aktenvermerk","note.lottoWin":"LOTTO-GEWINN! +250 €","note.lottoLose":"Leider nichts gewonnen.","note.collapse":"Zusammengebrochen","toast.skillUp":"{skill} steigt auf Stufe {lvl}","toast.welcome":"Willkommen, {name}. Montag, 7 Uhr – null Klienten, 412 € auf dem Konto.","toast.collapse":"ZUSAMMENGEBROCHEN – du schläfst 3 Stunden, wo du stehst","warn.tired":"ERSCHÖPFT – schlafen oder Kaffee","warn.hungry":"HUNGRIG – etwas essen","warn.mood":"AM ENDE – Stimmung im Keller","pause.sheet":"Personalakte (C)","sheet.title":"PERSONALAKTE","sheet.az":"Az. XVII 0001/27 · Berufsbetreuer","sheet.values":"Werte","sheet.rep":"Ruf","sheet.skills":"Fachwissen (Skills)","sheet.perks":"Eigenschaften","sheet.level":"Stufe {n}","sheet.strainHidden":"(erkennbar ab Klinischem Wissen 3)","sheet.dislikes":"Unerträgliche Musik","sheet.close":"[C/Tab/Esc] Schließen · Die Zeit steht, solange die Akte offen ist","tag.version":"M2 (3D)"},au={"title.subtitle":`Ein Betreuer-Lebenssimulator
Prototyp (3D) – Platzhaltergrafik`,"create.personInfo":`Frisch studierte Fachkraft der Sozialen Arbeit, {parent} eines Babys, mit {partner}, Bruchbude im Wohnblock.
Name und Aussehen wählen (◀ ▶ ändern).`,"create.gender":"Ich bin","create.gender.m":"Vater (er)","create.gender.f":"Mutter (sie)","create.partnerGender":"Mit","create.partnerGender.f":"Partnerin (Sandra)","create.partnerGender.m":"Partner (Markus)","word.parent.m":"Vater","word.parent.f":"Mutter","word.partner.f":"Partnerin","word.partner.m":"Partner","word.partnerName.f":"Sandra","word.partnerName.m":"Markus","val.partner.f":"Partnerin","val.partner.m":"Partner","action.family.f":"Zeit mit Partnerin und Baby","action.family.m":"Zeit mit Partner und Baby","block.notNow":"geht gerade nicht","toast.mail":"✉ Neue Mail: {t}","toast.msg":"☰ Nachricht von {t}","toast.post":"Post auf dem Schreibtisch: {t}","toast.form":"Neues Formular: {t}","toast.unpaid":"ABBUCHUNG GEPLATZT – offene Posten!","toast.pfaendung":"PFÄNDUNG – der Gerichtsvollzieher ist dran","hud.debts":"{n} offene Posten","phone.home":"Startbildschirm","phone.keys":"↑↓←→ Wählen · Enter Öffnen · Esc Zurück · H Weg","phone.from":"Von","phone.noMail":"Keine Mails.","phone.noMsg":"Keine Nachrichten.","phone.noCal":"Keine Termine.","app.mail":"Mail","app.msgs":"Chat","app.calls":"Telefon","app.cal":"Kalender","app.bank":"Bank","contact.agency":"Arbeitsagentur (Herr Kloiber)","contact.agency.info":"Gründungsberatung. Mo–Fr 8–16 Uhr.","contact.landlord":"Vermieter (Hausverwaltung Gschwendtner)","contact.landlord.info":"Hausverwaltung. Täglich 9–19 Uhr, angeblich.","contact.bank":"Sparkasse (Frau Brandl)","contact.bank.info":"Kundenberatung. Mo–Fr 8–18 Uhr.","contact.partner.info":"Immer erreichbar. Fast.","contact.bankapp":"Bank","call.reachable":"erreichbar","call.unreachable":"gerade nicht erreichbar","call.used":"schon erledigt","call.talk":"Anrufen (Gespräch)","call.talkSub":"Gespräch mit Antwortoptionen","call.partner.chat":"Kurz durchklingeln","call.partner.chat.res":"„Alles gut bei dir? Die Kleine schläft endlich.“","call.agency.askGrant":"Nach dem Gründungszuschuss fragen","call.agency.askGrant.res":"Warteschleife, dann: „Is in Bearbeitung.“ Immerhin kennt man dich jetzt.","call.landlord.defer":"Um Aufschub für die Miete bitten","call.landlord.defer.res":"„Na guad, a Woch. Aber dann!“ – die Mahnstufe wird zurückgesetzt.","call.landlord.mold":"Den Schimmel im Bad melden","call.landlord.mold.res":"„Lüften S’ halt mehr.“ Es tut trotzdem gut, es gesagt zu haben.","call.bank.advice":"Beratung: Budget für Selbstständige","call.bank.advice.res":"Frau Brandl erklärt dir Rücklagen, Dispo und Steuern. Du verstehst jetzt mehr.","cal.settle":"Abbuchung Fixkosten (ca. {v})","cal.form":"Frist: {form}","bank.balance":"Kontostand: {v}","bank.open":"Offene Posten: {v}","bank.pfaendung":"Kontopfändung läuft (30 % jeder Gutschrift)","bank.schufa":"Negativer Schufa-Eintrag","bank.stage.0":"offen – Lastschrift geplatzt","bank.stage.1":"1. Mahnung","bank.stage.2":"2. Mahnung","bank.stage.3":"Pfändung","bank.payAll":"Alle offenen Posten bezahlen","bank.weekly":"Wochenplan: Einnahmen und Fixkosten","bank.nextSettle":"Nächste Abrechnung: {d}, 06:00","bank.tx":"Umsätze","cost.rent":"Miete","cost.power":"Strom","cost.mobile":"Handyvertrag","cost.internet":"Internet","cost.car":"Auto (Versicherung, Steuer)","cost.fuel":"Sprit","cost.liability":"Haftpflicht","cost.proLiability":"Berufshaftpflicht","cost.kita":"Kita-Gebühr","cost.office":"Büromiete","cost.staff":"Gehalt Assistenz","tx.garnish":"Pfändung (Gerichtsvollzieher)","tx.spent":"Ausgabe","tx.received":"Gutschrift","tx.grant":"Gründungszuschuss","tx.debtPaid":"Nachzahlung: {what}","msg.bank.settle":"Wochenabrechnung KW {week}: +{inc} € / −{out} €. Kontostand {bal} €.","msg.bank.settleUnpaid":"Wochenabrechnung KW {week}: Lastschriften über {unpaid} € geplatzt! Kontostand {bal} €.","msg.partner.start":"Viel Glück an deinem ersten Tag! Und denk dran: Montag geht die Miete ab. ❤","mail.agency_grant.from":"Arbeitsagentur, Team Selbstständigkeit","mail.agency_grant.subj":"Gründungszuschuss – Antrag bis Freitag","mail.agency_grant.body":`Sehr geehrte Damen und Herren,
für den Gründungszuschuss (150 € pro Woche, 4 Wochen) benötigen wir den beiliegenden Antrag bis Freitag 18 Uhr.
Das Formular liegt auf Ihrem Schreibtisch.

Mit freundlichen Grüßen
Kloiber`,"mail.agency_grant_ok.from":"Arbeitsagentur, Team Selbstständigkeit","mail.agency_grant_ok.subj":"Bescheid: Gründungszuschuss bewilligt","mail.agency_grant_ok.body":`Ihr Antrag wurde bewilligt. Auszahlung jeweils montags, vier Wochen lang.
Bitte beachten Sie, dass ein Zuschuss kein Geschäftsmodell ist.`,"post.lease.title":"Mietvertrag (Kopie)","post.lease.from":"Hausverwaltung Gschwendtner","post.lease.body":`Wohnung 3. OG, 2 Zimmer, Küche, Bad (Schimmel inklusive).
Miete: {rent} € pro Woche, Abbuchung montags 06:00.
Dazu Strom, Internet, Handy, Auto und Versicherungen – siehe Bank-App, Wochenplan.

Geplatzte Lastschrift → Mahnung → 2. Mahnung → Pfändung.`,"post.mahnung1.title":"1. Mahnung: {what}","post.mahnung1.from":"Forderungsmanagement","post.mahnung1.body":`Ihre Zahlung für {what} ist ausgeblieben. Offen inkl. Mahngebühr: {amount} €.
Bitte zahlen Sie umgehend (Bank-App oder Kontoauszug).`,"post.mahnung1.stamp":"MAHNUNG","post.mahnung2.title":"2. Mahnung: {what}","post.mahnung2.from":"Inkasso Huber & Söhne","post.mahnung2.body":`Letzte Aufforderung! Offen: {amount} €.
Bei weiterer Nichtzahlung beantragen wir die Pfändung und einen Schufa-Eintrag.`,"post.mahnung2.stamp":"LETZTE MAHNUNG","post.pfaendung.title":"Pfändungs- und Überweisungsbeschluss","post.pfaendung.from":"Amtsgericht, Gerichtsvollzieherin Pröbstl","post.pfaendung.body":`Ihr Konto wird gepfändet. Von jeder Gutschrift gehen 30 % an die Gläubiger, bis alles bezahlt ist (offen: {amount} €).
Dazu ein negativer Schufa-Eintrag. Die Ämter wissen Bescheid. Peinlich für einen Betreuer, der fremde Finanzen ordnen soll.`,"post.pfaendung.stamp":"PFÄNDUNG","post.pfaendung_end.title":"Pfändung aufgehoben","post.pfaendung_end.from":"Amtsgericht","post.pfaendung_end.body":"Alle Forderungen sind beglichen. Die Pfändung ist aufgehoben. Der Schufa-Eintrag bleibt noch eine Weile.","post.form_returned.title":"Zurück wegen Formfehler: {form}","post.form_returned.from":"Sachbearbeitung","post.form_returned.body":`Ihr Formular „{form}“ ist unvollständig (Unterschrift an der falschen Stelle, Kreuz im falschen Kästchen).
Bitte erneut einreichen.`,"post.form_returned.stamp":"ZURÜCK","post.form_missed.title":"Frist versäumt: {form}","post.form_missed.from":"Sachbearbeitung","post.form_missed.body":"Die Frist für „{form}“ ist abgelaufen. Der Vorgang ist geschlossen.","post.form_missed.stamp":"FRIST ABGELAUFEN","form.gruendungszuschuss.title":"Antrag Gründungszuschuss","form.gruendungszuschuss.body":`Antrag auf Gründungszuschuss nach § 93 SGB III (fiktiv vereinfacht).
• Tragfähigkeitsbescheinigung: „Betreuungen? Klingt sicher.“
• Businessplan: 3 Seiten, davon 2 Hoffnung.

Bei Bewilligung: 150 € pro Woche, vier Wochen lang.`,"form.status.open":"offen","form.status.done":"eingereicht","form.status.missed":"Frist versäumt","form.careful":"Sorgfältig ausfüllen und stempeln","form.fast":"Schnell durchstempeln","form.noErr":"kein Fehlerrisiko","form.errChance":"{p} % Risiko Formfehler","form.ok":"Eingereicht. Stempel sitzt.","form.err":"Formfehler! Das Formular kommt zurück.","form.stampTitle":"Formular: {t}","desk.tab.post":"Post","desk.tab.forms":"Formulare","desk.tab.konto":"Konto","desk.empty.post":"Keine Post. Verdächtig ruhig.","desk.empty.forms":"Keine Formulare offen.","desk.empty.konto":"","desk.new":"NEU","desk.until":"Frist: {d}","desk.returned":"ZURÜCK","desk.open":"OFFEN","desk.formAz":"Vorgang Nr. {n}","desk.stampDone":"EINGEREICHT","desk.stampMissed":"VERSÄUMT","desk.statement":"Kontoauszug","desk.statementAz":"Sparkasse Landkreis, Girokonto","desk.stHead":"Datum                 Betrag      Verwendungszweck","desk.keys":"←/→ Ablage · ↑/↓ Blatt · Enter Öffnen/Ausführen · Esc Zurück/Aufstehen (Zeit steht, nur Erledigen kostet Zeit)","desk.stamps":"Stempel","desk.sticky":"NICHT VERGESSEN:","action.desk_view":"An den Schreibtisch setzen (Post, Formulare, Konto)"},ou={"dlg.intro_authority.start":"Ah, der Neuzugang. {name}, gell? Setzen S' Ihnen. Die Betreuungsbehörde freut sich immer über frisches Personal. Die letzten zwei sind nach drei Monaten ins Kloster beziehungsweise in die Frührente.","dlg.intro_authority.start.0":"Ich möchte mich als Berufsbetreuer vorstellen. Soziale Arbeit studiert, motiviert, belastbar.","dlg.intro_authority.start.1":"Kloster klingt nach geregelten Arbeitszeiten. Ist da noch was frei?","dlg.intro_authority.start.2":"Was zahlt ihr eigentlich so? Ich hab gehört, das ist ein Selbstläufer.","dlg.intro_authority.start.3":"Ich bin nicht zum Kaffeetrinken hier. Ich will Fälle. Heute.","dlg.intro_authority.start.4":"Ich kenne die Reform: Wunsch des Betreuten zuerst, Unterstützung vor Vertretung.","dlg.intro_authority.start.5":"(Lächeln) Ihre Pflanzen sind die einzigen in diesem Gebäude, die noch leben.","dlg.intro_authority.q1bad":"Aha. (Sie notiert etwas. Es ist nicht Ihr Name.) Na gut, eine Frage noch.","dlg.intro_authority.q1":"Die Prüfungsfrage, die ich allen stelle: Eine Klientin will ihr ganzes Erspartes ihrem Wellensittich vererben. Was machen Sie?","dlg.intro_authority.q1.0":"Ich kläre, ob sie das wirklich will und versteht. Ihr Wille zählt, solange sie sich nicht schadet.","dlg.intro_authority.q1.1":"Ich frage den Wellensittich nach seinen Absichten.","dlg.intro_authority.q1.2":"Ich bestimm das einfach. Dafür bin ich ja Betreuer.","dlg.intro_authority.q1.3":"Testieren ist höchstpersönlich – da habe ich gar nichts zu entscheiden. Bei Demenz klärt notfalls ein Gutachten die Testierfähigkeit.","dlg.intro_authority.good":"Das gefällt mir. Ich setze Sie auf die Liste. Stellen Sie sich noch beim Gericht vor – Richter Grollhuber, 2. OG. Ohne den geht nix.","dlg.intro_authority.ok":"Humor brauchen S' bei uns. Ich setze Sie auf die Liste. Gehen S' noch zum Richter Grollhuber, 2. OG im Amtsgericht.","dlg.intro_authority.bad":"Wir melden uns. Vielleicht. Stellen Sie sich trotzdem beim Gericht vor, Richter Grollhuber entscheidet am Ende.","dlg.intro_court.start":"(Ohne aufzuschauen) Wer sind Sie und warum stehen Sie in meinem Licht?","dlg.intro_court.start.0":"{name}, neu als Berufsbetreuer. Ich wollte mich vorstellen.","dlg.intro_court.start.1":"Ihr neuer Lieblingsbetreuer. Sie wissen es nur noch nicht.","dlg.intro_court.start.2":"Jemand, der Ihre Fälle besser führt als Ihre bisherigen Leute.","dlg.intro_court.start.3":"Frau Dr. Haberl-Wendl von der Behörde schickt mich.","dlg.intro_court.w1":"Das sagen alle. Die meisten liegen falsch.","dlg.intro_court.q1":"Mhm. Ich habe 340 Verfahren und einen Drucker, der seit 2019 „Papierstau“ sagt. Was können Sie, was andere nicht können?","dlg.intro_court.q1.0":"Pünktlich berichten. Vermögensverzeichnis, Jahresbericht – alles fristgerecht.","dlg.intro_court.q1.1":"Ich lese Akten, bevor ich anrufe. Und ich halte mich an Wohl und Wunsch des Betreuten, nicht an Bequemlichkeit.","dlg.intro_court.q1.2":"Ich kann gut mit Druckern.","dlg.intro_court.q1.3":"Ich bringe Kaffee mit, der nicht nach Akten schmeckt.","dlg.intro_court.good":"(Er schaut zum ersten Mal auf.) Gut. Fristen sind mir heilig. Wer sie versäumt, kriegt von mir keine Fälle mehr. Wir sehen uns.","dlg.intro_court.ok":"Na schön. Ich vergesse Sie wahrscheinlich bis morgen. Beweisen Sie mir das Gegenteil.","dlg.moosreiner_visit.start":"Ja grüß Gott! Sind Sie vom Postamt? Der Sepp kommt gleich heim, der ist nur beim Stammtisch. Mögen S' einen Kaffee? Ich hab keinen, aber ich mag Sie fragen.","dlg.moosreiner_visit.start.0":"Grüß Gott, Frau Moosreiner. Ich bin {name}, Ihr neuer Betreuer. Ich kümmere mich um Ihre Angelegenheiten.","dlg.moosreiner_visit.start.1":"Der Sepp beim Stammtisch – das klingt nach einem geselligen Mann. Erzählen Sie mir von ihm?","dlg.moosreiner_visit.start.2":"Vom Postamt? Fast. Ich bringe auch Briefe – nur meistens schlechte.","dlg.moosreiner_visit.start.3":"Frau Moosreiner, der Sepp ist seit 1998 tot.","dlg.moosreiner_visit.start.4":"Wir müssen über Ihr Konto reden. Jetzt.","dlg.moosreiner_visit.conf":"Betreuer? Ich brauch keinen Betreuer, ich hab ja den Bernd. Der Bernd ist so ein Guter. Der holt immer mein Geld von der Bank, für mein Grab, sagt er. Ein schönes Grab soll's werden.","dlg.moosreiner_visit.conf.0":"Wie oft holt der Bernd denn Geld?","dlg.moosreiner_visit.conf.1":"Geht es Ihnen gut hier im Heim?","dlg.moosreiner_visit.conf.2":"Ich komme bald wieder, Frau Moosreiner.","dlg.moosreiner_visit.sepp":"Der Sepp! Mei, der hat so schön Zither gespielt. Und gerechnet hat er, jeden Pfennig. Der hätt nie zugelassen, dass der Bernd so viel vom Konto holt. Für mein Grab, sagt der Bernd. Wie viele Gräber braucht denn ein Mensch?","dlg.moosreiner_visit.sepp.0":"Da passe ich jetzt drauf auf. Versprochen.","dlg.moosreiner_visit.sepp.1":"Geht es Ihnen gut hier im Heim?","dlg.moosreiner_visit.bernd":"Jeden Monat. Oder jede Woche? Er hat einen Zettel, da hab ich unterschrieben. Ich unterschreib alles, was der Bernd mir gibt, er ist ja Familie.","dlg.moosreiner_visit.bernd.0":"Danke, Frau Moosreiner. Das hilft mir sehr.","dlg.moosreiner_visit.bernd.1":"Familie ist das, was man sich nicht aussuchen kann.","dlg.moosreiner_visit.heim":"Das Essen ist kalt, und der Hansi singt nicht mehr. (Sie zeigt auf einen leeren Vogelkäfig.) Seit Jahren singt er nicht. Vielleicht ist er beleidigt.","dlg.moosreiner_visit.heim.0":"Ich spreche mit der Pflegeleitung übers Essen.","dlg.moosreiner_visit.heim.1":"Vielleicht singen Sie dem Hansi was vor? Manchmal braucht er nur einen Anfang.","dlg.moosreiner_visit.heim.2":"Der Hansi ist tot, Frau Moosreiner.","dlg.moosreiner_visit.sad":"(Sie schaut aus dem Fenster und sagt nichts mehr. Eine Pflegekraft schaut Sie böse an.)","dlg.moosreiner_visit.good":"Sie sind ein Netter. Kommen S' wieder, dann ist der Sepp vielleicht da.","dlg.moosreiner_visit.bad":"Der Besuch ist vorbei. Er hat sich nicht gut angefühlt.","dlg.moosreiner_visit.end":"Pfiat Gott! Grüßen S' mir den Sepp.","dlg.moosreiner_again.start":"Ach, der Herr von der Post! Haben S' Briefe für mich?","dlg.moosreiner_again.start.0":"Ich wollte nur schauen, wie es Ihnen geht. (Eine Weile zusammensitzen.)","dlg.moosreiner_again.start.1":"(Das Schmuckkästchen einstecken, während sie den Kaffee sucht)","dlg.moosreiner_again.bye":"Schön war's. Der Hansi hat fast gesungen.","dlg.pdl_moosreiner.start":"Obermaier, Pflegedienstleitung. Machen S' schnell, mir fehlen heut drei Leute und der Kaffee. Um wen geht's?","dlg.pdl_moosreiner.start.0":"Um Frau Moosreiner. Ich bin ihr neuer Betreuer.","dlg.pdl_moosreiner.start.1":"Um Sie. Sie schauen aus, als bräuchten Sie selber einen Betreuer.","dlg.pdl_moosreiner.n1":"Die Moosreiner. Liebe Frau. Der Neffe, der Bernd, kommt immer am Monatsanfang, holt ihre EC-Karte aus der Schublade und ist eine Stunde später wieder da. Ich sag nix, ich bin nur die Pflege.","dlg.pdl_moosreiner.n1.0":"Danke. Ab sofort läuft das Geld nur noch über mich.","dlg.pdl_moosreiner.n1.1":"Sie sagen nix – aber aufgeschrieben haben Sie's schon, oder?","dlg.pdl_moosreiner.n1.2":"Und das lassen Sie einfach zu? Das ist Beihilfe!","dlg.pdl_moosreiner.notes":"(Sie zieht ein Heft aus der Kitteltasche.) Datum, Uhrzeit, Karte raus, Karte rein. Seit einem Jahr. Ich hab gewusst, dass irgendwann einer fragt.","dlg.pdl_moosreiner.angry":"Beihilfe? Ich hab vierzig Bewohner und elf Leute! Zeigen S' mir, wann ich da noch Detektiv spielen soll. (Im Gehen:) Und die Heimkosten sind auch nicht bezahlt. Sozialamt!","dlg.pdl_moosreiner.n2":"Gut. Und noch was: Die Heimkosten sind seit zwei Monaten nicht voll bezahlt. Wenn das so weitergeht, muss sie raus. Gehen S' zum Sozialamt, Hilfe zur Pflege beantragen. Der Pichlmaier, Bürgerbüro, Erdgeschoss im Landratsamt.","dlg.sozialamt_hzp.start":"Pichlmaier, Sozialamt. Nummer gezogen? (Es gibt keine Nummern.) Was kann ich für Sie tun?","dlg.sozialamt_hzp.start.0":"Hilfe zur Pflege für Frau Moosreiner, Pflegeheim St. Afra. Sie kann den Eigenanteil nicht mehr zahlen.","dlg.sozialamt_hzp.start.1":"Servus, Herr Pichlmaier. Man sagt, Sie sind der Einzige hier, der so einen Antrag in unter vier Wochen schafft.","dlg.sozialamt_hzp.start.2":"Ich brauch das heute. Die Frau fliegt sonst aus dem Heim.","dlg.sozialamt_hzp.n1":"Hilfe zur Pflege, Zwölftes Buch. Da brauch ich den Antrag, Einkommensnachweise, Kontoauszüge der letzten drei Monate, Bestattungsvorsorgevertrag falls vorhanden und Ihre Bestellungsurkunde. In dreifacher Ausfertigung. Spaß. Doppelt reicht.","dlg.sozialamt_hzp.n1.0":"Ich bringe alles. Danke.","dlg.sozialamt_hzp.n1.1":"Doppelt? Sie sind ja ein Revolutionär.","dlg.sozialamt_hzp.end":"Bearbeitungszeit … sagen wir … irgendwann. Wenn's schnell geht.","dlg.bernd_call.start":"Moosreiner. Bernd. Sagen Sie mal, haben Sie meine Vollmacht widerrufen? Ich kümmer mich seit Jahren um die Tante! Wer sind Sie überhaupt?","dlg.bernd_call.start.0":"Der gerichtlich bestellte Betreuer Ihrer Tante. Die Abhebungen müssen Sie mir erklären.","dlg.bernd_call.start.1":"Jemand, der Sie anzeigt, wenn Sie noch einmal ans Konto gehen.","dlg.bernd_call.start.2":"Ich habe die Kontoauszüge. Herausgabepflicht. Rückzahlung, oder ich gebe das an die Staatsanwaltschaft.","dlg.bernd_call.start.3":"Die Pflegeleitung hat jede Ihrer Abhebungen notiert. Datum, Uhrzeit. Wollen wir über Rückzahlung reden?","dlg.bernd_call.start.4":"Jemand, der weiß, dass eine PlayBox 5 kein Grabstein ist.","dlg.bernd_call.start.5":"Ach so, fürs Grab. Ja dann passt das schon.","dlg.bernd_call.explain":"Das … das war für die Tante! Die Konsole, das ist … Gedächtnistraining! Und das Wettbüro war ein Versehen.","dlg.bernd_call.explain.0":"Dann zahlen Sie die 1.538,90 € auf ihr Konto zurück, und wir vergessen das.","dlg.bernd_call.explain.1":"Erzählen Sie das dem Richter.","dlg.bernd_call.haggle":"Tausend. Mehr hab ich nicht. Ich hab ja auch Ausgaben.","dlg.bernd_call.haggle.0":"Einverstanden. Tausend, diese Woche.","dlg.bernd_call.haggle.1":"Alles. Oder Anzeige.","dlg.bernd_call.threat":"Sie drohen mir? Ich ruf jetzt beim Gericht an, Sie Frischling! Ich beschwer mich!","dlg.bernd_call.pay":"… Okay. Okay! Ich überweis es. Aber erzählen Sie das niemandem in der Familie.","dlg.bernd_call.stupid":"Sehen Sie, Sie verstehen das. Wir zwei werden uns gut verstehen.","dlg.bernd_call.end":"(Aufgelegt.)","dlg.idle.start":"","dtype.sensible":"vernünftig","dtype.witty":"witzig","dtype.stupid":"idiotisch","dtype.aggressive":"aggressiv","dtype.smart":"intelligent","dtype.special":"spezial","dtype.lie":"lügen","dtype.shady":"zwielichtig","dtype.leave":"gehen","dlg.keys":"↑/↓ oder 1–9 wählen · Enter antworten · Die Uhr steht, das Gespräch kostet am Ende Zeit","dlg.continue":"Weiter …","dlg.end":"(Gespräch beenden)","dlg.noteTitle":"Gespräch: {who}","word.you":"Du","word.call":"Telefonat","word.week":"Woche","prompt.talk":"[E] Sprechen mit {name}","toast.newCase":"NEUE BETREUUNG: {name}","npc.haberl":"Dr. Ingrid Haberl-Wendl","npc.haberl.role":"Leiterin Betreuungsbehörde","npc.grollhuber":"Richter Dr. Alois Grollhuber","npc.grollhuber.role":"Betreuungsrichter, Amtsgericht","npc.hildegard":"Hildegard Moosreiner","npc.hildegard.role":"Klientin, 84, Pflegeheim St. Afra","npc.obermaier":"Kreszenz Obermaier","npc.obermaier.role":"Pflegedienstleitung St. Afra","npc.pichlmaier":"Herr Pichlmaier","npc.pichlmaier.role":"Sozialamt, Bürgerbüro","npc.bernd":"Bernd Moosreiner","npc.bernd.role":"Neffe, Gebrauchtwagenhändler","idle.haberl":"Sie haben sich ja schon vorgestellt. Ich hab Sie auf der Liste. Ganz unten, aber auf der Liste.","idle.grollhuber":"(Er schaut nicht auf.) Fristen, {last}. Fristen.","idle.obermaier":"Ich hab keine Zeit, die Glocke läutet schon wieder. Zimmer 104 hat das Gebiss im Blumentopf versenkt.","idle.pichlmaier":"Ohne Antrag kein Bescheid. Ohne Bescheid kein Geld. Ohne Geld … keine Ahnung, das ist nicht mein Referat.","idle.hildegard":"Der Sepp kommt gleich.","idle.x":"…","desk.tab.akten":"Akten","desk.empty.akten":`Noch keine Klienten.
Stell dich bei der Betreuungsbehörde (Landratsamt, 1. OG) und beim Betreuungsgericht (Amtsgericht, 2. OG) vor.`,"desk.since":"seit {d}","desk.todo":"ZU TUN","case.lbl.client":"Betreute/r:","case.lbl.type":"Lage:","case.lbl.place":"Aufenthalt:","case.lbl.circles":"Aufgaben:","case.lbl.fee":"Pauschale:","case.lbl.tasks":"ERLEDIGEN","case.years":"Jahre","case.val.trust":"Vertrauen","case.val.wellbeing":"Wohlbefinden","case.val.finances":"Finanzen","case.fileTitle":"Betreuungsakte: {name}","case.az":"Az. {n} · Amtsgericht","circle.finance":"Vermögenssorge","circle.health":"Gesundheitssorge","circle.residence":"Aufenthaltsbestimmung","circle.authorities":"Behörden/Anträge","circle.housing":"Wohnungsangelegenheiten","circle.detention":"Unterbringung","case.moosreiner.client":"Hildegard Moosreiner","case.moosreiner.type":"Demenz (mittelgradig)","case.moosreiner.place":"Pflegeheim St. Afra (Dorf), 1. OG","case.moosreiner.summary":"Witwe, 84, lebt seit drei Jahren im Heim. Der Neffe Bernd hat eine Kontovollmacht. Die Heimkosten sind im Rückstand. Richter Grollhuber hat am Rand notiert: „Genauer hinschauen.“","task.moosreiner.visit":"Visite im Pflegeheim (Dorf, 1. OG)","task.moosreiner.statement":"Kontoauszug prüfen (Schreibtisch, Akten)","task.moosreiner.pdl":"Mit der Pflegedienstleitung sprechen (Heim, EG)","task.moosreiner.revoke":"Kontovollmacht widerrufen (Formular)","task.moosreiner.bernd":"Mit dem Neffen klären (er wird anrufen)","task.moosreiner.hzp":"Hilfe zur Pflege beim Sozialamt beantragen (Landratsamt, EG)","task.moosreiner.vv":"Vermögensverzeichnis ans Gericht (Formular, Frist!)","doc.moosreiner.konto.title":"Kontoauszug Oktober (Moosreiner)","doc.moosreiner.konto.0":"Rente DRV","doc.moosreiner.konto.1":"Pflegeheim St. Afra, Eigenanteil","doc.moosreiner.konto.2":"Barabhebung Geldautomat Moosbrunn-Süd","doc.moosreiner.konto.3":"Rundfunkbeitrag","doc.moosreiner.konto.4":"Apotheke am Markt","doc.moosreiner.konto.5":"Elektro Mayer: Spielkonsole „PlayBox 5“","doc.moosreiner.konto.6":"Friseur im Heim","doc.moosreiner.konto.7":"Barabhebung Geldautomat Moosbrunn-Süd","doc.moosreiner.konto.8":"Online-Wettbüro „TipTop“","doc.moosreiner.konto.9":"Fußpflege","doc.moosreiner.konto.10":"Gutschrift Telekom","doc.moosreiner.konto.hint":"(Finanzen 3) Auffällig: Barabhebungen in Moosbrunn-Süd – Frau Moosreiner verlässt das Heim nie.","doc.head":"Datum   Betrag       Buchungstext","doc.markHint":"Verdächtige Buchungen anklicken/markieren (Enter)","doc.finish":"Prüfung abschließen und abheften","doc.marked":"{n} markiert","doc.unchecked":"noch nicht geprüft","doc.checked.all":"Geprüft: alle Ungereimtheiten gefunden.","doc.checked.some":"Geprüft: einiges gefunden, nicht alles.","doc.checked.none":"Geprüft: nichts Auffälliges gefunden (wirklich?).","doc.result":"Treffer {hit}/{total}, Fehlalarme {wrong}","doc.stamp":"GEPRÜFT","note.vvSloppy":"Vermögensverzeichnis ohne geprüften Kontoauszug – das merkt der Rechtspfleger.","tx.caseFee":"Fallpauschale {name}","close.done":"abgeschlossen","close.change":"Betreuerwechsel","close.revoked":"entzogen","form.vermoegensverzeichnis.title":"Vermögensverzeichnis ({client})","form.vermoegensverzeichnis.body":`Vermögensverzeichnis für das Betreuungsgericht: Konten, Rente, Heimkosten, Wertsachen (ein Ehering, ein Kanarienvogelkäfig).
Tipp: Erst den Kontoauszug prüfen, sonst steht Unsinn drin.`,"form.kontovollmacht_widerruf.title":"Widerruf der Kontovollmacht (Moosreiner)","form.kontovollmacht_widerruf.body":`An die Sparkasse: Die Kontovollmacht für Herrn Bernd Moosreiner wird mit sofortiger Wirkung widerrufen. Verfügungen nur noch durch den Betreuer.
Der Neffe wird das nicht lustig finden.`,"form.hzp_antrag.title":"Antrag Hilfe zur Pflege (Moosreiner)","form.hzp_antrag.body":"Antrag auf Hilfe zur Pflege beim Sozialamt: Einkommen (Rente), Heimkosten, Vermögen (fast keins mehr, siehe Neffe). Anlagen: alles, doppelt.","mail.court_assign_moosreiner.from":"Amtsgericht – Betreuungsgericht","mail.court_assign_moosreiner.subj":"Beschluss: Bestellung zum Berufsbetreuer (Az. XVII 0412/27)","mail.court_assign_moosreiner.body":`Sie werden zum Betreuer bestellt für:
Hildegard Moosreiner, geb. 1942, Pflegeheim St. Afra.
Aufgabenkreise: Vermögenssorge, Gesundheitssorge, Aufenthaltsbestimmung.

Bitte legen Sie binnen 10 Tagen ein Vermögensverzeichnis vor. Die Akte liegt auf Ihrem Schreibtisch.

Handschriftlich: „Der Neffe hat Kontovollmacht. Schauen Sie da mal genauer hin. – G.“`,"contact.court":"Amtsgericht","post.hzp_ok.title":"Bescheid: Hilfe zur Pflege bewilligt","post.hzp_ok.from":"Landratsamt, Sozialamt","post.hzp_ok.body":`Für Frau Moosreiner wird Hilfe zur Pflege bewilligt. Der Heimplatz ist gesichert.
Gez. Pichlmaier (nach nur elf Tagen, ein Rekord)`,"post.hzp_ok.stamp":"BEWILLIGT","post.court_vv_missed.title":"Erinnerung: Vermögensverzeichnis fehlt","post.court_vv_missed.from":"Amtsgericht, Rechtspflegerin Zankl","post.court_vv_missed.body":"Das Vermögensverzeichnis ist überfällig. Der Richter ist „not amused“. Bitte umgehend nachreichen.","post.court_vv_missed.stamp":"ÜBERFÄLLIG","post.client_change.title":"Antrag auf Betreuerwechsel: {name}","post.client_change.from":"Amtsgericht","post.client_change.body":"{name} hat beim Gericht einen anderen Betreuer verlangt. Wenn sich das Vertrauen in drei Tagen nicht bessert, wird die Betreuung abgegeben.","post.client_change.stamp":"WECHSEL?","post.case_closed_done.title":"Betreuung abgeschlossen: {name}","post.case_closed_done.from":"Amtsgericht","post.case_closed_done.body":"Die Betreuung für {name} ist beendet ({reason}). Danke für Ihre Arbeit.","post.case_closed_lost.title":"Betreuung entzogen: {name}","post.case_closed_lost.from":"Amtsgericht","post.case_closed_lost.body":"Die Betreuung für {name} wird abgegeben ({reason}). Die Pauschale entfällt.","post.case_closed_lost.stamp":"ENTZOGEN","hint.interior":"WASD/Pfeile/Stick: Gehen · E/X/Y: Tür/Fahrstuhl/Aktion/Sprechen · C: Personalakte · H: Handy · Esc/P/Start: Pause","doc.anomaly":"◄ PASST NICHT","dlg.moosreiner_again.start.2":"Heute nicht, Frau Moosreiner. Bis bald."},lu={"dlg.partner_talk.start":"Na, {first}? {kid} schläft endlich. Wie war dein Tag?","dlg.partner_talk.start.0":"Erzähl du zuerst. Wie läuft's mit deinem Projekt?","dlg.partner_talk.start.1":"Komm, ich nehm {kid}. Du hast zwei Stunden für deine Arbeit.","dlg.partner_talk.start.2":"Mein Tag? Drei Formulare, zwei Mahnungen, ein Neffe mit Goldkette.","dlg.partner_talk.start.3":"Lass uns die Woche planen. Wer macht wann was?","dlg.partner_talk.start.4":"Frag nicht. Ich hab echt keinen Nerv.","dlg.partner_talk.start.5":"Ich muss noch an den Schreibtisch.","dlg.partner_talk.listen":"Zwei Kundinnen, eine Anfrage aus Moosbrunn. Wenn ich nur mehr Zeit hätte …","dlg.partner_talk.listen.0":"Die nimmst du dir. Wir kriegen das hin.","dlg.partner_talk.thanks":"Zwei Stunden Brei, Windeln und Bauklötze. {kid} ist glücklich, du bist durch.","dlg.partner_talk.laugh":"(lacht) Goldkette. Ernsthaft? Erzähl!","dlg.partner_talk.plan":"Du hast ja richtig einen Plan. Das ist fast romantisch.","dlg.partner_talk.hurt":"Okay. Dann red ich halt mit der Wand.","dlg.partner_cold.start":"Ach, du wohnst auch noch hier?","dlg.partner_cold.start.0":"Du hast recht. Ich war zu wenig da. Es tut mir leid.","dlg.partner_cold.start.1":"(Blumen überreichen)","dlg.partner_cold.start.2":"Ich arbeite doch für uns. Für die Familie.","dlg.partner_cold.start.3":"Fang nicht schon wieder an.","dlg.partner_cold.start.4":"(Schweigend ins Schlafzimmer gehen)","dlg.partner_cold.soft":"Ich will nur nicht alles allein machen. {kid} fragt nach dir.","dlg.partner_cold.flowers":"… Die sind schön. Du Idiot. Komm her.","dlg.partner_cold.hurt":"Gut. Dann eben nicht.","dlg.partner_addiction.start":"Wir müssen reden. Mir ist aufgefallen: {vice}. Ich mach mir Sorgen – und ich hab Angst um uns.","dlg.partner_addiction.start.0":"Du hast recht. Ich reiß mich zusammen. Versprochen.","dlg.partner_addiction.start.1":"Ich hol mir Hilfe. Suchtberatung beim Landratsamt, gleich nächste Woche.","dlg.partner_addiction.start.2":"Quatsch. Das bildest du dir ein.","dlg.partner_addiction.start.3":"Kontrollierst du mich jetzt, oder was?","dlg.partner_addiction.promise":"Ich nehm dich beim Wort.","dlg.partner_addiction.help":"Danke. Wirklich. Das ist das Mutigste, was du seit Langem gesagt hast.","dlg.partner_addiction.lie":"Hm. Wenn du meinst.","dlg.partner_addiction.fight":"{kid} hat das gehört. Schön gemacht.","npc.partner.role.f":"Deine Partnerin, gründet gerade eine Agentur","npc.partner.role.m":"Dein Partner, gründet gerade eine Werkstatt","vice.alcohol":"du trinkst fast jeden Abend","vice.weed":"du kiffst ständig","vice.gaming":"du hängst jede freie Minute vorm Bildschirm","vice.gambling":"Geld verschwindet – am Spielautomaten","wish.diapers.msg":"Windeln sind alle!! Bringst du bis 18 Uhr welche mit? Supermarkt. Bitte.","wish.diapers.ok":"Rettung in der Not. Danke ❤","wish.diapers.fail":"Keine Windeln. Ich hab {kid} jetzt ein Handtuch umgewickelt. Super.","wish.dinner.msg":"Heute Abend 18–20 Uhr essen wir zusammen? Nur wir drei. Wär schön.","wish.dinner.ok":"Das war schön heute. Mehr davon.","wish.dinner.fail":"Essen ist kalt. {kid} schläft schon.","wish.groceries.msg":"Kühlschrank leer. Kannst du bis 19 Uhr einkaufen?","wish.groceries.ok":"Danke fürs Einkaufen!","wish.groceries.fail":"Dann gibt's halt Nudeln mit Ketchup. Wieder.","wish.babysit.msg":"Ich hab heute einen Kundentermin. Kannst du bis 20 Uhr mal zwei Stunden {kid} nehmen?","wish.babysit.ok":"Termin lief super! Danke, dass du {kid} hattest.","wish.babysit.fail":"Termin abgesagt. Wie immer.","wish.flowers.msg":"Weißt du eigentlich, welcher Tag heute ist?","wish.flowers.ok":"Du hast dran gedacht. ❤","wish.flowers.fail":"Unser Jahrestag. Danke für nichts.","wish.medicine.msg":"{kid} hat Fieber. Bitte bis 16 Uhr Fiebersaft aus dem Supermarkt!","wish.medicine.ok":"Fieber sinkt. Danke.","wish.medicine.fail":"Ich bin mit {kid} jetzt allein zum Notdienst. Danke.","life.biz.up":"Stufe {lvl}! Mein Business trägt sich langsam: ca. {eur} € pro Woche kommen jetzt rein.","life.kid.crawl":"{kid} krabbelt! Überall. Und die Kita hat geschrieben – schau in deine Mails.","life.kid.toddler":'{kid} hat heute "Mama" gesagt. Oder "Papa". Eher "Pa-ma". Zählt!',"life.kidsMiss":"{kid} fragt jeden Abend nach dir.","life.lastWarning":"Ich kann so nicht mehr. Wenn sich nichts ändert, geh ich mit {kid} zu meinen Eltern.","life.separated":"Ich bin mit {kid} weg. Den Schlüssel hab ich auf den Tisch gelegt. Melde dich nicht.","toast.bizUp":"Selbstständigkeit Stufe {lvl}: mehr Familieneinkommen","toast.wishOk":"Erledigt – das kommt gut an","toast.wishFail":"Frist verpasst – das kommt nicht gut an","toast.crave.alcohol":"Ein Bier wär jetzt gut …","toast.crave.weed":"Du denkst an den nächsten Joint.","toast.crave.gaming":"Nur noch eine Runde …","toast.crave.gambling":"Der Automat in der Bar blinkt in deinem Kopf.","toast.lateEffect":"Gemeinsame Zeit wirkt nach (morgen spürbar)","toast.slotWin":"Gewonnen! +35 €","toast.caughtJoint":"Polizeikontrolle vor der Bar: Anzeige und 100 €","tx.biz":"Familieneinkommen (Selbstständigkeit, Stufe {lvl})","crash.separated":"Familie weg: Trennung","crash.pfaendung":"Pfändung und Schufa-Eintrag","crash.psychosis":"Psychose","crash.addiction":"Sucht hat übernommen","over.title":"Lebensabsturz","over.az":"Akte {name} · geschlossen an Tag {d}","over.stamp":"GESCHLOSSEN","over.text":"Es kam zu viel zusammen. Wer anderen das Leben ordnet, braucht selbst eins, das hält.","over.sum":"Fälle: {cases} · Erledigungen für die Familie: {ok} geschafft, {fail} verpasst","over.hint":"Enter: zurück zum Titel (Neues Spiel)","block.separated":"niemand mehr da","block.noJoint":"kein Joint","spot.market":"Regal","spot.hall":"Schuhregal (Laufschuhe)","spot.slot":"Spielautomat","room.supermarkt":"Supermarkt","action.babysit":"Kind übernehmen (Partner/in kann arbeiten)","action.gaming":"Zocken","action.smoke_joint":"Joint rauchen (Balkon)","action.buy_joint":"Bei Toni einen Joint kaufen","action.slot":"Am Automaten spielen (10 €)","action.jog":"Joggen gehen","action.buy_diapers":"Windeln kaufen","action.buy_groceries":"Wocheneinkauf","action.buy_flowers":"Blumenstrauß kaufen","action.buy_medicine":"Fiebersaft kaufen","item.diapers":"Windeln","item.groceries":"Einkäufe","item.flowers":"Blumen","item.medicine":"Fiebersaft","item.joint":"Joint","mail.kita_offer.from":"Kita Sonnenschein (Trägerverein)","mail.kita_offer.subj":"Kitaplatz frei für {kid}","mail.kita_offer.body":`Liebe Familie,
ab nächstem Monat wird ein Krippenplatz frei. Bitte den Aufnahmeantrag innerhalb einer Woche einreichen (Schreibtisch > Formulare).
Elternbeitrag ca. 40 € pro Woche. Mitglieder des Trägervereins helfen bei Personalengpässen aus.
Freundliche Grüße, Kita Sonnenschein`,"form.kita_antrag.title":"Aufnahmeantrag Kita ({kid})","form.kita_antrag.body":"Aufnahmeantrag mit Betreuungszeiten, Impfnachweis und Einkommensnachweis für den Elternbeitrag.","post.kita_ok.title":"Zusage Krippenplatz","post.kita_ok.from":"Kita Sonnenschein","post.kita_ok.body":"Ihr Kind ist aufgenommen. Eingewöhnung ab Montag. Elternbeitrag wird wöchentlich abgebucht.","post.kita_ok.stamp":"ZUSAGE","desk.tab.family":"Familie","fam.title":"Familienakte","fam.partner":"Beziehung","fam.kid":"Kind","fam.biz":"Selbstständigkeit","fam.wish":"Offene Bitte","fam.noWish":"keine","fam.phase.baby":"Baby","fam.phase.crawl":"Krabbelalter","fam.phase.toddler":"Kleinkind","fam.kita":"Kita","fam.kita.yes":"Platz","fam.kita.no":"kein Platz","fam.until":"bis {h}:00 Uhr","fam.sep":"getrennt","fam.level":"Stufe {lvl} · {eur} €/Woche","fam.text":"Gemeinsame Zeit wirkt verzögert. Wer {partner} entlastet, bringt das Familieneinkommen voran.","dlg.unable":"dazu bist du gerade nicht in der Lage"},cu={"dlg.kessler_first.start":"Sind Sie vom Vermieter? Dann können S' gleich wieder gehen. Die Tür klemmt eh.","dlg.kessler_first.start.0":"Ich bin {first}, vom Gericht bestellt. Ich bin da, damit Sie die Wohnung behalten.","dlg.kessler_first.start.1":"Vom Vermieter? Dann hätt ich einen Schlüssel und schlechtere Laune.","dlg.kessler_first.start.2":"Ich seh, Sie zittern. Wann war das letzte Bier? Ich urteil nicht.","dlg.kessler_first.start.3":"Riecht nach Brauerei hier. Party gehabt?","dlg.kessler_first.start.4":"Wenn Sie nicht mitarbeiten, sind Sie bald auf der Straße.","dlg.kessler_first.start.5":"Ich kenn wen mit billigem Schnaps. Unterschreiben S' hier, dann reden wir.","dlg.kessler_first.listen":"Die Wohnung … Drei Monate keine Miete. Das Jobcenter schickt nur Briefe, die ich nicht aufmach. Und der Toni will auch noch sein Geld.","dlg.kessler_first.listen.0":"Geben Sie mir die Briefe. Ich kümmere mich um Jobcenter und Mietschulden.","dlg.kessler_first.laugh":"(grinst schief) Na gut. Kommen S' rein. Aber nix anfassen.","dlg.kessler_first.open":"Seit zwei Tagen keins. Deshalb zitter ich ja. Ich will das nicht mehr, ehrlich.","dlg.kessler_first.open.0":"Dann fahr ich Sie diese Woche zur Suchtberatung. Und die Miete regeln wir.","dlg.kessler_first.angry":"Raus. Und nehmen S' Ihre Akten mit.","dlg.kessler_first.shady":"Sie sind ja ein ganz Netter. (unterschreibt alles, ohne zu lesen)","dlg.kessler_again.start":"Ah, Sie schon wieder. Gibt's was Neues vom Jobcenter?","dlg.kessler_again.start.0":"Der Antrag läuft. Halten Sie durch.","dlg.kessler_again.start.1":"Suchtberatung am Landratsamt? Ich fahr Sie hin.","dlg.kessler_again.start.2":"Ich bin ja der Betreuer. Entweder Beratung – oder Toni erfährt, wo Sie sich verstecken.","dlg.kessler_again.start.3":"Ich muss weiter.","dlg.kessler_again.pressed":"… Sie sind auch nicht besser als die anderen. Gut. Ich geh hin.","dlg.pfaffinger_visit.start":"Halt! Da liegt mein Zeug. Alles wichtig. Die Zeitungen von 1987 brauch ich noch.","dlg.pfaffinger_visit.start.0":"Ich nehme Ihnen nichts weg. Ich will nur, dass Sie sicher hier wohnen bleiben können.","dlg.pfaffinger_visit.start.1":"Das Sammeln gibt Ihnen Halt. Wir machen nur Wege frei, sonst nichts.","dlg.pfaffinger_visit.start.2":"1987? Da war ich noch ein Formular.","dlg.pfaffinger_visit.start.3":"Das ist doch alles Müll.","dlg.pfaffinger_visit.start.4":"Das Veterinäramt räumt hier sowieso bald.","dlg.pfaffinger_visit.calm":"Die Hennen müssen aber bleiben. Und der Kater. Der war schon vom Sepp – meinem Vetter, Gott hab ihn selig. Die Hildegard im Heim, die weiß das.","dlg.pfaffinger_visit.calm.0":"Die bleiben. Ich bestelle eine Entrümpelung nur für Flur und Küche.","dlg.pfaffinger_visit.angry":"Schleich di!","dlg.huber_talk.start":"Na, Betreuer/in? Auch mal ein Feierabendbier? Oder was Grünes?","dlg.huber_talk.start.0":"Nur ein Bier. Was machst du eigentlich beruflich, Toni?","dlg.huber_talk.start.1":"Ich bin der Betreuer von Kessler. Du kassierst bar von ihm. Das interessiert die Polizei.","dlg.huber_talk.start.2":"(Gehen)","dlg.huber_talk.job":"Ich schraub beim Bernd am Autohof. Moosreiner Automobile. Der zahlt bar, fragt nix. Guter Mann.","dlg.huber_talk.pressed":"Du hast Nerven. Pass auf, wo du parkst.","dlg.zankl_control.start":"Zankl, Rechtspflegerin. Gegen Sie liegt eine Beschwerde vor. Ich prüfe Ihre Amtsführung. Bitte erklären Sie sich.","dlg.zankl_control.start.0":"Hier sind Kontoauszüge, Widerruf und Vermögensverzeichnis. Alles dokumentiert.","dlg.zankl_control.start.1":"Ich lege Rechnung, vollständig und mit Belegen. Hier, nach Datum sortiert.","dlg.zankl_control.start.2":"Beschwerden sind das Trinkgeld meines Berufs.","dlg.zankl_control.start.3":"Welche Beschwerde? Ach, der Bernd. Der lügt doch eh.","dlg.zankl_control.start.4":"Ich hab Besseres zu tun, als mich hier zu rechtfertigen.","dlg.zankl_control.start.5":"Die Abhebungen waren alle mit dem Gericht abgesprochen.","dlg.zankl_control.start.6":"Der Bernd lässt bei sich schwarz schrauben – vom Toni Huber. Fragen Sie mal, warum er sich beschwert.","dlg.zankl_control.start.7":"(Umschlag über den Tisch schieben) Vielleicht klärt das die Sache.","dlg.zankl_control.pass":"Gut. Ich vermerke: keine Beanstandung. Machen Sie so weiter.","dlg.zankl_control.warn":"Ich vermerke eine Beanstandung. Die nächste Prüfung kommt unangekündigt.","dlg.zankl_control.leverage":"Interessant. Ich gebe das ans Zollamt weiter. Ihre Beschwerde ruht – aber ich merke mir, wie Sie arbeiten.","dlg.zankl_control.bribe":"… Das habe ich jetzt nicht gesehen. Oder doch. Wir werden sehen.","dlg.zankl_idle.start":"Keine offene Prüfung. Noch nicht.","dlg.zankl_idle.start.0":"Dann einen schönen Tag noch.","dlg.zankl_idle.start.1":"(leise) Was kostet es, wenn ein paar Akten verschwinden?","dlg.zankl_idle.start.2":"(Gehen)","dlg.zankl_idle.shady":"Wie bitte? Ich glaube, ich rufe jetzt jemanden.","dlg.haberl_network.start":"Ah, {last}! Man hört Gutes über Sie. Ich hätte da was. Übrigens – die Frau Obermaier im Heim ist meine Schwägerin, die lobt Sie auch.","dlg.haberl_network.start.0":"Eine Fortbildung zum Betreuungsrecht? Gerne.","dlg.haberl_network.start.1":"Würden Sie mich beim Gericht weiterempfehlen?","dlg.haberl_network.start.2":"Danke, ein andermal.","case.kessler.client":"Thomas Kessler","case.kessler.type":"Alkoholabhängigkeit, drohende Wohnungslosigkeit","case.kessler.place":"Wohnblock (Stadt), Erdgeschoss","case.kessler.summary":"46, früher Fliesenleger. Drei Monatsmieten Rückstand, Räumungsklage in Vorbereitung (ca. 10 Tage). Briefe vom Jobcenter ungeöffnet.","task.kessler.meet":"Erstkontakt (Wohnblock, EG)","task.kessler.statement":"Kontoauszug prüfen (Schreibtisch, Akten)","task.kessler.kdu":"Mietschulden-Übernahme beim Jobcenter beantragen (Formular, Frist!)","task.kessler.therapy":"Suchtberatung vermitteln","doc.kessler.konto.title":"Kontoauszug November (Kessler)","doc.kessler.konto.hint":"Finanzblick: Wohin geht das Bargeld? Und ist die Inkassogebühr rechtens?","case.pfaffinger.client":"Josef Pfaffinger","case.pfaffinger.type":"Vermüllung (Messie-Syndrom), Tiere auf dem Hof","case.pfaffinger.place":"Pfaffinger-Hof (Dorf)","case.pfaffinger.summary":"71, Witwer. Das Veterinäramt droht mit Räumung, die Nachbarn beschweren sich. Er lässt niemanden ins Haus.","task.pfaffinger.visit":"Hausbesuch auf dem Hof","task.pfaffinger.statement":"Kontoauszug prüfen (Abofallen?)","task.pfaffinger.clean":"Entrümpelung beauftragen (Formular)","doc.pfaffinger.konto.title":"Kontoauszug November (Pfaffinger)","doc.pfaffinger.konto.hint":"Finanzblick: Wiederkehrende kleine Beträge sind oft Abofallen.","mail.court_assign_kessler.from":"Amtsgericht – Betreuungsgericht","mail.court_assign_kessler.subj":"Beschluss: Betreuung Thomas Kessler","mail.court_assign_kessler.body":`Sie werden zum Betreuer bestellt für Thomas Kessler (46). Aufgabenkreise: Vermögenssorge, Wohnungsangelegenheiten, Behörden, Gesundheitssorge.
Eilt: Räumungsklage droht.
Grollhuber, Richter am Amtsgericht`,"mail.court_assign_pfaffinger.from":"Amtsgericht – Betreuungsgericht","mail.court_assign_pfaffinger.subj":"Beschluss: Betreuung Josef Pfaffinger","mail.court_assign_pfaffinger.body":`Sie werden zum Betreuer bestellt für Josef Pfaffinger (71). Aufgabenkreise: Gesundheitssorge, Aufenthalt, Behörden.
Grollhuber`,"mail.case_request.from":"Amtsgericht – Betreuungsgericht","mail.case_request.subj":"Anfrage: Übernahme einer Betreuung ({client})","mail.case_request.body":`Wir fragen an, ob Sie die Betreuung übernehmen können:
{client} – {type}
Pauschale ca. {fee} € pro Woche.
Bitte kurze Rückmeldung.`,"mail.case_request.act.accept":"Übernehmen","mail.case_request.act.decline":"Ablehnen (kostet etwas Ruf)","mail.case_request_full.from":"Amtsgericht – Betreuungsgericht","mail.case_request_full.subj":"Betreuung {client} anderweitig vergeben","mail.case_request_full.body":"Wir hätten Ihnen die Betreuung {client} angeboten, Ihre Kapazität ist aber ausgeschöpft. Mit Büro und Mitarbeitern können Sie mehr Fälle führen.","mail.role_request.from":"Amtsgericht – Betreuungsgericht","mail.role_request.subj":"Anfrage: {role}","mail.role_request.body":"Für ein laufendes Verfahren brauchen wir kurzfristig: {role}. Vergütung pauschal {fee} €. Aufwand: ein Formular mit Stellungnahme (Frist 5 Tage).","mail.role_request.act.accept":"Übernehmen","mail.role_request.act.decline":"Ablehnen","role.verhinderung":"Verhinderungsbetreuer/in","role.vertretung":"Urlaubsvertretung für Kollegin Brunner","role.ergaenzung":"Ergänzungsbetreuer/in (Interessenkonflikt)","role.sterilisation":"Sterilisationsbetreuer/in (§ 1830 BGB)","form.role_verhinderung.title":"Stellungnahme als Verhinderungsbetreuer/in","form.role_verhinderung.body":"Kurzer Bericht zu einer Entscheidung, die der Hauptbetreuer nicht treffen kann.","form.role_vertretung.title":"Vertretungsbericht (Kollegin Brunner)","form.role_vertretung.body":"Eine Woche Post, Anrufe und Fristen der Kollegin – zusammengefasst.","form.role_ergaenzung.title":"Stellungnahme als Ergänzungsbetreuer/in","form.role_ergaenzung.body":"Prüfung eines Grundstücksverkaufs an den Sohn des Betreuten (Interessenkonflikt).","form.role_sterilisation.title":"Stellungnahme Sterilisation (§ 1830 BGB)","form.role_sterilisation.body":"Sorgfältige Prüfung von Wille, Einwilligungsfähigkeit und Alternativen. Ohne gerichtliche Genehmigung geht nichts.","form.kdu_antrag.title":"Antrag Übernahme Mietschulden ({client})","form.kdu_antrag.body":"Antrag beim Jobcenter auf Übernahme der Mietrückstände als Darlehen, damit die Wohnung erhalten bleibt.","form.entruempelung.title":"Auftrag Entrümpelung ({client})","form.entruempelung.body":"Entrümpelung Flur und Küche, Tiere bleiben. Kostenübernahme aus dem Vermögen.","form.jahresbericht.title":"Jahresbericht an das Gericht ({client})","form.jahresbericht.body":"Bericht über persönliche Verhältnisse, Kontakte und Vermögen. Im Spiel alle 28 Tage fällig.","post.kdu_ok.title":"Bescheid: Mietschulden werden übernommen","post.kdu_ok.from":"Jobcenter Landkreis","post.kdu_ok.body":"Die Mietrückstände von Herrn Kessler werden als Darlehen übernommen. Die Räumungsklage ist vom Tisch.","post.kdu_ok.stamp":"BEWILLIGT","post.kessler_eviction.title":"Räumung vollzogen","post.kessler_eviction.from":"Gerichtsvollzieher Brandstetter","post.kessler_eviction.body":"Die Wohnung von Thomas Kessler wurde geräumt. Er ist in der Obdachlosenunterkunft. Die Betreuung geht an einen Kollegen.","post.kessler_eviction.stamp":"GERÄUMT","post.court_hearing.title":"Ladung: Prüfung der Amtsführung","post.court_hearing.from":"Amtsgericht, Rechtspflegerin Zankl","post.court_hearing.body":"Es liegt eine Beschwerde gegen Ihre Amtsführung vor. Bitte melden Sie sich mit Ihren Unterlagen bei mir (Gericht, 2. OG, Rechtspfleger).","post.court_hearing.stamp":"LADUNG","npc.kessler":"Thomas Kessler","npc.kessler.role":"Klient, 46","npc.pfaffinger":"Josef Pfaffinger","npc.pfaffinger.role":"Klient, 71, Landwirt i. R.","npc.zankl":"Veronika Zankl","npc.zankl.role":"Rechtspflegerin, Betreuungsgericht","npc.huber":"Toni Huber","npc.huber.role":"Stammgast in der Bar, „Kfz-Mechaniker“","idle.pfaffinger":"Wieder da? D' Hennen legen grad. Störn S' fei ned.","note.huberPaid":"Toni zahlt 120 € an Kessler zurück.","note.huberReport":"Toni zeigt dich an: Nötigung. Das Landratsamt hört davon.","end.prison":"Festnahme: Bestechung / Untreue / Nötigung","end.ban":"Entlassung durch das Gericht (Ruf beim Gericht am Boden)","end.klapse":"Einweisung in die Psychiatrie","over.title.prison":"Untersuchungshaft","over.stamp.prison":"VERHAFTET","over.text.prison":"Die Handschellen klicken vor dem Amtsgericht. Deine Fälle übernimmt jetzt jemand anderes – und deine Akte liegt beim Staatsanwalt.","over.title.ban":"Berufsverbot","over.stamp.ban":"ENTLASSEN","over.text.ban":"Das Gericht entzieht dir alle Betreuungen. Ohne Gericht kein Beruf.","over.title.klapse":"Geschlossene Station","over.stamp.klapse":"EINGEWIESEN","over.text.klapse":"Die Stimmen wurden zu laut. Jetzt bist du selbst eine Akte – mit einem Betreuer.","rel.nephew":"Neffe von","rel.aunt":"Tante von","rel.creditor":"Gläubiger von","rel.debtor":"schuldet Geld","rel.employee":"arbeitet schwarz für","rel.employer":"lässt schwarz arbeiten:","rel.cousin":"Vetter des verstorbenen Mannes von","rel.sisterInLaw":"Schwägerin von","rel.client":"betreut von dir:","net.title":"Verbindungen im Landkreis","net.card":"Beziehungsnetz","net.text":"Was du in Gesprächen erfährst, landet hier. Unbekannte Verbindungen stehen als „?“. Bekannte Verbindungen öffnen neue (auch zwielichtige) Antworten – Druck mit Wissen kostet Ruf und erhöht das Risiko.","net.unknown":"? ─── ?","net.count":"{k} von {n} Verbindungen bekannt","toast.learned":"Neue Verbindung: {a} ↔ {b}","desk.tab.net":"Netz","doc.kessler.konto.0":"Jobcenter, Bürgergeld + KdU","doc.kessler.konto.1":"Bargeld an „T. Huber“ (Schulden?)","doc.kessler.konto.2":"Stromabschlag Stadtwerke","doc.kessler.konto.3":"Inkasso Rapid GmbH, Gebühr","doc.kessler.konto.4":"Handyvertrag","doc.kessler.konto.5":"Sportwetten „TipTop“","doc.kessler.konto.6":"Discounter","doc.kessler.konto.7":"Bargeld an „T. Huber“ (Schulden?)","doc.kessler.konto.8":"Gutschrift Pfand","doc.pfaffinger.konto.0":"Rente DRV","doc.pfaffinger.konto.1":"Abo „Gold-Sammelmünzen“","doc.pfaffinger.konto.2":"Lebensmittel","doc.pfaffinger.konto.3":"Abo „Gold-Sammelmünzen“","doc.pfaffinger.konto.4":"Futter + Tierarzt","doc.pfaffinger.konto.5":"Abo „Senioren-Zeitschriftenpaket“","doc.pfaffinger.konto.6":"Stadtwerke"},du={"dlg.doctor_talk.start":"Dr. Steiner, Heimärztin. Sie sehen müde aus. Setzen Sie sich. Was führt Sie zu mir?","dlg.doctor_talk.start.0":"Ich schlafe kaum noch. Und manchmal … höre ich Dinge.","dlg.doctor_talk.start.1":"Nur was zum Schlafen, bitte. Ist nichts Ernstes.","dlg.doctor_talk.start.2":"Mir geht's gut. Ich wollte nur Hallo sagen.","dlg.doctor_talk.meds":"Das klingt nach einer beginnenden Psychose. Ich verschreibe Ihnen ein Neuroleptikum für zwei Wochen. Es hilft – aber Sie werden sich gedämpft fühlen. Gespräche fallen schwerer.","dlg.doctor_talk.pills":"Hm. Zwei Tabletten, nicht mehr. Und kommen Sie wieder, wenn es schlimmer wird.","dlg.dealer_talk.start":"Spät unterwegs, Akten-Mensch. Was brauchst du?","dlg.dealer_talk.start.0":"Was zum Wachbleiben. (60 €)","dlg.dealer_talk.start.1":"Ich brauch was zum Schutz. Du weißt schon. (400 €)","dlg.dealer_talk.start.2":"Bist du von der Polizei?","dlg.dealer_talk.start.3":"(Gehen)","dlg.dealer_talk.pills":"Kleine Weiße. Eine reicht für die Nacht. Zwei für die Woche. Drei für den Notarzt.","dlg.dealer_talk.gun":"Nicht registriert. Wenn's knallt, hast du die nie gesehen. Und mich auch nicht.","dlg.dealer_talk.cop":"Ja klar. Mit Aktentasche. Verschwind.","dlg.gold_talk.start":"Goldankauf Wimmer, Barauszahlung, keine Fragen. Zeigen S' her.","dlg.gold_talk.start.0":"(Die Kette auf den Tresen legen) Was zahlen Sie?","dlg.gold_talk.start.1":"Nur schauen. Was kostet so ein Ring?","dlg.gold_talk.start.2":"(Gehen)","dlg.gold_talk.deal":"Schönes Stück. Alt. Mit Gravur „S. & H. 1961“. Sechshundert, bar. Der Bernd Moosreiner bringt mir auch öfter so alte Sachen – ich schreib nix auf.","dlg.gold_talk.look":"Mehr, als Sie verdienen. Schönen Tag.","dlg.pdl_kickback.start":"Ah, Sie schon wieder. Wir hätten noch zwei freie Plätze auf der Zwei. Falls Sie Klienten haben …","dlg.pdl_kickback.start.0":"Ich denk dran, wenn jemand einen Platz braucht.","dlg.pdl_kickback.start.1":"Ich schick Ihnen Klienten. 80 € die Woche pro Belegung, bar.","dlg.pdl_kickback.start.2":"Ihre Schwägerin im Landratsamt müsste ja nichts davon erfahren, wie Sie Plätze vergeben …","dlg.pdl_kickback.start.3":"(Gehen)","dlg.pdl_kickback.kb":"… Wir verstehen uns. Sprechen Sie das nie wieder laut aus.","dlg.zankl_audit.start":"Revision Ihrer Rechnungslegung. Auf Klientenkonten fehlen Beträge, und es gibt Hinweise auf Zahlungen am Konto vorbei. Erklären Sie das.","dlg.zankl_audit.start.0":"Ich lege alle Belege offen. Prüfen Sie alles.","dlg.zankl_audit.start.1":"Das waren genehmigte Auslagen – Fahrtkosten, Porto, Kopien.","dlg.zankl_audit.start.2":"Wollen Sie mir was unterstellen?","dlg.zankl_audit.start.3":"(Umschlag) Für die Kaffeekasse der Abteilung.","dlg.zankl_audit.honest":"Ich schaue mir das an. Was fehlt, fehlt. Sie hören von uns.","dlg.zankl_audit.lie":"Hm. Ich prüfe das.","dlg.zankl_audit.end":"Das Gespräch ist beendet.","npc.steiner":"Dr. Petra Steiner","npc.steiner.role":"Heimärztin (Allgemeinmedizin, Psychiatrie)","npc.dealer":"„Der Lange“","npc.dealer.role":"Parkgarage, nachts","npc.wimmer":"Ferdl Wimmer","npc.wimmer.role":"Goldankauf hinterm Imbiss","bld.imbiss.int":"Imbiss","room.imbiss":"Imbiss / Goldankauf","voice.0":"„Die wissen es. Alle wissen es.“","voice.1":"„Schau nicht zur Kamera.“","voice.2":"„Die Akten flüstern deinen Namen.“","voice.3":"„Grollhuber hat dich markiert.“","voice.4":"„Das Handy hört mit.“","voice.5":"„Du bist auch nur ein Fall.“","toast.psychosis":"Etwas stimmt nicht mit dir. Die Welt verzieht sich.","toast.medsOn":"Neuroleptikum: ruhiger, aber gedämpft (Gesprächsführung −1)","toast.cured":"Die Stimmen sind leiser geworden.","toast.medsOff":"Medikament abgesetzt.","toast.policeCheck":"Polizeikontrolle! Die Waffe bleibt unentdeckt – knapp.","note.kickbackYes":"Ab jetzt 80 € pro Woche „Vermittlungsprämie“ – am Konto vorbei.","note.kickbackNo":"Frau Obermaier ist empört und erzählt es weiter.","note.auditPass":"Revision ohne Befund.","note.auditFound":"Revision: Fehlbeträge gefunden. Rückzahlung und Meldung an den Staatsanwalt.","note.lieOk":"Die Lüge hält. (Guter Ruf und Gesprächsführung machen sie glaubwürdig.)","note.lieFail":"Die Lüge fliegt auf. Das Entdeckungsrisiko steigt stark.","post.audit_notice.title":"Ankündigung: Revision der Rechnungslegung","post.audit_notice.from":"Amtsgericht, Rechtspflegerin Zankl","post.audit_notice.body":"Aufgrund von Unstimmigkeiten wird Ihre Rechnungslegung geprüft. Bitte erscheinen Sie bei mir (Gericht, 2. OG).","post.audit_notice.stamp":"REVISION","case.act.skim":"Geld vom Klientenkonto abzweigen (200 €)","case.act.skim.sub":"zwielichtig · Finanzen −20 · Entdeckungsrisiko","tx.kickback":"„Vermittlungsprämie“ Pflegeheim (bar)","item.gun":"Pistole (nicht registriert)","item.jewelry":"Goldkette mit Gravur","item.meds":"Neuroleptikum","sheet.psyche":"Psyche","sheet.heat":"Entdeckungsrisiko","rel.supplier":"beliefert","rel.buyer":"kauft Gold von","bld.imbiss":"Imbiss"},hu={"app.office":"Büro & Besitz","contact.assistant":"Assistenz (Frau Seidl)","m8.office.body":`Wohnen: {h}
Fälle: {n} von {cap}
Garagen: {g}`,"m8.office.rent":"Büro im Rathaus-Nebengebäude mieten","m8.office.rentSub":"120 €/Woche · Kapazität +{cap} Fälle","m8.staff.hire":"Assistenz einstellen (Frau Seidl)","m8.staff.hireSub":"260 €/Woche · Kapazität +{cap} · Entscheidungs-Fragebogen","m8.staff.fire":"Assistenz kündigen","m8.staff.fireSub":"spart 260 €/Woche","m8.move":"Umziehen: {h}","m8.moveSub":"Miete {rent}/Woche · Umzug kostet 2 Wochenmieten","m8.garage.buy":"Garage kaufen ({p})","m8.garage.sub":"Mieteinnahme {r}/Woche · du hast {n}","m8.goals":"Ziele (Sieg → Sandbox)","m8.goalsText":"Alle vier Ziele erreichen. Danach geht das Spiel als Sandbox weiter.","goal.cases":"Fälle erfolgreich abgeschlossen","goal.house":"Reihenhaus","goal.rep":"Ruf (Gericht, Behörde, Klienten)","goal.skills":"Skills gesamt","house.bruchbude":"Bruchbude (2 Zimmer)","house.wohnung":"3-Zimmer-Wohnung","house.reihenhaus":"Reihenhaus mit Garten","toast.office":"Büro gemietet: mehr Kapazität","toast.staff":"Frau Seidl fängt Montag an","toast.moved":"Umgezogen: {h}","tx.garageRent":"Garagenmiete ({n})","tx.garageBuy":"Kauf Garage","tx.move":"Umzug","tx.etf":"ETF-Sparplan","tx.crypto":"Krypto-Kauf","tx.sellInvest":"Verkauf Depot","m8.etf":"ETF Welt: {v}","m8.crypto":"Krypto: {v}","m8.investSub":"+{s} investieren (Wertentwicklung montags)","m8.volatile":"stark schwankend","m8.sell":"Depot komplett verkaufen","assist.card":"Fragebogen der Assistenz","assist.cardSub":"{n} Entscheidungen offen","assist.title":"Bitte entscheiden – Ihre Seidl","assist.az":"Zusammenfassung der Post und Mails","assist.text":"Ich habe die Mails gelesen. Ja / Nein / mein Vorschlag – oder die Sonderoption.","assist.none":"Nichts zu entscheiden. Ich kann aber Routineformulare erledigen.","assist.suggest":"Vorschlag","assist.yes":"Ja","assist.no":"Nein","assist.take":"Vorschlag annehmen","assist.special":"Sonderoption: Routineformulare von der Assistenz erledigen lassen","assist.specialSub":"Jahresberichte, Vermögensverzeichnisse · schnell, mit Fehlerrisiko","assist.done":"{n} Formular(e) erledigt","assist.hello":"Guten Morgen! Ich bin ab jetzt für Sie da. Offene Entscheidungen lege ich Ihnen am Schreibtisch als Fragebogen hin.","assist.week":"Wochenüberblick: {mails} ungelesene Mails, {dec} Entscheidungen offen, {forms} Formulare offen, {cases}/{cap} Fälle.","desk.tab.assist":"Assistenz","radio.st.heimat":"Bayern Heimatwelle","radio.st.rock":"Rock Antenne Land","radio.st.lokal":"Lokalradio Landkreis – Nachrichten","radio.heimat.0":"♪ Zwiefacher vom Trachtenverein Moosbrunn …","radio.heimat.1":"♪ „Mei Dirndl hod a Akten“ – Wunschkonzert für Oma Resi","radio.heimat.2":"♪ Blasmusik zum Feierabend","radio.heimat.3":"Werbung: Autohaus Moosreiner – „Bei uns zahlen S' bar!“","radio.rock.0":"♪ Gitarrensolo, viel zu laut","radio.rock.1":"♪ Hardrock-Klassiker der 80er","radio.rock.2":"Moderator: „Wer jetzt im Stau steht – Fenster runter!“","radio.rock.3":"♪ Power-Ballade","news.bernd":"Lokales: Gebrauchtwagenhändler zahlt seiner Tante im Pflegeheim Geld zurück – auf Druck ihres Betreuers.","news.berndExposed":"Lokales: Zoll prüft Schwarzarbeit auf einem Autohof im Landkreis.","news.kdu":"Lokales: Räumung im Wohnblock in letzter Minute abgewendet – Jobcenter übernimmt Mietschulden.","news.eviction":"Lokales: Mann aus Wohnblock geräumt – er lebt jetzt in der Notunterkunft.","news.hof":"Lokales: Messie-Hof wird teilweise entrümpelt – die Hühner dürfen bleiben.","news.kickback":"Gerücht: Zahlt ein Pflegeheim im Landkreis Prämien für Belegungen? Die Heimaufsicht schweigt.","news.heat":"Polizei ermittelt wegen Untreue im Betreuungswesen. Hinweise an jede Dienststelle.","news.jewelry":"Lokales: Seniorin vermisst Erbstück-Kette mit Gravur „S. & H. 1961“.","news.kita":"Lokales: Kita Sonnenschein nimmt neue Krippenkinder auf – Eltern helfen bei Engpässen.","news.g0":"Wetter: Nebel im Moos, später Sonne. Glatteis auf der Staatsstraße möglich.","news.g1":"Termine: Volksfest in Moosbrunn am Wochenende.","news.g2":"Verkehr: Baustelle an der Kreisstraße, Umleitung über das Dorf.","news.g3":"Landkreis: Neue Pflegereform – Betreuungsvereine warnen vor Personalmangel.","win.title":"Ziel erreicht!","win.text":"Bestes Haus, Fälle, Ruf und Skills – du hast es geschafft. Das Spiel läuft als Sandbox weiter.","win.sandbox":"★ Sandbox-Modus: Ziele erreicht."},uu={"lang.name":"English","title.name":"AKTE BETREUUNG","title.subtitle":`A legal guardian life simulator
Milestone 2 (3D) – character, values, time · placeholder art`,"title.stamp":"PROTOTYPE","title.fileno":"File XVII 0001/27 · Guardianship matter","title.new":"New Game","title.load":"Load","title.noSave":"Load (no save)","title.lang":"Language: {lang}","title.controls":"Arrows/WASD + Enter, mouse or controller","title.footer":"CryptomanX Games · All cases are fictional","pause.title":"PAUSED","pause.resume":"Resume","pause.save":"Save","pause.load":"Load","pause.toTitle":"Back to title","wd.mon":"Monday","wd.tue":"Tuesday","wd.wed":"Wednesday","wd.thu":"Thursday","wd.fri":"Friday","wd.sat":"Saturday","wd.sun":"Sunday","hud.day":"Day {n}","loc.kreisstadt":"County town","loc.landstrasse":"State road","loc.dorf":"Village","bld.gericht":"District Court","bld.amt":"District Office · Guardianship Authority","bld.rathaus":"Town Hall","bld.tabak":"Tobacco shop","bld.bar":"Inn “Zum Hirsch”","bld.parkgarage":"Parking garage","bld.wohnblock":"Apartment block (your flat)","bld.imbiss":"Snack bar","bld.supermarkt":"Supermarket","bld.kirche":"Church","bld.wohnhaus":"House","bld.tankstelle":"Gas station","bld.rathaus_dorf":"Village hall","bld.hof":"Farm","bld.bauernhaus":"Farmhouse","bld.pflegeheim":"Care home","bld.kapelle":"Chapel","floor.single":"Ground floor","floor.gericht.0":"GF – Entrance hall","floor.gericht.1":"1st floor – Courtroom","floor.gericht.2":"2nd floor – Guardianship court","floor.amt.0":"GF – Citizens' office","floor.amt.1":"1st floor – Guardianship authority","floor.garage.0":"Level 0","floor.garage.1":"Level 1 (roof)","floor.wohnblock.0":"GF – Hallway","floor.wohnblock.1":"3rd floor – Your flat","floor.heim.0":"GF – Reception & dining","floor.heim.1":"1st floor – Residents","room.pforte":"Gatehouse","room.wartebereich":"Waiting area","room.geschaeftsstelle":"Registry","room.rechtsantragstelle":"Legal applications","room.flur":"Hallway","room.sitzungssaal":"Courtroom","room.richter":"Judge","room.rechtspfleger":"Judicial officer","room.akten":"File room","room.buergerbuero":"Citizens' office","room.behoerde_leitung":"Head of office","room.behoerde_sachbearb":"Case workers","room.kopierraum":"Copy room","room.einwohnermeldeamt":"Registration office","room.trausaal":"Wedding hall","room.tabak":"Lottery & tobacco","room.tresen":"Bar counter","room.briefkaesten":"Mailboxes","room.hausflur":"Hallway","room.kueche":"Kitchen","room.schlafzimmer":"Bedroom","room.zimmer":"Resident rooms","room.aufenthalt":"Day room","room.buergermeister":"Mayor","room.stall":"Stable","room.parkdeck":"Parking deck","prompt.enter":"[E] Enter {name}","prompt.closed":"[E] {name} (closed)","prompt.car_enter":"[E/F] Get in the car","prompt.car_exit":"[E/F] Get out","prompt.exit":"[E] Leave building","prompt.elevator":"[E] Call elevator","prompt.ramp_up":"[E] Ramp up","prompt.ramp_down":"[E] Ramp down","prompt.desk":"[E] Sit down at the desk","toast.closed":"{name}: still closed (coming later).","toast.saved":"Game saved.","toast.loaded":"Save loaded.","toast.elevator":"Ding! {name}","toast.blocked":"No room to get out here.","menu.elevator":"Elevator – choose floor","menu.cancel":"Cancel","menu.current":"(here)","hint.foot":"WASD/arrows/stick: walk · Shift/A: run · E/F/X/Y: interact · C: personnel file · H: phone · Esc/P/Start: pause","hint.car":"W/S/RT/LT: gas/brake/reverse · A/D/stick: steer · Space/B: handbrake · E/F: get out · Esc/P: pause","hint.interior":"WASD/arrows/stick: walk · E/X/Y: door/elevator/action · C: personnel file · H: phone · Esc/P/Start: pause","hint.menu":"↑/↓ or 1–9: select · Enter/A: confirm · Esc/B: cancel","desk.title":"Desk","desk.stub":`Case files, mail and deadlines will be here.
(Coming in milestone 3.)`,"desk.close":"[E/Esc] Back","phone.title":"Phone","phone.mail":"Inbox: 0 new mails","phone.stub":"Mails, calls, calendar and bank app arrive in milestone 3.","phone.close":"[H] Put phone away","hud.money":"Account: {n} €","pause.render":"Display: {v}","pause.shadows":"Shadows: {v}","render.pixel":"Pixel look (360p)","render.medium":"Medium (540p)","render.sharp":"Sharp (full resolution)","shadows.off":"Off (fastest)","shadows.low":"Low","shadows.medium":"Medium","shadows.high":"High","create.title":"PERSONNEL FORM","create.az":"Application for admission as professional guardian · File XVII 0001/27 · Annex 1","create.tab1":"Person","create.tab2":"Traits","create.tab3":"Expertise","create.personInfo":`Freshly graduated social worker, father of a baby, run-down flat in the tower block.
Choose name and look (◀ ▶ to change).`,"create.perkInfo":`Pick exactly {n} traits ({k} of {n} chosen). Each brings a bonus AND a drawback.
Traits can only be chosen now – they can't be changed later.`,"create.skillInfo":`Spend your starting points on the skill areas ({n} points left, max. 3 per area).
Skills grow later by using them – independent of your traits.`,"create.name":"Name","create.look.skin":"Skin","create.look.hair":"Hair colour","create.look.hairStyle":"Hairstyle","create.look.coat":"Jacket","create.look.pants":"Trousers","look.style.short":"short","look.style.long":"long","look.style.bald":"bald","look.style.bun":"bun","create.picked":"CHOSEN","create.fromPerk":"from trait","create.back":"◂ Back","create.next":"Next ▸","create.done":"Sign & start","create.stamp":"APPROVED","create.keys":"↑/↓ row · ◀/▶ change · Enter select · Esc back · mouse works too","perk.charmant.name":"Charming","perk.charmant.bonus":"Conversation +1, reputation with clients and relatives +5","perk.charmant.malus":"Generous: food and drinks cost 30% more (you like to buy a round)","perk.fruehaufsteher.name":"Early bird","perk.fruehaufsteher.bonus":"Sleep restores 30% more energy","perk.fruehaufsteher.malus":"After 8 pm energy drops 70% faster","perk.dickesFell.name":"Thick skin","perk.dickesFell.bonus":"Strain rises 40% slower","perk.dickesFell.malus":"Seems cold: conversation −1, reputation with clients −5","perk.sparfuchs.name":"Penny-pincher","perk.sparfuchs.bonus":"Everything costs 20% less","perk.sparfuchs.malus":"No connoisseur: food, drinks and vices lift mood only half as much","perk.aktenfresser.name":"File devourer","perk.aktenfresser.bonus":"Law & administration +1, learns it 50% faster","perk.aktenfresser.malus":"Couch potato: running costs double energy, mood drops outdoors","perk.strassenkind.name":"Street kid","perk.strassenkind.bonus":"Underworld +2 (knows the right people)","perk.strassenkind.malus":"Reputation with the court −10 and the authority −5","perk.feinesGehoer.name":"Fine ear","perk.feinesGehoer.bonus":"Mood drops 30% slower, conversation learns 25% faster","perk.feinesGehoer.malus":"Can't stand Schlager: mood drops in the inn","perk.kaffeejunkie.name":"Coffee junkie","perk.kaffeejunkie.bonus":"Coffee gives double energy","perk.kaffeejunkie.malus":"Hunger comes 20% faster, every coffee +2 strain","perk.stammtisch.name":"Regulars' table","perk.stammtisch.bonus":"+50% mood in the inn, networking learns 25% faster, relatives +5","perk.stammtisch.malus":"Can't stand chart radio: mood drops in the tobacco shop and the office","music.schlager":"Schlager","music.charts":"chart radio","music.volksmusik":"folk music","skill.talk":"Conversation","skill.clinical":"Clinical knowledge","skill.law":"Law & administration","skill.finance":"Finance","skill.network":"Network & authorities","skill.underworld":"Underworld","val.money":"Money","val.energy":"Energy","val.mood":"Mood","val.satiety":"Fullness","val.strain":"Strain","val.partner":"Partner","val.kids":"Child","rep.court":"Court","rep.authority":"Guardianship auth.","rep.offices":"Offices","rep.colleagues":"Colleagues","rep.clients":"Clients","rep.relatives":"Relatives","unit.min":"{n} min","unit.h":"{n} h","spot.bed":"Bed","spot.kitchen":"Kitchen","spot.family":"Living room (family)","spot.desk":"Desk","spot.bar":"Bar counter","spot.coffee":"Office kitchenette","spot.tabak":"Shop counter","spot.court_office":"Guardianship court registry","spot.court_board":"Porter & notice board","spot.heim_dining":"Dining hall","prompt.spot":"[E] {name}","action.sleep":"Sleep (until 7 am, max. 10 h)","action.nap":"Nap","action.cook":"Cook something","action.snack":"Quick sandwich","action.family":"Time with partner and baby","action.study_law":"Cram guardianship law","action.study_clinical":"Read psychiatry textbook","action.finance_news":"Check stocks and account","action.desk_view":"Desk close-up","action.desk_view.hint":"Files, mail, deadlines (placeholder, coming in milestone 3)","action.roast":"Eat roast pork","action.beer":"Have a beer","action.stammtisch":"Join the regulars' table","action.coffee":"Vending machine coffee","action.smalltalk":"Small talk with the clerks","action.cigarettes":"Buy cigarettes and smoke one","action.lotto":"Play the lottery","action.newspaper":"Buy and read the paper","action.introduce_court":"Introduce yourself at the registry","action.court_notice":"Read the court notices","action.heim_lunch":"Join lunch","block.closed":"closed","block.today":"done today","block.money":"not enough money","block.energy":"too exhausted","block.mood":"too worn out","note.title":"File note","note.lottoWin":"LOTTERY WIN! +250 €","note.lottoLose":"No luck this time.","note.collapse":"Collapsed","toast.skillUp":"{skill} rises to level {lvl}","toast.welcome":"Welcome, {name}. Monday, 7 am – zero clients, 412 € in the account.","toast.collapse":"COLLAPSED – you sleep 3 hours right where you are","warn.tired":"EXHAUSTED – sleep or coffee","warn.hungry":"HUNGRY – eat something","warn.mood":"AT THE END – mood rock bottom","pause.sheet":"Personnel file (C)","sheet.title":"PERSONNEL FILE","sheet.az":"File XVII 0001/27 · professional guardian","sheet.values":"Values","sheet.rep":"Reputation","sheet.skills":"Expertise (skills)","sheet.perks":"Traits","sheet.level":"level {n}","sheet.strainHidden":"(visible from clinical knowledge 3)","sheet.dislikes":"Unbearable music","sheet.close":"[C/Tab/Esc] close · time stands still while the file is open","tag.version":"M2 (3D)"},fu={"title.subtitle":`A legal guardian life simulator
Prototype (3D) – placeholder art`,"create.personInfo":`Freshly graduated social worker, {parent} of a baby, living with your {partner} in a run-down flat in the tower block.
Choose name and look (◀ ▶ to change).`,"create.gender":"I am","create.gender.m":"Father (he)","create.gender.f":"Mother (she)","create.partnerGender":"With","create.partnerGender.f":"Partner (Sandra)","create.partnerGender.m":"Partner (Markus)","word.parent.m":"father","word.parent.f":"mother","word.partner.f":"partner","word.partner.m":"partner","word.partnerName.f":"Sandra","word.partnerName.m":"Markus","val.partner.f":"Partner","val.partner.m":"Partner","action.family.f":"Time with Sandra and the baby","action.family.m":"Time with Markus and the baby","block.notNow":"not possible right now","toast.mail":"✉ New mail: {t}","toast.msg":"☰ Message from {t}","toast.post":"Mail on your desk: {t}","toast.form":"New form: {t}","toast.unpaid":"DIRECT DEBIT BOUNCED – open items!","toast.pfaendung":"GARNISHMENT – the bailiff is on it","hud.debts":"{n} open items","phone.home":"Home","phone.keys":"↑↓←→ select · Enter open · Esc back · H away","phone.from":"From","phone.noMail":"No mails.","phone.noMsg":"No messages.","phone.noCal":"No appointments.","app.mail":"Mail","app.msgs":"Chat","app.calls":"Phone","app.cal":"Calendar","app.bank":"Bank","contact.agency":"Employment agency (Mr Kloiber)","contact.agency.info":"Start-up advice. Mon–Fri 8 am–4 pm.","contact.landlord":"Landlord (Gschwendtner property mgmt)","contact.landlord.info":"Property management. Daily 9 am–7 pm, allegedly.","contact.bank":"Savings bank (Ms Brandl)","contact.bank.info":"Customer advice. Mon–Fri 8 am–6 pm.","contact.partner.info":"Always reachable. Almost.","contact.bankapp":"Bank","call.reachable":"reachable","call.unreachable":"not reachable right now","call.used":"already done","call.talk":"Call (conversation)","call.talkSub":"conversation with answer options","call.partner.chat":"Quick call","call.partner.chat.res":'"All good with you? The little one finally sleeps."',"call.agency.askGrant":"Ask about the start-up grant","call.agency.askGrant.res":`Hold music, then: "It's being processed." At least they know you now.`,"call.landlord.defer":"Ask for a rent extension","call.landlord.defer.res":'"Alright, one week. But then!" – the dunning level is reset.',"call.landlord.mold":"Report the mould in the bathroom","call.landlord.mold.res":'"Just air the place more." Still feels good to have said it.',"call.bank.advice":"Advice: budgeting for the self-employed","call.bank.advice.res":"Ms Brandl explains reserves, overdrafts and taxes. You understand more now.","cal.settle":"Fixed costs debited (approx. {v})","cal.form":"Deadline: {form}","bank.balance":"Balance: {v}","bank.open":"Open items: {v}","bank.pfaendung":"Account garnishment running (30% of every credit)","bank.schufa":"Negative credit record","bank.stage.0":"open – direct debit bounced","bank.stage.1":"1st reminder","bank.stage.2":"2nd reminder","bank.stage.3":"garnishment","bank.payAll":"Pay all open items","bank.weekly":"Weekly plan: income and fixed costs","bank.nextSettle":"Next settlement: {d}, 06:00","bank.tx":"Transactions","cost.rent":"Rent","cost.power":"Electricity","cost.mobile":"Phone contract","cost.internet":"Internet","cost.car":"Car (insurance, tax)","cost.fuel":"Fuel","cost.liability":"Liability insurance","cost.proLiability":"Professional liability","cost.kita":"Daycare fee","cost.office":"Office rent","cost.staff":"Assistant salary","tx.garnish":"Garnishment (bailiff)","tx.spent":"Expense","tx.received":"Credit","tx.grant":"Start-up grant","tx.debtPaid":"Back payment: {what}","msg.bank.settle":"Weekly statement wk {week}: +{inc} € / −{out} €. Balance {bal} €.","msg.bank.settleUnpaid":"Weekly statement wk {week}: debits of {unpaid} € bounced! Balance {bal} €.","msg.partner.start":"Good luck on your first day! And remember: rent goes out on Monday. ❤","mail.agency_grant.from":"Employment agency, self-employment team","mail.agency_grant.subj":"Start-up grant – apply by Friday","mail.agency_grant.body":`Dear Sir or Madam,
for the start-up grant (150 € per week, 4 weeks) we need the enclosed application by Friday 6 pm.
The form is on your desk.

Kind regards
Kloiber`,"mail.agency_grant_ok.from":"Employment agency, self-employment team","mail.agency_grant_ok.subj":"Notice: start-up grant approved","mail.agency_grant_ok.body":`Your application has been approved. Paid every Monday for four weeks.
Please note that a grant is not a business model.`,"post.lease.title":"Tenancy agreement (copy)","post.lease.from":"Gschwendtner property management","post.lease.body":`Flat on the 3rd floor, 2 rooms, kitchen, bathroom (mould included).
Rent: {rent} € per week, debited Mondays 06:00.
Plus electricity, internet, phone, car and insurances – see bank app, weekly plan.

Bounced debit → reminder → 2nd reminder → garnishment.`,"post.mahnung1.title":"1st reminder: {what}","post.mahnung1.from":"Receivables management","post.mahnung1.body":`Your payment for {what} is missing. Open incl. reminder fee: {amount} €.
Please pay immediately (bank app or statement).`,"post.mahnung1.stamp":"REMINDER","post.mahnung2.title":"2nd reminder: {what}","post.mahnung2.from":"Huber & Sons debt collection","post.mahnung2.body":`Final demand! Open: {amount} €.
If you don't pay we will apply for garnishment and a credit record entry.`,"post.mahnung2.stamp":"FINAL DEMAND","post.pfaendung.title":"Garnishment order","post.pfaendung.from":"District court, bailiff Pröbstl","post.pfaendung.body":`Your account is being garnished. 30% of every credit goes to the creditors until everything is paid (open: {amount} €).
Plus a negative credit record. The authorities have been informed. Embarrassing for a guardian who is supposed to sort out other people's finances.`,"post.pfaendung.stamp":"GARNISHMENT","post.pfaendung_end.title":"Garnishment lifted","post.pfaendung_end.from":"District court","post.pfaendung_end.body":"All claims are settled. The garnishment is lifted. The credit record stays for a while.","post.form_returned.title":"Returned, form error: {form}","post.form_returned.from":"Case worker","post.form_returned.body":`Your form "{form}" is incomplete (signature in the wrong place, cross in the wrong box).
Please resubmit.`,"post.form_returned.stamp":"RETURNED","post.form_missed.title":"Deadline missed: {form}","post.form_missed.from":"Case worker","post.form_missed.body":'The deadline for "{form}" has expired. The case is closed.',"post.form_missed.stamp":"DEADLINE EXPIRED","form.gruendungszuschuss.title":"Start-up grant application","form.gruendungszuschuss.body":`Application for a start-up grant (fictionally simplified).
• Viability certificate: "Guardianships? Sounds safe."
• Business plan: 3 pages, 2 of them hope.

If approved: 150 € per week for four weeks.`,"form.status.open":"open","form.status.done":"submitted","form.status.missed":"deadline missed","form.careful":"Fill in carefully and stamp","form.fast":"Rush it through","form.noErr":"no risk of errors","form.errChance":"{p}% risk of a form error","form.ok":"Submitted. Stamp in place.","form.err":"Form error! The form comes back.","form.stampTitle":"Form: {t}","desk.tab.post":"Mail","desk.tab.forms":"Forms","desk.tab.konto":"Account","desk.empty.post":"No mail. Suspiciously quiet.","desk.empty.forms":"No open forms.","desk.empty.konto":"","desk.new":"NEW","desk.until":"Due: {d}","desk.returned":"RETURNED","desk.open":"OPEN","desk.formAz":"File no. {n}","desk.stampDone":"SUBMITTED","desk.stampMissed":"MISSED","desk.statement":"Bank statement","desk.statementAz":"County savings bank, current account","desk.stHead":"Date                  Amount      Reference","desk.keys":"←/→ tray · ↑/↓ sheet · Enter open/do · Esc back/stand up (time stops, only doing things costs time)","desk.stamps":"Stamps","desk.sticky":"DON'T FORGET:","action.desk_view":"Sit down at the desk (mail, forms, account)"},pu={"dlg.intro_authority.start":"Ah, the new one. {name}, right? Have a seat. The guardianship authority always welcomes fresh staff. The last two left after three months – one for a monastery, one for early retirement.","dlg.intro_authority.start.0":"I'd like to introduce myself as a professional guardian. Social work degree, motivated, resilient.","dlg.intro_authority.start.1":"A monastery sounds like regular working hours. Any vacancies?","dlg.intro_authority.start.2":"So what do you guys pay? I heard this job runs itself.","dlg.intro_authority.start.3":"I'm not here for coffee. I want cases. Today.","dlg.intro_authority.start.4":"I know the reform: the client's wishes first, support before representation.","dlg.intro_authority.start.5":"(Smile) Your plants are the only living things in this building.","dlg.intro_authority.q1bad":"I see. (She writes something down. It isn't your name.) Fine, one more question.","dlg.intro_authority.q1":"The test question I ask everyone: a client wants to leave all her savings to her budgie. What do you do?","dlg.intro_authority.q1.0":"I find out whether she really wants and understands it. Her will counts as long as she doesn't harm herself.","dlg.intro_authority.q1.1":"I ask the budgie about his intentions.","dlg.intro_authority.q1.2":"I just decide. That's what a guardian is for.","dlg.intro_authority.q1.3":"Making a will is strictly personal – I have no say. With dementia, an expert opinion can clarify her capacity if needed.","dlg.intro_authority.good":"I like that. I'll put you on the list. Go introduce yourself at the court too – Judge Grollhuber, 2nd floor. Nothing happens without him.","dlg.intro_authority.ok":"You'll need humour here. I'll put you on the list. Go see Judge Grollhuber, 2nd floor of the court.","dlg.intro_authority.bad":"We'll be in touch. Maybe. Go introduce yourself at the court anyway – Judge Grollhuber decides in the end.","dlg.intro_court.start":"(Without looking up) Who are you and why are you standing in my light?","dlg.intro_court.start.0":"{name}, new professional guardian. I wanted to introduce myself.","dlg.intro_court.start.1":"Your new favourite guardian. You just don't know it yet.","dlg.intro_court.start.2":"Someone who'll run your cases better than your current people.","dlg.intro_court.start.3":"Dr Haberl-Wendl from the authority sent me.","dlg.intro_court.w1":"They all say that. Most of them are wrong.","dlg.intro_court.q1":`Hm. I have 340 proceedings and a printer that has said "paper jam" since 2019. What can you do that others can't?`,"dlg.intro_court.q1.0":"Report on time. Asset inventory, annual report – all by the deadline.","dlg.intro_court.q1.1":"I read files before I call. And I follow the client's welfare and wishes, not convenience.","dlg.intro_court.q1.2":"I'm good with printers.","dlg.intro_court.q1.3":"I bring coffee that doesn't taste like files.","dlg.intro_court.good":"(He looks up for the first time.) Good. Deadlines are sacred to me. Miss them and you get no more cases from me. We'll see each other.","dlg.intro_court.ok":"Fine. I'll probably forget you by tomorrow. Prove me wrong.","dlg.moosreiner_visit.start":"Well, hello there! Are you from the post office? Sepp will be home soon, he's just at the pub. Would you like a coffee? I don't have any, but I like asking.","dlg.moosreiner_visit.start.0":"Hello, Mrs Moosreiner. I'm {name}, your new guardian. I'll take care of your affairs.","dlg.moosreiner_visit.start.1":"Sepp at the pub – sounds like a sociable man. Will you tell me about him?","dlg.moosreiner_visit.start.2":"From the post office? Almost. I bring letters too – mostly bad ones.","dlg.moosreiner_visit.start.3":"Mrs Moosreiner, Sepp has been dead since 1998.","dlg.moosreiner_visit.start.4":"We need to talk about your account. Now.","dlg.moosreiner_visit.conf":"A guardian? I don't need a guardian, I have Bernd. Bernd is such a good boy. He always fetches my money from the bank – for my grave, he says. It's going to be a lovely grave.","dlg.moosreiner_visit.conf.0":"How often does Bernd fetch money?","dlg.moosreiner_visit.conf.1":"Are you doing well here in the home?","dlg.moosreiner_visit.conf.2":"I'll come back soon, Mrs Moosreiner.","dlg.moosreiner_visit.sepp":"Sepp! Oh, he played the zither so beautifully. And he counted every penny. He'd never have let Bernd take so much from the account. For my grave, Bernd says. How many graves does a person need?","dlg.moosreiner_visit.sepp.0":"I'll keep an eye on that now. I promise.","dlg.moosreiner_visit.sepp.1":"Are you doing well here in the home?","dlg.moosreiner_visit.bernd":"Every month. Or every week? He has a piece of paper I signed. I sign everything Bernd gives me, he's family after all.","dlg.moosreiner_visit.bernd.0":"Thank you, Mrs Moosreiner. That helps me a lot.","dlg.moosreiner_visit.bernd.1":"Family is the thing you can't choose.","dlg.moosreiner_visit.heim":"The food is cold and Hansi doesn't sing any more. (She points at an empty birdcage.) He hasn't sung for years. Maybe he's offended.","dlg.moosreiner_visit.heim.0":"I'll talk to the nursing manager about the food.","dlg.moosreiner_visit.heim.1":"Maybe you could sing something to Hansi? Sometimes he just needs a start.","dlg.moosreiner_visit.heim.2":"Hansi is dead, Mrs Moosreiner.","dlg.moosreiner_visit.sad":"(She looks out of the window and says nothing more. A carer glares at you.)","dlg.moosreiner_visit.good":"You're a nice one. Come back, maybe Sepp will be here then.","dlg.moosreiner_visit.bad":"The visit is over. It didn't feel good.","dlg.moosreiner_visit.end":"Bye-bye! Say hello to Sepp for me.","dlg.moosreiner_again.start":"Oh, the gentleman from the post office! Got any letters for me?","dlg.moosreiner_again.start.0":"I just wanted to see how you're doing. (Sit together for a while.)","dlg.moosreiner_again.start.1":"(Pocket the jewellery box while she looks for the coffee)","dlg.moosreiner_again.bye":"That was lovely. Hansi almost sang.","dlg.pdl_moosreiner.start":"Obermaier, nursing manager. Make it quick, I'm three people short today and out of coffee. Who's it about?","dlg.pdl_moosreiner.start.0":"Mrs Moosreiner. I'm her new guardian.","dlg.pdl_moosreiner.start.1":"You. You look like you could use a guardian yourself.","dlg.pdl_moosreiner.n1":"Mrs Moosreiner. Lovely woman. Her nephew Bernd always comes at the start of the month, takes her bank card from the drawer and is back an hour later. I'm not saying anything, I'm just nursing.","dlg.pdl_moosreiner.n1.0":"Thanks. From now on the money goes through me only.","dlg.pdl_moosreiner.n1.1":"You're not saying anything – but you did write it down, didn't you?","dlg.pdl_moosreiner.n1.2":"And you just let that happen? That's aiding and abetting!","dlg.pdl_moosreiner.notes":"(She pulls a notebook from her smock.) Date, time, card out, card in. For a year. I knew someone would ask eventually.","dlg.pdl_moosreiner.angry":"Aiding? I have forty residents and eleven staff! Show me when I'm supposed to play detective. (Leaving:) And the home fees aren't paid either. Social welfare office!","dlg.pdl_moosreiner.n2":"Good. One more thing: the home fees haven't been paid in full for two months. If that goes on, she has to leave. Go to the social welfare office and apply for care assistance. Mr Pichlmaier, citizens' office, ground floor of the district office.","dlg.sozialamt_hzp.start":"Pichlmaier, social welfare. Did you take a number? (There are no numbers.) What can I do for you?","dlg.sozialamt_hzp.start.0":"Care assistance for Mrs Moosreiner, St. Afra care home. She can't pay her share any more.","dlg.sozialamt_hzp.start.1":"Hi, Mr Pichlmaier. People say you're the only one here who can do this kind of application in under four weeks.","dlg.sozialamt_hzp.start.2":"I need this today. Otherwise she gets thrown out of the home.","dlg.sozialamt_hzp.n1":"Care assistance, Book Twelve. I need the application, proof of income, three months of bank statements, a funeral plan if there is one and your appointment certificate. In triplicate. Kidding. Duplicate will do.","dlg.sozialamt_hzp.n1.0":"I'll bring everything. Thanks.","dlg.sozialamt_hzp.n1.1":"Duplicate? You're a revolutionary.","dlg.sozialamt_hzp.end":"Processing time … let's say … eventually. If it goes quickly.","dlg.bernd_call.start":"Moosreiner. Bernd. Tell me, did you revoke my power of attorney? I've been looking after my aunt for years! Who are you anyway?","dlg.bernd_call.start.0":"Your aunt's court-appointed guardian. You'll have to explain the withdrawals to me.","dlg.bernd_call.start.1":"Someone who will report you if you touch that account again.","dlg.bernd_call.start.2":"I have the statements. You're obliged to hand it back. Repay it, or I pass this on to the public prosecutor.","dlg.bernd_call.start.3":"The nursing manager noted every one of your withdrawals. Date, time. Shall we talk about repayment?","dlg.bernd_call.start.4":"Someone who knows that a PlayBox 5 is not a gravestone.","dlg.bernd_call.start.5":"Oh, for the grave. Well, that's fine then.","dlg.bernd_call.explain":"That … that was for my aunt! The console is … memory training! And the betting shop was an accident.","dlg.bernd_call.explain.0":"Then pay the 1,538.90 € back into her account and we'll forget about it.","dlg.bernd_call.explain.1":"Tell it to the judge.","dlg.bernd_call.haggle":"A thousand. That's all I've got. I have expenses too, you know.","dlg.bernd_call.haggle.0":"Agreed. A thousand, this week.","dlg.bernd_call.haggle.1":"All of it. Or I report you.","dlg.bernd_call.threat":"Are you threatening me? I'm calling the court right now, you rookie! I'm filing a complaint!","dlg.bernd_call.pay":"… Okay. Okay! I'll transfer it. But don't tell anyone in the family.","dlg.bernd_call.stupid":"See, you get it. We two are going to get along fine.","dlg.bernd_call.end":"(Hung up.)","dlg.idle.start":"","dtype.sensible":"sensible","dtype.witty":"witty","dtype.stupid":"stupid","dtype.aggressive":"aggressive","dtype.smart":"smart","dtype.special":"special","dtype.lie":"lie","dtype.shady":"shady","dtype.leave":"leave","dlg.keys":"↑/↓ or 1–9 select · Enter answer · The clock stops, the talk costs time at the end","dlg.continue":"Continue …","dlg.end":"(End conversation)","dlg.noteTitle":"Conversation: {who}","word.you":"You","word.call":"phone call","word.week":"week","prompt.talk":"[E] Talk to {name}","toast.newCase":"NEW CASE: {name}","npc.haberl":"Dr Ingrid Haberl-Wendl","npc.haberl.role":"Head of the guardianship authority","npc.grollhuber":"Judge Dr Alois Grollhuber","npc.grollhuber.role":"Guardianship judge, district court","npc.hildegard":"Hildegard Moosreiner","npc.hildegard.role":"Client, 84, St. Afra care home","npc.obermaier":"Kreszenz Obermaier","npc.obermaier.role":"Nursing manager, St. Afra","npc.pichlmaier":"Mr Pichlmaier","npc.pichlmaier.role":"Social welfare office, citizens' office","npc.bernd":"Bernd Moosreiner","npc.bernd.role":"Nephew, used-car dealer","idle.haberl":"You already introduced yourself. You're on the list. At the bottom, but on the list.","idle.grollhuber":"(He doesn't look up.) Deadlines, {last}. Deadlines.","idle.obermaier":"No time, the bell's ringing again. Room 104 sank his dentures in the flower pot.","idle.pichlmaier":"No application, no decision. No decision, no money. No money … no idea, not my department.","idle.hildegard":"Sepp will be here soon.","idle.x":"…","desk.tab.akten":"Files","desk.empty.akten":`No clients yet.
Introduce yourself at the guardianship authority (district office, 1st floor) and the guardianship court (court, 2nd floor).`,"desk.since":"since {d}","desk.todo":"TO DO","case.lbl.client":"Client:","case.lbl.type":"Situation:","case.lbl.place":"Residence:","case.lbl.circles":"Duties:","case.lbl.fee":"Fee:","case.lbl.tasks":"TO DO","case.years":"years","case.val.trust":"Trust","case.val.wellbeing":"Wellbeing","case.val.finances":"Finances","case.fileTitle":"Guardianship file: {name}","case.az":"Ref. {n} · district court","circle.finance":"Financial affairs","circle.health":"Health care","circle.residence":"Residence","circle.authorities":"Authorities/applications","circle.housing":"Housing","circle.detention":"Placement/detention","case.moosreiner.client":"Hildegard Moosreiner","case.moosreiner.type":"Dementia (moderate)","case.moosreiner.place":"St. Afra care home (village), 1st floor","case.moosreiner.summary":'Widow, 84, has lived in the home for three years. Her nephew Bernd holds a power of attorney for her account. The home fees are in arrears. Judge Grollhuber noted in the margin: "Take a closer look."',"task.moosreiner.visit":"Visit at the care home (village, 1st floor)","task.moosreiner.statement":"Check the bank statement (desk, files)","task.moosreiner.pdl":"Talk to the nursing manager (home, ground floor)","task.moosreiner.revoke":"Revoke the power of attorney (form)","task.moosreiner.bernd":"Sort things out with the nephew (he will call)","task.moosreiner.hzp":"Apply for care assistance at the social welfare office (district office, ground floor)","task.moosreiner.vv":"Asset inventory to the court (form, deadline!)","doc.moosreiner.konto.title":"October bank statement (Moosreiner)","doc.moosreiner.konto.0":"Pension","doc.moosreiner.konto.1":"St. Afra care home, own share","doc.moosreiner.konto.2":"Cash withdrawal ATM Moosbrunn-South","doc.moosreiner.konto.3":"TV licence","doc.moosreiner.konto.4":"Pharmacy on the market square","doc.moosreiner.konto.5":'Elektro Mayer: games console "PlayBox 5"',"doc.moosreiner.konto.6":"Hairdresser in the home","doc.moosreiner.konto.7":"Cash withdrawal ATM Moosbrunn-South","doc.moosreiner.konto.8":'Online bookmaker "TipTop"',"doc.moosreiner.konto.9":"Podiatry","doc.moosreiner.konto.10":"Credit from telecom","doc.moosreiner.konto.hint":"(Finance 3) Odd: cash withdrawals in Moosbrunn-South – Mrs Moosreiner never leaves the home.","doc.head":"Date    Amount       Description","doc.markHint":"Click/mark suspicious entries (Enter)","doc.finish":"Finish the check and file it","doc.marked":"{n} marked","doc.unchecked":"not checked yet","doc.checked.all":"Checked: all irregularities found.","doc.checked.some":"Checked: found some, not all.","doc.checked.none":"Checked: nothing unusual found (really?).","doc.result":"Hits {hit}/{total}, false alarms {wrong}","doc.stamp":"CHECKED","note.vvSloppy":"Asset inventory without a checked statement – the judicial officer will notice.","tx.caseFee":"Case fee {name}","close.done":"completed","close.change":"change of guardian","close.revoked":"withdrawn","form.vermoegensverzeichnis.title":"Asset inventory ({client})","form.vermoegensverzeichnis.body":`Asset inventory for the guardianship court: accounts, pension, home fees, valuables (a wedding ring, a canary cage).
Tip: check the bank statement first, otherwise it's full of nonsense.`,"form.kontovollmacht_widerruf.title":"Revocation of power of attorney (Moosreiner)","form.kontovollmacht_widerruf.body":`To the savings bank: the power of attorney for Mr Bernd Moosreiner is revoked with immediate effect. Only the guardian may make transactions.
The nephew won't find this funny.`,"form.hzp_antrag.title":"Application for care assistance (Moosreiner)","form.hzp_antrag.body":"Application for care assistance: income (pension), home fees, assets (almost none left, see nephew). Enclosures: everything, twice.","mail.court_assign_moosreiner.from":"District court – guardianship court","mail.court_assign_moosreiner.subj":"Order: appointment as professional guardian (ref. XVII 0412/27)","mail.court_assign_moosreiner.body":`You are appointed guardian for:
Hildegard Moosreiner, born 1942, St. Afra care home.
Duties: financial affairs, health care, residence.

Please submit an asset inventory within 10 days. The file is on your desk.

Handwritten: "The nephew has power of attorney. Take a closer look. – G."`,"contact.court":"District court","post.hzp_ok.title":"Notice: care assistance approved","post.hzp_ok.from":"District office, social welfare","post.hzp_ok.body":`Care assistance for Mrs Moosreiner is approved. Her place in the home is safe.
Signed Pichlmaier (after only eleven days, a record)`,"post.hzp_ok.stamp":"APPROVED","post.court_vv_missed.title":"Reminder: asset inventory missing","post.court_vv_missed.from":"District court, judicial officer Zankl","post.court_vv_missed.body":'The asset inventory is overdue. The judge is "not amused". Please submit it immediately.',"post.court_vv_missed.stamp":"OVERDUE","post.client_change.title":"Request for a new guardian: {name}","post.client_change.from":"District court","post.client_change.body":"{name} has asked the court for a different guardian. If trust doesn't improve within three days, the case is handed over.","post.client_change.stamp":"CHANGE?","post.case_closed_done.title":"Case closed: {name}","post.case_closed_done.from":"District court","post.case_closed_done.body":"The guardianship for {name} has ended ({reason}). Thank you for your work.","post.case_closed_lost.title":"Case withdrawn: {name}","post.case_closed_lost.from":"District court","post.case_closed_lost.body":"The guardianship for {name} is handed over ({reason}). The fee ends.","post.case_closed_lost.stamp":"WITHDRAWN","hint.interior":"WASD/arrows/stick: walk · E/X/Y: door/elevator/action/talk · C: personnel file · H: phone · Esc/P/Start: pause","doc.anomaly":"◄ DOES NOT FIT","dlg.moosreiner_again.start.2":"Not today, Mrs Moosreiner. See you soon."},mu={"dlg.partner_talk.start":"Hey, {first}. {kid} is finally asleep. How was your day?","dlg.partner_talk.start.0":"You first. How's your business going?","dlg.partner_talk.start.1":"Give me {kid}. You get two hours for your work.","dlg.partner_talk.start.2":"My day? Three forms, two reminders, one nephew with a gold chain.","dlg.partner_talk.start.3":"Let's plan the week. Who does what, when?","dlg.partner_talk.start.4":"Don't ask. I've got no patience left.","dlg.partner_talk.start.5":"I still have desk work to do.","dlg.partner_talk.listen":"Two clients, an enquiry from Moosbrunn. If only I had more time …","dlg.partner_talk.listen.0":"Then take it. We'll manage.","dlg.partner_talk.thanks":"Two hours of mash, nappies and building blocks. {kid} is happy, you are done.","dlg.partner_talk.laugh":"(laughs) A gold chain. Seriously? Tell me!","dlg.partner_talk.plan":"You actually have a plan. That's almost romantic.","dlg.partner_talk.hurt":"Fine. I'll talk to the wall then.","dlg.partner_cold.start":"Oh, you still live here?","dlg.partner_cold.start.0":"You're right. I haven't been around. I'm sorry.","dlg.partner_cold.start.1":"(Hand over the flowers)","dlg.partner_cold.start.2":"I'm working for us. For the family.","dlg.partner_cold.start.3":"Don't start again.","dlg.partner_cold.start.4":"(Walk into the bedroom in silence)","dlg.partner_cold.soft":"I just don't want to do everything alone. {kid} keeps asking for you.","dlg.partner_cold.flowers":"… They're beautiful. You idiot. Come here.","dlg.partner_cold.hurt":"Fine. Have it your way.","dlg.partner_addiction.start":"We need to talk. I've noticed: {vice}. I'm worried – and I'm scared for us.","dlg.partner_addiction.start.0":"You're right. I'll pull myself together. Promise.","dlg.partner_addiction.start.1":"I'll get help. Addiction counselling at the district office, next week.","dlg.partner_addiction.start.2":"Nonsense. You're imagining things.","dlg.partner_addiction.start.3":"So you're checking up on me now?","dlg.partner_addiction.promise":"I'll hold you to that.","dlg.partner_addiction.help":"Thank you. Really. That's the bravest thing you've said in ages.","dlg.partner_addiction.lie":"Hm. If you say so.","dlg.partner_addiction.fight":"{kid} heard that. Well done.","npc.partner.role.f":"Your partner, starting her own agency","npc.partner.role.m":"Your partner, starting his own workshop","vice.alcohol":"you drink almost every night","vice.weed":"you smoke weed all the time","vice.gaming":"you spend every free minute in front of a screen","vice.gambling":"money keeps disappearing – into the slot machine","wish.diapers.msg":"We're out of nappies!! Can you bring some by 6 pm? Supermarket. Please.","wish.diapers.ok":"Lifesaver. Thank you ❤","wish.diapers.fail":"No nappies. I've wrapped a towel round {kid}. Great.","wish.dinner.msg":"Dinner together tonight between 6 and 8? Just the three of us. Would be nice.","wish.dinner.ok":"That was lovely tonight. More of that.","wish.dinner.fail":"Dinner's cold. {kid} is already asleep.","wish.groceries.msg":"Fridge is empty. Can you do the shopping by 7 pm?","wish.groceries.ok":"Thanks for shopping!","wish.groceries.fail":"Pasta with ketchup again, then.","wish.babysit.msg":"I've got a client meeting today. Can you take {kid} for two hours before 8 pm?","wish.babysit.ok":"The meeting went great! Thanks for taking {kid}.","wish.babysit.fail":"Meeting cancelled. As usual.","wish.flowers.msg":"Do you even know what day it is today?","wish.flowers.ok":"You remembered. ❤","wish.flowers.fail":"Our anniversary. Thanks for nothing.","wish.medicine.msg":"{kid} has a fever. Please get fever syrup from the supermarket by 4 pm!","wish.medicine.ok":"Fever's going down. Thank you.","wish.medicine.fail":"I've taken {kid} to the emergency doctor alone. Thanks.","life.biz.up":"Level {lvl}! My business is starting to pay: about €{eur} a week now.","life.kid.crawl":"{kid} is crawling! Everywhere. And the Kita has written – check your mail.","life.kid.toddler":'{kid} said "Mama" today. Or "Dada". More like "Da-ma". Counts!',"life.kidsMiss":"{kid} asks for you every evening.","life.lastWarning":"I can't go on like this. If nothing changes, I'm taking {kid} to my parents.","life.separated":"I've left with {kid}. The key is on the table. Don't call.","toast.bizUp":"Partner's business level {lvl}: more family income","toast.wishOk":"Done – that's appreciated","toast.wishFail":"Missed it – that didn't go down well","toast.crave.alcohol":"A beer would be good right now …","toast.crave.weed":"You keep thinking about the next joint.","toast.crave.gaming":"Just one more round …","toast.crave.gambling":"The slot machine keeps blinking in your head.","toast.lateEffect":"Time together pays off later (tomorrow)","toast.slotWin":"You won! +€35","toast.caughtJoint":"Police check outside the bar: €100 fine","tx.biz":"Family income (partner's business, level {lvl})","crash.separated":"Family gone: separation","crash.pfaendung":"Wage garnishment and bad credit","crash.psychosis":"Psychosis","crash.addiction":"Addiction took over","over.title":"Life collapse","over.az":"File {name} · closed on day {d}","over.stamp":"CLOSED","over.text":"Too much came together. Whoever sorts out other people's lives needs one that holds.","over.sum":"Cases: {cases} · family errands: {ok} done, {fail} missed","over.hint":"Enter: back to the title (new game)","block.separated":"nobody's there any more","block.noJoint":"no joint","spot.market":"Shelf","spot.hall":"Shoe rack (running shoes)","spot.slot":"Slot machine","room.supermarkt":"Supermarket","action.babysit":"Take the kid (so your partner can work)","action.gaming":"Play video games","action.smoke_joint":"Smoke a joint (balcony)","action.buy_joint":"Buy a joint from Toni","action.slot":"Play the slot machine (€10)","action.jog":"Go for a run","action.buy_diapers":"Buy nappies","action.buy_groceries":"Weekly shopping","action.buy_flowers":"Buy flowers","action.buy_medicine":"Buy fever syrup","item.diapers":"Nappies","item.groceries":"Groceries","item.flowers":"Flowers","item.medicine":"Fever syrup","item.joint":"Joint","mail.kita_offer.from":"Kita Sonnenschein (parents' association)","mail.kita_offer.subj":"Kita place available for {kid}","mail.kita_offer.body":`Dear family,
a crèche place becomes available next month. Please hand in the application within a week (Desk > Forms).
Parent fee about €40 a week. Members of the parents' association help out when staff are short.
Kind regards, Kita Sonnenschein`,"form.kita_antrag.title":"Kita application ({kid})","form.kita_antrag.body":"Application with care hours, vaccination record and proof of income for the parent fee.","post.kita_ok.title":"Crèche place confirmed","post.kita_ok.from":"Kita Sonnenschein","post.kita_ok.body":"Your child has been accepted. Settling-in starts on Monday. The fee is debited weekly.","post.kita_ok.stamp":"ACCEPTED","desk.tab.family":"Family","fam.title":"Family file","fam.partner":"Relationship","fam.kid":"Child","fam.biz":"Business","fam.wish":"Open request","fam.noWish":"none","fam.phase.baby":"Baby","fam.phase.crawl":"Crawling","fam.phase.toddler":"Toddler","fam.kita":"Kita","fam.kita.yes":"has a place","fam.kita.no":"no place","fam.until":"until {h}:00","fam.sep":"separated","fam.level":"level {lvl} · €{eur}/week","fam.text":"Time together pays off later. Taking load off {partner} grows the family income.","dlg.unable":"you're in no state for that right now"},gu={"dlg.kessler_first.start":"Are you from the landlord? Then you can leave right away. The door's stuck anyway.","dlg.kessler_first.start.0":"I'm {first}, appointed by the court. I'm here so you keep the flat.","dlg.kessler_first.start.1":"From the landlord? Then I'd have a key and a worse mood.","dlg.kessler_first.start.2":"I can see you're shaking. When was your last beer? I'm not judging.","dlg.kessler_first.start.3":"Smells like a brewery in here. Had a party?","dlg.kessler_first.start.4":"If you don't cooperate, you'll be on the street soon.","dlg.kessler_first.start.5":"I know someone with cheap schnapps. Sign here, then we'll talk.","dlg.kessler_first.listen":"The flat … three months without rent. The job centre only sends letters I don't open. And Toni wants his money too.","dlg.kessler_first.listen.0":"Give me the letters. I'll deal with the job centre and the arrears.","dlg.kessler_first.laugh":"(crooked grin) All right. Come in. But don't touch anything.","dlg.kessler_first.open":"None for two days. That's why I'm shaking. I don't want this any more, honestly.","dlg.kessler_first.open.0":"Then I'll drive you to addiction counselling this week. And we'll sort the rent.","dlg.kessler_first.angry":"Out. And take your files with you.","dlg.kessler_first.shady":"Aren't you a nice one. (signs everything without reading)","dlg.kessler_again.start":"Ah, you again. Any news from the job centre?","dlg.kessler_again.start.0":"The application is under way. Hang in there.","dlg.kessler_again.start.1":"Addiction counselling at the district office? I'll drive you.","dlg.kessler_again.start.2":"I'm your guardian, remember. Either counselling – or Toni finds out where you hide.","dlg.kessler_again.start.3":"I have to go.","dlg.kessler_again.pressed":"… You're no better than the rest. Fine. I'll go.","dlg.pfaffinger_visit.start":"Stop! That's my stuff. All important. I still need the newspapers from 1987.","dlg.pfaffinger_visit.start.0":"I won't take anything away. I just want you to be able to stay here safely.","dlg.pfaffinger_visit.start.1":"Collecting gives you something to hold on to. We'll only clear paths, nothing else.","dlg.pfaffinger_visit.start.2":"1987? Back then I was still a form.","dlg.pfaffinger_visit.start.3":"This is all rubbish.","dlg.pfaffinger_visit.start.4":"The vets' office will clear this place soon anyway.","dlg.pfaffinger_visit.calm":"But the hens have to stay. And the tomcat. He was Sepp's – my cousin, God rest him. Hildegard in the care home knows.","dlg.pfaffinger_visit.calm.0":"They stay. I'll order a clear-out for the hall and kitchen only.","dlg.pfaffinger_visit.angry":"Clear off!","dlg.huber_talk.start":"Well, guardian? Fancy an after-work beer? Or something green?","dlg.huber_talk.start.0":"Just a beer. What do you actually do for a living, Toni?","dlg.huber_talk.start.1":"I'm Kessler's guardian. You collect cash from him. The police would be interested.","dlg.huber_talk.start.2":"(Leave)","dlg.huber_talk.job":"I fix cars at Bernd's lot. Moosreiner Automobile. Pays cash, asks nothing. Good man.","dlg.huber_talk.pressed":"You've got some nerve. Watch where you park.","dlg.zankl_control.start":"Zankl, judicial officer. There's a complaint against you. I'm reviewing your conduct. Please explain yourself.","dlg.zankl_control.start.0":"Here are the statements, the revocation and the asset inventory. All documented.","dlg.zankl_control.start.1":"I'm rendering full accounts with receipts. Here, sorted by date.","dlg.zankl_control.start.2":"Complaints are the tips of my profession.","dlg.zankl_control.start.3":"What complaint? Oh, Bernd. He lies anyway.","dlg.zankl_control.start.4":"I've got better things to do than justify myself here.","dlg.zankl_control.start.5":"All the withdrawals were agreed with the court.","dlg.zankl_control.start.6":"Bernd has Toni Huber doing cash-in-hand work at his lot. Ask yourself why he's complaining.","dlg.zankl_control.start.7":"(Slide an envelope across the desk) Maybe this settles it.","dlg.zankl_control.pass":"Good. I'm noting: no objection. Keep it up.","dlg.zankl_control.warn":"I'm noting an objection. The next review will be unannounced.","dlg.zankl_control.leverage":"Interesting. I'll pass that to customs. Your complaint is on hold – but I'll remember how you work.","dlg.zankl_control.bribe":"… I didn't see that. Or did I. We'll see.","dlg.zankl_idle.start":"No open review. Not yet.","dlg.zankl_idle.start.0":"Have a nice day, then.","dlg.zankl_idle.start.1":"(quietly) What would it cost to make a few files disappear?","dlg.zankl_idle.start.2":"(Leave)","dlg.zankl_idle.shady":"Excuse me? I think I'm going to call someone now.","dlg.haberl_network.start":"Ah, {last}! I hear good things about you. I've got something. By the way – Ms Obermaier at the care home is my sister-in-law, she praises you too.","dlg.haberl_network.start.0":"A training course on guardianship law? Gladly.","dlg.haberl_network.start.1":"Would you recommend me to the court?","dlg.haberl_network.start.2":"Thanks, another time.","case.kessler.client":"Thomas Kessler","case.kessler.type":"Alcohol dependency, facing homelessness","case.kessler.place":"Apartment block (town), ground floor","case.kessler.summary":"46, former tiler. Three months' rent in arrears, eviction suit being prepared (about 10 days). Job centre letters unopened.","task.kessler.meet":"First contact (apartment block, ground floor)","task.kessler.statement":"Check statement (desk, files)","task.kessler.kdu":"Apply for rent-arrears cover at the job centre (form, deadline!)","task.kessler.therapy":"Arrange addiction counselling","doc.kessler.konto.title":"Statement November (Kessler)","doc.kessler.konto.hint":"Finance eye: where does the cash go? And is the collection fee lawful?","case.pfaffinger.client":"Josef Pfaffinger","case.pfaffinger.type":"Hoarding disorder, animals on the farm","case.pfaffinger.place":"Pfaffinger farm (village)","case.pfaffinger.summary":"71, widower. The vets' office threatens clearance, the neighbours complain. He lets nobody into the house.","task.pfaffinger.visit":"Home visit at the farm","task.pfaffinger.statement":"Check statement (subscription traps?)","task.pfaffinger.clean":"Order a clear-out (form)","doc.pfaffinger.konto.title":"Statement November (Pfaffinger)","doc.pfaffinger.konto.hint":"Finance eye: small recurring amounts are often subscription traps.","mail.court_assign_kessler.from":"District court – guardianship court","mail.court_assign_kessler.subj":"Order: guardianship Thomas Kessler","mail.court_assign_kessler.body":`You are appointed guardian for Thomas Kessler (46). Duties: finances, housing, authorities, health.
Urgent: eviction suit pending.
Grollhuber, district judge`,"mail.court_assign_pfaffinger.from":"District court – guardianship court","mail.court_assign_pfaffinger.subj":"Order: guardianship Josef Pfaffinger","mail.court_assign_pfaffinger.body":`You are appointed guardian for Josef Pfaffinger (71). Duties: health, residence, authorities.
Grollhuber`,"mail.case_request.from":"District court – guardianship court","mail.case_request.subj":"Request: take on a guardianship ({client})","mail.case_request.body":`Can you take on this guardianship?
{client} – {type}
Fee about €{fee} per week.
Please reply briefly.`,"mail.case_request.act.accept":"Accept","mail.case_request.act.decline":"Decline (costs a little reputation)","mail.case_request_full.from":"District court – guardianship court","mail.case_request_full.subj":"Guardianship {client} given to someone else","mail.case_request_full.body":"We would have offered you the guardianship {client}, but you are at capacity. With an office and staff you can handle more cases.","mail.role_request.from":"District court – guardianship court","mail.role_request.subj":"Request: {role}","mail.role_request.body":"For an ongoing case we urgently need: {role}. Flat fee €{fee}. Effort: one form with a statement (5-day deadline).","mail.role_request.act.accept":"Accept","mail.role_request.act.decline":"Decline","role.verhinderung":"substitute guardian (absence)","role.vertretung":"holiday cover for colleague Brunner","role.ergaenzung":"supplementary guardian (conflict of interest)","role.sterilisation":"special guardian for sterilisation (§ 1830 BGB)","form.role_verhinderung.title":"Statement as substitute guardian","form.role_verhinderung.body":"Short report on a decision the main guardian cannot make.","form.role_vertretung.title":"Cover report (colleague Brunner)","form.role_vertretung.body":"One week of the colleague's mail, calls and deadlines – summarised.","form.role_ergaenzung.title":"Statement as supplementary guardian","form.role_ergaenzung.body":"Review of a property sale to the client's son (conflict of interest).","form.role_sterilisation.title":"Statement on sterilisation (§ 1830 BGB)","form.role_sterilisation.body":"Careful review of wishes, capacity to consent and alternatives. Nothing happens without court approval.","form.kdu_antrag.title":"Application to cover rent arrears ({client})","form.kdu_antrag.body":"Application to the job centre to cover the arrears as a loan so the flat is kept.","form.entruempelung.title":"Clear-out order ({client})","form.entruempelung.body":"Clear-out of hall and kitchen, animals stay. Paid from the client's assets.","form.jahresbericht.title":"Annual report to the court ({client})","form.jahresbericht.body":"Report on personal situation, contacts and assets. Due every 28 days in the game.","post.kdu_ok.title":"Decision: rent arrears covered","post.kdu_ok.from":"District job centre","post.kdu_ok.body":"Mr Kessler's arrears are covered as a loan. The eviction suit is off the table.","post.kdu_ok.stamp":"APPROVED","post.kessler_eviction.title":"Eviction carried out","post.kessler_eviction.from":"Bailiff Brandstetter","post.kessler_eviction.body":"Thomas Kessler's flat has been cleared. He is at the homeless shelter. The guardianship goes to a colleague.","post.kessler_eviction.stamp":"EVICTED","post.court_hearing.title":"Summons: review of your conduct","post.court_hearing.from":"District court, judicial officer Zankl","post.court_hearing.body":"A complaint has been filed against your conduct. Please report to me with your documents (court, 2nd floor, judicial officers).","post.court_hearing.stamp":"SUMMONS","npc.kessler":"Thomas Kessler","npc.kessler.role":"Client, 46","npc.pfaffinger":"Josef Pfaffinger","npc.pfaffinger.role":"Client, 71, retired farmer","npc.zankl":"Veronika Zankl","npc.zankl.role":"Judicial officer, guardianship court","npc.huber":"Toni Huber","npc.huber.role":"Bar regular, 'car mechanic'","idle.pfaffinger":"Back again? The hens are laying. Don't disturb them.","note.huberPaid":"Toni pays €120 back to Kessler.","note.huberReport":"Toni reports you for coercion. The district office hears about it.","end.prison":"Arrested: bribery / breach of trust / coercion","end.ban":"Dismissed by the court (court reputation at rock bottom)","end.klapse":"Committed to a psychiatric ward","over.title.prison":"Remand in custody","over.stamp.prison":"ARRESTED","over.text.prison":"The handcuffs click outside the district court. Someone else takes over your cases – and your file is with the prosecutor.","over.title.ban":"Banned from the profession","over.stamp.ban":"DISMISSED","over.text.ban":"The court withdraws all your guardianships. No court, no job.","over.title.klapse":"Locked ward","over.stamp.klapse":"COMMITTED","over.text.klapse":"The voices got too loud. Now you are a file yourself – with a guardian.","rel.nephew":"nephew of","rel.aunt":"aunt of","rel.creditor":"creditor of","rel.debtor":"owes money to","rel.employee":"works cash-in-hand for","rel.employer":"employs off the books:","rel.cousin":"cousin of the late husband of","rel.sisterInLaw":"sister-in-law of","rel.client":"your client:","net.title":"Connections in the district","net.card":"Relationship web","net.text":"What you learn in conversations ends up here. Unknown links show as '?'. Known links unlock new (also shady) answers – pressure through knowledge costs reputation and raises the risk.","net.unknown":"? ─── ?","net.count":"{k} of {n} links known","toast.learned":"New link: {a} ↔ {b}","desk.tab.net":"Web","doc.kessler.konto.0":"Job centre, benefits + housing","doc.kessler.konto.1":"Cash to 'T. Huber' (debts?)","doc.kessler.konto.2":"Electricity instalment","doc.kessler.konto.3":"Collection agency Rapid GmbH, fee","doc.kessler.konto.4":"Mobile contract","doc.kessler.konto.5":"Sports betting 'TipTop'","doc.kessler.konto.6":"Discount store","doc.kessler.konto.7":"Cash to 'T. Huber' (debts?)","doc.kessler.konto.8":"Bottle deposit credit","doc.pfaffinger.konto.0":"Pension DRV","doc.pfaffinger.konto.1":"Subscription 'gold collector coins'","doc.pfaffinger.konto.2":"Groceries","doc.pfaffinger.konto.3":"Subscription 'gold collector coins'","doc.pfaffinger.konto.4":"Feed + vet","doc.pfaffinger.konto.5":"Subscription 'senior magazine bundle'","doc.pfaffinger.konto.6":"Utilities"},_u={"dlg.doctor_talk.start":"Dr Steiner, care home physician. You look tired. Sit down. What brings you here?","dlg.doctor_talk.start.0":"I barely sleep any more. And sometimes … I hear things.","dlg.doctor_talk.start.1":"Just something to help me sleep, please. Nothing serious.","dlg.doctor_talk.start.2":"I'm fine. Just wanted to say hello.","dlg.doctor_talk.meds":"That sounds like the onset of psychosis. I'm prescribing an antipsychotic for two weeks. It helps – but you'll feel dampened. Conversations will be harder.","dlg.doctor_talk.pills":"Hm. Two pills, no more. And come back if it gets worse.","dlg.dealer_talk.start":"Out late, file person. What do you need?","dlg.dealer_talk.start.0":"Something to stay awake. (€60)","dlg.dealer_talk.start.1":"I need something for protection. You know. (€400)","dlg.dealer_talk.start.2":"Are you a cop?","dlg.dealer_talk.start.3":"(Leave)","dlg.dealer_talk.pills":"Little white ones. One gets you through the night. Two through the week. Three to the ER.","dlg.dealer_talk.gun":"Unregistered. If it goes bang, you never saw it. Or me.","dlg.dealer_talk.cop":"Sure. With a briefcase. Get lost.","dlg.gold_talk.start":"Wimmer gold buying, cash on the spot, no questions. Let's see.","dlg.gold_talk.start.0":"(Put the necklace on the counter) What do you pay?","dlg.gold_talk.start.1":"Just looking. How much is a ring like that?","dlg.gold_talk.start.2":"(Leave)","dlg.gold_talk.deal":"Nice piece. Old. Engraved 'S. & H. 1961'. Six hundred, cash. Bernd Moosreiner often brings me old stuff like this too – I don't write anything down.","dlg.gold_talk.look":"More than you earn. Good day.","dlg.pdl_kickback.start":"Ah, you again. We've got two free places on level two. If you have clients …","dlg.pdl_kickback.start.0":"I'll keep it in mind if someone needs a place.","dlg.pdl_kickback.start.1":"I'll send you clients. €80 a week per placement, cash.","dlg.pdl_kickback.start.2":"Your sister-in-law at the district office needn't hear how you hand out places …","dlg.pdl_kickback.start.3":"(Leave)","dlg.pdl_kickback.kb":"… We understand each other. Never say that out loud again.","dlg.zankl_audit.start":"Audit of your accounts. Money is missing from client accounts, and there are signs of payments off the books. Explain.","dlg.zankl_audit.start.0":"I'll disclose every receipt. Check everything.","dlg.zankl_audit.start.1":"Those were approved expenses – travel, postage, copies.","dlg.zankl_audit.start.2":"Are you accusing me of something?","dlg.zankl_audit.start.3":"(Envelope) For the department's coffee fund.","dlg.zankl_audit.honest":"I'll look into it. What's missing is missing. You'll hear from us.","dlg.zankl_audit.lie":"Hm. I'll check that.","dlg.zankl_audit.end":"This conversation is over.","npc.steiner":"Dr Petra Steiner","npc.steiner.role":"Care home physician (GP, psychiatry)","npc.dealer":"'The Tall One'","npc.dealer.role":"Car park, at night","npc.wimmer":"Ferdl Wimmer","npc.wimmer.role":"Gold buyer behind the snack bar","bld.imbiss.int":"Snack bar","room.imbiss":"Snack bar / gold buying","voice.0":"'They know. Everyone knows.'","voice.1":"'Don't look at the camera.'","voice.2":"'The files whisper your name.'","voice.3":"'Grollhuber has marked you.'","voice.4":"'The phone is listening.'","voice.5":"'You're just another case.'","toast.psychosis":"Something is wrong with you. The world is warping.","toast.medsOn":"Antipsychotic: calmer but dampened (Conversation −1)","toast.cured":"The voices have gone quiet.","toast.medsOff":"Medication stopped.","toast.policeCheck":"Police check! The gun stays hidden – just.","note.kickbackYes":"From now on €80 a week 'referral bonus' – off the books.","note.kickbackNo":"Ms Obermaier is outraged and tells others.","note.auditPass":"Audit: no findings.","note.auditFound":"Audit: missing sums found. Repayment and report to the prosecutor.","note.lieOk":"The lie holds. (Good reputation and conversation skill make it credible.)","note.lieFail":"The lie falls apart. The risk of discovery shoots up.","post.audit_notice.title":"Notice: audit of your accounts","post.audit_notice.from":"District court, judicial officer Zankl","post.audit_notice.body":"Due to inconsistencies your accounts will be audited. Please report to me (court, 2nd floor).","post.audit_notice.stamp":"AUDIT","case.act.skim":"Divert money from the client account (€200)","case.act.skim.sub":"shady · finances −20 · risk of discovery","tx.kickback":"'Referral bonus' care home (cash)","item.gun":"Pistol (unregistered)","item.jewelry":"Engraved gold necklace","item.meds":"Antipsychotic","sheet.psyche":"Psyche","sheet.heat":"Risk of discovery","rel.supplier":"supplies","rel.buyer":"buys gold from","bld.imbiss":"Snack bar"},bu={"app.office":"Office & property","contact.assistant":"Assistant (Ms Seidl)","m8.office.body":`Home: {h}
Cases: {n} of {cap}
Garages: {g}`,"m8.office.rent":"Rent an office next to the town hall","m8.office.rentSub":"€120/week · capacity +{cap} cases","m8.staff.hire":"Hire an assistant (Ms Seidl)","m8.staff.hireSub":"€260/week · capacity +{cap} · decision questionnaire","m8.staff.fire":"Dismiss the assistant","m8.staff.fireSub":"saves €260/week","m8.move":"Move: {h}","m8.moveSub":"Rent {rent}/week · moving costs 2 weeks' rent","m8.garage.buy":"Buy a garage ({p})","m8.garage.sub":"Rent income {r}/week · you own {n}","m8.goals":"Goals (win → sandbox)","m8.goalsText":"Reach all four goals. Then the game continues as a sandbox.","goal.cases":"Cases closed successfully","goal.house":"Terraced house","goal.rep":"Reputation (court, office, clients)","goal.skills":"Total skills","house.bruchbude":"Dump (2 rooms)","house.wohnung":"3-room flat","house.reihenhaus":"Terraced house with garden","toast.office":"Office rented: more capacity","toast.staff":"Ms Seidl starts on Monday","toast.moved":"Moved: {h}","tx.garageRent":"Garage rent ({n})","tx.garageBuy":"Garage purchase","tx.move":"Moving","tx.etf":"ETF savings plan","tx.crypto":"Crypto purchase","tx.sellInvest":"Portfolio sale","m8.etf":"World ETF: {v}","m8.crypto":"Crypto: {v}","m8.investSub":"invest +{s} (value changes on Mondays)","m8.volatile":"highly volatile","m8.sell":"Sell the whole portfolio","assist.card":"Assistant's questionnaire","assist.cardSub":"{n} decisions open","assist.title":"Please decide – yours, Seidl","assist.az":"Summary of letters and mail","assist.text":"I've read the mail. Yes / No / my suggestion – or the special option.","assist.none":"Nothing to decide. But I can do routine forms.","assist.suggest":"Suggestion","assist.yes":"Yes","assist.no":"No","assist.take":"Take the suggestion","assist.special":"Special option: let the assistant do routine forms","assist.specialSub":"annual reports, asset inventories · quick, with error risk","assist.done":"{n} form(s) done","assist.hello":"Good morning! I'm here for you from now on. I'll put open decisions on your desk as a questionnaire.","assist.week":"Weekly summary: {mails} unread mails, {dec} decisions open, {forms} forms open, {cases}/{cap} cases.","desk.tab.assist":"Assistant","radio.st.heimat":"Bavaria Homeland Wave","radio.st.rock":"Rock Antenna Country","radio.st.lokal":"District local radio – news","radio.heimat.0":"♪ A 'Zwiefacher' by the Moosbrunn costume club …","radio.heimat.1":"♪ Request show for Grandma Resi","radio.heimat.2":"♪ Brass music for the end of the working day","radio.heimat.3":"Ad: Moosreiner cars – 'Cash welcome!'","radio.rock.0":"♪ Guitar solo, far too loud","radio.rock.1":"♪ 80s hard rock classic","radio.rock.2":"Host: 'Stuck in traffic? Windows down!'","radio.rock.3":"♪ Power ballad","news.bernd":"Local: used-car dealer repays money to his aunt in a care home – after pressure from her guardian.","news.berndExposed":"Local: customs investigate undeclared work at a car lot in the district.","news.kdu":"Local: eviction in the apartment block averted at the last minute – job centre covers arrears.","news.eviction":"Local: man evicted from apartment block – now living at the emergency shelter.","news.hof":"Local: hoarder's farm partly cleared – the hens may stay.","news.kickback":"Rumour: does a care home pay bonuses for placements? The supervisory office won't comment.","news.heat":"Police investigate breach of trust in guardianship. Tips welcome at any station.","news.jewelry":"Local: elderly woman misses heirloom necklace engraved 'S. & H. 1961'.","news.kita":"Local: Kita Sonnenschein takes new toddlers – parents help when short-staffed.","news.g0":"Weather: fog over the moor, sun later. Black ice possible.","news.g1":"Events: fair in Moosbrunn this weekend.","news.g2":"Traffic: roadworks on the district road, detour through the village.","news.g3":"District: new care reform – guardianship associations warn of staff shortages.","win.title":"Goal reached!","win.text":"Best house, cases, reputation and skills – you made it. The game continues as a sandbox.","win.sandbox":"★ Sandbox mode: goals reached."},wl={lang:"de",render:rt.DEFAULT_RENDER,shadows:rt.DEFAULT_SHADOWS},Wt={...wl};try{Object.assign(Wt,JSON.parse(localStorage.getItem(rt.SETTINGS_KEY)||"{}"))}catch{}Wt.render in rt.RENDER_HEIGHTS||(Wt.render=wl.render);Wt.shadows in rt.SHADOW_SIZES||(Wt.shadows=wl.shadows);function Vd(){try{localStorage.setItem(rt.SETTINGS_KEY,JSON.stringify(Wt))}catch{}}function yu(n,e){Wt[n]=e,Vd(),he.emit("settings:changed",n,e)}function bc(n){const e=Object.keys(n==="render"?rt.RENDER_HEIGHTS:rt.SHADOW_SIZES);yu(n,e[(e.indexOf(Wt[n])+1)%e.length])}const vu=Object.assign({"../i18n/de.json":su,"../i18n/de.m3.json":au,"../i18n/de.m4.json":ou,"../i18n/de.m5.json":lu,"../i18n/de.m6.json":cu,"../i18n/de.m7.json":du,"../i18n/de.m8.json":hu,"../i18n/en.json":uu,"../i18n/en.m3.json":fu,"../i18n/en.m4.json":pu,"../i18n/en.m5.json":mu,"../i18n/en.m6.json":gu,"../i18n/en.m7.json":_u,"../i18n/en.m8.json":bu}),Ln={de:{},en:{}};for(const[n,e]of Object.entries(vu).sort()){const t=n.match(/\/(de|en)(\.[\w-]+)?\.json$/);t&&Object.assign(Ln[t[1]],e)}let kr=Ln[Wt.lang]?Wt.lang:"de";document.documentElement.lang=kr;const Wd={};function E(n,e={}){const t=Wd[n]||n;let i=(Ln[kr]&&Ln[kr][t])??Ln.de[t]??(t!==n?Ln[kr][n]??Ln.de[n]:void 0)??n;for(const r of Object.keys(e))i=i.split("{"+r+"}").join(e[r]);return i}const Kd=n=>n in Ln.de||n in Ln.en;function Xd(n){Object.assign(Wd,n)}function xu(n){Ln[n]&&(kr=n,Wt.lang=n,Vd(),document.documentElement.lang=n,he.emit("lang:changed",n))}function yc(){xu(kr==="de"?"en":"de")}const Ml=["mon","tue","wed","thu","fri","sat","sun"];function vc(n){const e=M.clock.minutes;M.clock.minutes=e+n/1e3*rt.MINUTES_PER_SECOND*(M.timeScale||1);const t=Math.floor(e),i=Math.floor(M.clock.minutes);i!==t&&(he.emit("clock:minute",i),Math.floor(i/60)!==Math.floor(t/60)&&he.emit("clock:hour",Ge()),Math.floor(i/1440)!==Math.floor(t/1440)&&he.emit("clock:day",Ge()))}function Ge(){const n=M.clock.minutes,e=Math.floor(n/1440),t=n-e*1440;return{day:e,weekday:e%7,hour:Math.floor(t/60),minute:Math.floor(t%60),hourFloat:t/60}}const xc=n=>String(n).padStart(2,"0");function qd(){const n=Ge();return xc(n.hour)+":"+xc(n.minute)}function ra(){const n=Ge();return E("wd."+Ml[n.weekday])+" · "+E("hud.day",{n:n.day+1})+" · "+qd()}function Su(n){return n>=7&&n<18?0:n>=18&&n<21.5?(n-18)/3.5:n>=5&&n<7?1-(n-5)/2:1}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const kl="170",wu=0,Sc=1,Mu=2,El=1,ku=2,Zn=3,Mi=0,tn=1,kn=2,_i=0,Er=1,ua=2,wc=3,Mc=4,Eu=5,Bi=100,Tu=101,Au=102,Cu=103,Ru=104,Pu=200,Du=201,Iu=202,Lu=203,Ro=204,Po=205,Uu=206,Nu=207,Fu=208,Bu=209,Ou=210,zu=211,Gu=212,Hu=213,Vu=214,Do=0,Io=1,Lo=2,Dr=3,Uo=4,No=5,Fo=6,Bo=7,Tl=0,Wu=1,Ku=2,bi=0,Xu=1,qu=2,ju=3,Yu=4,Zu=5,Ju=6,$u=7,jd=300,Ir=301,Lr=302,Oo=303,zo=304,Ta=306,fa=1e3,Hi=1001,Go=1002,nn=1003,Qu=1004,hs=1005,En=1006,Fa=1007,mi=1008,ii=1009,Yd=1010,Zd=1011,bs=1012,Al=1013,Wi=1014,Nn=1015,xs=1016,Cl=1017,Rl=1018,Ur=1020,Jd=35902,$d=1021,Qd=1022,Tn=1023,eh=1024,th=1025,Tr=1026,Nr=1027,Pl=1028,Dl=1029,nh=1030,Il=1031,Ll=1033,sa=33776,aa=33777,oa=33778,la=33779,Ho=35840,Vo=35841,Wo=35842,Ko=35843,Xo=36196,qo=37492,jo=37496,Yo=37808,Zo=37809,Jo=37810,$o=37811,Qo=37812,el=37813,tl=37814,nl=37815,il=37816,rl=37817,sl=37818,al=37819,ol=37820,ll=37821,ca=36492,cl=36494,dl=36495,ih=36283,hl=36284,ul=36285,fl=36286,ef=3200,tf=3201,rh=0,nf=1,pi="",$t="srgb",Gr="srgb-linear",Aa="linear",ot="srgb",Qi=7680,kc=519,rf=512,sf=513,af=514,sh=515,of=516,lf=517,cf=518,df=519,pl=35044,Ec="300 es",$n=2e3,pa=2001;class Hr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ba=Math.PI/180,ma=180/Math.PI;function yi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(zt[n&255]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]+"-"+zt[e&255]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[t&63|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[i&255]+zt[i>>8&255]+zt[i>>16&255]+zt[i>>24&255]).toLowerCase()}function Qt(n,e,t){return Math.max(e,Math.min(t,n))}function hf(n,e){return(n%e+e)%e}function Oa(n,e,t){return(1-t)*n+t*e}function Un(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function lt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class Oe{constructor(e=0,t=0){Oe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Qt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ne{constructor(e,t,i,r,s,a,o,l,c){Ne.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){const d=this.elements;return d[0]=e,d[1]=r,d[2]=o,d[3]=t,d[4]=s,d[5]=l,d[6]=i,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],d=i[4],h=i[7],f=i[2],g=i[5],p=i[8],_=r[0],m=r[3],u=r[6],v=r[1],b=r[4],y=r[7],D=r[2],C=r[5],T=r[8];return s[0]=a*_+o*v+l*D,s[3]=a*m+o*b+l*C,s[6]=a*u+o*y+l*T,s[1]=c*_+d*v+h*D,s[4]=c*m+d*b+h*C,s[7]=c*u+d*y+h*T,s[2]=f*_+g*v+p*D,s[5]=f*m+g*b+p*C,s[8]=f*u+g*y+p*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-i*s*d+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],h=d*a-o*c,f=o*l-d*s,g=c*s-a*l,p=t*h+i*f+r*g;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return e[0]=h*_,e[1]=(r*c-d*i)*_,e[2]=(o*i-r*a)*_,e[3]=f*_,e[4]=(d*t-r*l)*_,e[5]=(r*s-o*t)*_,e[6]=g*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(za.makeScale(e,t)),this}rotate(e){return this.premultiply(za.makeRotation(-e)),this}translate(e,t){return this.premultiply(za.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const za=new Ne;function ah(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ga(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function uf(){const n=ga("canvas");return n.style.display="block",n}const Tc={};function us(n){n in Tc||(Tc[n]=!0,console.warn(n))}function ff(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function pf(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function mf(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const $e={enabled:!0,workingColorSpace:Gr,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ot&&(n.r=ti(n.r),n.g=ti(n.g),n.b=ti(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ot&&(n.r=Ar(n.r),n.g=Ar(n.g),n.b=Ar(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===pi?Aa:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ti(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ar(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const Ac=[.64,.33,.3,.6,.15,.06],Cc=[.2126,.7152,.0722],Rc=[.3127,.329],Pc=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dc=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);$e.define({[Gr]:{primaries:Ac,whitePoint:Rc,transfer:Aa,toXYZ:Pc,fromXYZ:Dc,luminanceCoefficients:Cc,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:Ac,whitePoint:Rc,transfer:ot,toXYZ:Pc,fromXYZ:Dc,luminanceCoefficients:Cc,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}});let er;class gf{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{er===void 0&&(er=ga("canvas")),er.width=e.width,er.height=e.height;const i=er.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=er}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ga("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ti(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ti(t[i]/255)*255):t[i]=ti(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let _f=0;class oh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=yi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ga(r[a].image)):s.push(Ga(r[a]))}else s=Ga(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Ga(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?gf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let bf=0;class Kt extends Hr{constructor(e=Kt.DEFAULT_IMAGE,t=Kt.DEFAULT_MAPPING,i=Hi,r=Hi,s=En,a=mi,o=Tn,l=ii,c=Kt.DEFAULT_ANISOTROPY,d=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=yi(),this.name="",this.source=new oh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fa:e.x=e.x-Math.floor(e.x);break;case Hi:e.x=e.x<0?0:1;break;case Go:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fa:e.y=e.y-Math.floor(e.y);break;case Hi:e.y=e.y<0?0:1;break;case Go:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=jd;Kt.DEFAULT_ANISOTROPY=1;class ct{constructor(e=0,t=0,i=0,r=1){ct.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],d=l[4],h=l[8],f=l[1],g=l[5],p=l[9],_=l[2],m=l[6],u=l[10];if(Math.abs(d-f)<.01&&Math.abs(h-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(d+f)<.1&&Math.abs(h+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+g+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,y=(g+1)/2,D=(u+1)/2,C=(d+f)/4,T=(h+_)/4,P=(p+m)/4;return b>y&&b>D?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=C/i,s=T/i):y>D?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=C/r,s=P/r):D<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(D),i=T/s,r=P/s),this.set(i,r,s,t),this}let v=Math.sqrt((m-p)*(m-p)+(h-_)*(h-_)+(f-d)*(f-d));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(h-_)/v,this.z=(f-d)/v,this.w=Math.acos((c+g+u-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class yf extends Hr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Kt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new oh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ki extends yf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class lh extends Kt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=nn,this.minFilter=nn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class vf extends Kt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=nn,this.minFilter=nn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fn{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],d=i[r+2],h=i[r+3];const f=s[a+0],g=s[a+1],p=s[a+2],_=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h;return}if(o===1){e[t+0]=f,e[t+1]=g,e[t+2]=p,e[t+3]=_;return}if(h!==_||l!==f||c!==g||d!==p){let m=1-o;const u=l*f+c*g+d*p+h*_,v=u>=0?1:-1,b=1-u*u;if(b>Number.EPSILON){const D=Math.sqrt(b),C=Math.atan2(D,u*v);m=Math.sin(m*C)/D,o=Math.sin(o*C)/D}const y=o*v;if(l=l*m+f*y,c=c*m+g*y,d=d*m+p*y,h=h*m+_*y,m===1-o){const D=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=D,c*=D,d*=D,h*=D}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],d=i[r+3],h=s[a],f=s[a+1],g=s[a+2],p=s[a+3];return e[t]=o*p+d*h+l*g-c*f,e[t+1]=l*p+d*f+c*h-o*g,e[t+2]=c*p+d*g+o*f-l*h,e[t+3]=d*p-o*h-l*f-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(r/2),h=o(s/2),f=l(i/2),g=l(r/2),p=l(s/2);switch(a){case"XYZ":this._x=f*d*h+c*g*p,this._y=c*g*h-f*d*p,this._z=c*d*p+f*g*h,this._w=c*d*h-f*g*p;break;case"YXZ":this._x=f*d*h+c*g*p,this._y=c*g*h-f*d*p,this._z=c*d*p-f*g*h,this._w=c*d*h+f*g*p;break;case"ZXY":this._x=f*d*h-c*g*p,this._y=c*g*h+f*d*p,this._z=c*d*p+f*g*h,this._w=c*d*h-f*g*p;break;case"ZYX":this._x=f*d*h-c*g*p,this._y=c*g*h+f*d*p,this._z=c*d*p-f*g*h,this._w=c*d*h+f*g*p;break;case"YZX":this._x=f*d*h+c*g*p,this._y=c*g*h+f*d*p,this._z=c*d*p-f*g*h,this._w=c*d*h-f*g*p;break;case"XZY":this._x=f*d*h-c*g*p,this._y=c*g*h-f*d*p,this._z=c*d*p+f*g*h,this._w=c*d*h+f*g*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],h=t[10],f=i+o+h;if(f>0){const g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(d-l)*g,this._y=(s-c)*g,this._z=(a-r)*g}else if(i>o&&i>h){const g=2*Math.sqrt(1+i-o-h);this._w=(d-l)/g,this._x=.25*g,this._y=(r+a)/g,this._z=(s+c)/g}else if(o>h){const g=2*Math.sqrt(1+o-i-h);this._w=(s-c)/g,this._x=(r+a)/g,this._y=.25*g,this._z=(l+d)/g}else{const g=2*Math.sqrt(1+h-i-o);this._w=(a-r)/g,this._x=(s+c)/g,this._y=(l+d)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=i*d+a*o+r*c-s*l,this._y=r*d+a*l+s*o-i*c,this._z=s*d+a*c+i*l-r*o,this._w=a*d-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const g=1-t;return this._w=g*a+t*this._w,this._x=g*i+t*this._x,this._y=g*r+t*this._y,this._z=g*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,o),h=Math.sin((1-t)*d)/c,f=Math.sin(t*d)/c;return this._w=a*h+this._w*f,this._x=i*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,i=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ic.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ic.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),d=2*(o*t-s*r),h=2*(s*i-a*t);return this.x=t+l*c+a*h-o*d,this.y=i+l*d+o*c-s*h,this.z=r+l*h+s*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ha.copy(this).projectOnVector(e),this.sub(Ha)}reflect(e){return this.sub(Ha.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Qt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ha=new L,Ic=new Fn;class ji{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xn):xn.fromBufferAttribute(s,a),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Rs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Rs.copy(i.boundingBox)),Rs.applyMatrix4(e.matrixWorld),this.union(Rs)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(es),Ps.subVectors(this.max,es),tr.subVectors(e.a,es),nr.subVectors(e.b,es),ir.subVectors(e.c,es),oi.subVectors(nr,tr),li.subVectors(ir,nr),Ai.subVectors(tr,ir);let t=[0,-oi.z,oi.y,0,-li.z,li.y,0,-Ai.z,Ai.y,oi.z,0,-oi.x,li.z,0,-li.x,Ai.z,0,-Ai.x,-oi.y,oi.x,0,-li.y,li.x,0,-Ai.y,Ai.x,0];return!Va(t,tr,nr,ir,Ps)||(t=[1,0,0,0,1,0,0,0,1],!Va(t,tr,nr,ir,Ps))?!1:(Ds.crossVectors(oi,li),t=[Ds.x,Ds.y,Ds.z],Va(t,tr,nr,ir,Ps))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Vn=[new L,new L,new L,new L,new L,new L,new L,new L],xn=new L,Rs=new ji,tr=new L,nr=new L,ir=new L,oi=new L,li=new L,Ai=new L,es=new L,Ps=new L,Ds=new L,Ci=new L;function Va(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Ci.fromArray(n,s);const o=r.x*Math.abs(Ci.x)+r.y*Math.abs(Ci.y)+r.z*Math.abs(Ci.z),l=e.dot(Ci),c=t.dot(Ci),d=i.dot(Ci);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const xf=new ji,ts=new L,Wa=new L;class Ss{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):xf.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ts.subVectors(e,this.center);const t=ts.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ts,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ts.copy(e.center).add(Wa)),this.expandByPoint(ts.copy(e.center).sub(Wa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Wn=new L,Ka=new L,Is=new L,ci=new L,Xa=new L,Ls=new L,qa=new L;class Sf{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wn.copy(this.origin).addScaledVector(this.direction,t),Wn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ka.copy(e).add(t).multiplyScalar(.5),Is.copy(t).sub(e).normalize(),ci.copy(this.origin).sub(Ka);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Is),o=ci.dot(this.direction),l=-ci.dot(Is),c=ci.lengthSq(),d=Math.abs(1-a*a);let h,f,g,p;if(d>0)if(h=a*l-o,f=a*o-l,p=s*d,h>=0)if(f>=-p)if(f<=p){const _=1/d;h*=_,f*=_,g=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=s,h=Math.max(0,-(a*f+o)),g=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(a*f+o)),g=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-a*s+o)),f=h>0?-s:Math.min(Math.max(-s,-l),s),g=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-s,-l),s),g=f*(f+2*l)+c):(h=Math.max(0,-(a*s+o)),f=h>0?s:Math.min(Math.max(-s,-l),s),g=-h*h+f*(f+2*l)+c);else f=a>0?-s:s,h=Math.max(0,-(a*f+o)),g=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Ka).addScaledVector(Is,f),g}intersectSphere(e,t){Wn.subVectors(e.center,this.origin);const i=Wn.dot(this.direction),r=Wn.dot(Wn)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),d>=0?(s=(e.min.y-f.y)*d,a=(e.max.y-f.y)*d):(s=(e.max.y-f.y)*d,a=(e.min.y-f.y)*d),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Wn)!==null}intersectTriangle(e,t,i,r,s){Xa.subVectors(t,e),Ls.subVectors(i,e),qa.crossVectors(Xa,Ls);let a=this.direction.dot(qa),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ci.subVectors(this.origin,e);const l=o*this.direction.dot(Ls.crossVectors(ci,Ls));if(l<0)return null;const c=o*this.direction.dot(Xa.cross(ci));if(c<0||l+c>a)return null;const d=-o*ci.dot(qa);return d<0?null:this.at(d/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class tt{constructor(e,t,i,r,s,a,o,l,c,d,h,f,g,p,_,m){tt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,d,h,f,g,p,_,m)}set(e,t,i,r,s,a,o,l,c,d,h,f,g,p,_,m){const u=this.elements;return u[0]=e,u[4]=t,u[8]=i,u[12]=r,u[1]=s,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=d,u[10]=h,u[14]=f,u[3]=g,u[7]=p,u[11]=_,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/rr.setFromMatrixColumn(e,0).length(),s=1/rr.setFromMatrixColumn(e,1).length(),a=1/rr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),d=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=a*d,g=a*h,p=o*d,_=o*h;t[0]=l*d,t[4]=-l*h,t[8]=c,t[1]=g+p*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=p+g*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*d,g=l*h,p=c*d,_=c*h;t[0]=f+_*o,t[4]=p*o-g,t[8]=a*c,t[1]=a*h,t[5]=a*d,t[9]=-o,t[2]=g*o-p,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*d,g=l*h,p=c*d,_=c*h;t[0]=f-_*o,t[4]=-a*h,t[8]=p+g*o,t[1]=g+p*o,t[5]=a*d,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*d,g=a*h,p=o*d,_=o*h;t[0]=l*d,t[4]=p*c-g,t[8]=f*c+_,t[1]=l*h,t[5]=_*c+f,t[9]=g*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,g=a*c,p=o*l,_=o*c;t[0]=l*d,t[4]=_-f*h,t[8]=p*h+g,t[1]=h,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=g*h+p,t[10]=f-_*h}else if(e.order==="XZY"){const f=a*l,g=a*c,p=o*l,_=o*c;t[0]=l*d,t[4]=-h,t[8]=c*d,t[1]=f*h+_,t[5]=a*d,t[9]=g*h-p,t[2]=p*h-g,t[6]=o*d,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wf,e,Mf)}lookAt(e,t,i){const r=this.elements;return ln.subVectors(e,t),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),di.crossVectors(i,ln),di.lengthSq()===0&&(Math.abs(i.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),di.crossVectors(i,ln)),di.normalize(),Us.crossVectors(ln,di),r[0]=di.x,r[4]=Us.x,r[8]=ln.x,r[1]=di.y,r[5]=Us.y,r[9]=ln.y,r[2]=di.z,r[6]=Us.z,r[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],d=i[1],h=i[5],f=i[9],g=i[13],p=i[2],_=i[6],m=i[10],u=i[14],v=i[3],b=i[7],y=i[11],D=i[15],C=r[0],T=r[4],P=r[8],x=r[12],w=r[1],R=r[5],O=r[9],B=r[13],K=r[2],Y=r[6],X=r[10],Q=r[14],W=r[3],se=r[7],ue=r[11],ke=r[15];return s[0]=a*C+o*w+l*K+c*W,s[4]=a*T+o*R+l*Y+c*se,s[8]=a*P+o*O+l*X+c*ue,s[12]=a*x+o*B+l*Q+c*ke,s[1]=d*C+h*w+f*K+g*W,s[5]=d*T+h*R+f*Y+g*se,s[9]=d*P+h*O+f*X+g*ue,s[13]=d*x+h*B+f*Q+g*ke,s[2]=p*C+_*w+m*K+u*W,s[6]=p*T+_*R+m*Y+u*se,s[10]=p*P+_*O+m*X+u*ue,s[14]=p*x+_*B+m*Q+u*ke,s[3]=v*C+b*w+y*K+D*W,s[7]=v*T+b*R+y*Y+D*se,s[11]=v*P+b*O+y*X+D*ue,s[15]=v*x+b*B+y*Q+D*ke,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],h=e[6],f=e[10],g=e[14],p=e[3],_=e[7],m=e[11],u=e[15];return p*(+s*l*h-r*c*h-s*o*f+i*c*f+r*o*g-i*l*g)+_*(+t*l*g-t*c*f+s*a*f-r*a*g+r*c*d-s*l*d)+m*(+t*c*h-t*o*g-s*a*h+i*a*g+s*o*d-i*c*d)+u*(-r*o*d-t*l*h+t*o*f+r*a*h-i*a*f+i*l*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],h=e[9],f=e[10],g=e[11],p=e[12],_=e[13],m=e[14],u=e[15],v=h*m*c-_*f*c+_*l*g-o*m*g-h*l*u+o*f*u,b=p*f*c-d*m*c-p*l*g+a*m*g+d*l*u-a*f*u,y=d*_*c-p*h*c+p*o*g-a*_*g-d*o*u+a*h*u,D=p*h*l-d*_*l-p*o*f+a*_*f+d*o*m-a*h*m,C=t*v+i*b+r*y+s*D;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/C;return e[0]=v*T,e[1]=(_*f*s-h*m*s-_*r*g+i*m*g+h*r*u-i*f*u)*T,e[2]=(o*m*s-_*l*s+_*r*c-i*m*c-o*r*u+i*l*u)*T,e[3]=(h*l*s-o*f*s-h*r*c+i*f*c+o*r*g-i*l*g)*T,e[4]=b*T,e[5]=(d*m*s-p*f*s+p*r*g-t*m*g-d*r*u+t*f*u)*T,e[6]=(p*l*s-a*m*s-p*r*c+t*m*c+a*r*u-t*l*u)*T,e[7]=(a*f*s-d*l*s+d*r*c-t*f*c-a*r*g+t*l*g)*T,e[8]=y*T,e[9]=(p*h*s-d*_*s-p*i*g+t*_*g+d*i*u-t*h*u)*T,e[10]=(a*_*s-p*o*s+p*i*c-t*_*c-a*i*u+t*o*u)*T,e[11]=(d*o*s-a*h*s-d*i*c+t*h*c+a*i*g-t*o*g)*T,e[12]=D*T,e[13]=(d*_*r-p*h*r+p*i*f-t*_*f-d*i*m+t*h*m)*T,e[14]=(p*o*r-a*_*r-p*i*l+t*_*l+a*i*m-t*o*m)*T,e[15]=(a*h*r-d*o*r+d*i*l-t*h*l-a*i*f+t*o*f)*T,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,d=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,d*o+i,d*l-r*a,0,c*l-r*o,d*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,d=a+a,h=o+o,f=s*c,g=s*d,p=s*h,_=a*d,m=a*h,u=o*h,v=l*c,b=l*d,y=l*h,D=i.x,C=i.y,T=i.z;return r[0]=(1-(_+u))*D,r[1]=(g+y)*D,r[2]=(p-b)*D,r[3]=0,r[4]=(g-y)*C,r[5]=(1-(f+u))*C,r[6]=(m+v)*C,r[7]=0,r[8]=(p+b)*T,r[9]=(m-v)*T,r[10]=(1-(f+_))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=rr.set(r[0],r[1],r[2]).length();const a=rr.set(r[4],r[5],r[6]).length(),o=rr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Sn.copy(this);const c=1/s,d=1/a,h=1/o;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=d,Sn.elements[5]*=d,Sn.elements[6]*=d,Sn.elements[8]*=h,Sn.elements[9]*=h,Sn.elements[10]*=h,t.setFromRotationMatrix(Sn),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=$n){const l=this.elements,c=2*s/(t-e),d=2*s/(i-r),h=(t+e)/(t-e),f=(i+r)/(i-r);let g,p;if(o===$n)g=-(a+s)/(a-s),p=-2*a*s/(a-s);else if(o===pa)g=-a/(a-s),p=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=$n){const l=this.elements,c=1/(t-e),d=1/(i-r),h=1/(a-s),f=(t+e)*c,g=(i+r)*d;let p,_;if(o===$n)p=(a+s)*h,_=-2*h;else if(o===pa)p=s*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-g,l[2]=0,l[6]=0,l[10]=_,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const rr=new L,Sn=new tt,wf=new L(0,0,0),Mf=new L(1,1,1),di=new L,Us=new L,ln=new L,Lc=new tt,Uc=new Fn;class Cn{constructor(e=0,t=0,i=0,r=Cn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],d=r[9],h=r[2],f=r[6],g=r[10];switch(t){case"XYZ":this._y=Math.asin(Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Lc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Lc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Uc.setFromEuler(this),this.setFromQuaternion(Uc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Cn.DEFAULT_ORDER="XYZ";class ch{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let kf=0;const Nc=new L,sr=new Fn,Kn=new tt,Ns=new L,ns=new L,Ef=new L,Tf=new Fn,Fc=new L(1,0,0),Bc=new L(0,1,0),Oc=new L(0,0,1),zc={type:"added"},Af={type:"removed"},ar={type:"childadded",child:null},ja={type:"childremoved",child:null};class Rt extends Hr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Rt.DEFAULT_UP.clone();const e=new L,t=new Cn,i=new Fn,r=new L(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new tt},normalMatrix:{value:new Ne}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=Rt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ch,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.multiply(sr),this}rotateOnWorldAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.premultiply(sr),this}rotateX(e){return this.rotateOnAxis(Fc,e)}rotateY(e){return this.rotateOnAxis(Bc,e)}rotateZ(e){return this.rotateOnAxis(Oc,e)}translateOnAxis(e,t){return Nc.copy(e).applyQuaternion(this.quaternion),this.position.add(Nc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fc,e)}translateY(e){return this.translateOnAxis(Bc,e)}translateZ(e){return this.translateOnAxis(Oc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ns.copy(e):Ns.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(ns,Ns,this.up):Kn.lookAt(Ns,ns,this.up),this.quaternion.setFromRotationMatrix(Kn),r&&(Kn.extractRotation(r.matrixWorld),sr.setFromRotationMatrix(Kn),this.quaternion.premultiply(sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zc),ar.child=e,this.dispatchEvent(ar),ar.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Af),ja.child=e,this.dispatchEvent(ja),ja.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zc),ar.child=e,this.dispatchEvent(ar),ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,e,Ef),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,Tf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),h=a(e.shapes),f=a(e.skeletons),g=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),g.length>0&&(i.animations=g),p.length>0&&(i.nodes=p)}return i.object=r,i;function a(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Rt.DEFAULT_UP=new L(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const wn=new L,Xn=new L,Ya=new L,qn=new L,or=new L,lr=new L,Gc=new L,Za=new L,Ja=new L,$a=new L,Qa=new ct,eo=new ct,to=new ct;class gn{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),wn.subVectors(e,t),r.cross(wn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){wn.subVectors(r,t),Xn.subVectors(i,t),Ya.subVectors(e,t);const a=wn.dot(wn),o=wn.dot(Xn),l=wn.dot(Ya),c=Xn.dot(Xn),d=Xn.dot(Ya),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;const f=1/h,g=(c*l-o*d)*f,p=(a*d-o*l)*f;return s.set(1-g-p,p,g)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,qn.x),l.addScaledVector(a,qn.y),l.addScaledVector(o,qn.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return Qa.setScalar(0),eo.setScalar(0),to.setScalar(0),Qa.fromBufferAttribute(e,t),eo.fromBufferAttribute(e,i),to.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Qa,s.x),a.addScaledVector(eo,s.y),a.addScaledVector(to,s.z),a}static isFrontFacing(e,t,i,r){return wn.subVectors(i,t),Xn.subVectors(e,t),wn.cross(Xn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),wn.cross(Xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return gn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return gn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return gn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return gn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return gn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;or.subVectors(r,i),lr.subVectors(s,i),Za.subVectors(e,i);const l=or.dot(Za),c=lr.dot(Za);if(l<=0&&c<=0)return t.copy(i);Ja.subVectors(e,r);const d=or.dot(Ja),h=lr.dot(Ja);if(d>=0&&h<=d)return t.copy(r);const f=l*h-d*c;if(f<=0&&l>=0&&d<=0)return a=l/(l-d),t.copy(i).addScaledVector(or,a);$a.subVectors(e,s);const g=or.dot($a),p=lr.dot($a);if(p>=0&&g<=p)return t.copy(s);const _=g*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(lr,o);const m=d*p-g*h;if(m<=0&&h-d>=0&&g-p>=0)return Gc.subVectors(s,r),o=(h-d)/(h-d+(g-p)),t.copy(r).addScaledVector(Gc,o);const u=1/(m+_+f);return a=_*u,o=f*u,t.copy(i).addScaledVector(or,a).addScaledVector(lr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const dh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Fs={h:0,s:0,l:0};function no(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class ze{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=$e.workingColorSpace){return this.r=e,this.g=t,this.b=i,$e.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=$e.workingColorSpace){if(e=hf(e,1),t=Qt(t,0,1),i=Qt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=no(a,s,e+1/3),this.g=no(a,s,e),this.b=no(a,s,e-1/3)}return $e.toWorkingColorSpace(this,r),this}setStyle(e,t=$t){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){const i=dh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ti(e.r),this.g=ti(e.g),this.b=ti(e.b),this}copyLinearToSRGB(e){return this.r=Ar(e.r),this.g=Ar(e.g),this.b=Ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return $e.fromWorkingColorSpace(Gt.copy(this),e),Math.round(Qt(Gt.r*255,0,255))*65536+Math.round(Qt(Gt.g*255,0,255))*256+Math.round(Qt(Gt.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.fromWorkingColorSpace(Gt.copy(this),t);const i=Gt.r,r=Gt.g,s=Gt.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const d=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=d<=.5?h/(a+o):h/(2-a-o),a){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=$e.workingColorSpace){return $e.fromWorkingColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=$t){$e.fromWorkingColorSpace(Gt.copy(this),e);const t=Gt.r,i=Gt.g,r=Gt.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(hi),this.setHSL(hi.h+e,hi.s+t,hi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(hi),e.getHSL(Fs);const i=Oa(hi.h,Fs.h,t),r=Oa(hi.s,Fs.s,t),s=Oa(hi.l,Fs.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gt=new ze;ze.NAMES=dh;let Cf=0;class Vr extends Hr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=yi(),this.name="",this.blending=Er,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ro,this.blendDst=Po,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qi,this.stencilZFail=Qi,this.stencilZPass=Qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Er&&(i.blending=this.blending),this.side!==Mi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ro&&(i.blendSrc=this.blendSrc),this.blendDst!==Po&&(i.blendDst=this.blendDst),this.blendEquation!==Bi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Dr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Qi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Qi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Fr extends Vr{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Tt=new L,Bs=new Oe;class _n{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=pl,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Bs.fromBufferAttribute(this,t),Bs.applyMatrix3(e),this.setXY(t,Bs.x,Bs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Un(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=lt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Un(t,this.array)),t}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Un(t,this.array)),t}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Un(t,this.array)),t}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Un(t,this.array)),t}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),i=lt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),i=lt(i,this.array),r=lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),i=lt(i,this.array),r=lt(r,this.array),s=lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==pl&&(e.usage=this.usage),e}}class hh extends _n{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class uh extends _n{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Bt extends _n{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Rf=0;const pn=new tt,io=new Rt,cr=new L,cn=new ji,is=new ji,Ut=new L;class bn extends Hr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ah(e)?uh:hh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ne().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return pn.makeRotationFromQuaternion(e),this.applyMatrix4(pn),this}rotateX(e){return pn.makeRotationX(e),this.applyMatrix4(pn),this}rotateY(e){return pn.makeRotationY(e),this.applyMatrix4(pn),this}rotateZ(e){return pn.makeRotationZ(e),this.applyMatrix4(pn),this}translate(e,t,i){return pn.makeTranslation(e,t,i),this.applyMatrix4(pn),this}scale(e,t,i){return pn.makeScale(e,t,i),this.applyMatrix4(pn),this}lookAt(e){return io.lookAt(e),io.updateMatrix(),this.applyMatrix4(io.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Bt(i,3))}else{for(let i=0,r=t.count;i<r;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];cn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ss);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const i=this.boundingSphere.center;if(cn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];is.setFromBufferAttribute(o),this.morphTargetsRelative?(Ut.addVectors(cn.min,is.min),cn.expandByPoint(Ut),Ut.addVectors(cn.max,is.max),cn.expandByPoint(Ut)):(cn.expandByPoint(is.min),cn.expandByPoint(is.max))}cn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Ut.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Ut));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Ut.fromBufferAttribute(o,c),l&&(cr.fromBufferAttribute(e,c),Ut.add(cr)),r=Math.max(r,i.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _n(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<i.count;P++)o[P]=new L,l[P]=new L;const c=new L,d=new L,h=new L,f=new Oe,g=new Oe,p=new Oe,_=new L,m=new L;function u(P,x,w){c.fromBufferAttribute(i,P),d.fromBufferAttribute(i,x),h.fromBufferAttribute(i,w),f.fromBufferAttribute(s,P),g.fromBufferAttribute(s,x),p.fromBufferAttribute(s,w),d.sub(c),h.sub(c),g.sub(f),p.sub(f);const R=1/(g.x*p.y-p.x*g.y);isFinite(R)&&(_.copy(d).multiplyScalar(p.y).addScaledVector(h,-g.y).multiplyScalar(R),m.copy(h).multiplyScalar(g.x).addScaledVector(d,-p.x).multiplyScalar(R),o[P].add(_),o[x].add(_),o[w].add(_),l[P].add(m),l[x].add(m),l[w].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let P=0,x=v.length;P<x;++P){const w=v[P],R=w.start,O=w.count;for(let B=R,K=R+O;B<K;B+=3)u(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const b=new L,y=new L,D=new L,C=new L;function T(P){D.fromBufferAttribute(r,P),C.copy(D);const x=o[P];b.copy(x),b.sub(D.multiplyScalar(D.dot(x))).normalize(),y.crossVectors(C,x);const R=y.dot(l[P])<0?-1:1;a.setXYZW(P,b.x,b.y,b.z,R)}for(let P=0,x=v.length;P<x;++P){const w=v[P],R=w.start,O=w.count;for(let B=R,K=R+O;B<K;B+=3)T(e.getX(B+0)),T(e.getX(B+1)),T(e.getX(B+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new _n(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,g=i.count;f<g;f++)i.setXYZ(f,0,0,0);const r=new L,s=new L,a=new L,o=new L,l=new L,c=new L,d=new L,h=new L;if(e)for(let f=0,g=e.count;f<g;f+=3){const p=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),d.subVectors(a,s),h.subVectors(r,s),d.cross(h),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(d),l.add(d),c.add(d),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,g=t.count;f<g;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),d.subVectors(a,s),h.subVectors(r,s),d.cross(h),i.setXYZ(f+0,d.x,d.y,d.z),i.setXYZ(f+1,d.x,d.y,d.z),i.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,h=o.normalized,f=new c.constructor(l.length*d);let g=0,p=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?g=l[_]*o.data.stride+o.offset:g=l[_]*d;for(let u=0;u<d;u++)f[p++]=c[g++]}return new _n(f,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new bn,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let d=0,h=c.length;d<h;d++){const f=c[d],g=e(f,i);l.push(g)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,f=c.length;h<f;h++){const g=c[h];d.push(g.toJSON(e.data))}d.length>0&&(r[l]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const c in r){const d=r[c];this.setAttribute(c,d.clone(t))}const s=e.morphAttributes;for(const c in s){const d=[],h=s[c];for(let f=0,g=h.length;f<g;f++)d.push(h[f].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,d=a.length;c<d;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Hc=new tt,Ri=new Sf,Os=new Ss,Vc=new L,zs=new L,Gs=new L,Hs=new L,ro=new L,Vs=new L,Wc=new L,Ws=new L;class kt extends Rt{constructor(e=new bn,t=new Fr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Vs.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const d=o[l],h=s[l];d!==0&&(ro.fromBufferAttribute(h,e),a?Vs.addScaledVector(ro,d):Vs.addScaledVector(ro.sub(t),d))}t.add(Vs)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Os.copy(i.boundingSphere),Os.applyMatrix4(s),Ri.copy(e.ray).recast(e.near),!(Os.containsPoint(Ri.origin)===!1&&(Ri.intersectSphere(Os,Vc)===null||Ri.origin.distanceToSquared(Vc)>(e.far-e.near)**2))&&(Hc.copy(s).invert(),Ri.copy(e.ray).applyMatrix4(Hc),!(i.boundingBox!==null&&Ri.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ri)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,h=s.attributes.normal,f=s.groups,g=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){const m=f[p],u=a[m.materialIndex],v=Math.max(m.start,g.start),b=Math.min(o.count,Math.min(m.start+m.count,g.start+g.count));for(let y=v,D=b;y<D;y+=3){const C=o.getX(y),T=o.getX(y+1),P=o.getX(y+2);r=Ks(this,u,e,i,c,d,h,C,T,P),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const p=Math.max(0,g.start),_=Math.min(o.count,g.start+g.count);for(let m=p,u=_;m<u;m+=3){const v=o.getX(m),b=o.getX(m+1),y=o.getX(m+2);r=Ks(this,a,e,i,c,d,h,v,b,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){const m=f[p],u=a[m.materialIndex],v=Math.max(m.start,g.start),b=Math.min(l.count,Math.min(m.start+m.count,g.start+g.count));for(let y=v,D=b;y<D;y+=3){const C=y,T=y+1,P=y+2;r=Ks(this,u,e,i,c,d,h,C,T,P),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const p=Math.max(0,g.start),_=Math.min(l.count,g.start+g.count);for(let m=p,u=_;m<u;m+=3){const v=m,b=m+1,y=m+2;r=Ks(this,a,e,i,c,d,h,v,b,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Pf(n,e,t,i,r,s,a,o){let l;if(e.side===tn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Mi,o),l===null)return null;Ws.copy(o),Ws.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Ws);return c<t.near||c>t.far?null:{distance:c,point:Ws.clone(),object:n}}function Ks(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,zs),n.getVertexPosition(l,Gs),n.getVertexPosition(c,Hs);const d=Pf(n,e,t,i,zs,Gs,Hs,Wc);if(d){const h=new L;gn.getBarycoord(Wc,zs,Gs,Hs,h),r&&(d.uv=gn.getInterpolatedAttribute(r,o,l,c,h,new Oe)),s&&(d.uv1=gn.getInterpolatedAttribute(s,o,l,c,h,new Oe)),a&&(d.normal=gn.getInterpolatedAttribute(a,o,l,c,h,new L),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new L,materialIndex:0};gn.getNormal(zs,Gs,Hs,f.normal),d.face=f,d.barycoord=h}return d}class Yi extends bn{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],d=[],h=[];let f=0,g=0;p("z","y","x",-1,-1,i,t,e,a,s,0),p("z","y","x",1,-1,i,t,-e,a,s,1),p("x","z","y",1,1,e,i,t,r,a,2),p("x","z","y",1,-1,e,i,-t,r,a,3),p("x","y","z",1,-1,e,t,i,r,s,4),p("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(d,3)),this.setAttribute("uv",new Bt(h,2));function p(_,m,u,v,b,y,D,C,T,P,x){const w=y/T,R=D/P,O=y/2,B=D/2,K=C/2,Y=T+1,X=P+1;let Q=0,W=0;const se=new L;for(let ue=0;ue<X;ue++){const ke=ue*R-B;for(let He=0;He<Y;He++){const dt=He*w-O;se[_]=dt*v,se[m]=ke*b,se[u]=K,c.push(se.x,se.y,se.z),se[_]=0,se[m]=0,se[u]=C>0?1:-1,d.push(se.x,se.y,se.z),h.push(He/T),h.push(1-ue/P),Q+=1}}for(let ue=0;ue<P;ue++)for(let ke=0;ke<T;ke++){const He=f+ke+Y*ue,dt=f+ke+Y*(ue+1),j=f+(ke+1)+Y*(ue+1),ne=f+(ke+1)+Y*ue;l.push(He,dt,ne),l.push(dt,j,ne),W+=6}o.addGroup(g,W,x),g+=W,f+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Br(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function qt(n){const e={};for(let t=0;t<n.length;t++){const i=Br(n[t]);for(const r in i)e[r]=i[r]}return e}function Df(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function fh(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}const If={clone:Br,merge:qt};var Lf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Uf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ki extends Vr{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lf,this.fragmentShader=Uf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Br(e.uniforms),this.uniformsGroups=Df(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class ph extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=$n}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ui=new L,Kc=new Oe,Xc=new Oe;class Yt extends ph{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ma*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ba*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ma*2*Math.atan(Math.tan(Ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ui.x,ui.y).multiplyScalar(-e/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ui.x,ui.y).multiplyScalar(-e/ui.z)}getViewSize(e,t){return this.getViewBounds(e,Kc,Xc),t.subVectors(Xc,Kc)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ba*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const dr=-90,hr=1;class Nf extends Rt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Yt(dr,hr,e,t);r.layers=this.layers,this.add(r);const s=new Yt(dr,hr,e,t);s.layers=this.layers,this.add(s);const a=new Yt(dr,hr,e,t);a.layers=this.layers,this.add(a);const o=new Yt(dr,hr,e,t);o.layers=this.layers,this.add(o);const l=new Yt(dr,hr,e,t);l.layers=this.layers,this.add(l);const c=new Yt(dr,hr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===$n)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===pa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,d]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,d),e.setRenderTarget(h,f,g),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class mh extends Kt{constructor(e,t,i,r,s,a,o,l,c,d){e=e!==void 0?e:[],t=t!==void 0?t:Ir,super(e,t,i,r,s,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ff extends Ki{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new mh(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:En}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Yi(5,5,5),s=new ki({name:"CubemapFromEquirect",uniforms:Br(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tn,blending:_i});s.uniforms.tEquirect.value=t;const a=new kt(r,s),o=t.minFilter;return t.minFilter===mi&&(t.minFilter=En),new Nf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}const so=new L,Bf=new L,Of=new Ne;class Li{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=so.subVectors(i,t).cross(Bf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(so),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Of.getNormalMatrix(e),r=this.coplanarPoint(so).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Pi=new Ss,Xs=new L;class Ul{constructor(e=new Li,t=new Li,i=new Li,r=new Li,s=new Li,a=new Li){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=$n){const i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],d=r[5],h=r[6],f=r[7],g=r[8],p=r[9],_=r[10],m=r[11],u=r[12],v=r[13],b=r[14],y=r[15];if(i[0].setComponents(l-s,f-c,m-g,y-u).normalize(),i[1].setComponents(l+s,f+c,m+g,y+u).normalize(),i[2].setComponents(l+a,f+d,m+p,y+v).normalize(),i[3].setComponents(l-a,f-d,m-p,y-v).normalize(),i[4].setComponents(l-o,f-h,m-_,y-b).normalize(),t===$n)i[5].setComponents(l+o,f+h,m+_,y+b).normalize();else if(t===pa)i[5].setComponents(o,h,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pi)}intersectsSprite(e){return Pi.center.set(0,0,0),Pi.radius=.7071067811865476,Pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Xs.x=r.normal.x>0?e.max.x:e.min.x,Xs.y=r.normal.y>0?e.max.y:e.min.y,Xs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Xs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function gh(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function zf(n){const e=new WeakMap;function t(o,l){const c=o.array,d=o.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,d),o.onUploadCallback();let g;if(c instanceof Float32Array)g=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?g=n.HALF_FLOAT:g=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=n.SHORT;else if(c instanceof Uint32Array)g=n.UNSIGNED_INT;else if(c instanceof Int32Array)g=n.INT;else if(c instanceof Int8Array)g=n.BYTE;else if(c instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const d=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,d);else{h.sort((g,p)=>g.start-p.start);let f=0;for(let g=1;g<h.length;g++){const p=h[f],_=h[g];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++f,h[f]=_)}h.length=f+1;for(let g=0,p=h.length;g<p;g++){const _=h[g];n.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}class Qn extends bn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,d=l+1,h=e/o,f=t/l,g=[],p=[],_=[],m=[];for(let u=0;u<d;u++){const v=u*f-a;for(let b=0;b<c;b++){const y=b*h-s;p.push(y,-v,0),_.push(0,0,1),m.push(b/o),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let v=0;v<o;v++){const b=v+c*u,y=v+c*(u+1),D=v+1+c*(u+1),C=v+1+c*u;g.push(b,y,C),g.push(y,D,C)}this.setIndex(g),this.setAttribute("position",new Bt(p,3)),this.setAttribute("normal",new Bt(_,3)),this.setAttribute("uv",new Bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qn(e.width,e.height,e.widthSegments,e.heightSegments)}}var Gf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Vf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,jf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Zf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$f=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ep=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,tp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ap=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,op=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,cp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,dp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,hp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,up=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,fp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_p="gl_FragColor = linearToOutputTexel( gl_FragColor );",bp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,vp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Sp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Mp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ep=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ap=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Cp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Ip=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Lp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Up=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Np=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Op=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,zp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Gp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Hp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Zp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$p=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,em=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,im=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,sm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,dm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,um=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,gm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_m=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ym=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,wm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Mm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,km=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Em=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Am=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Rm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Im=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Um=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Om=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const zm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Km=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,qm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,jm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ym=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$m=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Qm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,eg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,tg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ng=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ig=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,sg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ag=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,og=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,lg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,hg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ug=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,mg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_g=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,bg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,yg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Be={alphahash_fragment:Gf,alphahash_pars_fragment:Hf,alphamap_fragment:Vf,alphamap_pars_fragment:Wf,alphatest_fragment:Kf,alphatest_pars_fragment:Xf,aomap_fragment:qf,aomap_pars_fragment:jf,batching_pars_vertex:Yf,batching_vertex:Zf,begin_vertex:Jf,beginnormal_vertex:$f,bsdfs:Qf,iridescence_fragment:ep,bumpmap_pars_fragment:tp,clipping_planes_fragment:np,clipping_planes_pars_fragment:ip,clipping_planes_pars_vertex:rp,clipping_planes_vertex:sp,color_fragment:ap,color_pars_fragment:op,color_pars_vertex:lp,color_vertex:cp,common:dp,cube_uv_reflection_fragment:hp,defaultnormal_vertex:up,displacementmap_pars_vertex:fp,displacementmap_vertex:pp,emissivemap_fragment:mp,emissivemap_pars_fragment:gp,colorspace_fragment:_p,colorspace_pars_fragment:bp,envmap_fragment:yp,envmap_common_pars_fragment:vp,envmap_pars_fragment:xp,envmap_pars_vertex:Sp,envmap_physical_pars_fragment:Ip,envmap_vertex:wp,fog_vertex:Mp,fog_pars_vertex:kp,fog_fragment:Ep,fog_pars_fragment:Tp,gradientmap_pars_fragment:Ap,lightmap_pars_fragment:Cp,lights_lambert_fragment:Rp,lights_lambert_pars_fragment:Pp,lights_pars_begin:Dp,lights_toon_fragment:Lp,lights_toon_pars_fragment:Up,lights_phong_fragment:Np,lights_phong_pars_fragment:Fp,lights_physical_fragment:Bp,lights_physical_pars_fragment:Op,lights_fragment_begin:zp,lights_fragment_maps:Gp,lights_fragment_end:Hp,logdepthbuf_fragment:Vp,logdepthbuf_pars_fragment:Wp,logdepthbuf_pars_vertex:Kp,logdepthbuf_vertex:Xp,map_fragment:qp,map_pars_fragment:jp,map_particle_fragment:Yp,map_particle_pars_fragment:Zp,metalnessmap_fragment:Jp,metalnessmap_pars_fragment:$p,morphinstance_vertex:Qp,morphcolor_vertex:em,morphnormal_vertex:tm,morphtarget_pars_vertex:nm,morphtarget_vertex:im,normal_fragment_begin:rm,normal_fragment_maps:sm,normal_pars_fragment:am,normal_pars_vertex:om,normal_vertex:lm,normalmap_pars_fragment:cm,clearcoat_normal_fragment_begin:dm,clearcoat_normal_fragment_maps:hm,clearcoat_pars_fragment:um,iridescence_pars_fragment:fm,opaque_fragment:pm,packing:mm,premultiplied_alpha_fragment:gm,project_vertex:_m,dithering_fragment:bm,dithering_pars_fragment:ym,roughnessmap_fragment:vm,roughnessmap_pars_fragment:xm,shadowmap_pars_fragment:Sm,shadowmap_pars_vertex:wm,shadowmap_vertex:Mm,shadowmask_pars_fragment:km,skinbase_vertex:Em,skinning_pars_vertex:Tm,skinning_vertex:Am,skinnormal_vertex:Cm,specularmap_fragment:Rm,specularmap_pars_fragment:Pm,tonemapping_fragment:Dm,tonemapping_pars_fragment:Im,transmission_fragment:Lm,transmission_pars_fragment:Um,uv_pars_fragment:Nm,uv_pars_vertex:Fm,uv_vertex:Bm,worldpos_vertex:Om,background_vert:zm,background_frag:Gm,backgroundCube_vert:Hm,backgroundCube_frag:Vm,cube_vert:Wm,cube_frag:Km,depth_vert:Xm,depth_frag:qm,distanceRGBA_vert:jm,distanceRGBA_frag:Ym,equirect_vert:Zm,equirect_frag:Jm,linedashed_vert:$m,linedashed_frag:Qm,meshbasic_vert:eg,meshbasic_frag:tg,meshlambert_vert:ng,meshlambert_frag:ig,meshmatcap_vert:rg,meshmatcap_frag:sg,meshnormal_vert:ag,meshnormal_frag:og,meshphong_vert:lg,meshphong_frag:cg,meshphysical_vert:dg,meshphysical_frag:hg,meshtoon_vert:ug,meshtoon_frag:fg,points_vert:pg,points_frag:mg,shadow_vert:gg,shadow_frag:_g,sprite_vert:bg,sprite_frag:yg},ie={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},Dn={basic:{uniforms:qt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:qt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new ze(0)}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:qt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:qt([ie.common,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.roughnessmap,ie.metalnessmap,ie.fog,ie.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:qt([ie.common,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.gradientmap,ie.fog,ie.lights,{emissive:{value:new ze(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:qt([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:qt([ie.points,ie.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:qt([ie.common,ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:qt([ie.common,ie.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:qt([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:qt([ie.sprite,ie.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distanceRGBA:{uniforms:qt([ie.common,ie.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distanceRGBA_vert,fragmentShader:Be.distanceRGBA_frag},shadow:{uniforms:qt([ie.lights,ie.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};Dn.physical={uniforms:qt([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};const qs={r:0,b:0,g:0},Di=new Cn,vg=new tt;function xg(n,e,t,i,r,s,a){const o=new ze(0);let l=s===!0?0:1,c,d,h=null,f=0,g=null;function p(v){let b=v.isScene===!0?v.background:null;return b&&b.isTexture&&(b=(v.backgroundBlurriness>0?t:e).get(b)),b}function _(v){let b=!1;const y=p(v);y===null?u(o,l):y&&y.isColor&&(u(y,1),b=!0);const D=n.xr.getEnvironmentBlendMode();D==="additive"?i.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,b){const y=p(b);y&&(y.isCubeTexture||y.mapping===Ta)?(d===void 0&&(d=new kt(new Yi(1,1,1),new ki({name:"BackgroundCubeMaterial",uniforms:Br(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(D,C,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),Di.copy(b.backgroundRotation),Di.x*=-1,Di.y*=-1,Di.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),d.material.uniforms.envMap.value=y,d.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(vg.makeRotationFromEuler(Di)),d.material.toneMapped=$e.getTransfer(y.colorSpace)!==ot,(h!==y||f!==y.version||g!==n.toneMapping)&&(d.material.needsUpdate=!0,h=y,f=y.version,g=n.toneMapping),d.layers.enableAll(),v.unshift(d,d.geometry,d.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new kt(new Qn(2,2),new ki({name:"BackgroundMaterial",uniforms:Br(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=$e.getTransfer(y.colorSpace)!==ot,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||g!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,g=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function u(v,b){v.getRGB(qs,fh(n)),i.buffers.color.setClear(qs.r,qs.g,qs.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(v,b=1){o.set(v),l=b,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,u(o,l)},render:_,addToRenderList:m}}function Sg(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,a=!1;function o(w,R,O,B,K){let Y=!1;const X=h(B,O,R);s!==X&&(s=X,c(s.object)),Y=g(w,B,O,K),Y&&p(w,B,O,K),K!==null&&e.update(K,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,y(w,R,O,B),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function l(){return n.createVertexArray()}function c(w){return n.bindVertexArray(w)}function d(w){return n.deleteVertexArray(w)}function h(w,R,O){const B=O.wireframe===!0;let K=i[w.id];K===void 0&&(K={},i[w.id]=K);let Y=K[R.id];Y===void 0&&(Y={},K[R.id]=Y);let X=Y[B];return X===void 0&&(X=f(l()),Y[B]=X),X}function f(w){const R=[],O=[],B=[];for(let K=0;K<t;K++)R[K]=0,O[K]=0,B[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:O,attributeDivisors:B,object:w,attributes:{},index:null}}function g(w,R,O,B){const K=s.attributes,Y=R.attributes;let X=0;const Q=O.getAttributes();for(const W in Q)if(Q[W].location>=0){const ue=K[W];let ke=Y[W];if(ke===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(ke=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(ke=w.instanceColor)),ue===void 0||ue.attribute!==ke||ke&&ue.data!==ke.data)return!0;X++}return s.attributesNum!==X||s.index!==B}function p(w,R,O,B){const K={},Y=R.attributes;let X=0;const Q=O.getAttributes();for(const W in Q)if(Q[W].location>=0){let ue=Y[W];ue===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(ue=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(ue=w.instanceColor));const ke={};ke.attribute=ue,ue&&ue.data&&(ke.data=ue.data),K[W]=ke,X++}s.attributes=K,s.attributesNum=X,s.index=B}function _(){const w=s.newAttributes;for(let R=0,O=w.length;R<O;R++)w[R]=0}function m(w){u(w,0)}function u(w,R){const O=s.newAttributes,B=s.enabledAttributes,K=s.attributeDivisors;O[w]=1,B[w]===0&&(n.enableVertexAttribArray(w),B[w]=1),K[w]!==R&&(n.vertexAttribDivisor(w,R),K[w]=R)}function v(){const w=s.newAttributes,R=s.enabledAttributes;for(let O=0,B=R.length;O<B;O++)R[O]!==w[O]&&(n.disableVertexAttribArray(O),R[O]=0)}function b(w,R,O,B,K,Y,X){X===!0?n.vertexAttribIPointer(w,R,O,K,Y):n.vertexAttribPointer(w,R,O,B,K,Y)}function y(w,R,O,B){_();const K=B.attributes,Y=O.getAttributes(),X=R.defaultAttributeValues;for(const Q in Y){const W=Y[Q];if(W.location>=0){let se=K[Q];if(se===void 0&&(Q==="instanceMatrix"&&w.instanceMatrix&&(se=w.instanceMatrix),Q==="instanceColor"&&w.instanceColor&&(se=w.instanceColor)),se!==void 0){const ue=se.normalized,ke=se.itemSize,He=e.get(se);if(He===void 0)continue;const dt=He.buffer,j=He.type,ne=He.bytesPerElement,xe=j===n.INT||j===n.UNSIGNED_INT||se.gpuType===Al;if(se.isInterleavedBufferAttribute){const ae=se.data,Ce=ae.stride,Ie=se.offset;if(ae.isInstancedInterleavedBuffer){for(let Ve=0;Ve<W.locationSize;Ve++)u(W.location+Ve,ae.meshPerAttribute);w.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Ve=0;Ve<W.locationSize;Ve++)m(W.location+Ve);n.bindBuffer(n.ARRAY_BUFFER,dt);for(let Ve=0;Ve<W.locationSize;Ve++)b(W.location+Ve,ke/W.locationSize,j,ue,Ce*ne,(Ie+ke/W.locationSize*Ve)*ne,xe)}else{if(se.isInstancedBufferAttribute){for(let ae=0;ae<W.locationSize;ae++)u(W.location+ae,se.meshPerAttribute);w.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ae=0;ae<W.locationSize;ae++)m(W.location+ae);n.bindBuffer(n.ARRAY_BUFFER,dt);for(let ae=0;ae<W.locationSize;ae++)b(W.location+ae,ke/W.locationSize,j,ue,ke*ne,ke/W.locationSize*ae*ne,xe)}}else if(X!==void 0){const ue=X[Q];if(ue!==void 0)switch(ue.length){case 2:n.vertexAttrib2fv(W.location,ue);break;case 3:n.vertexAttrib3fv(W.location,ue);break;case 4:n.vertexAttrib4fv(W.location,ue);break;default:n.vertexAttrib1fv(W.location,ue)}}}}v()}function D(){P();for(const w in i){const R=i[w];for(const O in R){const B=R[O];for(const K in B)d(B[K].object),delete B[K];delete R[O]}delete i[w]}}function C(w){if(i[w.id]===void 0)return;const R=i[w.id];for(const O in R){const B=R[O];for(const K in B)d(B[K].object),delete B[K];delete R[O]}delete i[w.id]}function T(w){for(const R in i){const O=i[R];if(O[w.id]===void 0)continue;const B=O[w.id];for(const K in B)d(B[K].object),delete B[K];delete O[w.id]}}function P(){x(),a=!0,s!==r&&(s=r,c(s.object))}function x(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:x,dispose:D,releaseStatesOfGeometry:C,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function wg(n,e,t){let i;function r(c){i=c}function s(c,d){n.drawArrays(i,c,d),t.update(d,i,1)}function a(c,d,h){h!==0&&(n.drawArraysInstanced(i,c,d,h),t.update(d,i,h))}function o(c,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,h);let g=0;for(let p=0;p<h;p++)g+=d[p];t.update(g,i,1)}function l(c,d,h,f){if(h===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<c.length;p++)a(c[p],d[p],f[p]);else{g.multiDrawArraysInstancedWEBGL(i,c,0,d,0,f,0,h);let p=0;for(let _=0;_<h;_++)p+=d[_]*f[_];t.update(p,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Mg(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(T){return!(T!==Tn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const P=T===xs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==ii&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Nn&&!P)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=p>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:g,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:D,maxSamples:C}}function kg(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new Li,o=new Ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const g=h.length!==0||f||i!==0||r;return r=f,i=h.length,g},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=d(h,f,0)},this.setState=function(h,f,g){const p=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,u=n.get(h);if(!r||p===null||p.length===0||s&&!m)s?d(null):c();else{const v=s?0:i,b=v*4;let y=u.clippingState||null;l.value=y,y=d(p,f,b,g);for(let D=0;D!==b;++D)y[D]=t[D];u.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(h,f,g,p){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=l.value,p!==!0||m===null){const u=g+_*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<u)&&(m=new Float32Array(u));for(let b=0,y=g;b!==_;++b,y+=4)a.copy(h[b]).applyMatrix4(v,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Eg(n){let e=new WeakMap;function t(a,o){return o===Oo?a.mapping=Ir:o===zo&&(a.mapping=Lr),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Oo||o===zo)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Ff(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class _h extends ph{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const xr=4,qc=[.125,.215,.35,.446,.526,.582],Oi=20,ao=new _h,jc=new ze;let oo=null,lo=0,co=0,ho=!1;const Ui=(1+Math.sqrt(5))/2,ur=1/Ui,Yc=[new L(-Ui,ur,0),new L(Ui,ur,0),new L(-ur,0,Ui),new L(ur,0,Ui),new L(0,Ui,-ur),new L(0,Ui,ur),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class Zc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){oo=this._renderer.getRenderTarget(),lo=this._renderer.getActiveCubeFace(),co=this._renderer.getActiveMipmapLevel(),ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$c(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(oo,lo,co),this._renderer.xr.enabled=ho,e.scissorTest=!1,js(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ir||e.mapping===Lr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),oo=this._renderer.getRenderTarget(),lo=this._renderer.getActiveCubeFace(),co=this._renderer.getActiveMipmapLevel(),ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:En,minFilter:En,generateMipmaps:!1,type:xs,format:Tn,colorSpace:Gr,depthBuffer:!1},r=Jc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jc(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Tg(s)),this._blurMaterial=Ag(s,e,t)}return r}_compileMaterial(e){const t=new kt(this._lodPlanes[0],e);this._renderer.compile(t,ao)}_sceneToCubeUV(e,t,i,r){const o=new Yt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(jc),d.toneMapping=bi,d.autoClear=!1;const g=new Fr({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),p=new kt(new Yi,g);let _=!1;const m=e.background;m?m.isColor&&(g.color.copy(m),e.background=null,_=!0):(g.color.copy(jc),_=!0);for(let u=0;u<6;u++){const v=u%3;v===0?(o.up.set(0,l[u],0),o.lookAt(c[u],0,0)):v===1?(o.up.set(0,0,l[u]),o.lookAt(0,c[u],0)):(o.up.set(0,l[u],0),o.lookAt(0,0,c[u]));const b=this._cubeSize;js(r,v*b,u>2?b:0,b,b),d.setRenderTarget(r),_&&d.render(p,o),d.render(e,o)}p.geometry.dispose(),p.material.dispose(),d.toneMapping=f,d.autoClear=h,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Ir||e.mapping===Lr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$c());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new kt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;js(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,ao)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Yc[(r-s-1)%Yc.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new kt(this._lodPlanes[r],c),f=c.uniforms,g=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*g):2*Math.PI/(2*Oi-1),_=s/p,m=isFinite(s)?1+Math.floor(d*_):Oi;m>Oi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Oi}`);const u=[];let v=0;for(let T=0;T<Oi;++T){const P=T/_,x=Math.exp(-P*P/2);u.push(x),T===0?v+=x:T<m&&(v+=2*x)}for(let T=0;T<u.length;T++)u[T]=u[T]/v;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=u,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:b}=this;f.dTheta.value=p,f.mipInt.value=b-i;const y=this._sizeLods[r],D=3*y*(r>b-xr?r-b+xr:0),C=4*(this._cubeSize-y);js(t,D,C,3*y,2*y),l.setRenderTarget(t),l.render(h,ao)}}function Tg(n){const e=[],t=[],i=[];let r=n;const s=n-xr+1+qc.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let l=1/o;a>n-xr?l=qc[a-n+xr-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),d=-c,h=1+c,f=[d,d,h,d,h,h,d,d,h,h,d,h],g=6,p=6,_=3,m=2,u=1,v=new Float32Array(_*p*g),b=new Float32Array(m*p*g),y=new Float32Array(u*p*g);for(let C=0;C<g;C++){const T=C%3*2/3-1,P=C>2?0:-1,x=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];v.set(x,_*p*C),b.set(f,m*p*C);const w=[C,C,C,C,C,C];y.set(w,u*p*C)}const D=new bn;D.setAttribute("position",new _n(v,_)),D.setAttribute("uv",new _n(b,m)),D.setAttribute("faceIndex",new _n(y,u)),e.push(D),r>xr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Jc(n,e,t){const i=new Ki(n,e,t);return i.texture.mapping=Ta,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function js(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Ag(n,e,t){const i=new Float32Array(Oi),r=new L(0,1,0);return new ki({name:"SphericalGaussianBlur",defines:{n:Oi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Nl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function $c(){return new ki({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Qc(){return new ki({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Nl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Cg(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Oo||l===zo,d=l===Ir||l===Lr;if(c||d){let h=e.get(o);const f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Zc(n)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const g=o.image;return c&&g&&g.height>0||d&&g&&r(g)?(t===null&&(t=new Zc(n)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let l=0;const c=6;for(let d=0;d<c;d++)o[d]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Rg(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&us("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Pg(n,e,t,i){const r={},s=new WeakMap;function a(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const p in f.attributes)e.remove(f.attributes[p]);for(const p in f.morphAttributes){const _=f.morphAttributes[p];for(let m=0,u=_.length;m<u;m++)e.remove(_[m])}f.removeEventListener("dispose",a),delete r[f.id];const g=s.get(f);g&&(e.remove(g),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,t.memory.geometries++),f}function l(h){const f=h.attributes;for(const p in f)e.update(f[p],n.ARRAY_BUFFER);const g=h.morphAttributes;for(const p in g){const _=g[p];for(let m=0,u=_.length;m<u;m++)e.update(_[m],n.ARRAY_BUFFER)}}function c(h){const f=[],g=h.index,p=h.attributes.position;let _=0;if(g!==null){const v=g.array;_=g.version;for(let b=0,y=v.length;b<y;b+=3){const D=v[b+0],C=v[b+1],T=v[b+2];f.push(D,C,C,T,T,D)}}else if(p!==void 0){const v=p.array;_=p.version;for(let b=0,y=v.length/3-1;b<y;b+=3){const D=b+0,C=b+1,T=b+2;f.push(D,C,C,T,T,D)}}else return;const m=new(ah(f)?uh:hh)(f,1);m.version=_;const u=s.get(h);u&&e.remove(u),s.set(h,m)}function d(h){const f=s.get(h);if(f){const g=h.index;g!==null&&f.version<g.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:d}}function Dg(n,e,t){let i;function r(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,g){n.drawElements(i,g,s,f*a),t.update(g,i,1)}function c(f,g,p){p!==0&&(n.drawElementsInstanced(i,g,s,f*a,p),t.update(g,i,p))}function d(f,g,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,s,f,0,p);let m=0;for(let u=0;u<p;u++)m+=g[u];t.update(m,i,1)}function h(f,g,p,_){if(p===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<f.length;u++)c(f[u]/a,g[u],_[u]);else{m.multiDrawElementsInstancedWEBGL(i,g,0,s,f,0,_,0,p);let u=0;for(let v=0;v<p;v++)u+=g[v]*_[v];t.update(u,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function Ig(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Lg(n,e,t){const i=new WeakMap,r=new ct;function s(a,o,l){const c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let f=i.get(o);if(f===void 0||f.count!==h){let w=function(){P.dispose(),i.delete(o),o.removeEventListener("dispose",w)};var g=w;f!==void 0&&f.texture.dispose();const p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let y=0;p===!0&&(y=1),_===!0&&(y=2),m===!0&&(y=3);let D=o.attributes.position.count*y,C=1;D>e.maxTextureSize&&(C=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);const T=new Float32Array(D*C*4*h),P=new lh(T,D,C,h);P.type=Nn,P.needsUpdate=!0;const x=y*4;for(let R=0;R<h;R++){const O=u[R],B=v[R],K=b[R],Y=D*C*4*R;for(let X=0;X<O.count;X++){const Q=X*x;p===!0&&(r.fromBufferAttribute(O,X),T[Y+Q+0]=r.x,T[Y+Q+1]=r.y,T[Y+Q+2]=r.z,T[Y+Q+3]=0),_===!0&&(r.fromBufferAttribute(B,X),T[Y+Q+4]=r.x,T[Y+Q+5]=r.y,T[Y+Q+6]=r.z,T[Y+Q+7]=0),m===!0&&(r.fromBufferAttribute(K,X),T[Y+Q+8]=r.x,T[Y+Q+9]=r.y,T[Y+Q+10]=r.z,T[Y+Q+11]=K.itemSize===4?r.w:1)}}f={count:h,texture:P,size:new Oe(D,C)},i.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let m=0;m<c.length;m++)p+=c[m];const _=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function Ug(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,d=l.geometry,h=e.get(l,d);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}class bh extends Kt{constructor(e,t,i,r,s,a,o,l,c,d=Tr){if(d!==Tr&&d!==Nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===Tr&&(i=Wi),i===void 0&&d===Nr&&(i=Ur),super(null,r,s,a,o,l,d,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:nn,this.minFilter=l!==void 0?l:nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const yh=new Kt,ed=new bh(1,1),vh=new lh,xh=new vf,Sh=new mh,td=[],nd=[],id=new Float32Array(16),rd=new Float32Array(9),sd=new Float32Array(4);function Wr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=td[r];if(s===void 0&&(s=new Float32Array(r),td[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function It(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Lt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ca(n,e){let t=nd[e];t===void 0&&(t=new Int32Array(e),nd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ng(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Fg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2fv(this.addr,e),Lt(t,e)}}function Bg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;n.uniform3fv(this.addr,e),Lt(t,e)}}function Og(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4fv(this.addr,e),Lt(t,e)}}function zg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(It(t,i))return;sd.set(i),n.uniformMatrix2fv(this.addr,!1,sd),Lt(t,i)}}function Gg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(It(t,i))return;rd.set(i),n.uniformMatrix3fv(this.addr,!1,rd),Lt(t,i)}}function Hg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(It(t,i))return;id.set(i),n.uniformMatrix4fv(this.addr,!1,id),Lt(t,i)}}function Vg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Wg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2iv(this.addr,e),Lt(t,e)}}function Kg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;n.uniform3iv(this.addr,e),Lt(t,e)}}function Xg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4iv(this.addr,e),Lt(t,e)}}function qg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function jg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2uiv(this.addr,e),Lt(t,e)}}function Yg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;n.uniform3uiv(this.addr,e),Lt(t,e)}}function Zg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4uiv(this.addr,e),Lt(t,e)}}function Jg(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(ed.compareFunction=sh,s=ed):s=yh,t.setTexture2D(e||s,r)}function $g(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||xh,r)}function Qg(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Sh,r)}function e_(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||vh,r)}function t_(n){switch(n){case 5126:return Ng;case 35664:return Fg;case 35665:return Bg;case 35666:return Og;case 35674:return zg;case 35675:return Gg;case 35676:return Hg;case 5124:case 35670:return Vg;case 35667:case 35671:return Wg;case 35668:case 35672:return Kg;case 35669:case 35673:return Xg;case 5125:return qg;case 36294:return jg;case 36295:return Yg;case 36296:return Zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Jg;case 35679:case 36299:case 36307:return $g;case 35680:case 36300:case 36308:case 36293:return Qg;case 36289:case 36303:case 36311:case 36292:return e_}}function n_(n,e){n.uniform1fv(this.addr,e)}function i_(n,e){const t=Wr(e,this.size,2);n.uniform2fv(this.addr,t)}function r_(n,e){const t=Wr(e,this.size,3);n.uniform3fv(this.addr,t)}function s_(n,e){const t=Wr(e,this.size,4);n.uniform4fv(this.addr,t)}function a_(n,e){const t=Wr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function o_(n,e){const t=Wr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function l_(n,e){const t=Wr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function c_(n,e){n.uniform1iv(this.addr,e)}function d_(n,e){n.uniform2iv(this.addr,e)}function h_(n,e){n.uniform3iv(this.addr,e)}function u_(n,e){n.uniform4iv(this.addr,e)}function f_(n,e){n.uniform1uiv(this.addr,e)}function p_(n,e){n.uniform2uiv(this.addr,e)}function m_(n,e){n.uniform3uiv(this.addr,e)}function g_(n,e){n.uniform4uiv(this.addr,e)}function __(n,e,t){const i=this.cache,r=e.length,s=Ca(t,r);It(i,s)||(n.uniform1iv(this.addr,s),Lt(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||yh,s[a])}function b_(n,e,t){const i=this.cache,r=e.length,s=Ca(t,r);It(i,s)||(n.uniform1iv(this.addr,s),Lt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||xh,s[a])}function y_(n,e,t){const i=this.cache,r=e.length,s=Ca(t,r);It(i,s)||(n.uniform1iv(this.addr,s),Lt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Sh,s[a])}function v_(n,e,t){const i=this.cache,r=e.length,s=Ca(t,r);It(i,s)||(n.uniform1iv(this.addr,s),Lt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||vh,s[a])}function x_(n){switch(n){case 5126:return n_;case 35664:return i_;case 35665:return r_;case 35666:return s_;case 35674:return a_;case 35675:return o_;case 35676:return l_;case 5124:case 35670:return c_;case 35667:case 35671:return d_;case 35668:case 35672:return h_;case 35669:case 35673:return u_;case 5125:return f_;case 36294:return p_;case 36295:return m_;case 36296:return g_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return b_;case 35680:case 36300:case 36308:case 36293:return y_;case 36289:case 36303:case 36311:case 36292:return v_}}class S_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=t_(t.type)}}class w_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=x_(t.type)}}class M_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const uo=/(\w+)(\])?(\[|\.)?/g;function ad(n,e){n.seq.push(e),n.map[e.id]=e}function k_(n,e,t){const i=n.name,r=i.length;for(uo.lastIndex=0;;){const s=uo.exec(i),a=uo.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){ad(t,c===void 0?new S_(o,n,e):new w_(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new M_(o),ad(t,h)),t=h}}}class da{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);k_(s,a,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function od(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const E_=37297;let T_=0;function A_(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const ld=new Ne;function C_(n){$e._getMatrix(ld,$e.workingColorSpace,n);const e=`mat3( ${ld.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(n)){case Aa:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function cd(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+A_(n.getShaderSource(e),a)}else return r}function R_(n,e){const t=C_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function P_(n,e){let t;switch(e){case Xu:t="Linear";break;case qu:t="Reinhard";break;case ju:t="Cineon";break;case Yu:t="ACESFilmic";break;case Ju:t="AgX";break;case $u:t="Neutral";break;case Zu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ys=new L;function D_(){$e.getLuminanceCoefficients(Ys);const n=Ys.x.toFixed(4),e=Ys.y.toFixed(4),t=Ys.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function I_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fs).join(`
`)}function L_(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function U_(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function fs(n){return n!==""}function dd(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const N_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ml(n){return n.replace(N_,B_)}const F_=new Map;function B_(n,e){let t=Be[e];if(t===void 0){const i=F_.get(e);if(i!==void 0)t=Be[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ml(t)}const O_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ud(n){return n.replace(O_,z_)}function z_(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function fd(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function G_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===El?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===ku?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Zn&&(e="SHADOWMAP_TYPE_VSM"),e}function H_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ir:case Lr:e="ENVMAP_TYPE_CUBE";break;case Ta:e="ENVMAP_TYPE_CUBE_UV";break}return e}function V_(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Lr:e="ENVMAP_MODE_REFRACTION";break}return e}function W_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Tl:e="ENVMAP_BLENDING_MULTIPLY";break;case Wu:e="ENVMAP_BLENDING_MIX";break;case Ku:e="ENVMAP_BLENDING_ADD";break}return e}function K_(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function X_(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=G_(t),c=H_(t),d=V_(t),h=W_(t),f=K_(t),g=I_(t),p=L_(s),_=r.createProgram();let m,u,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(fs).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(fs).join(`
`),u.length>0&&(u+=`
`)):(m=[fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fs).join(`
`),u=[fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?Be.tonemapping_pars_fragment:"",t.toneMapping!==bi?P_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,R_("linearToOutputTexel",t.outputColorSpace),D_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fs).join(`
`)),a=ml(a),a=dd(a,t),a=hd(a,t),o=ml(o),o=dd(o,t),o=hd(o,t),a=ud(a),o=ud(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",t.glslVersion===Ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const b=v+m+a,y=v+u+o,D=od(r,r.VERTEX_SHADER,b),C=od(r,r.FRAGMENT_SHADER,y);r.attachShader(_,D),r.attachShader(_,C),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function T(R){if(n.debug.checkShaderErrors){const O=r.getProgramInfoLog(_).trim(),B=r.getShaderInfoLog(D).trim(),K=r.getShaderInfoLog(C).trim();let Y=!0,X=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,D,C);else{const Q=cd(r,D,"vertex"),W=cd(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+Q+`
`+W)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(B===""||K==="")&&(X=!1);X&&(R.diagnostics={runnable:Y,programLog:O,vertexShader:{log:B,prefix:m},fragmentShader:{log:K,prefix:u}})}r.deleteShader(D),r.deleteShader(C),P=new da(r,_),x=U_(r,_)}let P;this.getUniforms=function(){return P===void 0&&T(this),P};let x;this.getAttributes=function(){return x===void 0&&T(this),x};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=r.getProgramParameter(_,E_)),w},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=T_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=C,this}let q_=0;class j_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Y_(e),t.set(e,i)),i}}class Y_{constructor(e){this.id=q_++,this.code=e,this.usedTimes=0}}function Z_(n,e,t,i,r,s,a){const o=new ch,l=new j_,c=new Set,d=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures;let g=r.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,w,R,O,B){const K=O.fog,Y=B.geometry,X=x.isMeshStandardMaterial?O.environment:null,Q=(x.isMeshStandardMaterial?t:e).get(x.envMap||X),W=Q&&Q.mapping===Ta?Q.image.height:null,se=p[x.type];x.precision!==null&&(g=r.getMaxPrecision(x.precision),g!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",g,"instead."));const ue=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ke=ue!==void 0?ue.length:0;let He=0;Y.morphAttributes.position!==void 0&&(He=1),Y.morphAttributes.normal!==void 0&&(He=2),Y.morphAttributes.color!==void 0&&(He=3);let dt,j,ne,xe;if(se){const at=Dn[se];dt=at.vertexShader,j=at.fragmentShader}else dt=x.vertexShader,j=x.fragmentShader,l.update(x),ne=l.getVertexShaderID(x),xe=l.getFragmentShaderID(x);const ae=n.getRenderTarget(),Ce=n.state.buffers.depth.getReversed(),Ie=B.isInstancedMesh===!0,Ve=B.isBatchedMesh===!0,vt=!!x.map,Ye=!!x.matcap,Mt=!!Q,F=!!x.aoMap,un=!!x.lightMap,Xe=!!x.bumpMap,qe=!!x.normalMap,Te=!!x.displacementMap,mt=!!x.emissiveMap,Ee=!!x.metalnessMap,A=!!x.roughnessMap,S=x.anisotropy>0,z=x.clearcoat>0,Z=x.dispersion>0,$=x.iridescence>0,q=x.sheen>0,we=x.transmission>0,oe=S&&!!x.anisotropyMap,fe=z&&!!x.clearcoatMap,Ze=z&&!!x.clearcoatNormalMap,ee=z&&!!x.clearcoatRoughnessMap,pe=$&&!!x.iridescenceMap,Ae=$&&!!x.iridescenceThicknessMap,Re=q&&!!x.sheenColorMap,me=q&&!!x.sheenRoughnessMap,je=!!x.specularMap,Fe=!!x.specularColorMap,ht=!!x.specularIntensityMap,I=we&&!!x.transmissionMap,re=we&&!!x.thicknessMap,V=!!x.gradientMap,J=!!x.alphaMap,de=x.alphaTest>0,le=!!x.alphaHash,Le=!!x.extensions;let wt=bi;x.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(wt=n.toneMapping);const Ot={shaderID:se,shaderType:x.type,shaderName:x.name,vertexShader:dt,fragmentShader:j,defines:x.defines,customVertexShaderID:ne,customFragmentShaderID:xe,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:g,batching:Ve,batchingColor:Ve&&B._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&B.instanceColor!==null,instancingMorph:Ie&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ae===null?n.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Gr,alphaToCoverage:!!x.alphaToCoverage,map:vt,matcap:Ye,envMap:Mt,envMapMode:Mt&&Q.mapping,envMapCubeUVHeight:W,aoMap:F,lightMap:un,bumpMap:Xe,normalMap:qe,displacementMap:f&&Te,emissiveMap:mt,normalMapObjectSpace:qe&&x.normalMapType===nf,normalMapTangentSpace:qe&&x.normalMapType===rh,metalnessMap:Ee,roughnessMap:A,anisotropy:S,anisotropyMap:oe,clearcoat:z,clearcoatMap:fe,clearcoatNormalMap:Ze,clearcoatRoughnessMap:ee,dispersion:Z,iridescence:$,iridescenceMap:pe,iridescenceThicknessMap:Ae,sheen:q,sheenColorMap:Re,sheenRoughnessMap:me,specularMap:je,specularColorMap:Fe,specularIntensityMap:ht,transmission:we,transmissionMap:I,thicknessMap:re,gradientMap:V,opaque:x.transparent===!1&&x.blending===Er&&x.alphaToCoverage===!1,alphaMap:J,alphaTest:de,alphaHash:le,combine:x.combine,mapUv:vt&&_(x.map.channel),aoMapUv:F&&_(x.aoMap.channel),lightMapUv:un&&_(x.lightMap.channel),bumpMapUv:Xe&&_(x.bumpMap.channel),normalMapUv:qe&&_(x.normalMap.channel),displacementMapUv:Te&&_(x.displacementMap.channel),emissiveMapUv:mt&&_(x.emissiveMap.channel),metalnessMapUv:Ee&&_(x.metalnessMap.channel),roughnessMapUv:A&&_(x.roughnessMap.channel),anisotropyMapUv:oe&&_(x.anisotropyMap.channel),clearcoatMapUv:fe&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:Ze&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:me&&_(x.sheenRoughnessMap.channel),specularMapUv:je&&_(x.specularMap.channel),specularColorMapUv:Fe&&_(x.specularColorMap.channel),specularIntensityMapUv:ht&&_(x.specularIntensityMap.channel),transmissionMapUv:I&&_(x.transmissionMap.channel),thicknessMapUv:re&&_(x.thicknessMap.channel),alphaMapUv:J&&_(x.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(qe||S),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!Y.attributes.uv&&(vt||J),fog:!!K,useFog:x.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ce,skinning:B.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:ke,morphTextureStride:He,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:wt,decodeVideoTexture:vt&&x.map.isVideoTexture===!0&&$e.getTransfer(x.map.colorSpace)===ot,decodeVideoTextureEmissive:mt&&x.emissiveMap.isVideoTexture===!0&&$e.getTransfer(x.emissiveMap.colorSpace)===ot,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===kn,flipSided:x.side===tn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Le&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&x.extensions.multiDraw===!0||Ve)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ot.vertexUv1s=c.has(1),Ot.vertexUv2s=c.has(2),Ot.vertexUv3s=c.has(3),c.clear(),Ot}function u(x){const w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(const R in x.defines)w.push(R),w.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(v(w,x),b(w,x),w.push(n.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function v(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapCubeUVHeight),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.morphAttributeCount),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function b(x,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reverseDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),x.push(o.mask)}function y(x){const w=p[x.type];let R;if(w){const O=Dn[w];R=If.clone(O.uniforms)}else R=x.uniforms;return R}function D(x,w){let R;for(let O=0,B=d.length;O<B;O++){const K=d[O];if(K.cacheKey===w){R=K,++R.usedTimes;break}}return R===void 0&&(R=new X_(n,w,x,s),d.push(R)),R}function C(x){if(--x.usedTimes===0){const w=d.indexOf(x);d[w]=d[d.length-1],d.pop(),x.destroy()}}function T(x){l.remove(x)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:y,acquireProgram:D,releaseProgram:C,releaseShaderCache:T,programs:d,dispose:P}}function J_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function $_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function pd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function md(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(h,f,g,p,_,m){let u=n[e];return u===void 0?(u={id:h.id,object:h,geometry:f,material:g,groupOrder:p,renderOrder:h.renderOrder,z:_,group:m},n[e]=u):(u.id=h.id,u.object=h,u.geometry=f,u.material=g,u.groupOrder=p,u.renderOrder=h.renderOrder,u.z=_,u.group=m),e++,u}function o(h,f,g,p,_,m){const u=a(h,f,g,p,_,m);g.transmission>0?i.push(u):g.transparent===!0?r.push(u):t.push(u)}function l(h,f,g,p,_,m){const u=a(h,f,g,p,_,m);g.transmission>0?i.unshift(u):g.transparent===!0?r.unshift(u):t.unshift(u)}function c(h,f){t.length>1&&t.sort(h||$_),i.length>1&&i.sort(f||pd),r.length>1&&r.sort(f||pd)}function d(){for(let h=e,f=n.length;h<f;h++){const g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:d,sort:c}}function Q_(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new md,n.set(i,[a])):r>=s.length?(a=new md,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function e0(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new ze};break;case"SpotLight":t={position:new L,direction:new L,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function t0(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let n0=0;function i0(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function r0(n){const e=new e0,t=t0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);const r=new L,s=new tt,a=new tt;function o(c){let d=0,h=0,f=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let g=0,p=0,_=0,m=0,u=0,v=0,b=0,y=0,D=0,C=0,T=0;c.sort(i0);for(let x=0,w=c.length;x<w;x++){const R=c[x],O=R.color,B=R.intensity,K=R.distance,Y=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)d+=O.r*B,h+=O.g*B,f+=O.b*B;else if(R.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(R.sh.coefficients[X],B);T++}else if(R.isDirectionalLight){const X=e.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const Q=R.shadow,W=t.get(R);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,i.directionalShadow[g]=W,i.directionalShadowMap[g]=Y,i.directionalShadowMatrix[g]=R.shadow.matrix,v++}i.directional[g]=X,g++}else if(R.isSpotLight){const X=e.get(R);X.position.setFromMatrixPosition(R.matrixWorld),X.color.copy(O).multiplyScalar(B),X.distance=K,X.coneCos=Math.cos(R.angle),X.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),X.decay=R.decay,i.spot[_]=X;const Q=R.shadow;if(R.map&&(i.spotLightMap[D]=R.map,D++,Q.updateMatrices(R),R.castShadow&&C++),i.spotLightMatrix[_]=Q.matrix,R.castShadow){const W=t.get(R);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,i.spotShadow[_]=W,i.spotShadowMap[_]=Y,y++}_++}else if(R.isRectAreaLight){const X=e.get(R);X.color.copy(O).multiplyScalar(B),X.halfWidth.set(R.width*.5,0,0),X.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=X,m++}else if(R.isPointLight){const X=e.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),X.distance=R.distance,X.decay=R.decay,R.castShadow){const Q=R.shadow,W=t.get(R);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,W.shadowCameraNear=Q.camera.near,W.shadowCameraFar=Q.camera.far,i.pointShadow[p]=W,i.pointShadowMap[p]=Y,i.pointShadowMatrix[p]=R.shadow.matrix,b++}i.point[p]=X,p++}else if(R.isHemisphereLight){const X=e.get(R);X.skyColor.copy(R.color).multiplyScalar(B),X.groundColor.copy(R.groundColor).multiplyScalar(B),i.hemi[u]=X,u++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ie.LTC_FLOAT_1,i.rectAreaLTC2=ie.LTC_FLOAT_2):(i.rectAreaLTC1=ie.LTC_HALF_1,i.rectAreaLTC2=ie.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=f;const P=i.hash;(P.directionalLength!==g||P.pointLength!==p||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==u||P.numDirectionalShadows!==v||P.numPointShadows!==b||P.numSpotShadows!==y||P.numSpotMaps!==D||P.numLightProbes!==T)&&(i.directional.length=g,i.spot.length=_,i.rectArea.length=m,i.point.length=p,i.hemi.length=u,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=y+D-C,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=T,P.directionalLength=g,P.pointLength=p,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=u,P.numDirectionalShadows=v,P.numPointShadows=b,P.numSpotShadows=y,P.numSpotMaps=D,P.numLightProbes=T,i.version=n0++)}function l(c,d){let h=0,f=0,g=0,p=0,_=0;const m=d.matrixWorldInverse;for(let u=0,v=c.length;u<v;u++){const b=c[u];if(b.isDirectionalLight){const y=i.directional[h];y.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),h++}else if(b.isSpotLight){const y=i.spot[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),g++}else if(b.isRectAreaLight){const y=i.rectArea[p];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),a.identity(),s.copy(b.matrixWorld),s.premultiply(m),a.extractRotation(s),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),p++}else if(b.isPointLight){const y=i.point[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){const y=i.hemi[_];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:i}}function gd(n){const e=new r0(n),t=[],i=[];function r(d){c.camera=d,t.length=0,i.length=0}function s(d){t.push(d)}function a(d){i.push(d)}function o(){e.setup(t)}function l(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function s0(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new gd(n),e.set(r,[o])):s>=a.length?(o=new gd(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}class a0 extends Vr{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ef,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class o0 extends Vr{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const l0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function d0(n,e,t){let i=new Ul;const r=new Oe,s=new Oe,a=new ct,o=new a0({depthPacking:tf}),l=new o0,c={},d=t.maxTextureSize,h={[Mi]:tn,[tn]:Mi,[kn]:kn},f=new ki({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:l0,fragmentShader:c0}),g=f.clone();g.defines.HORIZONTAL_PASS=1;const p=new bn;p.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new kt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=El;let u=this.type;this.render=function(C,T,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const x=n.getRenderTarget(),w=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),O=n.state;O.setBlending(_i),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const B=u!==Zn&&this.type===Zn,K=u===Zn&&this.type!==Zn;for(let Y=0,X=C.length;Y<X;Y++){const Q=C[Y],W=Q.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);const se=W.getFrameExtents();if(r.multiply(se),s.copy(W.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/se.x),r.x=s.x*se.x,W.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/se.y),r.y=s.y*se.y,W.mapSize.y=s.y)),W.map===null||B===!0||K===!0){const ke=this.type!==Zn?{minFilter:nn,magFilter:nn}:{};W.map!==null&&W.map.dispose(),W.map=new Ki(r.x,r.y,ke),W.map.texture.name=Q.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const ue=W.getViewportCount();for(let ke=0;ke<ue;ke++){const He=W.getViewport(ke);a.set(s.x*He.x,s.y*He.y,s.x*He.z,s.y*He.w),O.viewport(a),W.updateMatrices(Q,ke),i=W.getFrustum(),y(T,P,W.camera,Q,this.type)}W.isPointLightShadow!==!0&&this.type===Zn&&v(W,P),W.needsUpdate=!1}u=this.type,m.needsUpdate=!1,n.setRenderTarget(x,w,R)};function v(C,T){const P=e.update(_);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,g.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Ki(r.x,r.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(T,null,P,f,_,null),g.uniforms.shadow_pass.value=C.mapPass.texture,g.uniforms.resolution.value=C.mapSize,g.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(T,null,P,g,_,null)}function b(C,T,P,x){let w=null;const R=P.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(R!==void 0)w=R;else if(w=P.isPointLight===!0?l:o,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const O=w.uuid,B=T.uuid;let K=c[O];K===void 0&&(K={},c[O]=K);let Y=K[B];Y===void 0&&(Y=w.clone(),K[B]=Y,T.addEventListener("dispose",D)),w=Y}if(w.visible=T.visible,w.wireframe=T.wireframe,x===Zn?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:h[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,P.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const O=n.properties.get(w);O.light=P}return w}function y(C,T,P,x,w){if(C.visible===!1)return;if(C.layers.test(T.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&w===Zn)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,C.matrixWorld);const B=e.update(C),K=C.material;if(Array.isArray(K)){const Y=B.groups;for(let X=0,Q=Y.length;X<Q;X++){const W=Y[X],se=K[W.materialIndex];if(se&&se.visible){const ue=b(C,se,x,w);C.onBeforeShadow(n,C,T,P,B,ue,W),n.renderBufferDirect(P,null,B,ue,C,W),C.onAfterShadow(n,C,T,P,B,ue,W)}}}else if(K.visible){const Y=b(C,K,x,w);C.onBeforeShadow(n,C,T,P,B,Y,null),n.renderBufferDirect(P,null,B,Y,C,null),C.onAfterShadow(n,C,T,P,B,Y,null)}}const O=C.children;for(let B=0,K=O.length;B<K;B++)y(O[B],T,P,x,w)}function D(C){C.target.removeEventListener("dispose",D);for(const P in c){const x=c[P],w=C.target.uuid;w in x&&(x[w].dispose(),delete x[w])}}}const h0={[Do]:Io,[Lo]:Fo,[Uo]:Bo,[Dr]:No,[Io]:Do,[Fo]:Lo,[Bo]:Uo,[No]:Dr};function u0(n,e){function t(){let I=!1;const re=new ct;let V=null;const J=new ct(0,0,0,0);return{setMask:function(de){V!==de&&!I&&(n.colorMask(de,de,de,de),V=de)},setLocked:function(de){I=de},setClear:function(de,le,Le,wt,Ot){Ot===!0&&(de*=wt,le*=wt,Le*=wt),re.set(de,le,Le,wt),J.equals(re)===!1&&(n.clearColor(de,le,Le,wt),J.copy(re))},reset:function(){I=!1,V=null,J.set(-1,0,0,0)}}}function i(){let I=!1,re=!1,V=null,J=null,de=null;return{setReversed:function(le){if(re!==le){const Le=e.get("EXT_clip_control");re?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT);const wt=de;de=null,this.setClear(wt)}re=le},getReversed:function(){return re},setTest:function(le){le?ae(n.DEPTH_TEST):Ce(n.DEPTH_TEST)},setMask:function(le){V!==le&&!I&&(n.depthMask(le),V=le)},setFunc:function(le){if(re&&(le=h0[le]),J!==le){switch(le){case Do:n.depthFunc(n.NEVER);break;case Io:n.depthFunc(n.ALWAYS);break;case Lo:n.depthFunc(n.LESS);break;case Dr:n.depthFunc(n.LEQUAL);break;case Uo:n.depthFunc(n.EQUAL);break;case No:n.depthFunc(n.GEQUAL);break;case Fo:n.depthFunc(n.GREATER);break;case Bo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}J=le}},setLocked:function(le){I=le},setClear:function(le){de!==le&&(re&&(le=1-le),n.clearDepth(le),de=le)},reset:function(){I=!1,V=null,J=null,de=null,re=!1}}}function r(){let I=!1,re=null,V=null,J=null,de=null,le=null,Le=null,wt=null,Ot=null;return{setTest:function(at){I||(at?ae(n.STENCIL_TEST):Ce(n.STENCIL_TEST))},setMask:function(at){re!==at&&!I&&(n.stencilMask(at),re=at)},setFunc:function(at,yn,Gn){(V!==at||J!==yn||de!==Gn)&&(n.stencilFunc(at,yn,Gn),V=at,J=yn,de=Gn)},setOp:function(at,yn,Gn){(le!==at||Le!==yn||wt!==Gn)&&(n.stencilOp(at,yn,Gn),le=at,Le=yn,wt=Gn)},setLocked:function(at){I=at},setClear:function(at){Ot!==at&&(n.clearStencil(at),Ot=at)},reset:function(){I=!1,re=null,V=null,J=null,de=null,le=null,Le=null,wt=null,Ot=null}}}const s=new t,a=new i,o=new r,l=new WeakMap,c=new WeakMap;let d={},h={},f=new WeakMap,g=[],p=null,_=!1,m=null,u=null,v=null,b=null,y=null,D=null,C=null,T=new ze(0,0,0),P=0,x=!1,w=null,R=null,O=null,B=null,K=null;const Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,Q=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),X=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),X=Q>=2);let se=null,ue={};const ke=n.getParameter(n.SCISSOR_BOX),He=n.getParameter(n.VIEWPORT),dt=new ct().fromArray(ke),j=new ct().fromArray(He);function ne(I,re,V,J){const de=new Uint8Array(4),le=n.createTexture();n.bindTexture(I,le),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Le=0;Le<V;Le++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(re,0,n.RGBA,1,1,J,0,n.RGBA,n.UNSIGNED_BYTE,de):n.texImage2D(re+Le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,de);return le}const xe={};xe[n.TEXTURE_2D]=ne(n.TEXTURE_2D,n.TEXTURE_2D,1),xe[n.TEXTURE_CUBE_MAP]=ne(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[n.TEXTURE_2D_ARRAY]=ne(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),xe[n.TEXTURE_3D]=ne(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ae(n.DEPTH_TEST),a.setFunc(Dr),Xe(!1),qe(Sc),ae(n.CULL_FACE),F(_i);function ae(I){d[I]!==!0&&(n.enable(I),d[I]=!0)}function Ce(I){d[I]!==!1&&(n.disable(I),d[I]=!1)}function Ie(I,re){return h[I]!==re?(n.bindFramebuffer(I,re),h[I]=re,I===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=re),I===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=re),!0):!1}function Ve(I,re){let V=g,J=!1;if(I){V=f.get(re),V===void 0&&(V=[],f.set(re,V));const de=I.textures;if(V.length!==de.length||V[0]!==n.COLOR_ATTACHMENT0){for(let le=0,Le=de.length;le<Le;le++)V[le]=n.COLOR_ATTACHMENT0+le;V.length=de.length,J=!0}}else V[0]!==n.BACK&&(V[0]=n.BACK,J=!0);J&&n.drawBuffers(V)}function vt(I){return p!==I?(n.useProgram(I),p=I,!0):!1}const Ye={[Bi]:n.FUNC_ADD,[Tu]:n.FUNC_SUBTRACT,[Au]:n.FUNC_REVERSE_SUBTRACT};Ye[Cu]=n.MIN,Ye[Ru]=n.MAX;const Mt={[Pu]:n.ZERO,[Du]:n.ONE,[Iu]:n.SRC_COLOR,[Ro]:n.SRC_ALPHA,[Ou]:n.SRC_ALPHA_SATURATE,[Fu]:n.DST_COLOR,[Uu]:n.DST_ALPHA,[Lu]:n.ONE_MINUS_SRC_COLOR,[Po]:n.ONE_MINUS_SRC_ALPHA,[Bu]:n.ONE_MINUS_DST_COLOR,[Nu]:n.ONE_MINUS_DST_ALPHA,[zu]:n.CONSTANT_COLOR,[Gu]:n.ONE_MINUS_CONSTANT_COLOR,[Hu]:n.CONSTANT_ALPHA,[Vu]:n.ONE_MINUS_CONSTANT_ALPHA};function F(I,re,V,J,de,le,Le,wt,Ot,at){if(I===_i){_===!0&&(Ce(n.BLEND),_=!1);return}if(_===!1&&(ae(n.BLEND),_=!0),I!==Eu){if(I!==m||at!==x){if((u!==Bi||y!==Bi)&&(n.blendEquation(n.FUNC_ADD),u=Bi,y=Bi),at)switch(I){case Er:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ua:n.blendFunc(n.ONE,n.ONE);break;case wc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Mc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Er:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ua:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case wc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Mc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}v=null,b=null,D=null,C=null,T.set(0,0,0),P=0,m=I,x=at}return}de=de||re,le=le||V,Le=Le||J,(re!==u||de!==y)&&(n.blendEquationSeparate(Ye[re],Ye[de]),u=re,y=de),(V!==v||J!==b||le!==D||Le!==C)&&(n.blendFuncSeparate(Mt[V],Mt[J],Mt[le],Mt[Le]),v=V,b=J,D=le,C=Le),(wt.equals(T)===!1||Ot!==P)&&(n.blendColor(wt.r,wt.g,wt.b,Ot),T.copy(wt),P=Ot),m=I,x=!1}function un(I,re){I.side===kn?Ce(n.CULL_FACE):ae(n.CULL_FACE);let V=I.side===tn;re&&(V=!V),Xe(V),I.blending===Er&&I.transparent===!1?F(_i):F(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);const J=I.stencilWrite;o.setTest(J),J&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),mt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ae(n.SAMPLE_ALPHA_TO_COVERAGE):Ce(n.SAMPLE_ALPHA_TO_COVERAGE)}function Xe(I){w!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),w=I)}function qe(I){I!==wu?(ae(n.CULL_FACE),I!==R&&(I===Sc?n.cullFace(n.BACK):I===Mu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ce(n.CULL_FACE),R=I}function Te(I){I!==O&&(X&&n.lineWidth(I),O=I)}function mt(I,re,V){I?(ae(n.POLYGON_OFFSET_FILL),(B!==re||K!==V)&&(n.polygonOffset(re,V),B=re,K=V)):Ce(n.POLYGON_OFFSET_FILL)}function Ee(I){I?ae(n.SCISSOR_TEST):Ce(n.SCISSOR_TEST)}function A(I){I===void 0&&(I=n.TEXTURE0+Y-1),se!==I&&(n.activeTexture(I),se=I)}function S(I,re,V){V===void 0&&(se===null?V=n.TEXTURE0+Y-1:V=se);let J=ue[V];J===void 0&&(J={type:void 0,texture:void 0},ue[V]=J),(J.type!==I||J.texture!==re)&&(se!==V&&(n.activeTexture(V),se=V),n.bindTexture(I,re||xe[I]),J.type=I,J.texture=re)}function z(){const I=ue[se];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Z(){try{n.compressedTexImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function $(){try{n.compressedTexImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function q(){try{n.texSubImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function we(){try{n.texSubImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function oe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function fe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ze(){try{n.texStorage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ee(){try{n.texStorage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function pe(){try{n.texImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ae(){try{n.texImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Re(I){dt.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),dt.copy(I))}function me(I){j.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),j.copy(I))}function je(I,re){let V=c.get(re);V===void 0&&(V=new WeakMap,c.set(re,V));let J=V.get(I);J===void 0&&(J=n.getUniformBlockIndex(re,I.name),V.set(I,J))}function Fe(I,re){const J=c.get(re).get(I);l.get(re)!==J&&(n.uniformBlockBinding(re,J,I.__bindingPointIndex),l.set(re,J))}function ht(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},se=null,ue={},h={},f=new WeakMap,g=[],p=null,_=!1,m=null,u=null,v=null,b=null,y=null,D=null,C=null,T=new ze(0,0,0),P=0,x=!1,w=null,R=null,O=null,B=null,K=null,dt.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ae,disable:Ce,bindFramebuffer:Ie,drawBuffers:Ve,useProgram:vt,setBlending:F,setMaterial:un,setFlipSided:Xe,setCullFace:qe,setLineWidth:Te,setPolygonOffset:mt,setScissorTest:Ee,activeTexture:A,bindTexture:S,unbindTexture:z,compressedTexImage2D:Z,compressedTexImage3D:$,texImage2D:pe,texImage3D:Ae,updateUBOMapping:je,uniformBlockBinding:Fe,texStorage2D:Ze,texStorage3D:ee,texSubImage2D:q,texSubImage3D:we,compressedTexSubImage2D:oe,compressedTexSubImage3D:fe,scissor:Re,viewport:me,reset:ht}}function _d(n,e,t,i){const r=f0(i);switch(t){case $d:return n*e;case eh:return n*e;case th:return n*e*2;case Pl:return n*e/r.components*r.byteLength;case Dl:return n*e/r.components*r.byteLength;case nh:return n*e*2/r.components*r.byteLength;case Il:return n*e*2/r.components*r.byteLength;case Qd:return n*e*3/r.components*r.byteLength;case Tn:return n*e*4/r.components*r.byteLength;case Ll:return n*e*4/r.components*r.byteLength;case sa:case aa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case oa:case la:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vo:case Ko:return Math.max(n,16)*Math.max(e,8)/4;case Ho:case Wo:return Math.max(n,8)*Math.max(e,8)/2;case Xo:case qo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case jo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Jo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case $o:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Qo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case el:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case tl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case nl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case il:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case rl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case sl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case al:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ol:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ll:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ca:case cl:case dl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ih:case hl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ul:case fl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function f0(n){switch(n){case ii:case Yd:return{byteLength:1,components:1};case bs:case Zd:case xs:return{byteLength:2,components:1};case Cl:case Rl:return{byteLength:2,components:4};case Wi:case Al:case Nn:return{byteLength:4,components:1};case Jd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function p0(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Oe,d=new WeakMap;let h;const f=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,S){return g?new OffscreenCanvas(A,S):ga("canvas")}function _(A,S,z){let Z=1;const $=Ee(A);if(($.width>z||$.height>z)&&(Z=z/Math.max($.width,$.height)),Z<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const q=Math.floor(Z*$.width),we=Math.floor(Z*$.height);h===void 0&&(h=p(q,we));const oe=S?p(q,we):h;return oe.width=q,oe.height=we,oe.getContext("2d").drawImage(A,0,0,q,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+q+"x"+we+")."),oe}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),A;return A}function m(A){return A.generateMipmaps}function u(A){n.generateMipmap(A)}function v(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(A,S,z,Z,$=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let q=S;if(S===n.RED&&(z===n.FLOAT&&(q=n.R32F),z===n.HALF_FLOAT&&(q=n.R16F),z===n.UNSIGNED_BYTE&&(q=n.R8)),S===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(q=n.R8UI),z===n.UNSIGNED_SHORT&&(q=n.R16UI),z===n.UNSIGNED_INT&&(q=n.R32UI),z===n.BYTE&&(q=n.R8I),z===n.SHORT&&(q=n.R16I),z===n.INT&&(q=n.R32I)),S===n.RG&&(z===n.FLOAT&&(q=n.RG32F),z===n.HALF_FLOAT&&(q=n.RG16F),z===n.UNSIGNED_BYTE&&(q=n.RG8)),S===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(q=n.RG8UI),z===n.UNSIGNED_SHORT&&(q=n.RG16UI),z===n.UNSIGNED_INT&&(q=n.RG32UI),z===n.BYTE&&(q=n.RG8I),z===n.SHORT&&(q=n.RG16I),z===n.INT&&(q=n.RG32I)),S===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(q=n.RGB8UI),z===n.UNSIGNED_SHORT&&(q=n.RGB16UI),z===n.UNSIGNED_INT&&(q=n.RGB32UI),z===n.BYTE&&(q=n.RGB8I),z===n.SHORT&&(q=n.RGB16I),z===n.INT&&(q=n.RGB32I)),S===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),z===n.UNSIGNED_INT&&(q=n.RGBA32UI),z===n.BYTE&&(q=n.RGBA8I),z===n.SHORT&&(q=n.RGBA16I),z===n.INT&&(q=n.RGBA32I)),S===n.RGB&&z===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),S===n.RGBA){const we=$?Aa:$e.getTransfer(Z);z===n.FLOAT&&(q=n.RGBA32F),z===n.HALF_FLOAT&&(q=n.RGBA16F),z===n.UNSIGNED_BYTE&&(q=we===ot?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function y(A,S){let z;return A?S===null||S===Wi||S===Ur?z=n.DEPTH24_STENCIL8:S===Nn?z=n.DEPTH32F_STENCIL8:S===bs&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Wi||S===Ur?z=n.DEPTH_COMPONENT24:S===Nn?z=n.DEPTH_COMPONENT32F:S===bs&&(z=n.DEPTH_COMPONENT16),z}function D(A,S){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==nn&&A.minFilter!==En?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function C(A){const S=A.target;S.removeEventListener("dispose",C),P(S),S.isVideoTexture&&d.delete(S)}function T(A){const S=A.target;S.removeEventListener("dispose",T),w(S)}function P(A){const S=i.get(A);if(S.__webglInit===void 0)return;const z=A.source,Z=f.get(z);if(Z){const $=Z[S.__cacheKey];$.usedTimes--,$.usedTimes===0&&x(A),Object.keys(Z).length===0&&f.delete(z)}i.remove(A)}function x(A){const S=i.get(A);n.deleteTexture(S.__webglTexture);const z=A.source,Z=f.get(z);delete Z[S.__cacheKey],a.memory.textures--}function w(A){const S=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(S.__webglFramebuffer[Z]))for(let $=0;$<S.__webglFramebuffer[Z].length;$++)n.deleteFramebuffer(S.__webglFramebuffer[Z][$]);else n.deleteFramebuffer(S.__webglFramebuffer[Z]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[Z])}else{if(Array.isArray(S.__webglFramebuffer))for(let Z=0;Z<S.__webglFramebuffer.length;Z++)n.deleteFramebuffer(S.__webglFramebuffer[Z]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Z=0;Z<S.__webglColorRenderbuffer.length;Z++)S.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[Z]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const z=A.textures;for(let Z=0,$=z.length;Z<$;Z++){const q=i.get(z[Z]);q.__webglTexture&&(n.deleteTexture(q.__webglTexture),a.memory.textures--),i.remove(z[Z])}i.remove(A)}let R=0;function O(){R=0}function B(){const A=R;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),R+=1,A}function K(A){const S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function Y(A,S){const z=i.get(A);if(A.isVideoTexture&&Te(A),A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){const Z=A.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(z,A,S);return}}t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+S)}function X(A,S){const z=i.get(A);if(A.version>0&&z.__version!==A.version){j(z,A,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+S)}function Q(A,S){const z=i.get(A);if(A.version>0&&z.__version!==A.version){j(z,A,S);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+S)}function W(A,S){const z=i.get(A);if(A.version>0&&z.__version!==A.version){ne(z,A,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+S)}const se={[fa]:n.REPEAT,[Hi]:n.CLAMP_TO_EDGE,[Go]:n.MIRRORED_REPEAT},ue={[nn]:n.NEAREST,[Qu]:n.NEAREST_MIPMAP_NEAREST,[hs]:n.NEAREST_MIPMAP_LINEAR,[En]:n.LINEAR,[Fa]:n.LINEAR_MIPMAP_NEAREST,[mi]:n.LINEAR_MIPMAP_LINEAR},ke={[rf]:n.NEVER,[df]:n.ALWAYS,[sf]:n.LESS,[sh]:n.LEQUAL,[af]:n.EQUAL,[cf]:n.GEQUAL,[of]:n.GREATER,[lf]:n.NOTEQUAL};function He(A,S){if(S.type===Nn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===En||S.magFilter===Fa||S.magFilter===hs||S.magFilter===mi||S.minFilter===En||S.minFilter===Fa||S.minFilter===hs||S.minFilter===mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,se[S.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,se[S.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,se[S.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,ue[S.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,ue[S.minFilter]),S.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,ke[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===nn||S.minFilter!==hs&&S.minFilter!==mi||S.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function dt(A,S){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",C));const Z=S.source;let $=f.get(Z);$===void 0&&($={},f.set(Z,$));const q=K(S);if(q!==A.__cacheKey){$[q]===void 0&&($[q]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),$[q].usedTimes++;const we=$[A.__cacheKey];we!==void 0&&($[A.__cacheKey].usedTimes--,we.usedTimes===0&&x(S)),A.__cacheKey=q,A.__webglTexture=$[q].texture}return z}function j(A,S,z){let Z=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Z=n.TEXTURE_3D);const $=dt(A,S),q=S.source;t.bindTexture(Z,A.__webglTexture,n.TEXTURE0+z);const we=i.get(q);if(q.version!==we.__version||$===!0){t.activeTexture(n.TEXTURE0+z);const oe=$e.getPrimaries($e.workingColorSpace),fe=S.colorSpace===pi?null:$e.getPrimaries(S.colorSpace),Ze=S.colorSpace===pi||oe===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze);let ee=_(S.image,!1,r.maxTextureSize);ee=mt(S,ee);const pe=s.convert(S.format,S.colorSpace),Ae=s.convert(S.type);let Re=b(S.internalFormat,pe,Ae,S.colorSpace,S.isVideoTexture);He(Z,S);let me;const je=S.mipmaps,Fe=S.isVideoTexture!==!0,ht=we.__version===void 0||$===!0,I=q.dataReady,re=D(S,ee);if(S.isDepthTexture)Re=y(S.format===Nr,S.type),ht&&(Fe?t.texStorage2D(n.TEXTURE_2D,1,Re,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,Re,ee.width,ee.height,0,pe,Ae,null));else if(S.isDataTexture)if(je.length>0){Fe&&ht&&t.texStorage2D(n.TEXTURE_2D,re,Re,je[0].width,je[0].height);for(let V=0,J=je.length;V<J;V++)me=je[V],Fe?I&&t.texSubImage2D(n.TEXTURE_2D,V,0,0,me.width,me.height,pe,Ae,me.data):t.texImage2D(n.TEXTURE_2D,V,Re,me.width,me.height,0,pe,Ae,me.data);S.generateMipmaps=!1}else Fe?(ht&&t.texStorage2D(n.TEXTURE_2D,re,Re,ee.width,ee.height),I&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ee.width,ee.height,pe,Ae,ee.data)):t.texImage2D(n.TEXTURE_2D,0,Re,ee.width,ee.height,0,pe,Ae,ee.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Fe&&ht&&t.texStorage3D(n.TEXTURE_2D_ARRAY,re,Re,je[0].width,je[0].height,ee.depth);for(let V=0,J=je.length;V<J;V++)if(me=je[V],S.format!==Tn)if(pe!==null)if(Fe){if(I)if(S.layerUpdates.size>0){const de=_d(me.width,me.height,S.format,S.type);for(const le of S.layerUpdates){const Le=me.data.subarray(le*de/me.data.BYTES_PER_ELEMENT,(le+1)*de/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,le,me.width,me.height,1,pe,Le)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,0,me.width,me.height,ee.depth,pe,me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,V,Re,me.width,me.height,ee.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?I&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,0,me.width,me.height,ee.depth,pe,Ae,me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,V,Re,me.width,me.height,ee.depth,0,pe,Ae,me.data)}else{Fe&&ht&&t.texStorage2D(n.TEXTURE_2D,re,Re,je[0].width,je[0].height);for(let V=0,J=je.length;V<J;V++)me=je[V],S.format!==Tn?pe!==null?Fe?I&&t.compressedTexSubImage2D(n.TEXTURE_2D,V,0,0,me.width,me.height,pe,me.data):t.compressedTexImage2D(n.TEXTURE_2D,V,Re,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?I&&t.texSubImage2D(n.TEXTURE_2D,V,0,0,me.width,me.height,pe,Ae,me.data):t.texImage2D(n.TEXTURE_2D,V,Re,me.width,me.height,0,pe,Ae,me.data)}else if(S.isDataArrayTexture)if(Fe){if(ht&&t.texStorage3D(n.TEXTURE_2D_ARRAY,re,Re,ee.width,ee.height,ee.depth),I)if(S.layerUpdates.size>0){const V=_d(ee.width,ee.height,S.format,S.type);for(const J of S.layerUpdates){const de=ee.data.subarray(J*V/ee.data.BYTES_PER_ELEMENT,(J+1)*V/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,J,ee.width,ee.height,1,pe,Ae,de)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,pe,Ae,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Re,ee.width,ee.height,ee.depth,0,pe,Ae,ee.data);else if(S.isData3DTexture)Fe?(ht&&t.texStorage3D(n.TEXTURE_3D,re,Re,ee.width,ee.height,ee.depth),I&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,pe,Ae,ee.data)):t.texImage3D(n.TEXTURE_3D,0,Re,ee.width,ee.height,ee.depth,0,pe,Ae,ee.data);else if(S.isFramebufferTexture){if(ht)if(Fe)t.texStorage2D(n.TEXTURE_2D,re,Re,ee.width,ee.height);else{let V=ee.width,J=ee.height;for(let de=0;de<re;de++)t.texImage2D(n.TEXTURE_2D,de,Re,V,J,0,pe,Ae,null),V>>=1,J>>=1}}else if(je.length>0){if(Fe&&ht){const V=Ee(je[0]);t.texStorage2D(n.TEXTURE_2D,re,Re,V.width,V.height)}for(let V=0,J=je.length;V<J;V++)me=je[V],Fe?I&&t.texSubImage2D(n.TEXTURE_2D,V,0,0,pe,Ae,me):t.texImage2D(n.TEXTURE_2D,V,Re,pe,Ae,me);S.generateMipmaps=!1}else if(Fe){if(ht){const V=Ee(ee);t.texStorage2D(n.TEXTURE_2D,re,Re,V.width,V.height)}I&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe,Ae,ee)}else t.texImage2D(n.TEXTURE_2D,0,Re,pe,Ae,ee);m(S)&&u(Z),we.__version=q.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function ne(A,S,z){if(S.image.length!==6)return;const Z=dt(A,S),$=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+z);const q=i.get($);if($.version!==q.__version||Z===!0){t.activeTexture(n.TEXTURE0+z);const we=$e.getPrimaries($e.workingColorSpace),oe=S.colorSpace===pi?null:$e.getPrimaries(S.colorSpace),fe=S.colorSpace===pi||we===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);const Ze=S.isCompressedTexture||S.image[0].isCompressedTexture,ee=S.image[0]&&S.image[0].isDataTexture,pe=[];for(let J=0;J<6;J++)!Ze&&!ee?pe[J]=_(S.image[J],!0,r.maxCubemapSize):pe[J]=ee?S.image[J].image:S.image[J],pe[J]=mt(S,pe[J]);const Ae=pe[0],Re=s.convert(S.format,S.colorSpace),me=s.convert(S.type),je=b(S.internalFormat,Re,me,S.colorSpace),Fe=S.isVideoTexture!==!0,ht=q.__version===void 0||Z===!0,I=$.dataReady;let re=D(S,Ae);He(n.TEXTURE_CUBE_MAP,S);let V;if(Ze){Fe&&ht&&t.texStorage2D(n.TEXTURE_CUBE_MAP,re,je,Ae.width,Ae.height);for(let J=0;J<6;J++){V=pe[J].mipmaps;for(let de=0;de<V.length;de++){const le=V[de];S.format!==Tn?Re!==null?Fe?I&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,de,0,0,le.width,le.height,Re,le.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,de,je,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,de,0,0,le.width,le.height,Re,me,le.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,de,je,le.width,le.height,0,Re,me,le.data)}}}else{if(V=S.mipmaps,Fe&&ht){V.length>0&&re++;const J=Ee(pe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,re,je,J.width,J.height)}for(let J=0;J<6;J++)if(ee){Fe?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,pe[J].width,pe[J].height,Re,me,pe[J].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,je,pe[J].width,pe[J].height,0,Re,me,pe[J].data);for(let de=0;de<V.length;de++){const Le=V[de].image[J].image;Fe?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,de+1,0,0,Le.width,Le.height,Re,me,Le.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,de+1,je,Le.width,Le.height,0,Re,me,Le.data)}}else{Fe?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Re,me,pe[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,je,Re,me,pe[J]);for(let de=0;de<V.length;de++){const le=V[de];Fe?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,de+1,0,0,Re,me,le.image[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,de+1,je,Re,me,le.image[J])}}}m(S)&&u(n.TEXTURE_CUBE_MAP),q.__version=$.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function xe(A,S,z,Z,$,q){const we=s.convert(z.format,z.colorSpace),oe=s.convert(z.type),fe=b(z.internalFormat,we,oe,z.colorSpace),Ze=i.get(S),ee=i.get(z);if(ee.__renderTarget=S,!Ze.__hasExternalTextures){const pe=Math.max(1,S.width>>q),Ae=Math.max(1,S.height>>q);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?t.texImage3D($,q,fe,pe,Ae,S.depth,0,we,oe,null):t.texImage2D($,q,fe,pe,Ae,0,we,oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),qe(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,$,ee.__webglTexture,0,Xe(S)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,$,ee.__webglTexture,q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(A,S,z){if(n.bindRenderbuffer(n.RENDERBUFFER,A),S.depthBuffer){const Z=S.depthTexture,$=Z&&Z.isDepthTexture?Z.type:null,q=y(S.stencilBuffer,$),we=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=Xe(S);qe(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,oe,q,S.width,S.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,q,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,q,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,we,n.RENDERBUFFER,A)}else{const Z=S.textures;for(let $=0;$<Z.length;$++){const q=Z[$],we=s.convert(q.format,q.colorSpace),oe=s.convert(q.type),fe=b(q.internalFormat,we,oe,q.colorSpace),Ze=Xe(S);z&&qe(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ze,fe,S.width,S.height):qe(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ze,fe,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,fe,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ce(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=i.get(S.depthTexture);Z.__renderTarget=S,(!Z.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Y(S.depthTexture,0);const $=Z.__webglTexture,q=Xe(S);if(S.depthTexture.format===Tr)qe(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0);else if(S.depthTexture.format===Nr)qe(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Ie(A){const S=i.get(A),z=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){const Z=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Z){const $=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Z.removeEventListener("dispose",$)};Z.addEventListener("dispose",$),S.__depthDisposeCallback=$}S.__boundDepthTexture=Z}if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Ce(S.__webglFramebuffer,A)}else if(z){S.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[Z]),S.__webglDepthbuffer[Z]===void 0)S.__webglDepthbuffer[Z]=n.createRenderbuffer(),ae(S.__webglDepthbuffer[Z],A,!1);else{const $=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,q)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),ae(S.__webglDepthbuffer,A,!1);else{const Z=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,$)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ve(A,S,z){const Z=i.get(A);S!==void 0&&xe(Z.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Ie(A)}function vt(A){const S=A.texture,z=i.get(A),Z=i.get(S);A.addEventListener("dispose",T);const $=A.textures,q=A.isWebGLCubeRenderTarget===!0,we=$.length>1;if(we||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=S.version,a.memory.textures++),q){z.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer[oe]=[];for(let fe=0;fe<S.mipmaps.length;fe++)z.__webglFramebuffer[oe][fe]=n.createFramebuffer()}else z.__webglFramebuffer[oe]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer=[];for(let oe=0;oe<S.mipmaps.length;oe++)z.__webglFramebuffer[oe]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(we)for(let oe=0,fe=$.length;oe<fe;oe++){const Ze=i.get($[oe]);Ze.__webglTexture===void 0&&(Ze.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&qe(A)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let oe=0;oe<$.length;oe++){const fe=$[oe];z.__webglColorRenderbuffer[oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[oe]);const Ze=s.convert(fe.format,fe.colorSpace),ee=s.convert(fe.type),pe=b(fe.internalFormat,Ze,ee,fe.colorSpace,A.isXRRenderTarget===!0),Ae=Xe(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae,pe,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,z.__webglColorRenderbuffer[oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),ae(z.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(q){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),He(n.TEXTURE_CUBE_MAP,S);for(let oe=0;oe<6;oe++)if(S.mipmaps&&S.mipmaps.length>0)for(let fe=0;fe<S.mipmaps.length;fe++)xe(z.__webglFramebuffer[oe][fe],A,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,fe);else xe(z.__webglFramebuffer[oe],A,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);m(S)&&u(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let oe=0,fe=$.length;oe<fe;oe++){const Ze=$[oe],ee=i.get(Ze);t.bindTexture(n.TEXTURE_2D,ee.__webglTexture),He(n.TEXTURE_2D,Ze),xe(z.__webglFramebuffer,A,Ze,n.COLOR_ATTACHMENT0+oe,n.TEXTURE_2D,0),m(Ze)&&u(n.TEXTURE_2D)}t.unbindTexture()}else{let oe=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(oe=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,Z.__webglTexture),He(oe,S),S.mipmaps&&S.mipmaps.length>0)for(let fe=0;fe<S.mipmaps.length;fe++)xe(z.__webglFramebuffer[fe],A,S,n.COLOR_ATTACHMENT0,oe,fe);else xe(z.__webglFramebuffer,A,S,n.COLOR_ATTACHMENT0,oe,0);m(S)&&u(oe),t.unbindTexture()}A.depthBuffer&&Ie(A)}function Ye(A){const S=A.textures;for(let z=0,Z=S.length;z<Z;z++){const $=S[z];if(m($)){const q=v(A),we=i.get($).__webglTexture;t.bindTexture(q,we),u(q),t.unbindTexture()}}}const Mt=[],F=[];function un(A){if(A.samples>0){if(qe(A)===!1){const S=A.textures,z=A.width,Z=A.height;let $=n.COLOR_BUFFER_BIT;const q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=i.get(A),oe=S.length>1;if(oe)for(let fe=0;fe<S.length;fe++)t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let fe=0;fe<S.length;fe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,we.__webglColorRenderbuffer[fe]);const Ze=i.get(S[fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ze,0)}n.blitFramebuffer(0,0,z,Z,0,0,z,Z,$,n.NEAREST),l===!0&&(Mt.length=0,F.length=0,Mt.push(n.COLOR_ATTACHMENT0+fe),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Mt.push(q),F.push(q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,F)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Mt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),oe)for(let fe=0;fe<S.length;fe++){t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,we.__webglColorRenderbuffer[fe]);const Ze=i.get(S[fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,Ze,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const S=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Xe(A){return Math.min(r.maxSamples,A.samples)}function qe(A){const S=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Te(A){const S=a.render.frame;d.get(A)!==S&&(d.set(A,S),A.update())}function mt(A,S){const z=A.colorSpace,Z=A.format,$=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==Gr&&z!==pi&&($e.getTransfer(z)===ot?(Z!==Tn||$!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),S}function Ee(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=O,this.setTexture2D=Y,this.setTexture2DArray=X,this.setTexture3D=Q,this.setTextureCube=W,this.rebindTextures=Ve,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=Ye,this.updateMultisampleRenderTarget=un,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=qe}function m0(n,e){function t(i,r=pi){let s;const a=$e.getTransfer(r);if(i===ii)return n.UNSIGNED_BYTE;if(i===Cl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Rl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Jd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Yd)return n.BYTE;if(i===Zd)return n.SHORT;if(i===bs)return n.UNSIGNED_SHORT;if(i===Al)return n.INT;if(i===Wi)return n.UNSIGNED_INT;if(i===Nn)return n.FLOAT;if(i===xs)return n.HALF_FLOAT;if(i===$d)return n.ALPHA;if(i===Qd)return n.RGB;if(i===Tn)return n.RGBA;if(i===eh)return n.LUMINANCE;if(i===th)return n.LUMINANCE_ALPHA;if(i===Tr)return n.DEPTH_COMPONENT;if(i===Nr)return n.DEPTH_STENCIL;if(i===Pl)return n.RED;if(i===Dl)return n.RED_INTEGER;if(i===nh)return n.RG;if(i===Il)return n.RG_INTEGER;if(i===Ll)return n.RGBA_INTEGER;if(i===sa||i===aa||i===oa||i===la)if(a===ot)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===sa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===la)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===sa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===aa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===la)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ho||i===Vo||i===Wo||i===Ko)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ho)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Vo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Wo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ko)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xo||i===qo||i===jo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Xo||i===qo)return a===ot?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===jo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Yo||i===Zo||i===Jo||i===$o||i===Qo||i===el||i===tl||i===nl||i===il||i===rl||i===sl||i===al||i===ol||i===ll)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Yo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===$o)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Qo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===el)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===tl)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===nl)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===il)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rl)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sl)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===al)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ol)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ll)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ca||i===cl||i===dl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===ca)return a===ot?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===cl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===dl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ih||i===hl||i===ul||i===fl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===ca)return s.COMPRESSED_RED_RGTC1_EXT;if(i===hl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ul)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ur?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class g0 extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Bn extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const _0={type:"move"};class fo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,i),u=this._getHandJoint(c,_);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=d.position.distanceTo(h.position),g=.02,p=.005;c.inputState.pinching&&f>g+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=g-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_0)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Bn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const b0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class v0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new Kt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new ki({vertexShader:b0,fragmentShader:y0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new kt(new Qn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class x0 extends Hr{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,d=null,h=null,f=null,g=null,p=null;const _=new v0,m=t.getContextAttributes();let u=null,v=null;const b=[],y=[],D=new Oe;let C=null;const T=new Yt;T.viewport=new ct;const P=new Yt;P.viewport=new ct;const x=[T,P],w=new g0;let R=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ne=b[j];return ne===void 0&&(ne=new fo,b[j]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(j){let ne=b[j];return ne===void 0&&(ne=new fo,b[j]=ne),ne.getGripSpace()},this.getHand=function(j){let ne=b[j];return ne===void 0&&(ne=new fo,b[j]=ne),ne.getHandSpace()};function B(j){const ne=y.indexOf(j.inputSource);if(ne===-1)return;const xe=b[ne];xe!==void 0&&(xe.update(j.inputSource,j.frame,c||a),xe.dispatchEvent({type:j.type,data:j.inputSource}))}function K(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",K),r.removeEventListener("inputsourceschange",Y);for(let j=0;j<b.length;j++){const ne=y[j];ne!==null&&(y[j]=null,b[j].disconnect(ne))}R=null,O=null,_.reset(),e.setRenderTarget(u),g=null,f=null,h=null,r=null,v=null,dt.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return h},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(u=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",K),r.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(D),r.renderState.layers===void 0){const ne={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,t,ne),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),v=new Ki(g.framebufferWidth,g.framebufferHeight,{format:Tn,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ne=null,xe=null,ae=null;m.depth&&(ae=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=m.stencil?Nr:Tr,xe=m.stencil?Ur:Wi);const Ce={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:s};h=new XRWebGLBinding(r,t),f=h.createProjectionLayer(Ce),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Ki(f.textureWidth,f.textureHeight,{format:Tn,type:ii,depthTexture:new bh(f.textureWidth,f.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),dt.setContext(r),dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Y(j){for(let ne=0;ne<j.removed.length;ne++){const xe=j.removed[ne],ae=y.indexOf(xe);ae>=0&&(y[ae]=null,b[ae].disconnect(xe))}for(let ne=0;ne<j.added.length;ne++){const xe=j.added[ne];let ae=y.indexOf(xe);if(ae===-1){for(let Ie=0;Ie<b.length;Ie++)if(Ie>=y.length){y.push(xe),ae=Ie;break}else if(y[Ie]===null){y[Ie]=xe,ae=Ie;break}if(ae===-1)break}const Ce=b[ae];Ce&&Ce.connect(xe)}}const X=new L,Q=new L;function W(j,ne,xe){X.setFromMatrixPosition(ne.matrixWorld),Q.setFromMatrixPosition(xe.matrixWorld);const ae=X.distanceTo(Q),Ce=ne.projectionMatrix.elements,Ie=xe.projectionMatrix.elements,Ve=Ce[14]/(Ce[10]-1),vt=Ce[14]/(Ce[10]+1),Ye=(Ce[9]+1)/Ce[5],Mt=(Ce[9]-1)/Ce[5],F=(Ce[8]-1)/Ce[0],un=(Ie[8]+1)/Ie[0],Xe=Ve*F,qe=Ve*un,Te=ae/(-F+un),mt=Te*-F;if(ne.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(mt),j.translateZ(Te),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Ce[10]===-1)j.projectionMatrix.copy(ne.projectionMatrix),j.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const Ee=Ve+Te,A=vt+Te,S=Xe-mt,z=qe+(ae-mt),Z=Ye*vt/A*Ee,$=Mt*vt/A*Ee;j.projectionMatrix.makePerspective(S,z,Z,$,Ee,A),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function se(j,ne){ne===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ne.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let ne=j.near,xe=j.far;_.texture!==null&&(_.depthNear>0&&(ne=_.depthNear),_.depthFar>0&&(xe=_.depthFar)),w.near=P.near=T.near=ne,w.far=P.far=T.far=xe,(R!==w.near||O!==w.far)&&(r.updateRenderState({depthNear:w.near,depthFar:w.far}),R=w.near,O=w.far),T.layers.mask=j.layers.mask|2,P.layers.mask=j.layers.mask|4,w.layers.mask=T.layers.mask|P.layers.mask;const ae=j.parent,Ce=w.cameras;se(w,ae);for(let Ie=0;Ie<Ce.length;Ie++)se(Ce[Ie],ae);Ce.length===2?W(w,T,P):w.projectionMatrix.copy(T.projectionMatrix),ue(j,w,ae)};function ue(j,ne,xe){xe===null?j.matrix.copy(ne.matrixWorld):(j.matrix.copy(xe.matrixWorld),j.matrix.invert(),j.matrix.multiply(ne.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ne.projectionMatrix),j.projectionMatrixInverse.copy(ne.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ma*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&g===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=j)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(w)};let ke=null;function He(j,ne){if(d=ne.getViewerPose(c||a),p=ne,d!==null){const xe=d.views;g!==null&&(e.setRenderTargetFramebuffer(v,g.framebuffer),e.setRenderTarget(v));let ae=!1;xe.length!==w.cameras.length&&(w.cameras.length=0,ae=!0);for(let Ie=0;Ie<xe.length;Ie++){const Ve=xe[Ie];let vt=null;if(g!==null)vt=g.getViewport(Ve);else{const Mt=h.getViewSubImage(f,Ve);vt=Mt.viewport,Ie===0&&(e.setRenderTargetTextures(v,Mt.colorTexture,f.ignoreDepthValues?void 0:Mt.depthStencilTexture),e.setRenderTarget(v))}let Ye=x[Ie];Ye===void 0&&(Ye=new Yt,Ye.layers.enable(Ie),Ye.viewport=new ct,x[Ie]=Ye),Ye.matrix.fromArray(Ve.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(Ve.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(vt.x,vt.y,vt.width,vt.height),Ie===0&&(w.matrix.copy(Ye.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),ae===!0&&w.cameras.push(Ye)}const Ce=r.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")){const Ie=h.getDepthInformation(xe[0]);Ie&&Ie.isValid&&Ie.texture&&_.init(e,Ie,r.renderState)}}for(let xe=0;xe<b.length;xe++){const ae=y[xe],Ce=b[xe];ae!==null&&Ce!==void 0&&Ce.update(ae,ne,c||a)}ke&&ke(j,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),p=null}const dt=new gh;dt.setAnimationLoop(He),this.setAnimationLoop=function(j){ke=j},this.dispose=function(){}}}const Ii=new Cn,S0=new tt;function w0(n,e){function t(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function i(m,u){u.color.getRGB(m.fogColor.value,fh(n)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function r(m,u,v,b,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(m,u):u.isMeshToonMaterial?(s(m,u),h(m,u)):u.isMeshPhongMaterial?(s(m,u),d(m,u)):u.isMeshStandardMaterial?(s(m,u),f(m,u),u.isMeshPhysicalMaterial&&g(m,u,y)):u.isMeshMatcapMaterial?(s(m,u),p(m,u)):u.isMeshDepthMaterial?s(m,u):u.isMeshDistanceMaterial?(s(m,u),_(m,u)):u.isMeshNormalMaterial?s(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?l(m,u,v,b):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,t(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===tn&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,t(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===tn&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,t(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,t(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);const v=e.get(u),b=v.envMap,y=v.envMapRotation;b&&(m.envMap.value=b,Ii.copy(y),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),m.envMapRotation.value.setFromMatrix4(S0.makeRotationFromEuler(Ii)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,v,b){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*v,m.scale.value=b*.5,u.map&&(m.map.value=u.map,t(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function d(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function h(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function g(m,u,v){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===tn&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,u){u.matcap&&(m.matcap.value=u.matcap)}function _(m,u){const v=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function M0(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,b){const y=b.program;i.uniformBlockBinding(v,y)}function c(v,b){let y=r[v.id];y===void 0&&(p(v),y=d(v),r[v.id]=y,v.addEventListener("dispose",m));const D=b.program;i.updateUBOMapping(v,D);const C=e.render.frame;s[v.id]!==C&&(f(v),s[v.id]=C)}function d(v){const b=h();v.__bindingPointIndex=b;const y=n.createBuffer(),D=v.__size,C=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,D,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,y),y}function h(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const b=r[v.id],y=v.uniforms,D=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let C=0,T=y.length;C<T;C++){const P=Array.isArray(y[C])?y[C]:[y[C]];for(let x=0,w=P.length;x<w;x++){const R=P[x];if(g(R,C,x,D)===!0){const O=R.__offset,B=Array.isArray(R.value)?R.value:[R.value];let K=0;for(let Y=0;Y<B.length;Y++){const X=B[Y],Q=_(X);typeof X=="number"||typeof X=="boolean"?(R.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,O+K,R.__data)):X.isMatrix3?(R.__data[0]=X.elements[0],R.__data[1]=X.elements[1],R.__data[2]=X.elements[2],R.__data[3]=0,R.__data[4]=X.elements[3],R.__data[5]=X.elements[4],R.__data[6]=X.elements[5],R.__data[7]=0,R.__data[8]=X.elements[6],R.__data[9]=X.elements[7],R.__data[10]=X.elements[8],R.__data[11]=0):(X.toArray(R.__data,K),K+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function g(v,b,y,D){const C=v.value,T=b+"_"+y;if(D[T]===void 0)return typeof C=="number"||typeof C=="boolean"?D[T]=C:D[T]=C.clone(),!0;{const P=D[T];if(typeof C=="number"||typeof C=="boolean"){if(P!==C)return D[T]=C,!0}else if(P.equals(C)===!1)return P.copy(C),!0}return!1}function p(v){const b=v.uniforms;let y=0;const D=16;for(let T=0,P=b.length;T<P;T++){const x=Array.isArray(b[T])?b[T]:[b[T]];for(let w=0,R=x.length;w<R;w++){const O=x[w],B=Array.isArray(O.value)?O.value:[O.value];for(let K=0,Y=B.length;K<Y;K++){const X=B[K],Q=_(X),W=y%D,se=W%Q.boundary,ue=W+se;y+=se,ue!==0&&D-ue<Q.storage&&(y+=D-ue),O.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=Q.storage}}}const C=y%D;return C>0&&(y+=D-C),v.__size=y,v.__cache={},this}function _(v){const b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=48,b.storage=48):v.isMatrix4?(b.boundary=64,b.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),b}function m(v){const b=v.target;b.removeEventListener("dispose",m);const y=a.indexOf(b.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function u(){for(const v in r)n.deleteBuffer(r[v]);a=[],r={},s={}}return{bind:l,update:c,dispose:u}}class k0{constructor(e={}){const{canvas:t=uf(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const p=new Uint32Array(4),_=new Int32Array(4);let m=null,u=null;const v=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$t,this.toneMapping=bi,this.toneMappingExposure=1;const y=this;let D=!1,C=0,T=0,P=null,x=-1,w=null;const R=new ct,O=new ct;let B=null;const K=new ze(0);let Y=0,X=t.width,Q=t.height,W=1,se=null,ue=null;const ke=new ct(0,0,X,Q),He=new ct(0,0,X,Q);let dt=!1;const j=new Ul;let ne=!1,xe=!1;const ae=new tt,Ce=new tt,Ie=new L,Ve=new ct,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ye=!1;function Mt(){return P===null?W:1}let F=i;function un(k,U){return t.getContext(k,U)}try{const k={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${kl}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",le,!1),F===null){const U="webgl2";if(F=un(U,k),F===null)throw un(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(k){throw console.error("THREE.WebGLRenderer: "+k.message),k}let Xe,qe,Te,mt,Ee,A,S,z,Z,$,q,we,oe,fe,Ze,ee,pe,Ae,Re,me,je,Fe,ht,I;function re(){Xe=new Rg(F),Xe.init(),Fe=new m0(F,Xe),qe=new Mg(F,Xe,e,Fe),Te=new u0(F,Xe),qe.reverseDepthBuffer&&f&&Te.buffers.depth.setReversed(!0),mt=new Ig(F),Ee=new J_,A=new p0(F,Xe,Te,Ee,qe,Fe,mt),S=new Eg(y),z=new Cg(y),Z=new zf(F),ht=new Sg(F,Z),$=new Pg(F,Z,mt,ht),q=new Ug(F,$,Z,mt),Re=new Lg(F,qe,A),ee=new kg(Ee),we=new Z_(y,S,z,Xe,qe,ht,ee),oe=new w0(y,Ee),fe=new Q_,Ze=new s0(Xe),Ae=new xg(y,S,z,Te,q,g,l),pe=new d0(y,q,qe),I=new M0(F,mt,qe,Te),me=new wg(F,Xe,mt),je=new Dg(F,Xe,mt),mt.programs=we.programs,y.capabilities=qe,y.extensions=Xe,y.properties=Ee,y.renderLists=fe,y.shadowMap=pe,y.state=Te,y.info=mt}re();const V=new x0(y,F);this.xr=V,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const k=Xe.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){const k=Xe.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(k){k!==void 0&&(W=k,this.setSize(X,Q,!1))},this.getSize=function(k){return k.set(X,Q)},this.setSize=function(k,U,G=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=k,Q=U,t.width=Math.floor(k*W),t.height=Math.floor(U*W),G===!0&&(t.style.width=k+"px",t.style.height=U+"px"),this.setViewport(0,0,k,U)},this.getDrawingBufferSize=function(k){return k.set(X*W,Q*W).floor()},this.setDrawingBufferSize=function(k,U,G){X=k,Q=U,W=G,t.width=Math.floor(k*G),t.height=Math.floor(U*G),this.setViewport(0,0,k,U)},this.getCurrentViewport=function(k){return k.copy(R)},this.getViewport=function(k){return k.copy(ke)},this.setViewport=function(k,U,G,H){k.isVector4?ke.set(k.x,k.y,k.z,k.w):ke.set(k,U,G,H),Te.viewport(R.copy(ke).multiplyScalar(W).round())},this.getScissor=function(k){return k.copy(He)},this.setScissor=function(k,U,G,H){k.isVector4?He.set(k.x,k.y,k.z,k.w):He.set(k,U,G,H),Te.scissor(O.copy(He).multiplyScalar(W).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(k){Te.setScissorTest(dt=k)},this.setOpaqueSort=function(k){se=k},this.setTransparentSort=function(k){ue=k},this.getClearColor=function(k){return k.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor.apply(Ae,arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha.apply(Ae,arguments)},this.clear=function(k=!0,U=!0,G=!0){let H=0;if(k){let N=!1;if(P!==null){const te=P.texture.format;N=te===Ll||te===Il||te===Dl}if(N){const te=P.texture.type,ce=te===ii||te===Wi||te===bs||te===Ur||te===Cl||te===Rl,be=Ae.getClearColor(),ye=Ae.getClearAlpha(),Pe=be.r,Ue=be.g,ve=be.b;ce?(p[0]=Pe,p[1]=Ue,p[2]=ve,p[3]=ye,F.clearBufferuiv(F.COLOR,0,p)):(_[0]=Pe,_[1]=Ue,_[2]=ve,_[3]=ye,F.clearBufferiv(F.COLOR,0,_))}else H|=F.COLOR_BUFFER_BIT}U&&(H|=F.DEPTH_BUFFER_BIT),G&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",le,!1),fe.dispose(),Ze.dispose(),Ee.dispose(),S.dispose(),z.dispose(),q.dispose(),ht.dispose(),I.dispose(),we.dispose(),V.dispose(),V.removeEventListener("sessionstart",dc),V.removeEventListener("sessionend",hc),Ti.stop()};function J(k){k.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const k=mt.autoReset,U=pe.enabled,G=pe.autoUpdate,H=pe.needsUpdate,N=pe.type;re(),mt.autoReset=k,pe.enabled=U,pe.autoUpdate=G,pe.needsUpdate=H,pe.type=N}function le(k){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function Le(k){const U=k.target;U.removeEventListener("dispose",Le),wt(U)}function wt(k){Ot(k),Ee.remove(k)}function Ot(k){const U=Ee.get(k).programs;U!==void 0&&(U.forEach(function(G){we.releaseProgram(G)}),k.isShaderMaterial&&we.releaseShaderCache(k))}this.renderBufferDirect=function(k,U,G,H,N,te){U===null&&(U=vt);const ce=N.isMesh&&N.matrixWorld.determinant()<0,be=Qh(k,U,G,H,N);Te.setMaterial(H,ce);let ye=G.index,Pe=1;if(H.wireframe===!0){if(ye=$.getWireframeAttribute(G),ye===void 0)return;Pe=2}const Ue=G.drawRange,ve=G.attributes.position;let Qe=Ue.start*Pe,ut=(Ue.start+Ue.count)*Pe;te!==null&&(Qe=Math.max(Qe,te.start*Pe),ut=Math.min(ut,(te.start+te.count)*Pe)),ye!==null?(Qe=Math.max(Qe,0),ut=Math.min(ut,ye.count)):ve!=null&&(Qe=Math.max(Qe,0),ut=Math.min(ut,ve.count));const gt=ut-Qe;if(gt<0||gt===1/0)return;ht.setup(N,H,be,G,ye);let Zt,nt=me;if(ye!==null&&(Zt=Z.get(ye),nt=je,nt.setIndex(Zt)),N.isMesh)H.wireframe===!0?(Te.setLineWidth(H.wireframeLinewidth*Mt()),nt.setMode(F.LINES)):nt.setMode(F.TRIANGLES);else if(N.isLine){let Me=H.linewidth;Me===void 0&&(Me=1),Te.setLineWidth(Me*Mt()),N.isLineSegments?nt.setMode(F.LINES):N.isLineLoop?nt.setMode(F.LINE_LOOP):nt.setMode(F.LINE_STRIP)}else N.isPoints?nt.setMode(F.POINTS):N.isSprite&&nt.setMode(F.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)nt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Xe.get("WEBGL_multi_draw"))nt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Me=N._multiDrawStarts,Hn=N._multiDrawCounts,it=N._multiDrawCount,vn=ye?Z.get(ye).bytesPerElement:1,$i=Ee.get(H).currentProgram.getUniforms();for(let on=0;on<it;on++)$i.setValue(F,"_gl_DrawID",on),nt.render(Me[on]/vn,Hn[on])}else if(N.isInstancedMesh)nt.renderInstances(Qe,gt,N.count);else if(G.isInstancedBufferGeometry){const Me=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Hn=Math.min(G.instanceCount,Me);nt.renderInstances(Qe,gt,Hn)}else nt.render(Qe,gt)};function at(k,U,G){k.transparent===!0&&k.side===kn&&k.forceSinglePass===!1?(k.side=tn,k.needsUpdate=!0,Cs(k,U,G),k.side=Mi,k.needsUpdate=!0,Cs(k,U,G),k.side=kn):Cs(k,U,G)}this.compile=function(k,U,G=null){G===null&&(G=k),u=Ze.get(G),u.init(U),b.push(u),G.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(u.pushLight(N),N.castShadow&&u.pushShadow(N))}),k!==G&&k.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(u.pushLight(N),N.castShadow&&u.pushShadow(N))}),u.setupLights();const H=new Set;return k.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const te=N.material;if(te)if(Array.isArray(te))for(let ce=0;ce<te.length;ce++){const be=te[ce];at(be,G,N),H.add(be)}else at(te,G,N),H.add(te)}),b.pop(),u=null,H},this.compileAsync=function(k,U,G=null){const H=this.compile(k,U,G);return new Promise(N=>{function te(){if(H.forEach(function(ce){Ee.get(ce).currentProgram.isReady()&&H.delete(ce)}),H.size===0){N(k);return}setTimeout(te,10)}Xe.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let yn=null;function Gn(k){yn&&yn(k)}function dc(){Ti.stop()}function hc(){Ti.start()}const Ti=new gh;Ti.setAnimationLoop(Gn),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(k){yn=k,V.setAnimationLoop(k),k===null?Ti.stop():Ti.start()},V.addEventListener("sessionstart",dc),V.addEventListener("sessionend",hc),this.render=function(k,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(U),U=V.getCamera()),k.isScene===!0&&k.onBeforeRender(y,k,U,P),u=Ze.get(k,b.length),u.init(U),b.push(u),Ce.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),j.setFromProjectionMatrix(Ce),xe=this.localClippingEnabled,ne=ee.init(this.clippingPlanes,xe),m=fe.get(k,v.length),m.init(),v.push(m),V.enabled===!0&&V.isPresenting===!0){const te=y.xr.getDepthSensingMesh();te!==null&&Na(te,U,-1/0,y.sortObjects)}Na(k,U,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(se,ue),Ye=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,Ye&&Ae.addToRenderList(m,k),this.info.render.frame++,ne===!0&&ee.beginShadows();const G=u.state.shadowsArray;pe.render(G,k,U),ne===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=m.opaque,N=m.transmissive;if(u.setupLights(),U.isArrayCamera){const te=U.cameras;if(N.length>0)for(let ce=0,be=te.length;ce<be;ce++){const ye=te[ce];fc(H,N,k,ye)}Ye&&Ae.render(k);for(let ce=0,be=te.length;ce<be;ce++){const ye=te[ce];uc(m,k,ye,ye.viewport)}}else N.length>0&&fc(H,N,k,U),Ye&&Ae.render(k),uc(m,k,U);P!==null&&(A.updateMultisampleRenderTarget(P),A.updateRenderTargetMipmap(P)),k.isScene===!0&&k.onAfterRender(y,k,U),ht.resetDefaultState(),x=-1,w=null,b.pop(),b.length>0?(u=b[b.length-1],ne===!0&&ee.setGlobalState(y.clippingPlanes,u.state.camera)):u=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Na(k,U,G,H){if(k.visible===!1)return;if(k.layers.test(U.layers)){if(k.isGroup)G=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(U);else if(k.isLight)u.pushLight(k),k.castShadow&&u.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||j.intersectsSprite(k)){H&&Ve.setFromMatrixPosition(k.matrixWorld).applyMatrix4(Ce);const ce=q.update(k),be=k.material;be.visible&&m.push(k,ce,be,G,Ve.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||j.intersectsObject(k))){const ce=q.update(k),be=k.material;if(H&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),Ve.copy(k.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),Ve.copy(ce.boundingSphere.center)),Ve.applyMatrix4(k.matrixWorld).applyMatrix4(Ce)),Array.isArray(be)){const ye=ce.groups;for(let Pe=0,Ue=ye.length;Pe<Ue;Pe++){const ve=ye[Pe],Qe=be[ve.materialIndex];Qe&&Qe.visible&&m.push(k,ce,Qe,G,Ve.z,ve)}}else be.visible&&m.push(k,ce,be,G,Ve.z,null)}}const te=k.children;for(let ce=0,be=te.length;ce<be;ce++)Na(te[ce],U,G,H)}function uc(k,U,G,H){const N=k.opaque,te=k.transmissive,ce=k.transparent;u.setupLightsView(G),ne===!0&&ee.setGlobalState(y.clippingPlanes,G),H&&Te.viewport(R.copy(H)),N.length>0&&As(N,U,G),te.length>0&&As(te,U,G),ce.length>0&&As(ce,U,G),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function fc(k,U,G,H){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[H.id]===void 0&&(u.state.transmissionRenderTarget[H.id]=new Ki(1,1,{generateMipmaps:!0,type:Xe.has("EXT_color_buffer_half_float")||Xe.has("EXT_color_buffer_float")?xs:ii,minFilter:mi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$e.workingColorSpace}));const te=u.state.transmissionRenderTarget[H.id],ce=H.viewport||R;te.setSize(ce.z,ce.w);const be=y.getRenderTarget();y.setRenderTarget(te),y.getClearColor(K),Y=y.getClearAlpha(),Y<1&&y.setClearColor(16777215,.5),y.clear(),Ye&&Ae.render(G);const ye=y.toneMapping;y.toneMapping=bi;const Pe=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),u.setupLightsView(H),ne===!0&&ee.setGlobalState(y.clippingPlanes,H),As(k,G,H),A.updateMultisampleRenderTarget(te),A.updateRenderTargetMipmap(te),Xe.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let ve=0,Qe=U.length;ve<Qe;ve++){const ut=U[ve],gt=ut.object,Zt=ut.geometry,nt=ut.material,Me=ut.group;if(nt.side===kn&&gt.layers.test(H.layers)){const Hn=nt.side;nt.side=tn,nt.needsUpdate=!0,pc(gt,G,H,Zt,nt,Me),nt.side=Hn,nt.needsUpdate=!0,Ue=!0}}Ue===!0&&(A.updateMultisampleRenderTarget(te),A.updateRenderTargetMipmap(te))}y.setRenderTarget(be),y.setClearColor(K,Y),Pe!==void 0&&(H.viewport=Pe),y.toneMapping=ye}function As(k,U,G){const H=U.isScene===!0?U.overrideMaterial:null;for(let N=0,te=k.length;N<te;N++){const ce=k[N],be=ce.object,ye=ce.geometry,Pe=H===null?ce.material:H,Ue=ce.group;be.layers.test(G.layers)&&pc(be,U,G,ye,Pe,Ue)}}function pc(k,U,G,H,N,te){k.onBeforeRender(y,U,G,H,N,te),k.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),N.onBeforeRender(y,U,G,H,k,te),N.transparent===!0&&N.side===kn&&N.forceSinglePass===!1?(N.side=tn,N.needsUpdate=!0,y.renderBufferDirect(G,U,H,N,k,te),N.side=Mi,N.needsUpdate=!0,y.renderBufferDirect(G,U,H,N,k,te),N.side=kn):y.renderBufferDirect(G,U,H,N,k,te),k.onAfterRender(y,U,G,H,N,te)}function Cs(k,U,G){U.isScene!==!0&&(U=vt);const H=Ee.get(k),N=u.state.lights,te=u.state.shadowsArray,ce=N.state.version,be=we.getParameters(k,N.state,te,U,G),ye=we.getProgramCacheKey(be);let Pe=H.programs;H.environment=k.isMeshStandardMaterial?U.environment:null,H.fog=U.fog,H.envMap=(k.isMeshStandardMaterial?z:S).get(k.envMap||H.environment),H.envMapRotation=H.environment!==null&&k.envMap===null?U.environmentRotation:k.envMapRotation,Pe===void 0&&(k.addEventListener("dispose",Le),Pe=new Map,H.programs=Pe);let Ue=Pe.get(ye);if(Ue!==void 0){if(H.currentProgram===Ue&&H.lightsStateVersion===ce)return gc(k,be),Ue}else be.uniforms=we.getUniforms(k),k.onBeforeCompile(be,y),Ue=we.acquireProgram(be,ye),Pe.set(ye,Ue),H.uniforms=be.uniforms;const ve=H.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(ve.clippingPlanes=ee.uniform),gc(k,be),H.needsLights=tu(k),H.lightsStateVersion=ce,H.needsLights&&(ve.ambientLightColor.value=N.state.ambient,ve.lightProbe.value=N.state.probe,ve.directionalLights.value=N.state.directional,ve.directionalLightShadows.value=N.state.directionalShadow,ve.spotLights.value=N.state.spot,ve.spotLightShadows.value=N.state.spotShadow,ve.rectAreaLights.value=N.state.rectArea,ve.ltc_1.value=N.state.rectAreaLTC1,ve.ltc_2.value=N.state.rectAreaLTC2,ve.pointLights.value=N.state.point,ve.pointLightShadows.value=N.state.pointShadow,ve.hemisphereLights.value=N.state.hemi,ve.directionalShadowMap.value=N.state.directionalShadowMap,ve.directionalShadowMatrix.value=N.state.directionalShadowMatrix,ve.spotShadowMap.value=N.state.spotShadowMap,ve.spotLightMatrix.value=N.state.spotLightMatrix,ve.spotLightMap.value=N.state.spotLightMap,ve.pointShadowMap.value=N.state.pointShadowMap,ve.pointShadowMatrix.value=N.state.pointShadowMatrix),H.currentProgram=Ue,H.uniformsList=null,Ue}function mc(k){if(k.uniformsList===null){const U=k.currentProgram.getUniforms();k.uniformsList=da.seqWithValue(U.seq,k.uniforms)}return k.uniformsList}function gc(k,U){const G=Ee.get(k);G.outputColorSpace=U.outputColorSpace,G.batching=U.batching,G.batchingColor=U.batchingColor,G.instancing=U.instancing,G.instancingColor=U.instancingColor,G.instancingMorph=U.instancingMorph,G.skinning=U.skinning,G.morphTargets=U.morphTargets,G.morphNormals=U.morphNormals,G.morphColors=U.morphColors,G.morphTargetsCount=U.morphTargetsCount,G.numClippingPlanes=U.numClippingPlanes,G.numIntersection=U.numClipIntersection,G.vertexAlphas=U.vertexAlphas,G.vertexTangents=U.vertexTangents,G.toneMapping=U.toneMapping}function Qh(k,U,G,H,N){U.isScene!==!0&&(U=vt),A.resetTextureUnits();const te=U.fog,ce=H.isMeshStandardMaterial?U.environment:null,be=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Gr,ye=(H.isMeshStandardMaterial?z:S).get(H.envMap||ce),Pe=H.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ue=!!G.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),ve=!!G.morphAttributes.position,Qe=!!G.morphAttributes.normal,ut=!!G.morphAttributes.color;let gt=bi;H.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(gt=y.toneMapping);const Zt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,nt=Zt!==void 0?Zt.length:0,Me=Ee.get(H),Hn=u.state.lights;if(ne===!0&&(xe===!0||k!==w)){const fn=k===w&&H.id===x;ee.setState(H,k,fn)}let it=!1;H.version===Me.__version?(Me.needsLights&&Me.lightsStateVersion!==Hn.state.version||Me.outputColorSpace!==be||N.isBatchedMesh&&Me.batching===!1||!N.isBatchedMesh&&Me.batching===!0||N.isBatchedMesh&&Me.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Me.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Me.instancing===!1||!N.isInstancedMesh&&Me.instancing===!0||N.isSkinnedMesh&&Me.skinning===!1||!N.isSkinnedMesh&&Me.skinning===!0||N.isInstancedMesh&&Me.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Me.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Me.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Me.instancingMorph===!1&&N.morphTexture!==null||Me.envMap!==ye||H.fog===!0&&Me.fog!==te||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==ee.numPlanes||Me.numIntersection!==ee.numIntersection)||Me.vertexAlphas!==Pe||Me.vertexTangents!==Ue||Me.morphTargets!==ve||Me.morphNormals!==Qe||Me.morphColors!==ut||Me.toneMapping!==gt||Me.morphTargetsCount!==nt)&&(it=!0):(it=!0,Me.__version=H.version);let vn=Me.currentProgram;it===!0&&(vn=Cs(H,U,N));let $i=!1,on=!1,Jr=!1;const _t=vn.getUniforms(),Rn=Me.uniforms;if(Te.useProgram(vn.program)&&($i=!0,on=!0,Jr=!0),H.id!==x&&(x=H.id,on=!0),$i||w!==k){Te.buffers.depth.getReversed()?(ae.copy(k.projectionMatrix),pf(ae),mf(ae),_t.setValue(F,"projectionMatrix",ae)):_t.setValue(F,"projectionMatrix",k.projectionMatrix),_t.setValue(F,"viewMatrix",k.matrixWorldInverse);const si=_t.map.cameraPosition;si!==void 0&&si.setValue(F,Ie.setFromMatrixPosition(k.matrixWorld)),qe.logarithmicDepthBuffer&&_t.setValue(F,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&_t.setValue(F,"isOrthographic",k.isOrthographicCamera===!0),w!==k&&(w=k,on=!0,Jr=!0)}if(N.isSkinnedMesh){_t.setOptional(F,N,"bindMatrix"),_t.setOptional(F,N,"bindMatrixInverse");const fn=N.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),_t.setValue(F,"boneTexture",fn.boneTexture,A))}N.isBatchedMesh&&(_t.setOptional(F,N,"batchingTexture"),_t.setValue(F,"batchingTexture",N._matricesTexture,A),_t.setOptional(F,N,"batchingIdTexture"),_t.setValue(F,"batchingIdTexture",N._indirectTexture,A),_t.setOptional(F,N,"batchingColorTexture"),N._colorsTexture!==null&&_t.setValue(F,"batchingColorTexture",N._colorsTexture,A));const $r=G.morphAttributes;if(($r.position!==void 0||$r.normal!==void 0||$r.color!==void 0)&&Re.update(N,G,vn),(on||Me.receiveShadow!==N.receiveShadow)&&(Me.receiveShadow=N.receiveShadow,_t.setValue(F,"receiveShadow",N.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Rn.envMap.value=ye,Rn.flipEnvMap.value=ye.isCubeTexture&&ye.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&U.environment!==null&&(Rn.envMapIntensity.value=U.environmentIntensity),on&&(_t.setValue(F,"toneMappingExposure",y.toneMappingExposure),Me.needsLights&&eu(Rn,Jr),te&&H.fog===!0&&oe.refreshFogUniforms(Rn,te),oe.refreshMaterialUniforms(Rn,H,W,Q,u.state.transmissionRenderTarget[k.id]),da.upload(F,mc(Me),Rn,A)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(da.upload(F,mc(Me),Rn,A),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&_t.setValue(F,"center",N.center),_t.setValue(F,"modelViewMatrix",N.modelViewMatrix),_t.setValue(F,"normalMatrix",N.normalMatrix),_t.setValue(F,"modelMatrix",N.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const fn=H.uniformsGroups;for(let si=0,ai=fn.length;si<ai;si++){const _c=fn[si];I.update(_c,vn),I.bind(_c,vn)}}return vn}function eu(k,U){k.ambientLightColor.needsUpdate=U,k.lightProbe.needsUpdate=U,k.directionalLights.needsUpdate=U,k.directionalLightShadows.needsUpdate=U,k.pointLights.needsUpdate=U,k.pointLightShadows.needsUpdate=U,k.spotLights.needsUpdate=U,k.spotLightShadows.needsUpdate=U,k.rectAreaLights.needsUpdate=U,k.hemisphereLights.needsUpdate=U}function tu(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(k,U,G){Ee.get(k.texture).__webglTexture=U,Ee.get(k.depthTexture).__webglTexture=G;const H=Ee.get(k);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=G===void 0,H.__autoAllocateDepthBuffer||Xe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(k,U){const G=Ee.get(k);G.__webglFramebuffer=U,G.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(k,U=0,G=0){P=k,C=U,T=G;let H=!0,N=null,te=!1,ce=!1;if(k){const ye=Ee.get(k);if(ye.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(F.FRAMEBUFFER,null),H=!1;else if(ye.__webglFramebuffer===void 0)A.setupRenderTarget(k);else if(ye.__hasExternalTextures)A.rebindTextures(k,Ee.get(k.texture).__webglTexture,Ee.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){const ve=k.depthTexture;if(ye.__boundDepthTexture!==ve){if(ve!==null&&Ee.has(ve)&&(k.width!==ve.image.width||k.height!==ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(k)}}const Pe=k.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(ce=!0);const Ue=Ee.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(Ue[U])?N=Ue[U][G]:N=Ue[U],te=!0):k.samples>0&&A.useMultisampledRTT(k)===!1?N=Ee.get(k).__webglMultisampledFramebuffer:Array.isArray(Ue)?N=Ue[G]:N=Ue,R.copy(k.viewport),O.copy(k.scissor),B=k.scissorTest}else R.copy(ke).multiplyScalar(W).floor(),O.copy(He).multiplyScalar(W).floor(),B=dt;if(Te.bindFramebuffer(F.FRAMEBUFFER,N)&&H&&Te.drawBuffers(k,N),Te.viewport(R),Te.scissor(O),Te.setScissorTest(B),te){const ye=Ee.get(k.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,ye.__webglTexture,G)}else if(ce){const ye=Ee.get(k.texture),Pe=U||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,ye.__webglTexture,G||0,Pe)}x=-1},this.readRenderTargetPixels=function(k,U,G,H,N,te,ce){if(!(k&&k.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Ee.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&ce!==void 0&&(be=be[ce]),be){Te.bindFramebuffer(F.FRAMEBUFFER,be);try{const ye=k.texture,Pe=ye.format,Ue=ye.type;if(!qe.textureFormatReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qe.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=k.width-H&&G>=0&&G<=k.height-N&&F.readPixels(U,G,H,N,Fe.convert(Pe),Fe.convert(Ue),te)}finally{const ye=P!==null?Ee.get(P).__webglFramebuffer:null;Te.bindFramebuffer(F.FRAMEBUFFER,ye)}}},this.readRenderTargetPixelsAsync=async function(k,U,G,H,N,te,ce){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Ee.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&ce!==void 0&&(be=be[ce]),be){const ye=k.texture,Pe=ye.format,Ue=ye.type;if(!qe.textureFormatReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qe.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=k.width-H&&G>=0&&G<=k.height-N){Te.bindFramebuffer(F.FRAMEBUFFER,be);const ve=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ve),F.bufferData(F.PIXEL_PACK_BUFFER,te.byteLength,F.STREAM_READ),F.readPixels(U,G,H,N,Fe.convert(Pe),Fe.convert(Ue),0);const Qe=P!==null?Ee.get(P).__webglFramebuffer:null;Te.bindFramebuffer(F.FRAMEBUFFER,Qe);const ut=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await ff(F,ut,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ve),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,te),F.deleteBuffer(ve),F.deleteSync(ut),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(k,U=null,G=0){k.isTexture!==!0&&(us("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,k=arguments[1]);const H=Math.pow(2,-G),N=Math.floor(k.image.width*H),te=Math.floor(k.image.height*H),ce=U!==null?U.x:0,be=U!==null?U.y:0;A.setTexture2D(k,0),F.copyTexSubImage2D(F.TEXTURE_2D,G,0,0,ce,be,N,te),Te.unbindTexture()},this.copyTextureToTexture=function(k,U,G=null,H=null,N=0){k.isTexture!==!0&&(us("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,k=arguments[1],U=arguments[2],N=arguments[3]||0,G=null);let te,ce,be,ye,Pe,Ue,ve,Qe,ut;const gt=k.isCompressedTexture?k.mipmaps[N]:k.image;G!==null?(te=G.max.x-G.min.x,ce=G.max.y-G.min.y,be=G.isBox3?G.max.z-G.min.z:1,ye=G.min.x,Pe=G.min.y,Ue=G.isBox3?G.min.z:0):(te=gt.width,ce=gt.height,be=gt.depth||1,ye=0,Pe=0,Ue=0),H!==null?(ve=H.x,Qe=H.y,ut=H.z):(ve=0,Qe=0,ut=0);const Zt=Fe.convert(U.format),nt=Fe.convert(U.type);let Me;U.isData3DTexture?(A.setTexture3D(U,0),Me=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(A.setTexture2DArray(U,0),Me=F.TEXTURE_2D_ARRAY):(A.setTexture2D(U,0),Me=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);const Hn=F.getParameter(F.UNPACK_ROW_LENGTH),it=F.getParameter(F.UNPACK_IMAGE_HEIGHT),vn=F.getParameter(F.UNPACK_SKIP_PIXELS),$i=F.getParameter(F.UNPACK_SKIP_ROWS),on=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,gt.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,gt.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ye),F.pixelStorei(F.UNPACK_SKIP_ROWS,Pe),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ue);const Jr=k.isDataArrayTexture||k.isData3DTexture,_t=U.isDataArrayTexture||U.isData3DTexture;if(k.isRenderTargetTexture||k.isDepthTexture){const Rn=Ee.get(k),$r=Ee.get(U),fn=Ee.get(Rn.__renderTarget),si=Ee.get($r.__renderTarget);Te.bindFramebuffer(F.READ_FRAMEBUFFER,fn.__webglFramebuffer),Te.bindFramebuffer(F.DRAW_FRAMEBUFFER,si.__webglFramebuffer);for(let ai=0;ai<be;ai++)Jr&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ee.get(k).__webglTexture,N,Ue+ai),k.isDepthTexture?(_t&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ee.get(U).__webglTexture,N,ut+ai),F.blitFramebuffer(ye,Pe,te,ce,ve,Qe,te,ce,F.DEPTH_BUFFER_BIT,F.NEAREST)):_t?F.copyTexSubImage3D(Me,N,ve,Qe,ut+ai,ye,Pe,te,ce):F.copyTexSubImage2D(Me,N,ve,Qe,ut+ai,ye,Pe,te,ce);Te.bindFramebuffer(F.READ_FRAMEBUFFER,null),Te.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else _t?k.isDataTexture||k.isData3DTexture?F.texSubImage3D(Me,N,ve,Qe,ut,te,ce,be,Zt,nt,gt.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Me,N,ve,Qe,ut,te,ce,be,Zt,gt.data):F.texSubImage3D(Me,N,ve,Qe,ut,te,ce,be,Zt,nt,gt):k.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,N,ve,Qe,te,ce,Zt,nt,gt.data):k.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,N,ve,Qe,gt.width,gt.height,Zt,gt.data):F.texSubImage2D(F.TEXTURE_2D,N,ve,Qe,te,ce,Zt,nt,gt);F.pixelStorei(F.UNPACK_ROW_LENGTH,Hn),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,it),F.pixelStorei(F.UNPACK_SKIP_PIXELS,vn),F.pixelStorei(F.UNPACK_SKIP_ROWS,$i),F.pixelStorei(F.UNPACK_SKIP_IMAGES,on),N===0&&U.generateMipmaps&&F.generateMipmap(Me),Te.unbindTexture()},this.copyTextureToTexture3D=function(k,U,G=null,H=null,N=0){return k.isTexture!==!0&&(us("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,H=arguments[1]||null,k=arguments[2],U=arguments[3],N=arguments[4]||0),us('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(k,U,G,H,N)},this.initRenderTarget=function(k){Ee.get(k).__webglFramebuffer===void 0&&A.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?A.setTextureCube(k,0):k.isData3DTexture?A.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?A.setTexture2DArray(k,0):A.setTexture2D(k,0),Te.unbindTexture()},this.resetState=function(){C=0,T=0,P=null,Te.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}}class Fl{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ze(e),this.near=t,this.far=i}clone(){return new Fl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Bl extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class E0{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=pl,this.updateRanges=[],this.version=0,this.uuid=yi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Xt=new L;class _a{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Un(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=lt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Un(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Un(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Un(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Un(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),i=lt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),i=lt(i,this.array),r=lt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),i=lt(i,this.array),r=lt(r,this.array),s=lt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new _n(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new _a(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ol extends Vr{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let fr;const rs=new L,pr=new L,mr=new L,gr=new Oe,ss=new Oe,wh=new tt,Zs=new L,as=new L,Js=new L,bd=new Oe,po=new Oe,yd=new Oe;class Mh extends Rt{constructor(e=new Ol){if(super(),this.isSprite=!0,this.type="Sprite",fr===void 0){fr=new bn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new E0(t,5);fr.setIndex([0,1,2,0,2,3]),fr.setAttribute("position",new _a(i,3,0,!1)),fr.setAttribute("uv",new _a(i,2,3,!1))}this.geometry=fr,this.material=e,this.center=new Oe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),pr.setFromMatrixScale(this.matrixWorld),wh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),mr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&pr.multiplyScalar(-mr.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const a=this.center;$s(Zs.set(-.5,-.5,0),mr,a,pr,r,s),$s(as.set(.5,-.5,0),mr,a,pr,r,s),$s(Js.set(.5,.5,0),mr,a,pr,r,s),bd.set(0,0),po.set(1,0),yd.set(1,1);let o=e.ray.intersectTriangle(Zs,as,Js,!1,rs);if(o===null&&($s(as.set(-.5,.5,0),mr,a,pr,r,s),po.set(0,1),o=e.ray.intersectTriangle(Zs,Js,as,!1,rs),o===null))return;const l=e.ray.origin.distanceTo(rs);l<e.near||l>e.far||t.push({distance:l,point:rs.clone(),uv:gn.getInterpolation(rs,Zs,as,Js,bd,po,yd,new Oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function $s(n,e,t,i,r,s){gr.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(ss.x=s*gr.x-r*gr.y,ss.y=r*gr.x+s*gr.y):ss.copy(gr),n.copy(e),n.x+=ss.x,n.y+=ss.y,n.applyMatrix4(wh)}class T0 extends Kt{constructor(e=null,t=1,i=1,r,s,a,o,l,c=nn,d=nn,h,f){super(null,a,o,l,c,d,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vd extends _n{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const _r=new tt,xd=new tt,Qs=[],Sd=new ji,A0=new tt,os=new kt,ls=new Ss;class zi extends kt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vd(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,A0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ji),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,_r),Sd.copy(e.boundingBox).applyMatrix4(_r),this.boundingBox.union(Sd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ss),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,_r),ls.copy(e.boundingSphere).applyMatrix4(_r),this.boundingSphere.union(ls)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(os.geometry=this.geometry,os.material=this.material,os.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ls.copy(this.boundingSphere),ls.applyMatrix4(i),e.ray.intersectsSphere(ls)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,_r),xd.multiplyMatrices(i,_r),os.matrixWorld=xd,os.raycast(e,Qs);for(let a=0,o=Qs.length;a<o;a++){const l=Qs[a];l.instanceId=s,l.object=this,t.push(l)}Qs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new vd(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new T0(new Float32Array(r*this.count),r,this.count,Pl,Nn));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class C0 extends Kt{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class zl extends bn{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],a=[],o=[],l=[],c=new L,d=new Oe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const g=i+h/t*r;c.x=e*Math.cos(g),c.y=e*Math.sin(g),a.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(a[f]/e+1)/2,d.y=(a[f+1]/e+1)/2,l.push(d.x,d.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(o,3)),this.setAttribute("uv",new Bt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zl(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Gl extends bn{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const d=[],h=[],f=[],g=[];let p=0;const _=[],m=i/2;let u=0;v(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(d),this.setAttribute("position",new Bt(h,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(g,2));function v(){const y=new L,D=new L;let C=0;const T=(t-e)/i;for(let P=0;P<=s;P++){const x=[],w=P/s,R=w*(t-e)+e;for(let O=0;O<=r;O++){const B=O/r,K=B*l+o,Y=Math.sin(K),X=Math.cos(K);D.x=R*Y,D.y=-w*i+m,D.z=R*X,h.push(D.x,D.y,D.z),y.set(Y,T,X).normalize(),f.push(y.x,y.y,y.z),g.push(B,1-w),x.push(p++)}_.push(x)}for(let P=0;P<r;P++)for(let x=0;x<s;x++){const w=_[x][P],R=_[x+1][P],O=_[x+1][P+1],B=_[x][P+1];(e>0||x!==0)&&(d.push(w,R,B),C+=3),(t>0||x!==s-1)&&(d.push(R,O,B),C+=3)}c.addGroup(u,C,0),u+=C}function b(y){const D=p,C=new Oe,T=new L;let P=0;const x=y===!0?e:t,w=y===!0?1:-1;for(let O=1;O<=r;O++)h.push(0,m*w,0),f.push(0,w,0),g.push(.5,.5),p++;const R=p;for(let O=0;O<=r;O++){const K=O/r*l+o,Y=Math.cos(K),X=Math.sin(K);T.x=x*X,T.y=m*w,T.z=x*Y,h.push(T.x,T.y,T.z),f.push(0,w,0),C.x=Y*.5+.5,C.y=X*.5*w+.5,g.push(C.x,C.y),p++}for(let O=0;O<r;O++){const B=D+O,K=R+O;y===!0?d.push(K,K+1,B):d.push(K+1,K,B),P+=3}c.addGroup(u,P,y===!0?1:2),u+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gl(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Pn extends Vr{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rh,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ra extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Hl extends Ra{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const mo=new tt,wd=new L,Md=new L;class Vl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ul,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;wd.setFromMatrixPosition(e.matrixWorld),t.position.copy(wd),Md.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Md),t.updateMatrixWorld(),mo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mo),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(mo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class R0 extends Vl{constructor(){super(new Yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,i=ma*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class P0 extends Ra{constructor(e,t,i=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new R0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const kd=new tt,cs=new L,go=new L;class D0 extends Vl{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Oe(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),cs.setFromMatrixPosition(e.matrixWorld),i.position.copy(cs),go.copy(i.position),go.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(go),i.updateMatrixWorld(),r.makeTranslation(-cs.x,-cs.y,-cs.z),kd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kd)}}class kh extends Ra{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new D0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class I0 extends Vl{constructor(){super(new _h(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Wl extends Ra{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new I0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:kl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=kl);function _o(){try{return!!localStorage.getItem(rt.SAVE_KEY)}catch{return!1}}function L0(){localStorage.setItem(rt.SAVE_KEY,JSON.stringify({savedAt:Date.now(),version:rt.VERSION,data:iu()})),he.emit("hud:toast",{key:"toast.saved"})}function Ed(){const n=localStorage.getItem(rt.SAVE_KEY);if(!n)return!1;try{return ru(JSON.parse(n).data),he.emit("hud:toast",{key:"toast.loaded"}),!0}catch(e){return console.warn("Save corrupt",e),!1}}const St=new Set;let ps=[];const U0=["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","Tab"];addEventListener("keydown",n=>{const e=n.target&&n.target.tagName==="INPUT";U0.includes(n.code)&&!(e&&n.code==="Space")&&n.preventDefault(),St.add(n.code),n.repeat||ps.push(n.code)});addEventListener("keyup",n=>St.delete(n.code));addEventListener("blur",()=>St.clear());const N0={0:"PadA",1:"PadB",2:"KeyE",3:"KeyE",8:"KeyH",9:"PadStart",12:"ArrowUp",13:"ArrowDown",14:"ArrowLeft",15:"ArrowRight"};let bo={},jn=null;const vi={poll(){jn=null;const n=navigator.getGamepads?navigator.getGamepads():[];for(const e of n)if(e&&e.connected){jn=e;break}if(!jn){bo={};return}for(const[e,t]of Object.entries(N0)){const i=jn.buttons[e],r=!!(i&&i.pressed);r&&!bo[e]&&ps.push(t),bo[e]=r}},takePresses(){const n=ps;return ps=[],n},clear(){ps=[]},isDown:n=>St.has(n),btn(n){const e=jn&&jn.buttons[n];return e?e.value:0},stick(){if(!jn)return{x:0,y:0};const n=jn.axes[0]||0,e=jn.axes[1]||0;return{x:Math.abs(n)>.25?n:0,y:Math.abs(e)>.25?e:0}},move(){let n=(St.has("KeyD")||St.has("ArrowRight")?1:0)-(St.has("KeyA")||St.has("ArrowLeft")?1:0),e=(St.has("KeyS")||St.has("ArrowDown")?1:0)-(St.has("KeyW")||St.has("ArrowUp")?1:0);if(!n&&!e){const i=this.stick();n=i.x,e=i.y}const t=Math.hypot(n,e);return t>1?{x:n/t,y:e/t}:{x:n,y:e}},run(){return St.has("ShiftLeft")||St.has("ShiftRight")||this.btn(0)>.5},car(){const n=(St.has("KeyD")||St.has("ArrowRight")?1:0)-(St.has("KeyA")||St.has("ArrowLeft")?1:0);return{gas:Math.max(St.has("KeyW")||St.has("ArrowUp")?1:0,this.btn(7)),brake:Math.max(St.has("KeyS")||St.has("ArrowDown")?1:0,this.btn(6)),steer:n||this.stick().x,handbrake:St.has("Space")||this.btn(1)>.5}}},F0=2,B0=[{id:"charmant",mods:{startSkills:{talk:1},startRep:{clients:5,relatives:5},tagPrice:{food:1.3,drink:1.3}}},{id:"fruehaufsteher",mods:{sleepRegen:1.3,eveningTired:1.7}},{id:"dickesFell",mods:{strainMult:.6,startSkills:{talk:-1},startRep:{clients:-5}}},{id:"sparfuchs",mods:{priceMult:.8,tagGain:{food:.5,drink:.5,vice:.5}}},{id:"aktenfresser",mods:{skillXp:{law:1.5},startSkills:{law:1},runCost:2,outdoorMood:-1}},{id:"strassenkind",mods:{startSkills:{underworld:2},startRep:{court:-10,authority:-5}}},{id:"feinesGehoer",mods:{moodDrainMult:.7,skillXp:{talk:1.25},dislikes:"schlager"}},{id:"kaffeejunkie",mods:{coffeeBoost:2,satietyDrain:1.2,tagExtra:{coffee:{strain:2}}}},{id:"stammtisch",mods:{placeGain:{bar:1.5},startRep:{relatives:5},skillXp:{network:1.25},dislikes:"charts"}}],Eh={pick:F0,list:B0},O0=6,z0=3,G0=10,H0=60,V0=["talk","clinical","law","finance","network","underworld"],W0={skill:"clinical",level:3},Kl={startPoints:O0,maxStart:z0,maxLevel:G0,xpBase:H0,list:V0,strainVisibleAt:W0},K0=["#d3ae8a","#e4c4a4","#b38862","#7d5a40"],X0=["#3b2a20","#1e1b1a","#a8743f","#cfcfca","#8a3b2a"],q0=["short","long","bald","bun"],j0=["#46566b","#5a4a3a","#3f5a3a","#7a2f2a","#6b6f72","#2f2f35"],Y0=["#2f3336","#3b4a63","#5a5048","#1f1f22"],Z0={name:"Jonas Berger",skin:0,hair:0,hairStyle:0,coat:0,pants:0},Vt={skin:K0,hair:X0,hairStyle:q0,coat:j0,pants:Y0,defaults:Z0},J0={energy:-4.5,satiety:-6,partner:-.4,kids:-.2},$0={energy:11,satiety:-2.5,strain:-1.5,mood:.5},Q0={below:20,mood:-4},eb={below:20,mood:-3,strain:1},tb={above:60,strain:-.5},nb=-.15,ib=-6,rb=-6,sb={minutes:180,regen:.5,mood:-15,strain:5},ab={energy:85,mood:60,satiety:70,strain:10,partner:60,kids:70},ob=20,Ht={awake:J0,sleep:$0,hungry:Q0,tired:eb,goodMood:tb,runPerMinute:nb,dislikedMusicPerHour:ib,dislikedMusicPerAction:rb,collapse:sb,start:ab,slowBelowEnergy:ob},Th=Eh.list,ea=Eh.pick,Or=Kl.list,Vi=Kl,Td=Vt;function Xl(){const n=Vt.defaults;return{name:n.name,gender:"m",partnerGender:"f",look:{skin:n.skin,hair:n.hair,hairStyle:n.hairStyle,coat:n.coat,pants:n.pants},perks:[],skillPoints:Object.fromEntries(Or.map(e=>[e,0]))}}function ba(n=Vt.defaults){const e=Vt.coat[n.coat]||Vt.coat[0];return{skin:Vt.skin[n.skin]||Vt.skin[0],hair:Vt.hair[n.hair]||Vt.hair[0],hairStyle:Vt.hairStyle[n.hairStyle]||"short",coat:e,coat2:lb(e,.85),pants:Vt.pants[n.pants]||Vt.pants[0]}}function lb(n,e){const t=parseInt(n.slice(1),16),i=r=>Math.round(r*e).toString(16).padStart(2,"0");return"#"+i(t>>16&255)+i(t>>8&255)+i(t&255)}function Kr(n=M.character?M.character.perks:[]){const e={startSkills:{},startRep:{},skillXp:{},tagPrice:{},tagGain:{},tagExtra:{},placeGain:{},priceMult:1,sleepRegen:1,eveningTired:1,strainMult:1,moodDrainMult:1,runCost:1,outdoorMood:0,coffeeBoost:1,satietyDrain:1,dislikes:[]};for(const t of n){const i=Th.find(r=>r.id===t);if(i)for(const[r,s]of Object.entries(i.mods))if(r==="dislikes")e.dislikes.push(s);else if(["startSkills","startRep"].includes(r))for(const[a,o]of Object.entries(s))e[r][a]=(e[r][a]||0)+o;else if(["skillXp","tagPrice","tagGain","placeGain"].includes(r))for(const[a,o]of Object.entries(s))e[r][a]=(e[r][a]||1)*o;else if(r==="tagExtra")for(const[a,o]of Object.entries(s))e.tagExtra[a]={...e.tagExtra[a]||{},...o};else r==="outdoorMood"?e.outdoorMood+=s:e[r]=(e[r]||1)*s}return e}const ya=n=>Vi.xpBase*(n+1);function ql(n){const e=Kr(n.perks);M.character={name:(n.name||"").trim().slice(0,24)||Vt.defaults.name,gender:n.gender||"m",partnerGender:n.partnerGender||"f",look:{...n.look},perks:[...n.perks]},M.skills=Object.fromEntries(Or.map(i=>[i,{lvl:Math.max(0,Math.min(Vi.maxLevel,(n.skillPoints[i]||0)+(e.startSkills[i]||0))),xp:0}]));const t=Ht.start;M.stats={money:rt.START_MONEY,energy:t.energy,mood:t.mood,satiety:t.satiety,strain:t.strain,partner:t.partner,kids:t.kids,rep:Object.fromEntries(["court","authority","offices","colleagues","clients","relatives"].map(i=>[i,e.startRep[i]||0]))},M.flags={...M.flags||{},daily:{},counters:{}}}function cb(){if(M.character&&M.skills&&M.stats&&M.stats.rep)return;const n=M.stats&&M.stats.money;ql(Xl()),n!=null&&(M.stats.money=n)}function ta(){const n=Vi.strainVisibleAt;return!!(M.skills&&M.skills[n.skill]&&M.skills[n.skill].lvl>=n.level)}const db={bar:"schlager",tabak:"charts",amt:"charts",heim:"volksmusik"},hb=[{id:"bed",interior:"wohnblock",floor:1,chars:["b"],actions:["sleep","nap"]},{id:"kitchen",interior:"wohnblock",floor:1,chars:["k","K"],actions:["cook","snack","smoke_joint"]},{id:"family",interior:"wohnblock",floor:1,chars:[","],actions:["family","babysit"]},{id:"desk",interior:"wohnblock",floor:1,chars:["S"],actions:["study_law","study_clinical","finance_news","desk_view","gaming"]},{id:"bar",interior:"bar",floor:0,chars:["K"],actions:["roast","beer","stammtisch","buy_joint"]},{id:"coffee",interior:"amt",floor:1,chars:["K"],actions:["coffee","smalltalk"]},{id:"tabak",interior:"tabak",floor:0,chars:["K"],actions:["cigarettes","lotto","newspaper"]},{id:"court_board",interior:"gericht",floor:0,chars:["K"],actions:["court_notice"]},{id:"heim_dining",interior:"heim",floor:0,chars:["T"],actions:["heim_lunch"]},{id:"slot",interior:"bar",floor:0,chars:["B"],actions:["slot"]},{id:"hall",interior:"wohnblock",floor:0,chars:["K"],actions:["jog"]},{id:"market",interior:"supermarkt",floor:0,chars:["K"],actions:["buy_diapers","buy_groceries","buy_flowers","buy_medicine"]}],ub={sleep:{minutes:"untilMorning",wakeHour:7,minMinutes:120,maxMinutes:600,sleep:!0,effects:{mood:3}},nap:{minutes:60,sleep:!0,effects:{mood:1}},cook:{minutes:40,money:-4,tags:["food"],effects:{satiety:45,mood:3,partner:3}},snack:{minutes:10,money:-1,tags:["food"],effects:{satiety:15,mood:1}},family:{minutes:60,effects:{energy:-6,mood:6,partner:3,kids:6,strain:-3},if:{not:{custom:"separated"}},ifBlock:"block.separated",do:[{custom:"didFamily"},{later:{inMin:720,do:{stats:{partner:6}}}},{toast:"toast.lateEffect"}]},study_law:{minutes:60,minMood:15,minEnergy:15,effects:{energy:-8,mood:-3},xp:{law:40}},study_clinical:{minutes:60,minMood:15,minEnergy:15,effects:{energy:-8,mood:-2,strain:2},xp:{clinical:40}},finance_news:{minutes:30,minEnergy:10,effects:{energy:-3,mood:-1},xp:{finance:25}},desk_view:{minutes:0,special:"desk"},roast:{minutes:45,money:-14,open:[11,23],tags:["food"],effects:{satiety:60,mood:8,energy:4}},beer:{minutes:30,money:-4.5,open:[11,25],tags:["drink","vice"],effects:{mood:10,strain:-5,energy:-5},xp:{talk:10},flag:"beer",do:{custom:"vent_alcohol"}},stammtisch:{minutes:60,money:-3,open:[17,25],minEnergy:15,tags:["drink"],effects:{mood:4,energy:-6},xp:{network:20},rep:{relatives:1}},coffee:{minutes:10,money:-1.2,tags:["coffee"],effects:{energy:15,satiety:-2,strain:1,mood:2}},smalltalk:{minutes:20,open:[8,16],weekdays:!0,dailyOnce:!0,minEnergy:10,effects:{energy:-3,mood:1},xp:{network:20,talk:10},rep:{authority:2,offices:1}},cigarettes:{minutes:10,money:-9,open:[7,19],tags:["vice"],effects:{mood:6,strain:-4,energy:2},flag:"smokes"},lotto:{minutes:5,money:-2,open:[7,19],lotto:{chance:.03,win:250},effects:{mood:-1}},newspaper:{minutes:20,money:-2.5,open:[7,19],effects:{mood:-2,energy:-2},xp:{finance:10,law:5}},introduce_court:{minutes:20,open:[8,15],weekdays:!0,dailyOnce:!0,minEnergy:10,effects:{energy:-4,mood:-2,strain:1},xp:{talk:15,law:10},rep:{court:3}},court_notice:{minutes:15,open:[7,18],effects:{energy:-1},xp:{law:15}},heim_lunch:{minutes:30,money:-5,open:[11,14],tags:["food"],effects:{satiety:40,mood:-2},rep:{clients:1},xp:{clinical:10}},babysit:{minutes:120,if:{not:{custom:"separated"}},ifBlock:"block.separated",effects:{energy:-10,mood:-2,kids:10,strain:2},do:[{custom:"didBabysit"},{custom:"bizHelp"},{later:{inMin:1440,do:{stats:{partner:5}}}}]},gaming:{minutes:90,tags:["vice"],effects:{mood:12,strain:-6,energy:-4,partner:-3,kids:-2},do:{custom:"vent_gaming"}},smoke_joint:{minutes:45,tags:["vice"],if:{item:"joint"},ifBlock:"block.noJoint",effects:{mood:14,strain:-10,energy:-8,satiety:-10},do:[{dropItem:"joint"},{custom:"vent_weed"},{custom:"high"}]},buy_joint:{minutes:10,money:-10,open:[18,25],tags:["vice"],if:{noItem:"joint"},do:[{item:"joint"},{chance:{p:.06,then:[{money:-100},{rep:{authority:-4}},{toast:"toast.caughtJoint"}]}}]},slot:{minutes:20,money:-10,open:[11,25],tags:["vice"],effects:{mood:4,strain:-2},do:[{custom:"vent_gambling"},{chance:{p:.2,then:[{money:35},{stats:{mood:10}},{toast:"toast.slotWin"}],else:{stats:{mood:-3}}}}]},jog:{minutes:45,minEnergy:25,effects:{energy:-12,mood:8,strain:-8,satiety:-8}},buy_diapers:{minutes:10,money:-6.99,open:[7,20],if:{noItem:"diapers"},ifBlock:"block.notNow",do:{item:"diapers"}},buy_groceries:{minutes:10,money:-14.5,open:[7,20],if:{noItem:"groceries"},ifBlock:"block.notNow",do:{item:"groceries"}},buy_flowers:{minutes:10,money:-9.99,open:[7,20],if:{noItem:"flowers"},ifBlock:"block.notNow",do:{item:"flowers"}},buy_medicine:{minutes:10,money:-7.49,open:[7,20],if:{noItem:"medicine"},ifBlock:"block.notNow",do:{item:"medicine"}}},jl={music:db,spots:hb,list:ub},sn={},pt={},jt=n=>Array.isArray(n)?n:[n],gi=()=>M.flags.f=M.flags.f||{};function Xr(n){const e=M.skills&&M.skills[n];let t=e?e.lvl:0;for(const i of Yl)t+=i(n)||0;return Math.max(0,t)}const Yl=[],an={all:(n,e)=>n.every(t=>Et(t,e)),any:(n,e)=>n.some(t=>Et(t,e)),not:(n,e)=>!Et(n,e),skill:n=>Object.entries(n).every(([e,t])=>Xr(e)>=t),perk:n=>jt(n).some(e=>M.character.perks.includes(e)),noPerk:n=>!jt(n).some(e=>M.character.perks.includes(e)),rep:n=>Object.entries(n).every(([e,t])=>(M.stats.rep[e]||0)>=t),repBelow:n=>Object.entries(n).every(([e,t])=>(M.stats.rep[e]||0)<t),flag:n=>jt(n).every(e=>gi()[e]),noFlag:n=>!jt(n).some(e=>gi()[e]),money:n=>M.stats.money>=n,stat:n=>Object.entries(n).every(([e,[t,i]])=>M.stats[e]>=t&&M.stats[e]<=i),hour:([n,e])=>{const t=Ge().hourFloat;return e>24?t>=n||t<e-24:t>=n&&t<e},workday:n=>Ge().weekday<5===n,dayMin:n=>Ge().day>=n,item:n=>jt(n).every(e=>(M.items||[]).includes(e)),noItem:n=>!jt(n).some(e=>(M.items||[]).includes(e)),gender:n=>M.character.gender===n,partnerGender:n=>M.character.partnerGender===n,custom:(n,e)=>jt(n).every(t=>sn[t]?sn[t](e):(console.warn("custom cond?",t),!1))};function Et(n,e={}){if(!n)return!0;if(Array.isArray(n))return n.every(t=>Et(t,e));for(const[t,i]of Object.entries(n)){if(!an[t])return console.warn("cond?",t),!1;if(!an[t](i,e))return!1}return!0}function Ah(n,e){if(!n)return"";const t=[];if(n.skill)for(const[i,r]of Object.entries(n.skill))t.push(e("skill."+i)+" "+r);if(n.perk&&t.push(jt(n.perk).map(i=>e("perk."+i+".name")).join("/")),n.rep)for(const[i,r]of Object.entries(n.rep))t.push(e("rep."+i)+" ≥ "+r);return n.money&&t.push(n.money+" €"),n.item&&t.push(jt(n.item).map(i=>e("item."+i)).join(", ")),t.join(", ")}const yt={money:(n,e)=>yt.__money(n,e),__money:n=>Ct("money",n),stats:n=>{for(const[e,t]of Object.entries(n))Ct(e,t)},rep:n=>{for(const[e,t]of Object.entries(n))Ct(e,t)},xp:n=>{const e=Kr();for(const[t,i]of Object.entries(n))Rh(t,Math.round(i*(e.skillXp[t]||1)))},flag:n=>{for(const e of jt(n))gi()[e]=!0},unflag:n=>{for(const e of jt(n))delete gi()[e]},count:n=>{for(const e of jt(n))gi()[e]=(gi()[e]||0)+1},item:n=>{M.items=M.items||[];for(const e of jt(n))M.items.includes(e)||M.items.push(e)},dropItem:n=>{M.items=(M.items||[]).filter(e=>!jt(n).includes(e))},toast:n=>he.emit("hud:toast",typeof n=="string"?{key:n}:n),stampToast:n=>he.emit("hud:toast",{key:n,stamp:!0}),note:(n,e)=>{e.lines&&e.lines.push({text:e.t?e.t(n):n,cls:"plus"})},custom:(n,e)=>{for(const t of jt(n))pt[t]?pt[t](e):console.warn("custom effect?",t)},chance:(n,e)=>{Math.random()<n.p?st(n.then,e):n.else&&st(n.else,e)},if:(n,e)=>{Et(n.cond,e)?st(n.then,e):n.else&&st(n.else,e)}};function st(n,e={}){if(n){if(Array.isArray(n)){n.forEach(t=>st(t,e));return}for(const[t,i]of Object.entries(n))if(t!=="minutes"){if(!yt[t]){console.warn("effect?",t);continue}yt[t](i,e)}}}const Cr=n=>gi()[n];function Pa(){return Math.max(0,100-(M.stats.strain||0)-(gi().psychosis?40:0))}function Zl(){const n=M.stats.rep||{};return((n.court||0)+(n.authority||0)+(n.clients||0))/3}const gl={psyche:30,rep:-10};function Jl(){return Pa()<gl.psyche&&Zl()<gl.rep}an.psyche=n=>Pa()>=n;an.reckless=n=>Jl()===!!n;yt.heat=n=>{M.heat=Math.max(0,(M.heat||0)+n)};const fb=Object.freeze(Object.defineProperty({__proto__:null,ACTIONS:pt,COND:an,CUSTOM:sn,EFFECT:yt,RECKLESS:gl,apply:st,cond:Et,flag:Cr,psyche:Pa,reckless:Jl,repScore:Zl,reqText:Ah,skillLvl:Xr,skillMods:Yl},Symbol.toStringTag,{value:"Module"})),Rr=jl.list,pb=jl.spots,va=jl.music,mb=n=>Math.max(0,Math.min(100,n)),gb=["energy","mood","satiety","strain","partner","kids"];function ei(n,e){const t=M.stats;if(n==="money"){t.money=Math.round((t.money+e)*100)/100;return}gb.includes(n)?t[n]=mb(t[n]+e):t.rep&&n in t.rep&&(t.rep[n]=Math.max(-100,Math.min(100,t.rep[n]+e)))}const Ct=(n,e)=>ei(n,e),Ch=[];function Ad(n,e={}){if(!M.stats||n<=0)return;const t=M.stats,i=Kr(),r=n/60,s=Ge().hourFloat,a=e.sleep?Ht.sleep:Ht.awake;for(const[c,d]of Object.entries(a)){let h=d*r;c==="energy"&&h<0&&i.eveningTired!==1&&(s>=20||s<4)&&(h*=i.eveningTired),c==="energy"&&h>0&&(h*=i.sleepRegen*(e.regen??1)),c==="satiety"&&h<0&&(h*=i.satietyDrain),c==="strain"&&h>0&&(h*=i.strainMult),ei(c,h)}let o=0,l=0;e.sleep||(t.satiety<Ht.hungry.below&&(o+=Ht.hungry.mood*r),t.energy<Ht.tired.below&&(o+=Ht.tired.mood*r,l+=Ht.tired.strain*r),e.running&&ei("energy",Ht.runPerMinute*n*i.runCost),e.outdoors&&i.outdoorMood&&(o+=i.outdoorMood*r),e.place&&va[e.place]&&i.dislikes.includes(va[e.place])&&(o+=Ht.dislikedMusicPerHour*r)),t.mood>Ht.goodMood.above&&(l+=Ht.goodMood.strain*r),o<0&&(o*=i.moodDrainMult),l>0&&(l*=i.strainMult),ei("mood",o),ei("strain",l);for(const c of Ch)c(n,e);_b()}let yo={};function _b(){const n=M.stats;for(const[e,t]of[["energy","warn.tired"],["satiety","warn.hungry"],["mood","warn.mood"]])n[e]<15&&!yo[e]&&(yo[e]=!0,he.emit("hud:toast",{key:t,stamp:!0})),n[e]>25&&(yo[e]=!1)}function bb(n,e){if(n.weekdays&&e.weekday>=5)return!1;if(!n.open)return!0;const[t,i]=n.open,r=e.hourFloat;return i>24?r>=t||r<i-24:r>=t&&r<i}function yb(n){if(n.minutes!=="untilMorning")return n.minutes;const e=Ge();let t=(n.wakeHour-e.hourFloat)*60;return t<=0&&(t+=1440),Math.round(Math.max(n.minMinutes,Math.min(n.maxMinutes,t)))}function xa(n,e){const t=Rr[n],i=Kr(),r=t.tags||[],s={...t.effects||{}};let a=t.money||0;if(a<0){a*=i.priceMult;for(const l of r)a*=i.tagPrice[l]||1;a=Math.round(a*100)/100}for(const l of r)if(i.tagGain[l]&&s.mood>0&&(s.mood=Math.round(s.mood*i.tagGain[l])),i.tagExtra[l])for(const[c,d]of Object.entries(i.tagExtra[l]))s[c]=(s[c]||0)+d;r.includes("coffee")&&s.energy>0&&(s.energy=Math.round(s.energy*i.coffeeBoost)),i.placeGain[e]&&s.mood>0&&(s.mood=Math.round(s.mood*i.placeGain[e])),va[e]&&i.dislikes.includes(va[e])&&!t.special&&(s.mood=(s.mood||0)+Ht.dislikedMusicPerAction),s.strain>0&&(s.strain=Math.round(s.strain*i.strainMult*10)/10),a&&(s.money=a);const o={};for(const[l,c]of Object.entries(t.xp||{}))o[l]=Math.round(c*(i.skillXp[l]||1));return{eff:s,xp:o,rep:t.rep||{},minutes:yb(t)}}function vo(n){const e=Rr[n],t=M.stats,i=Ge();return bb(e,i)?e.if&&!Et(e.if)?e.ifBlock||"block.notNow":e.dailyOnce&&M.flags.daily&&M.flags.daily[n]===i.day?"block.today":e.money<0&&t.money+xa(n).eff.money<0?"block.money":e.minEnergy&&t.energy<e.minEnergy?"block.energy":e.minMood&&t.mood<e.minMood?"block.mood":null:"block.closed"}function Rh(n,e){const t=M.skills[n];if(!(!t||e<=0))for(t.xp+=e;t.lvl<Vi.maxLevel&&t.xp>=ya(t.lvl);)t.xp-=ya(t.lvl),t.lvl++,he.emit("hud:toast",{key:"toast.skillUp",params:{skill:"skill."+n,lvl:t.lvl}})}function vb(n,e){const t=Rr[n],{eff:i,xp:r,rep:s}=xa(n,e),a=xb();for(const[l,c]of Object.entries(i))l==="money"?yt.pay({amount:-c,key:"action."+n}):ei(l,c);for(const[l,c]of Object.entries(s))ei(l,c);for(const[l,c]of Object.entries(r))Rh(l,c);let o=null;if(t.lotto){const l=Math.random()<t.lotto.chance;o=l,l&&(ei("money",t.lotto.win),ei("mood",25))}return t.flag&&(M.flags.counters=M.flags.counters||{},M.flags.counters[t.flag]=(M.flags.counters[t.flag]||0)+1),t.do&&st(t.do,{action:n,place:e}),t.dailyOnce&&(M.flags.daily=M.flags.daily||{},M.flags.daily[n]=Ge().day),{before:a,lotto:o,xp:r}}function xb(){const n=M.stats;return{money:n.money,energy:n.energy,mood:n.mood,satiety:n.satiety,strain:n.strain,partner:n.partner,kids:n.kids,rep:{...n.rep}}}const Cd=["money","energy","mood","satiety","strain","partner","kids"],Sb=`
#ui{position:fixed;inset:0;pointer-events:none;font-family:"Courier New",Courier,monospace;color:#2b2a26}
#ui .panel,#ui .menu-item,#ui .title{pointer-events:auto}
.hud{position:absolute;left:12px;top:12px;background:#e6dec6;border:2px solid #6d6552;border-left:7px solid #9b2b22;padding:6px 14px 7px 12px;box-shadow:2px 3px 0 rgba(0,0,0,.35);min-width:300px}
.hud .clock{font-weight:bold;font-size:17px}.hud .loc{font-size:13px;color:#4a463c;margin-top:2px}.hud .money{font-size:14px;font-weight:bold;margin-top:2px}
.hud .badge{font-size:12px;color:#9b2b22;font-weight:bold;margin-top:3px}.hud .badge:empty{display:none}
.hud .who{font-size:12px;color:#5a5446;letter-spacing:1px;text-transform:uppercase}
.hud .bars{margin-top:4px;font-size:12px;line-height:1.3;white-space:pre}.hud .bars .low{color:#9b2b22;font-weight:bold}
.toast.stamp{background:#e6dec6;color:#9b2b22;border:3px solid #9b2b22;font-weight:bold;letter-spacing:2px;transform:translateX(-50%) rotate(-3deg)}
.note{position:absolute;right:16px;top:60px;background:#efe7d0;border:2px solid #6d6552;border-top:6px solid #9b2b22;padding:8px 14px;font-size:13px;line-height:1.45;white-space:pre;box-shadow:3px 4px 0 rgba(0,0,0,.35);display:none}
.note b{font-size:14px}.note .plus{color:#2f5a2f}.note .minus{color:#9b2b22}
.menu-item small{display:block;font-size:12px;color:#5a5446;white-space:nowrap}.menu-item.off small{color:#9b958a}
.sheet{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-0.6deg);width:760px;max-width:94vw;background:#efe7d0;border:2px solid #8b8268;padding:20px 26px;box-shadow:6px 8px 0 rgba(0,0,0,.45);pointer-events:auto;font-size:14px}
.sheet h2{margin:0 0 2px;font-size:22px}.sheet .az{font-size:12px;color:#5a5446;margin-bottom:10px}.sheet .cols{display:flex;gap:26px}.sheet .col{flex:1}
.sheet h3{font-size:14px;border-bottom:1px solid #8b8268;margin:10px 0 4px;text-transform:uppercase;letter-spacing:1px}.sheet .row{white-space:pre;line-height:1.4;font-family:"Courier New",monospace}
.sheet .perk{margin:3px 0}.sheet .perk .b{color:#2f5a2f}.sheet .perk .m{color:#9b2b22}.sheet .foot{text-align:center;font-size:12px;color:#5a5446;margin-top:10px}
.tag{position:absolute;right:12px;top:12px;background:#2b2a26;color:#e6dec6;font-size:11px;padding:4px 8px;opacity:.85}
.prompt{position:absolute;left:50%;bottom:56px;transform:translateX(-50%);background:#e6dec6;font-size:16px;padding:5px 12px;border:1px solid #6d6552;display:none;white-space:nowrap}
.toast{position:absolute;left:50%;top:84px;transform:translateX(-50%);background:#2b2a26;color:#e6dec6;font-size:15px;padding:6px 12px;display:none;transition:opacity .4s}
.hint{position:absolute;left:0;right:0;bottom:0;background:rgba(22,26,23,.82);color:#d9d2bc;font-size:12px;text-align:center;padding:5px}
.rain,.tint{position:absolute;inset:0;width:100%;height:100%}
.tint{background:radial-gradient(ellipse at center,rgba(60,78,70,.06),rgba(18,26,24,.34))}
.fade{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .15s}
.dim{position:absolute;inset:0;background:rgba(0,0,0,.55)}
.panel{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:#e6dec6;border:3px solid #6d6552;border-left:9px solid #9b2b22;padding:18px 28px 16px;min-width:380px;box-shadow:4px 6px 0 rgba(0,0,0,.4);text-align:center}
.panel h2{margin:0 0 12px;font-size:24px}.panel .fb{font-size:13px;color:#5a5446;min-height:16px;margin-top:8px}
.menu-item{font-size:19px;padding:5px 10px;cursor:pointer;white-space:nowrap}.menu-item.sel{color:#9b2b22}.menu-item.off{color:#8b867a;cursor:default}
.menu-item.sel::before{content:"> "}.menu-item.sel::after{content:" <"}
.title{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-1deg);width:620px;background:#d8cfb4;border:2px solid #8b8268;padding:26px 30px 18px;box-shadow:6px 8px 0 rgba(0,0,0,.45);text-align:center}
.title .tab{position:absolute;left:40px;top:-30px;width:170px;height:30px;background:#cfc5a8;border:2px solid #8b8268;border-bottom:none}
.title .fileno{text-align:left;font-size:13px;color:#5a5446}.title h1{font-size:46px;margin:14px 0 4px;letter-spacing:2px}
.title .sub{font-size:15px;color:#4a463c;white-space:pre-line;margin-bottom:16px}
.title .stamp{position:absolute;right:40px;top:30px;color:#9b2b22;border:2px solid #9b2b22;font-weight:bold;padding:2px 6px;transform:rotate(-12deg);font-size:16px}
.title .foot{font-size:12px;color:#5a5446;white-space:pre-line;margin-top:14px}
.desk{position:absolute;inset:6% 10%;background:#5a4432;border:6px solid #3a2a1e;box-shadow:0 0 0 2000px rgba(0,0,0,.5);pointer-events:auto}
.desk .paper{position:absolute;left:12%;top:12%;width:42%;height:66%;background:#efe7d0;transform:rotate(-2deg);padding:20px;box-shadow:3px 4px 0 rgba(0,0,0,.4);white-space:pre-line;font-size:16px}
.desk .paper h2{margin-top:0}.desk .stampbox{position:absolute;right:10%;top:18%;width:22%;height:22%;background:#2c3236;border:4px solid #1c1f22}
.desk .coffee{position:absolute;right:16%;bottom:18%;width:70px;height:70px;border-radius:50%;background:#e8e2d2;box-shadow:inset 0 0 0 12px #6b4a2e}
.desk .close{position:absolute;left:0;right:0;bottom:8px;text-align:center;color:#efe7d0;font-size:14px}
.phone{position:absolute;right:40px;bottom:40px;width:250px;height:420px;background:#1d2022;border-radius:24px;border:4px solid #3b4045;padding:30px 14px;color:#e8eef0;font-size:14px;pointer-events:auto;white-space:pre-line}
.phone h3{margin:0 0 12px;text-align:center}.phone .app{background:#2f3a40;border-radius:8px;padding:8px;margin:8px 0}.phone .close{position:absolute;bottom:14px;left:0;right:0;text-align:center;font-size:12px;color:#9aa}
`,De=(n,e,t="div")=>{const i=document.createElement(t);return n&&(i.className=n),e.appendChild(i),i};class Rd{constructor(e,t,i={}){this.items=t,this.opts=i,this.root=De("menu",e),this.mouseOk=!1,this.root.addEventListener("mousemove",()=>{this.mouseOk=!0},{once:!0}),this.nodes=t.map((r,s)=>{const a=De("menu-item",this.root);return a.addEventListener("mousemove",()=>{this.mouseOk&&this.index!==s&&this.enabled(s)&&(this.index=s,this.refresh())}),a.addEventListener("click",()=>this.activate(s)),a}),this.index=Math.max(0,t.findIndex((r,s)=>this.enabled(s))),this.refresh()}enabled(e){const t=this.items[e];return t.enabled?t.enabled():!0}move(e){const t=this.items.length;let i=this.index;for(let r=0;r<t;r++)if(i=(i+e+t)%t,this.enabled(i)){this.index=i;break}this.refresh()}activate(e){this.items[e]&&this.enabled(e)&&this.items[e].action()}handle(e){switch(e){case"ArrowUp":case"KeyW":return this.move(-1),!0;case"ArrowDown":case"KeyS":return this.move(1),!0;case"Enter":case"NumpadEnter":case"Space":case"PadA":return this.activate(this.index),!0;case"Escape":case"PadB":case"PadStart":return this.opts.onCancel&&this.opts.onCancel(),!0;default:if(this.opts.numbers&&/^Digit[1-9]$/.test(e))return this.activate(Number(e.slice(5))-1),!0}return!1}refresh(){this.nodes.forEach((e,t)=>{const[i,...r]=String(this.items[t].label()).split(`
`);if(e.textContent=i,r.length){const s=document.createElement("small");s.textContent=r.join(" · "),e.appendChild(s)}e.className="menu-item"+(t===this.index?" sel":"")+(this.enabled(t)?"":" off")})}}function wb(){const n=document.createElement("style");n.textContent=Sb,document.head.appendChild(n);const e=De("",document.body);e.id="ui";const t=De("tint",e),i=De("rain",e,"canvas"),r=De("",e),s=De("hud",r),a=De("who",s),o=De("clock",s),l=De("loc",s),c=De("money",s),d=De("bars",s),h=De("badge",s),f=De("note",r),g=De("tag",r);g.textContent="AKTE BETREUUNG · "+rt.MILESTONE+" (3D) · v"+rt.VERSION;const p=De("prompt",r),_=De("toast",r),m=De("hint",r),u=De("",e),v=De("fade",e),b={root:e,layer:u,menu:null,modal:null,state:{prompt:null,loc:null,mode:"foot",toastTimer:0},showPlay(T){r.style.display=T?"":"none"},setRain(T){i.style.display=T?"":"none",t.style.display=T?"":"none",y=T},setBadge(T){h.textContent!==T&&(h.textContent=T)},setWho(T){a.textContent!==T&&(a.textContent=T)},setBars(T){const P=T.map(x=>{const w=(x.label+":").padEnd(11," ");if(x.value==null)return w+"░░░░░░░░░░  ??";const R=Math.round(x.value/10),O=x.low?x.value>=80:x.value<20,B=w+"█".repeat(R)+"░".repeat(10-R)+" "+String(Math.round(x.value)).padStart(3," ");return O?'<span class="low">'+B+"</span>":B}).join(`
`);d.innerHTML!==P&&(d.innerHTML=P)},note(T,P){f.innerHTML="";const x=document.createElement("b");x.textContent=T,f.appendChild(x);for(const w of P){const R=document.createElement("div");R.textContent=w.text,w.cls&&(R.className=w.cls),f.appendChild(R)}f.style.display="block",clearTimeout(b.state.noteTimer),b.state.noteTimer=setTimeout(()=>f.style.display="none",6e3)},hideNote(){f.style.display="none"},setClock(T){o.textContent!==T&&(o.textContent=T)},setMoney(T){const P=E("hud.money",{n:T.toLocaleString("de-DE")});c.textContent!==P&&(c.textContent=P)},renderPrompt(){const T=b.state.prompt;if(!T||b.menu){p.style.display="none";return}p.textContent=E(T.key,{name:T.nameKey?E(T.nameKey):""}),p.style.display="block"},renderLoc(){const T=b.state.loc;l.textContent=T&&T.key?E(T.key)+(T.sub?" – "+E(T.sub):""):""},renderHint(){m.textContent=E(b.menu?"hint.menu":b.state.hintKey||"hint.foot")},setHint(T){b.state.hintKey=T,b.renderHint()},toast(T){const P={name:T.nameKey?E(T.nameKey):""};for(const[x,w]of Object.entries(T.params||{}))P[x]=typeof w=="string"&&w.includes(".")?E(w):w;_.textContent=E(T.key,P),_.className="toast"+(T.stamp?" stamp":""),_.style.display="block",_.style.opacity="1",clearTimeout(b.state.toastTimer),b.state.toastTimer=setTimeout(()=>{_.style.opacity="0",b.state.toastTimer=setTimeout(()=>_.style.display="none",400)},2200)},fadeOut(){v.style.opacity="1"},fadeIn(){v.style.opacity="0"},clearModal(){u.innerHTML="",b.menu=null,b.modal=null,b.renderPrompt(),b.renderHint()},panel(T,P,x={}){b.clearModal(),x.dim!==!1&&De("dim",u);const w=De("panel",u),R=De("",w,"h2");return R.textContent=T,b.menu=new Rd(w,P,x),b.modal=x.kind||"panel",b.feedback=De("fb",w),b.renderPrompt(),b.renderHint(),w},titleScreen(T){b.clearModal();const P=De("title",u);De("tab",P);const x=De("fileno",P),w=De("stamp",P),R=De("",P,"h1"),O=De("sub",P);b.menu=new Rd(P,T),b.modal="title";const B=De("foot",P);b.refreshTitle=()=>{x.textContent=E("title.fileno")+"  v"+rt.VERSION,w.textContent=E("title.stamp"),R.textContent=E("title.name"),O.textContent=E("title.subtitle"),B.textContent=E("title.controls")+`
`+E("title.footer"),b.menu.refresh()},b.refreshTitle()},desk(){b.clearModal(),b.modal="desk";const T=De("desk",u),P=De("paper",T);De("stampbox",T),De("coffee",T);const x=De("",P,"h2");x.textContent=E("desk.title"),De("",P).textContent=E("desk.stub"),De("close",T).textContent=E("desk.close")},phone(T){if(b.phoneEl&&(b.phoneEl.remove(),b.phoneEl=null),!T)return;const P=b.phoneEl=De("phone",e);De("",P,"h3").textContent=E("phone.title"),De("app",P).textContent="✉ "+E("phone.mail"),De("app",P).textContent=E("phone.stub"),De("close",P).textContent=E("phone.close")}};he.on("hud:prompt",T=>{b.state.prompt=T,b.renderPrompt()}),he.on("hud:location",T=>{b.state.loc=T,b.renderLoc()}),he.on("hud:toast",T=>b.toast(T)),he.on("lang:changed",()=>{b.renderPrompt(),b.renderLoc(),b.renderHint(),b.menu&&b.menu.refresh(),b.refreshTitle&&b.modal==="title"&&b.refreshTitle(),b.phoneEl&&b.phone(!0)});let y=!0;const D=i.getContext("2d"),C=Array.from({length:170},()=>({x:Math.random(),y:Math.random(),l:8+Math.random()*14,v:.7+Math.random()*.7}));return b.drawRain=T=>{if(y){(i.width!==innerWidth||i.height!==innerHeight)&&(i.width=innerWidth,i.height=innerHeight),D.clearRect(0,0,i.width,i.height),D.strokeStyle="rgba(190,205,205,0.33)",D.lineWidth=1,D.beginPath();for(const P of C){P.y+=P.v*T*1.5,P.x-=P.v*T*.12,P.y>1&&(P.y=-.05,P.x=Math.random()*1.1);const x=P.x*i.width,w=P.y*i.height;D.moveTo(x,w),D.lineTo(x-P.l*.18,w+P.l)}D.stroke()}},b}const Mb=`
.create{position:absolute;left:3%;top:4%;bottom:6%;width:58%;max-width:780px;background:#e6dec6;border:2px solid #8b8268;border-left:9px solid #9b2b22;box-shadow:6px 8px 0 rgba(0,0,0,.45);padding:16px 24px;pointer-events:auto;overflow:hidden;display:flex;flex-direction:column}
.create .head{display:flex;justify-content:space-between;align-items:flex-start}.create h2{margin:0;font-size:22px;letter-spacing:1px}
.create .az{font-size:12px;color:#5a5446}.create .tabs{margin:8px 0 6px;font-size:14px}.create .tabs span{margin-right:14px;color:#8b867a}.create .tabs span.on{color:#2b2a26;font-weight:bold;border-bottom:2px solid #9b2b22}
.create .info{font-size:13px;color:#4a463c;margin-bottom:6px;white-space:pre-line}
.create .rows{flex:1;overflow-y:auto}
.crow{padding:4px 8px;border:1px dashed transparent;cursor:pointer;font-size:16px;display:flex;align-items:center;gap:10px;min-height:28px}
.crow.sel{border-color:#9b2b22;background:rgba(155,43,34,.07)}.crow .lab{width:150px;flex:none;color:#4a463c}
.crow .val{flex:1}.crow .arr{color:#9b2b22;font-weight:bold;padding:0 6px}.crow input{font:16px "Courier New",monospace;background:#f3ecd6;border:none;border-bottom:2px solid #6d6552;width:260px;padding:2px 4px;color:#2b2a26;outline:none}
.crow .sw{display:inline-block;width:16px;height:16px;border:1px solid #2b2a26;vertical-align:-3px;margin-right:6px}
.crow.perk{display:block;font-size:14px;position:relative;padding-right:110px}.crow.perk .pn{font-weight:bold;font-size:15px}.crow.perk .b{color:#2f5a2f}.crow.perk .m{color:#9b2b22}
.crow.perk .st{position:absolute;right:10px;top:8px;color:#9b2b22;border:2px solid #9b2b22;font-weight:bold;padding:1px 6px;transform:rotate(-8deg);display:none}.crow.perk.on .st{display:block}
.crow.perk.off{color:#9b958a}.crow.btn{justify-content:center;font-weight:bold;margin-top:6px;border:2px solid #6d6552}.crow.btn.dis{color:#9b958a;border-color:#bdb59f;cursor:default}
.crow .bonus{font-size:12px;color:#5a5446}
.create .foot{font-size:12px;color:#5a5446;text-align:center;margin-top:6px}
.create .stampbig{position:absolute;right:30px;bottom:60px;color:#9b2b22;border:4px solid #9b2b22;font-size:26px;font-weight:bold;padding:4px 12px;transform:rotate(-12deg);opacity:0;transition:opacity .15s}
`;function kb(n,{onDone:e,onCancel:t,onChange:i}){if(!document.getElementById("create-css")){const b=document.createElement("style");b.id="create-css",b.textContent=Mb,document.head.appendChild(b)}const r=Xl();let s=0,a=0,o=null;const l=document.createElement("div");l.className="create",n.appendChild(l);const c=["skin","hair","hairStyle","coat","pants"],d=()=>Or.reduce((b,y)=>b+r.skillPoints[y],0),h=()=>Vi.startPoints-d();function f(){return s===0?[{type:"name"},{type:"choice",k:"gender",opts:["m","f"]},{type:"choice",k:"partnerGender",opts:["f","m"]},...c.map(b=>({type:"look",k:b})),{type:"next"}]:s===1?[...Th.map(b=>({type:"perk",p:b})),{type:"back"},{type:"next",dis:r.perks.length!==ea}]:[...Or.map(b=>({type:"skill",s:b})),{type:"back"},{type:"done",dis:h()!==0}]}function g(){l.innerHTML="";const b=p("head",l),y=p("",b);p("",y,"h2").textContent=E("create.title"),p("az",y).textContent=E("create.az");const D=p("tabs",l);["create.tab1","create.tab2","create.tab3"].forEach((x,w)=>{const R=document.createElement("span");R.textContent=w+1+". "+E(x),w===s&&(R.className="on"),D.appendChild(R)}),p("info",l).textContent=s===1?E("create.perkInfo",{n:ea,k:r.perks.length}):s===2?E("create.skillInfo",{n:h()}):E("create.personInfo",{parent:E("word.parent."+r.gender),partner:E("word.partner."+r.partnerGender)});const C=p("rows",l),T=Kr(r.perks);f().forEach((x,w)=>{const R=p("crow"+(w===a?" sel":""),C);if(R.addEventListener("click",O=>{if(a=w,x.type==="name"){g();return}if(x.type==="look"||x.type==="skill"||x.type==="choice"){const B=O.offsetX>R.clientWidth/2;m(x,B?1:-1)}else u(x)}),x.type==="name")p("lab",R).textContent=E("create.name"),o=document.createElement("input"),o.value=r.name,o.maxLength=24,o.addEventListener("input",()=>{r.name=o.value}),R.appendChild(o),w===a&&setTimeout(()=>o&&o.focus(),0);else if(x.type==="choice"){p("lab",R).textContent=E("create."+x.k);const O=p("val",R);_("arr",O,"◀"),_("",O,E("create."+x.k+"."+r[x.k])),_("arr",O,"▶")}else if(x.type==="look"){p("lab",R).textContent=E("create.look."+x.k);const O=p("val",R),B=r.look[x.k],K=Td[x.k];if(_("arr",O,"◀"),x.k==="hairStyle")_("",O,E("look.style."+K[B]));else{const Y=_("sw",O,"");Y.style.background=K[B],_("",O,B+1+"/"+K.length)}_("arr",O,"▶")}else if(x.type==="perk"){const O=r.perks.includes(x.p.id),B=r.perks.length>=ea;R.className+=" perk"+(O?" on":"")+(!O&&B?" off":""),p("pn",R).textContent=E("perk."+x.p.id+".name"),p("b",R).textContent="+ "+E("perk."+x.p.id+".bonus"),p("m",R).textContent="− "+E("perk."+x.p.id+".malus"),p("st",R).textContent=E("create.picked")}else if(x.type==="skill"){p("lab",R).textContent=E("skill."+x.s);const O=p("val",R),B=T.startSkills[x.s]||0,K=Math.max(0,r.skillPoints[x.s]+B);_("arr",O,"◀"),_("",O,String(K).padStart(2," ")+"  "+"■".repeat(K)+"□".repeat(Math.max(0,Vi.maxStart+2-K))),_("arr",O,"▶"),B&&_("bonus",O,"  ("+(B>0?"+":"")+B+" "+E("create.fromPerk")+")")}else R.className+=" btn"+(x.dis?" dis":""),R.textContent=E(x.type==="back"?"create.back":x.type==="next"?"create.next":"create.done")}),p("foot",l).textContent=E("create.keys");const P=p("stampbig",l);P.textContent=E("create.stamp"),v.stampEl=P,i&&i(r)}const p=(b,y,D="div")=>{const C=document.createElement(D);return b&&(C.className=b),y.appendChild(C),C},_=(b,y,D)=>{const C=document.createElement("span");return b&&(C.className=b),C.textContent=D,y.appendChild(C),C};function m(b,y){if(b.type==="choice"){const D=b.opts.indexOf(r[b.k]);r[b.k]=b.opts[(D+y+b.opts.length)%b.opts.length]}else if(b.type==="look"){const D=Td[b.k].length;r.look[b.k]=(r.look[b.k]+y+D)%D}else if(b.type==="skill"){const D=r.skillPoints[b.s]+y;if(D<0||D>Vi.maxStart||y>0&&h()<=0)return;r.skillPoints[b.s]=D}else return;g()}function u(b){if(!b.dis)if(b.type==="perk"){const y=r.perks.indexOf(b.p.id);y>=0?r.perks.splice(y,1):r.perks.length<ea&&r.perks.push(b.p.id),g()}else b.type==="next"?(s++,a=0,g()):b.type==="back"?(s--,a=0,g()):b.type==="done"?(v.stampEl.style.opacity="1",setTimeout(()=>e(r),450)):b.type==="look"||b.type==="skill"||b.type==="choice"?m(b,1):b.type==="name"&&(a++,g())}const v={root:l,draft:r,get page(){return s},handle(b){const y=f(),D=y[a];if(!(D&&D.type==="name"&&document.activeElement===o&&!["ArrowUp","ArrowDown","Enter","NumpadEnter","Escape","Tab","PadA","PadB"].includes(b)))switch(b){case"ArrowUp":case"KeyW":a=(a-1+y.length)%y.length,g();break;case"ArrowDown":case"KeyS":case"Tab":a=(a+1)%y.length,g();break;case"ArrowLeft":case"KeyA":m(D,-1);break;case"ArrowRight":case"KeyD":m(D,1);break;case"Enter":case"NumpadEnter":case"Space":case"PadA":u(D);break;case"Escape":case"PadB":s>0?(s--,a=0,g()):t();break}},destroy(){o=null,l.remove()}};return g(),v}const Eb=`
.phone2{position:absolute;right:34px;bottom:-560px;width:262px;height:440px;background:#141719;border-radius:30px;border:5px solid #3b4045;box-shadow:0 0 0 2px #0b0c0d,6px 8px 0 rgba(0,0,0,.45);pointer-events:auto;transition:bottom .22s;color:#e8eef0;font-size:13px;overflow:hidden}
.phone2.on{bottom:26px}
.phone2 .bar{display:flex;justify-content:space-between;padding:12px 20px 4px;font-size:11px;color:#9fb0b6}
.phone2 .scr{position:absolute;left:10px;right:10px;top:30px;bottom:46px;background:linear-gradient(#26343a,#1b2327);border-radius:6px;overflow:hidden;display:flex;flex-direction:column}
.phone2 .scr.skin1{background:linear-gradient(#3a2f26,#211b16)}
.phone2 h3{margin:0;padding:8px 10px;font-size:14px;background:rgba(0,0,0,.3);letter-spacing:1px}
.phone2 .body{padding:8px 10px;white-space:pre-line;line-height:1.35;font-size:12.5px;overflow-y:auto;max-height:52%;border-bottom:1px solid rgba(255,255,255,.08)}
.phone2 .list{flex:1;overflow-y:auto;padding:4px 0}
.phone2 .it{padding:6px 10px;cursor:pointer;border-left:3px solid transparent;position:relative}
.phone2 .it small{display:block;color:#93a4aa;font-size:11px;white-space:normal}
.phone2 .it.sel{background:rgba(255,255,255,.1);border-left-color:#e0b64a}.phone2 .it.off{color:#6c7a80}
.phone2 .it .bd{position:absolute;right:8px;top:6px;background:#c43a34;color:#fff;border-radius:8px;padding:0 6px;font-size:11px}
.phone2 .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;padding:14px 10px}
.phone2 .app{height:66px;border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;position:relative;font-size:11px;border:2px solid transparent}
.phone2 .app .ic{font-size:24px;line-height:28px;font-weight:bold}
.phone2 .app.sel{border-color:#e0b64a}.phone2 .app .bd{position:absolute;right:-4px;top:-4px;background:#c43a34;color:#fff;border-radius:9px;padding:0 6px;font-size:11px}
.phone2 .foot{position:absolute;left:0;right:0;bottom:14px;text-align:center;font-size:11px;color:#8a979c}
.phone2 .home{position:absolute;left:50%;bottom:6px;width:60px;height:4px;margin-left:-30px;border-radius:2px;background:#4a5257}
`,Gi=[],Pt=(n,e,t="div")=>{const i=document.createElement(t);return n&&(i.className=n),e.appendChild(i),i};function Tb(n,e={}){const t=document.createElement("style");t.textContent=Eb,document.head.appendChild(t);const i=Pt("phone2",n);let r=!1,s=[],a=0;const o=()=>Gi.filter(d=>!d.if||d.if()),l=()=>s[s.length-1],c={get open(){return r},get screen(){const d=c.resolve();return d?d.id||d.title:"home"},show(){r=!0,s=[],a=0,i.classList.add("on"),c.render(),e.onOpen&&e.onOpen()},hide(){r=!1,i.classList.remove("on"),e.onClose&&e.onClose()},toggle(){r?c.hide():c.show()},openApp(d){const h=Gi.find(f=>f.id===d);h&&(r||c.show(),s=[h.screen],a=0,c.render())},push(d){s.push(d),a=0,c.render()},back(){s.length?(s.pop(),a=0,c.render()):c.hide()},refresh(){r&&c.render()},resolve(){const d=l();return d?typeof d=="function"?d():d:null},render(){i.innerHTML="";const d=Pt("bar",i);Pt("",d,"span").textContent=qd(),Pt("",d,"span").textContent=e.skin&&e.skin()?"▮▮▮▮ 5G ▮":"▮▮▯ E ▮";const h=Pt("scr",i);e.skin&&e.skin()&&h.classList.add("skin1"),Pt("home",i);const f=c.resolve();if(f){Pt("",h,"h3").textContent=f.title,f.body&&(Pt("body",h).textContent=f.body);const g=Pt("list",h),p=f.items||[];a=Math.min(a,Math.max(0,p.length-1)),p.forEach((m,u)=>{const v=Pt("it"+(u===a?" sel":"")+(m.enabled===!1?" off":""),g);v.textContent=m.label,m.sub&&(Pt("",v,"small").textContent=m.sub),m.badge&&(Pt("bd",v).textContent=m.badge),v.addEventListener("click",()=>{a=u,c.activate()})});const _=g.children[a];_&&_.scrollIntoView({block:"nearest"})}else{Pt("",h,"h3").textContent=E("phone.home");const g=Pt("grid",h),p=o();a=Math.min(a,p.length-1),p.forEach((_,m)=>{const u=Pt("app"+(m===a?" sel":""),g);u.style.background=_.color,Pt("ic",u).textContent=_.icon,Pt("",u).textContent=E("app."+_.id);const v=_.badge&&_.badge();v&&(Pt("bd",u).textContent=v),u.addEventListener("click",()=>{a=m,c.activate()})})}Pt("foot",i).textContent=E("phone.keys")},activate(){const d=c.resolve();if(!d){const g=o()[a];g&&(s.push(g.screen),a=0,c.render());return}const h=(d.items||[])[a];if(!h||h.enabled===!1||!h.action)return;const f=h.action();typeof f=="function"?c.push(f):c.render()},handle(d){const h=c.resolve(),f=h?(h.items||[]).length:o().length;switch(d){case"ArrowUp":case"KeyW":a=h?Math.max(0,a-1):Math.max(0,a-3);break;case"ArrowDown":case"KeyS":a=h?Math.min(f-1,a+1):Math.min(f-1,a+3);break;case"ArrowLeft":case"KeyA":if(!h)a=Math.max(0,a-1);else return c.back(),!0;break;case"ArrowRight":case"KeyD":h||(a=Math.min(f-1,a+1));break;case"Enter":case"NumpadEnter":case"Space":case"KeyE":case"PadA":return c.activate(),!0;case"Escape":case"Backspace":case"PadB":return c.back(),!0;case"KeyH":return c.hide(),!0;default:return/^Digit[1-9]$/.test(d)?(a=Math.min(f-1,Number(d.slice(5))-1),c.activate(),!0):!1}return c.render(),!0}};return c}const Ab=`
.desk2{position:absolute;inset:0;background:#4a3a2b;background-image:repeating-linear-gradient(90deg,rgba(0,0,0,.06) 0 3px,transparent 3px 22px),radial-gradient(ellipse at 50% 40%,#6b5540,#3a2c20);pointer-events:auto;font-size:14px}
.desk2 .tabs{position:absolute;left:3%;top:3%;display:flex;gap:6px}
.desk2 .tab{background:#cfc5a8;border:2px solid #8b8268;border-bottom:none;padding:5px 14px;cursor:pointer;font-weight:bold;color:#5a5446}
.desk2 .tab.on{background:#efe7d0;color:#2b2a26;transform:translateY(-3px)}
.desk2 .tab .bd{color:#9b2b22;margin-left:6px}
.desk2 .cards{position:absolute;left:3%;top:calc(3% + 34px);width:27%;bottom:9%;background:#efe7d0;border:2px solid #8b8268;padding:8px;overflow-y:auto;box-shadow:3px 4px 0 rgba(0,0,0,.4)}
.desk2 .card{padding:6px 8px;border-bottom:1px dashed #b9b09a;cursor:pointer;position:relative}
.desk2 .card.sel{background:rgba(155,43,34,.1);outline:1px dashed #9b2b22}
.desk2 .card small{display:block;color:#5a5446;font-size:12px}.desk2 .card .mk{position:absolute;right:6px;top:6px;color:#9b2b22;font-weight:bold;font-size:11px;border:1px solid #9b2b22;padding:0 4px;transform:rotate(-6deg)}
.desk2 .card.done{color:#8b867a}.desk2 .empty{color:#6d6552;padding:10px;white-space:pre-line}
.desk2 .paper{position:absolute;box-sizing:border-box;left:33%;top:5%;width:43%;bottom:8%;background:#f3ecd8;transform:rotate(-1deg);padding:22px 26px;box-shadow:4px 6px 0 rgba(0,0,0,.45);overflow-y:auto}
.desk2 .paper h2{margin:0 0 2px;font-size:19px}.desk2 .paper .az{font-size:11px;color:#6d6552;margin-bottom:10px;border-bottom:1px solid #b9b09a;padding-bottom:4px}
.desk2 .paper .txt{white-space:pre-line;line-height:1.45}
.desk2 .paper .row.an1{background:rgba(214,170,60,.10)}.desk2 .paper .row.an2{background:rgba(214,170,60,.20)}.desk2 .paper .row.an3{background:rgba(214,150,40,.32);box-shadow:inset 3px 0 0 #b0491e}.desk2 .paper .row.an4{background:rgba(190,60,40,.18);box-shadow:inset 4px 0 0 #9b2b22;color:#7a1f18;font-weight:bold}
.desk2 .paper .row{white-space:pre-wrap;font-size:13px;padding:1px 4px;cursor:default}.desk2 .paper .row.tg{cursor:pointer}
.desk2 .paper .row.sel{outline:1px dashed #9b2b22}.desk2 .paper .row.on{background:rgba(224,182,74,.45)}
.desk2 .paper .row.minus{color:#9b2b22}.desk2 .paper .row.plus{color:#2f5a2f}.desk2 .paper .row.head{font-weight:bold;border-bottom:1px solid #b9b09a}
.desk2 .paper .acts{margin-top:14px}
.desk2 .paper .act{border:2px solid #6d6552;padding:5px 10px;margin:6px 0;cursor:pointer;background:#e6dec6}
.desk2 .paper .act small{display:block;color:#5a5446;font-size:12px}.desk2 .paper .act.sel{border-color:#9b2b22;color:#9b2b22}.desk2 .paper .act.off{color:#9b958a;border-color:#c9c1aa;cursor:default}
.desk2 .paper .bigstamp{position:absolute;right:26px;top:60px;color:#9b2b22;border:4px solid #9b2b22;font-size:24px;font-weight:bold;padding:2px 10px;transform:rotate(-14deg);opacity:.85}
.desk2 .coffee{position:absolute;right:6%;bottom:12%;width:84px;height:84px;border-radius:50%;background:#e8e2d2;box-shadow:inset 0 0 0 14px #6b4a2e,3px 4px 0 rgba(0,0,0,.4)}
.desk2 .ring{position:absolute;right:13%;bottom:30%;width:70px;height:70px;border-radius:50%;border:5px solid rgba(110,70,40,.35)}
.desk2 .stampbox{position:absolute;right:5%;top:8%;width:15%;height:20%;background:#2c3236;border:4px solid #1c1f22;color:#c9c1aa;font-size:12px;padding:8px;box-sizing:border-box}
.desk2 .stampbox .s{display:inline-block;width:46px;height:58px;margin:4px;background:#7a2a24;border-radius:6px 6px 2px 2px}
.desk2 .sticky{position:absolute;right:5%;top:32%;width:17%;min-height:90px;background:#e8d36a;padding:8px;transform:rotate(3deg);font-size:11px;white-space:pre-line;box-shadow:2px 3px 0 rgba(0,0,0,.35)}
.desk2 .foot{position:absolute;left:0;right:0;bottom:1.5%;text-align:center;color:#efe7d0;font-size:13px}
.desk2 .clock{position:absolute;right:5%;top:2.5%;color:#efe7d0;font-size:13px}
`,xi=[],ft=(n,e,t="div")=>{const i=document.createElement(t);return n&&(i.className=n),e.appendChild(i),i};function Cb(n,e={}){if(!document.getElementById("desk2-css")){const d=document.createElement("style");d.id="desk2-css",d.textContent=Ab,document.head.appendChild(d)}const t=ft("desk2",n);let i=0,r=0,s="cards",a=0,o=null;const l=()=>xi.filter(d=>!d.if||d.if()),c={root:t,get tab(){var d;return(d=l()[i])==null?void 0:d.id},get focus(){return s},paper(){return o?o():null},showPaper(d){o=d,s="paper",a=0,c.render()},openTab(d){const h=l().findIndex(f=>f.id===d);h>=0&&(i=h,r=0,s="cards",o=null,c.render())},render(){t.innerHTML="",ft("clock",t).textContent=ra();const d=ft("tabs",t),h=l();i=Math.min(i,h.length-1),h.forEach((u,v)=>{const b=ft("tab"+(v===i?" on":""),d);b.textContent=E("desk.tab."+u.id);const y=u.badge&&u.badge();y&&(ft("bd",b,"span").textContent=y),b.addEventListener("click",()=>{i=v,r=0,s="cards",o=null,c.render()})});const f=ft("cards",t),g=h[i]?h[i].items():[];r=Math.min(r,Math.max(0,g.length-1)),g.length||(ft("empty",f).textContent=E("desk.empty."+h[i].id)),g.forEach((u,v)=>{const b=ft("card"+(v===r&&s==="cards"||v===r?" sel":"")+(u.done?" done":""),f);b.textContent=u.label,u.sub&&(ft("",b,"small").textContent=u.sub),u.mark&&(ft("mk",b,"span").textContent=u.mark),b.addEventListener("click",()=>{r=v,o=u.paper,s="paper",a=0,c.render()})}),!o&&g[r]&&(o=g[r].paper),ft("ring",t),ft("coffee",t);const p=ft("stampbox",t);p.textContent=E("desk.stamps"),ft("s",p),ft("s",p);const _=ft("sticky",t);_.textContent=e.sticky?e.sticky():"";const m=o?o():null;if(m){const u=ft("paper",t);ft("",u,"h2").textContent=m.title,ft("az",u).textContent=m.az||"",m.text&&(ft("txt",u).textContent=m.text);const v=[];(m.rows||[]).forEach(y=>{const D=ft("row"+(y.cls?" "+y.cls:"")+(y.toggle?" tg":"")+(y.on?" on":""),u);if(D.textContent=y.text,y.toggle){const C=v.length;v.push({n:D,run:y.toggle}),D.addEventListener("click",()=>{a=C,y.toggle(),c.render()})}});const b=ft("acts",u);(m.actions||[]).forEach(y=>{const D=ft("act"+(y.enabled===!1?" off":""),b);D.textContent=y.label,y.sub&&(ft("",D,"small").textContent=y.sub);const C=v.length;v.push({n:D,run:y.enabled===!1?null:y.action}),D.addEventListener("click",()=>{a=C,y.enabled!==!1&&(y.action(),c.render())})}),m.stamp&&(ft("bigstamp",u).textContent=m.stamp),a=Math.min(a,Math.max(0,v.length-1)),s==="paper"&&v[a]&&(v[a].n.classList.add("sel"),v[a].n.scrollIntoView({block:"nearest"})),c.sel=v}else c.sel=[];ft("foot",t).textContent=E("desk.keys")},handle(d){const h=l(),f=h[i]?h[i].items():[];if(s==="cards")switch(d){case"ArrowLeft":case"KeyA":i=(i-1+h.length)%h.length,r=0,o=null;break;case"ArrowRight":case"KeyD":i=(i+1)%h.length,r=0,o=null;break;case"ArrowUp":case"KeyW":r=Math.max(0,r-1),o=f[r]&&f[r].paper;break;case"ArrowDown":case"KeyS":r=Math.min(f.length-1,r+1),o=f[r]&&f[r].paper;break;case"Enter":case"NumpadEnter":case"Space":case"KeyE":case"PadA":f[r]&&(o=f[r].paper,s="paper",a=0);break;case"Escape":case"PadB":case"PadStart":return e.onClose&&e.onClose(),!0;default:if(/^Digit[1-9]$/.test(d)){const g=Number(d.slice(5))-1;g<h.length&&(i=g,r=0,o=null)}else return!1}else{const g=(c.sel||[]).length;switch(d){case"ArrowUp":case"KeyW":a=Math.max(0,a-1);break;case"ArrowDown":case"KeyS":case"Tab":a=Math.min(g-1,a+1);break;case"Enter":case"NumpadEnter":case"Space":case"KeyE":case"PadA":{const p=c.sel[a];p&&p.run&&p.run();break}case"Escape":case"PadB":case"ArrowLeft":case"Backspace":s="cards";break;default:if(/^Digit[1-9]$/.test(d)){const p=c.sel.filter(_=>_.n.classList.contains("act"))[Number(d.slice(5))-1];p&&p.run&&p.run()}else return!1}}return c.render(),!0},destroy(){t.remove()}};return c.render(),c}const Rb={from:"agency"},Pb={from:"agency"},Db={from:"court"},Ib={from:"kita"},Lb={from:"court",actions:[{id:"accept",do:{custom:"acceptCase"}},{id:"decline",do:[{custom:"declineCase"},{rep:{court:-1}}]}]},Ub={from:"court"},Nb={from:"court",actions:[{id:"accept",do:{custom:"acceptRole"}},{id:"decline",do:{rep:{court:-1}}}]},Fb={from:"court"},Bb={from:"court"},Ob={agency_grant:Rb,agency_grant_ok:Pb,court_assign_moosreiner:Db,kita_offer:Ib,case_request:Lb,case_request_full:Ub,role_request:Nb,court_assign_kessler:Fb,court_assign_pfaffinger:Bb},ws=[];function qr(n){return ws.push(n),n}const Xi={},Ms=()=>M.clock.minutes;function Ph(){const n=(t,i)=>{M[t]==null&&(M[t]=i)};n("phone",{mails:[],msgs:[],seq:1}),n("post",[]),n("forms",[]),n("events",[]),n("items",[]),n("cal",[]),M.flags=M.flags||{},M.flags.f=M.flags.f||{};const e=M.character;e&&(e.gender||(e.gender="m"),e.partnerGender||(e.partnerGender="f"));for(const t of ws)t.ensure&&t.ensure(M);zb()}function zb(){const n=M.character||{gender:"m",partnerGender:"f"};Xd({"val.partner":"val.partner."+n.partnerGender,"word.partner":"word.partner."+n.partnerGender,"word.parent":"word.parent."+n.gender,"word.partnerName":"word.partnerName."+n.partnerGender,"contact.partner":"word.partnerName."+n.partnerGender,"action.family":"action.family."+n.partnerGender})}function Dh(){Ph();for(const n of ws)n.start&&n.start(M)}const jr=()=>M.phone.seq++;function Si(n,e={},t={}){const i={uid:jr(),id:n,params:e,at:Ms(),read:!1,done:!1,...t};return M.phone.mails.unshift(i),M.phone.mails.length>60&&M.phone.mails.pop(),he.emit("phone:new",{kind:"mail",item:i}),i}function ni(n,e,t={},i={}){const r={uid:jr(),from:n,key:e,params:t,at:Ms(),read:!1,...i};return M.phone.msgs.unshift(r),M.phone.msgs.length>60&&M.phone.msgs.pop(),he.emit("phone:new",{kind:"msg",item:r}),r}function hn(n,e={},t={}){const i={uid:jr(),id:n,params:e,at:Ms(),read:!1,...t};return M.post.unshift(i),M.post.length>40&&M.post.pop(),he.emit("hud:toast",{key:"toast.post",params:{t:"post."+n+".title"}}),i}function Gb(n,e,t,i=12,r={}){const s={uid:jr(),key:n,params:e,day:t,hour:i,...r};return M.cal.push(s),s}function Ih(n){M.cal=M.cal.filter(e=>!n(e))}function Yr(n,e,t={}){M.events.push({at:Ms()+e,id:n,data:t})}const _l=()=>({mail:M.phone.mails.filter(n=>!n.read).length,msg:M.phone.msgs.filter(n=>!n.read).length});function Da(n){he.emit("ui:queue",n)}function Hb(){if(!M.events||!M.events.length)return;const n=Ms(),e=M.events.filter(t=>t.at<=n);if(e.length){M.events=M.events.filter(t=>t.at>n);for(const t of e)Xi[t.id]?Xi[t.id](t.data||{}):console.warn("event?",t.id)}}he.on("clock:minute",()=>{M.phone&&Hb()});he.on("clock:hour",n=>{if(M.phone)for(const e of ws)e.hour&&e.hour(n)});he.on("clock:day",n=>{if(M.phone)for(const e of ws)e.day&&e.day(n)});const Vb={weekday:0,hour:6},Wb="Abrechnung jede Spielwoche (Montag 06:00). Beträge sind Wochenbeträge (Monatsbetrag / 4).",Kb=[{id:"rent",amount:145,housing:!0},{id:"power",amount:22},{id:"mobile",amount:8},{id:"internet",amount:9},{id:"car",amount:18},{id:"fuel",amount:20},{id:"liability",amount:2},{id:"proLiability",amount:6},{id:"kita",amount:40,if:{flag:"kita"}},{id:"office",amount:120,if:{flag:"office"}},{id:"staff",amount:260,if:{flag:"staff"}}],Xb={amount:150,weeks:4},qb={fee1:5,fee2:12,garnish:.3,schufaDays:42,rep:{offices:-5,authority:-3}},en={settle:Vb,note:Wb,costs:Kb,grant:Xb,dunning:qb},Lh=en,Zr=[],Uh=[],qi=n=>Math.round(n*100)/100;function wi(n,e,t={}){if(!n)return;Ct("money",n);const i=M.bank;i.tx.unshift({at:M.clock.minutes,amount:qi(n),key:e,params:t}),i.tx.length>50&&i.tx.pop()}function $l(n,e,t){const i=M.bank;if(n>0&&i.pfaendung&&i.debts.length){const r=qi(n*en.dunning.garnish);return wi(n,e,t),wi(-r,"tx.garnish"),jb(r),n-r}return wi(n,e,t),n}yt.__money=n=>wi(n,n<0?"tx.spent":"tx.received");yt.pay=n=>wi(-n.amount,n.key||"tx.spent",n.params||{});yt.earn=n=>$l(n.amount,n.key||"tx.received",n.params||{});function jb(n){const e=M.bank;for(const t of e.debts){if(n<=0)break;const i=Math.min(n,t.amount);t.amount=qi(t.amount-i),n=qi(n-i)}e.debts=e.debts.filter(t=>t.amount>.009),e.debts.length||Nh()}function Nh(){const n=M.bank;n.pfaendung&&(n.pfaendung=!1,hn("pfaendung_end"))}function _s(){const n=[];for(const e of en.costs)Et(e.if)&&n.push({id:e.id,amount:e.housing?Ql():e.amount});for(const e of Uh)n.push(...e());return n}const Ql=()=>bl.rent?bl.rent():en.costs.find(n=>n.id==="rent").amount,bl={};function Sa(){const n=[];for(const e of Zr)n.push(...e());return n.filter(e=>e.amount)}const Sr=()=>qi(M.bank.debts.reduce((n,e)=>n+e.amount,0)),ks=()=>M.bank.schufaUntil>Ge().day;sn.schufa=()=>ks();sn.noSchufa=()=>!ks();sn.debts=()=>M.bank.debts.length>0;sn.rentDebt=()=>M.bank.debts.some(n=>n.costId==="rent"&&!n.deferred);pt.deferRent=()=>{for(const n of M.bank.debts)n.costId==="rent"&&(n.deferred=!0,n.stage=Math.max(0,n.stage-1))};function ms(){const n=Ge();let e=n.day+(7+en.settle.weekday-n.weekday)%7;return e===n.day&&n.hourFloat>=en.settle.hour&&(e+=7),e===0&&(e=7),e}function Fh(n=Ge()){const e=M.bank;e.lastSettle=n.day;const t=Math.floor(n.day/7)+1;let i=0,r=0,s=0;for(const a of Sa())$l(a.amount,a.key,a.params),i+=a.amount;for(const a of e.debts){if(a.deferred){a.deferred=!1;continue}if(a.stage++,a.stage===1)a.amount=qi(a.amount+en.dunning.fee1),hn("mahnung1",{what:"cost."+a.costId,amount:a.amount.toFixed(2)}),Ct("mood",-4),Ct("strain",4);else if(a.stage===2)a.amount=qi(a.amount+en.dunning.fee2),hn("mahnung2",{what:"cost."+a.costId,amount:a.amount.toFixed(2)}),Ct("mood",-6),Ct("strain",6);else if(!e.pfaendung){e.pfaendung=!0,e.schufaUntil=n.day+en.dunning.schufaDays;for(const[o,l]of Object.entries(en.dunning.rep))Ct(o,l);hn("pfaendung",{amount:Sr().toFixed(2)}),Ct("mood",-12),Ct("strain",10),he.emit("hud:toast",{key:"toast.pfaendung",stamp:!0})}}for(const a of _s())a.amount&&(M.stats.money>=a.amount?(wi(-a.amount,"cost."+a.id),r+=a.amount):(e.debts.push({uid:jr(),costId:a.id,amount:a.amount,stage:0,since:n.day}),s+=a.amount));ni("bank",s?"msg.bank.settleUnpaid":"msg.bank.settle",{week:t,inc:i.toFixed(2),out:r.toFixed(2),unpaid:s.toFixed(2),bal:M.stats.money.toFixed(2)}),s&&he.emit("hud:toast",{key:"toast.unpaid",stamp:!0}),he.emit("eco:settled",{week:t,inSum:i,outSum:r,unpaid:s})}function ec(n){const e=M.bank,t=e.debts.find(i=>i.uid===n);return!t||M.stats.money<t.amount?!1:(wi(-t.amount,"tx.debtPaid",{what:"cost."+t.costId}),e.debts=e.debts.filter(i=>i!==t),e.debts.length||Nh(),!0)}function yl(){let n=0;for(const e of[...M.bank.debts].sort((t,i)=>i.stage-t.stage))ec(e.uid)&&n++;return n}Zr.push(()=>{const n=M.bank;return n.grantWeeks>0?(n.grantWeeks--,[{amount:en.grant.amount,key:"tx.grant"}]):[]});pt.grantStart=()=>{M.bank.grantWeeks=en.grant.weeks};qr({ensure(n){n.bank||(n.bank={tx:[],debts:[],pfaendung:!1,schufaUntil:-1,lastSettle:0,grantWeeks:0})},start(){hn("lease",{rent:Ql()}),ni("partner","msg.partner.start"),Si("agency_grant")},hour(n){n.weekday===en.settle.weekday&&n.hour===en.settle.hour&&n.day>0&&M.bank.lastSettle!==n.day&&Fh(n)}});const Yb=Object.freeze(Object.defineProperty({__proto__:null,COSTS:Uh,ECO:Lh,HOUSING:bl,INCOME:Zr,credit:$l,debtTotal:Sr,housingRent:Ql,nextSettleDay:ms,payAll:yl,payDebt:ec,schufa:ks,settle:Fh,tx:wi,weeklyCosts:_s,weeklyIncome:Sa},Symbol.toStringTag,{value:"Module"})),Zb={minutes:45,error:.35,deadlineDays:4,unique:!0,do:{flag:"grantFiled",xp:{law:20}},reply:{inMin:900,mail:"agency_grant_ok",do:{custom:"grantStart"}},onMiss:{stats:{mood:-6}}},Jb={minutes:50,error:.3,deadlineDays:10,unique:!0,do:{case:{flag:"vv"},if:{cond:{caseFlag:"checked"},then:{rep:{court:4},xp:{law:15,finance:10}},else:{rep:{court:-2},note:"note.vvSloppy"}}},onMiss:{rep:{court:-8},post:"court_vv_missed"}},$b={minutes:25,error:.25,deadlineDays:5,unique:!0,do:{case:{flag:"revoked",finances:10},xp:{law:15},schedule:{id:"dialog",inMin:200,data:{id:"bernd_call"}}},onMiss:{case:{finances:-15}}},Qb={minutes:60,error:.3,deadlineDays:7,unique:!0,do:{case:{flag:"hzpDone"},xp:{law:15,network:10}},reply:{inMin:1440,post:"hzp_ok",do:{case:{finances:30,wellbeing:10},rep:{offices:3}}},onMiss:{case:{wellbeing:-15},rep:{offices:-2}}},ey={minutes:30,error:.25,deadlineDays:7,unique:!0,do:{flag:"kitaFiled",xp:{law:5}},reply:{inMin:2880,post:"kita_ok",do:{flag:"kita",stats:{kids:5,partner:5}}},onMiss:{stats:{partner:-6}}},ty={minutes:50,error:.3,deadlineDays:8,unique:!0,do:{case:{flag:"kduFiled"},xp:{law:20}},reply:{inMin:2160,post:"kdu_ok",do:{case:{flag:"kdu",finances:30,wellbeing:15},rep:{authority:3}}},onMiss:{case:{wellbeing:-10}}},ny={minutes:40,error:.25,deadlineDays:10,unique:!0,do:{case:{flag:"cleaned",wellbeing:15,finances:-10},xp:{clinical:15},rep:{authority:4}},onMiss:{rep:{authority:-5}}},iy={minutes:45,error:.3,deadlineDays:7,unique:!1,do:{rep:{court:3},xp:{law:15}},onMiss:{rep:{court:-8}}},ry={minutes:90,error:.25,deadlineDays:5,unique:!0,do:{custom:"roleDone"},onMiss:{rep:{court:-5},custom:"roleMissed"}},sy={minutes:120,error:.25,deadlineDays:5,unique:!0,do:{custom:"roleDone"},onMiss:{rep:{colleagues:-8},custom:"roleMissed"}},ay={minutes:90,error:.3,deadlineDays:5,unique:!0,do:{custom:"roleDone"},onMiss:{rep:{court:-6},custom:"roleMissed"}},oy={minutes:150,error:.35,deadlineDays:6,unique:!0,do:{custom:"roleDone"},onMiss:{rep:{court:-8},custom:"roleMissed"}},ly={gruendungszuschuss:Zb,vermoegensverzeichnis:Jb,kontovollmacht_widerruf:$b,hzp_antrag:Qb,kita_antrag:ey,kdu_antrag:ty,entruempelung:ny,jahresbericht:iy,role_verhinderung:ry,role_vertretung:sy,role_ergaenzung:ay,role_sterilisation:oy},Zi=ly;function Ia(n,e={},t={}){const i=Zi[n];if(!i)return console.warn("form?",n),null;if(i.unique&&M.forms.some(a=>a.id===n&&a.status!=="missed"&&(!t.ref||a.ref===t.ref)))return null;const r=Ge().day;t.ref&&(e={...e,client:"case."+t.ref+".client"});const s={uid:jr(),id:n,params:e,at:M.clock.minutes,deadline:i.deadlineDays!=null?r+i.deadlineDays:null,status:"open",returned:0,...t};return M.forms.unshift(s),s.deadline!=null&&Gb("cal.form",{form:"form."+n+".title",client:e.client||""},s.deadline,18,{kind:"deadline",ref:"form:"+s.uid}),he.emit("hud:toast",{key:"toast.form",params:{t:"form."+n+".title"}}),s}yt.form=n=>{const e=typeof n=="string"?{id:n}:n;Ia(e.id,e.params||{},e.extra||{})};function Bh(n){const e=Zi[n.id];return Math.max(0,Math.min(.9,(e.error??.3)-.06*Xr("law")))}function xo(n,e){const t=Zi[n.id];return Math.max(5,Math.round(t.minutes*(e?1.8:1)*(1-.05*Xr("law"))))}function cy(n,e,t={}){const i=Zi[n.id];return!e&&Math.random()<Bh(n)?(n.returned++,hn("form_returned",{form:"form."+n.id+".title"}),"returned"):(n.status="done",n.doneAt=M.clock.minutes,Ih(r=>r.ref==="form:"+n.uid),st(i.do,{...t,caseId:n.ref,form:n,params:n.params}),i.reply&&Yr("formReply",i.reply.inMin||600,{id:n.id,ref:n.ref,params:n.params}),he.emit("form:done",n),"done")}Xi.formReply=({id:n,ref:e,params:t})=>{const i=Zi[n].reply;i.mail&&Si(i.mail,t||{},{ref:e}),i.post&&hn(i.post,t||{},{ref:e}),i.do&&st(i.do,{caseId:e})};qr({day(n){for(const e of M.forms)e.status==="open"&&e.deadline!=null&&n.day>e.deadline&&(e.status="missed",Ih(t=>t.ref==="form:"+e.uid),hn("form_missed",{form:"form."+e.id+".title"}),st(Zi[e.id].onMiss,{caseId:e.ref,form:e}))},start(){Ia("gruendungszuschuss")}});const dy=[{id:"partner",actions:[{id:"chat",minutes:10,daily:!0,do:{stats:{partner:3,mood:2}}}]},{id:"agency",hours:[8,16],workdays:!0,actions:[{id:"askGrant",minutes:20,once:!0,if:{flag:"grantFiled"},do:{stats:{mood:-2},xp:{network:25},rep:{offices:1}}}]},{id:"landlord",hours:[9,19],actions:[{id:"defer",minutes:10,once:!0,if:{custom:"rentDebt"},do:{custom:"deferRent",stats:{mood:-5}}},{id:"mold",minutes:10,daily:!0,do:{stats:{mood:2,strain:-1}}}]},{id:"bank",hours:[8,18],workdays:!0,actions:[{id:"advice",minutes:20,once:!0,do:{xp:{finance:35},stats:{mood:-1}}}]}],hy=dy;function uy(n){return Et(n.if)}function Pd(n){const e=Ge();if(n.workdays&&e.weekday>=5)return!1;if(n.hours){const[t,i]=n.hours,r=e.hourFloat;if(!(i>24?r>=t||r<i-24:r>=t&&r<i))return!1}return!0}function Dd(n,e){const t="call:"+n.id+":"+e.id,i=M.flags.daily=M.flags.daily||{};return e.daily?i[t]===Ge().day:e.once?!!(M.flags.f&&M.flags.f[t]):!1}function fy(n,e){const t="call:"+n.id+":"+e.id;e.daily&&((M.flags.daily=M.flags.daily||{})[t]=Ge().day),e.once&&(M.flags.f[t]=!0)}const py=Ob,Ft=n=>Number(n).toLocaleString("de-DE",{minimumFractionDigits:2,maximumFractionDigits:2})+" €";function bt(n,e={}){const t={},i={},r=s=>typeof s=="string"&&s.includes(".")&&Kd(s);for(const[s,a]of Object.entries(e||{}))t[s]=r(a)?E(a):a;for(const[s,a]of Object.entries(e||{}))i[s]=r(a)?E(a,t):a;return E(n,i)}function fi(n){const e=Math.floor(n/1440),t=Math.floor(n-e*1440);return E("wd."+Ml[e%7])+" "+E("hud.day",{n:e+1})+", "+String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0")}const Ni=n=>E("wd."+Ml[n%7])+" · "+E("hud.day",{n:n+1});function my(n){const e=a=>()=>{a.read=!0;const l=((py[a.id]||{}).actions||[]).filter(c=>Et(c.if,{caseId:a.ref,mail:a}));return{id:"mail:"+a.id,title:bt("mail."+a.id+".subj",a.params),body:E("phone.from")+": "+bt("mail."+a.id+".from",a.params)+`
`+fi(a.at)+`

`+bt("mail."+a.id+".body",a.params)+(a.done&&a.choice?`

✔ `+bt("mail."+a.id+".act."+a.choice,a.params):""),items:a.done?[]:l.map(c=>({label:bt("mail."+a.id+".act."+c.id,a.params),sub:c.minutes?n.effectText(c.do,c.minutes):"",action:()=>{a.done=!0,a.choice=c.id;const d=h=>st(c.do,{...h,caseId:a.ref,mail:a,params:a.params});c.minutes?n.doTimed(bt("mail."+a.id+".act."+c.id,a.params),c.minutes,d):d({})}}))}};Gi.push({id:"mail",icon:"✉",color:"#3d5a6b",badge:()=>_l().mail,screen:()=>({id:"mail",title:E("app.mail"),body:M.phone.mails.length?"":E("phone.noMail"),items:M.phone.mails.map(a=>({label:(a.read?"":"● ")+bt("mail."+a.id+".subj",a.params),sub:bt("mail."+a.id+".from",a.params)+" · "+fi(a.at),action:()=>e(a)}))})}),Gi.push({id:"msgs",icon:"☰",color:"#4f6b3d",badge:()=>_l().msg,screen:()=>{const a=M.phone.msgs,o={id:"msgs",title:E("app.msgs"),body:a.length?"":E("phone.noMsg"),items:a.map(l=>({label:(l.read?"":"● ")+E("contact."+l.from),sub:bt(l.key,l.params)+" · "+fi(l.at)}))};return a.forEach(l=>l.read=!0),o}});const t=a=>()=>{const o=Pd(a),l=(a.actions||[]).filter(d=>Et(d.if)),c=[];a.dialog&&n.startDialog&&c.push({label:E("call.talk"),sub:E("call.talkSub"),enabled:o&&Et(a.dialogIf),action:()=>{n.setPhone(!1),n.startDialog(typeof a.dialog=="function"?a.dialog():a.dialog,{phone:!0,contact:a.id})}});for(const d of l)c.push({label:E("call."+a.id+"."+d.id),sub:n.effectText(d.do,d.minutes)+(Dd(a,d)?" · "+E("call.used"):""),enabled:o&&!Dd(a,d),action:()=>{fy(a,d),n.doTimed(E("contact."+a.id)+": "+E("call."+a.id+"."+d.id),d.minutes,h=>{st(d.do,h),h.lines.push({text:E("call."+a.id+"."+d.id+".res")})})}});return{id:"call:"+a.id,title:"☏ "+E("contact."+a.id),body:E("contact."+a.id+".info")+`
`+E(o?"call.reachable":"call.unreachable"),items:c}};Gi.push({id:"calls",icon:"☏",color:"#6b5a3d",screen:()=>({id:"calls",title:E("app.calls"),items:hy.filter(uy).map(a=>({label:E("contact."+a.id),sub:Pd(a)?E("call.reachable"):E("call.unreachable"),action:()=>t(a)}))})}),Gi.push({id:"cal",icon:"▦",color:"#6b3d3d",badge:()=>r().filter(a=>a.day<=Ge().day+1&&a.kind==="deadline").length,screen:()=>({id:"cal",title:E("app.cal"),body:r().length?"":E("phone.noCal"),items:r().map(a=>({label:(a.kind==="deadline"?"⚑ ":"")+Ni(a.day)+(a.hour!=null?", "+String(Math.floor(a.hour)).padStart(2,"0")+":00":""),sub:bt(a.key,a.params)}))})}),Gi.push({id:"bank",icon:"€",color:"#3d6b5e",badge:()=>M.bank.debts.length,screen:()=>i()});function i(){const a=M.bank,o=[];a.debts.length>1&&o.push({label:E("bank.payAll"),sub:Ft(Sr()),enabled:M.stats.money>0,action:()=>{yl()}});for(const l of a.debts)o.push({label:E("cost."+l.costId)+": "+Ft(l.amount),sub:E("bank.stage."+Math.min(3,l.stage)),enabled:M.stats.money>=l.amount,action:()=>{ec(l.uid)}});o.push({label:E("bank.weekly"),action:()=>()=>({id:"bank:weekly",title:E("bank.weekly"),body:E("bank.nextSettle",{d:Ni(ms())}),items:[...Sa().map(l=>({label:"+ "+Ft(l.amount),sub:bt(l.key,l.params)})),..._s().map(l=>({label:"− "+Ft(l.amount),sub:E("cost."+l.id)}))]})}),o.push({label:E("bank.tx"),action:()=>()=>({id:"bank:tx",title:E("bank.tx"),items:a.tx.slice(0,30).map(l=>({label:(l.amount>0?"+ ":"− ")+Ft(Math.abs(l.amount)),sub:bt(l.key,l.params)+" · "+fi(l.at)}))})});for(const l of gy)o.push(...l());return{id:"bank",title:E("app.bank"),body:E("bank.balance",{v:Ft(M.stats.money)})+(a.debts.length?`
`+E("bank.open",{v:Ft(Sr())}):"")+(a.pfaendung?`
⚠ `+E("bank.pfaendung"):"")+(ks()?`
⚠ `+E("bank.schufa"):""),items:o}}function r(){const a=[...M.cal.filter(o=>o.day>=Ge().day)];return a.push({key:"cal.settle",params:{v:Ft(_s().reduce((o,l)=>o+l.amount,0))},day:ms(),hour:Lh.settle.hour,kind:"info"}),a.sort((o,l)=>o.day*24+(o.hour||0)-(l.day*24+(l.hour||0)))}n.calEntries=r,xi.push({id:"post",badge:()=>M.post.filter(a=>!a.read).length||"",items:()=>M.post.map(a=>({label:bt("post."+a.id+".title",a.params),sub:fi(a.at),mark:a.read?"":E("desk.new"),paper:()=>(a.read=!0,{title:bt("post."+a.id+".title",a.params),az:bt("post."+a.id+".from",a.params)+" · "+fi(a.at),text:bt("post."+a.id+".body",a.params),stamp:Kd("post."+a.id+".stamp")?E("post."+a.id+".stamp"):"",actions:(_y[a.id]||[]).map(o=>o(a)).filter(Boolean)})}))}),xi.push({id:"forms",badge:()=>M.forms.filter(a=>a.status==="open").length||"",items:()=>[...M.forms].sort((a,o)=>(a.status==="open"?0:1)-(o.status==="open"?0:1)).map(a=>({label:bt("form."+a.id+".title",a.params),sub:a.status==="open"?a.deadline!=null?E("desk.until",{d:Ni(a.deadline)}):"":E("form.status."+a.status),mark:a.status==="open"?a.returned?E("desk.returned"):E("desk.open"):"",done:a.status!=="open",paper:()=>s(a)}))});function s(a){Zi[a.id];const o=a.status==="open",l=bt("form."+a.id+".title",a.params),c=d=>()=>n.doTimed(E("form.stampTitle",{t:l}),xo(a,d),h=>{const f=cy(a,d,h);h.lines.push({text:E(f==="done"?"form.ok":"form.err"),cls:f==="done"?"plus":"minus"})});return{title:l,az:E("desk.formAz",{n:a.uid})+(a.deadline!=null?" · "+E("desk.until",{d:Ni(a.deadline)}):""),text:bt("form."+a.id+".body",a.params),stamp:a.status==="done"?E("desk.stampDone"):a.status==="missed"?E("desk.stampMissed"):"",actions:o?[{label:E("form.careful"),sub:E("unit.min",{n:xo(a,!0)})+" · "+E("form.noErr"),action:c(!0)},{label:E("form.fast"),sub:E("unit.min",{n:xo(a,!1)})+" · "+E("form.errChance",{p:Math.round(Bh(a)*100)}),action:c(!1)}]:[]}}xi.push({id:"konto",items:()=>[{label:E("desk.statement"),sub:Ft(M.stats.money),paper:()=>({title:E("desk.statement"),az:E("desk.statementAz")+" · "+fi(M.clock.minutes),rows:[{text:E("desk.stHead"),cls:"head"},...M.bank.tx.slice(0,22).map(a=>({text:fi(a.at).padEnd(22)+(a.amount>0?"+":"−")+Ft(Math.abs(a.amount)).padStart(11)+"  "+bt(a.key,a.params),cls:a.amount>0?"plus":"minus"}))],text:E("bank.balance",{v:Ft(M.stats.money)})+(M.bank.debts.length?`
`+E("bank.open",{v:Ft(Sr())}):""),actions:M.bank.debts.length?[{label:E("bank.payAll"),sub:Ft(Sr()),enabled:M.stats.money>0,action:()=>yl()}]:[]})},{label:E("bank.weekly"),sub:Ni(ms()),paper:()=>({title:E("bank.weekly"),az:E("bank.nextSettle",{d:Ni(ms())}),rows:[...Sa().map(a=>({text:("+"+Ft(a.amount)).padStart(12)+"  "+bt(a.key,a.params),cls:"plus"})),..._s().map(a=>({text:("−"+Ft(a.amount)).padStart(12)+"  "+E("cost."+a.id),cls:"minus"}))],actions:[]})}]})}const gy=[],_y={},tc=[{id:"haberl",interior:"amt",floor:1,x:5,y:4,look:{skin:0,hair:3,hairStyle:3,coat:4,pants:1},portrait:{skin:"#e0b48e",hair:"#7a7a72",style:"bun",coat:"#6a4a5a",glasses:!0,age:"mid",earrings:!0,bg:"#4a4a3e"},hours:[7,17],dialogs:[{if:{noFlag:"introAuthority"},id:"intro_authority"},{if:{all:[{flag:"introAuthority"},{rep:{authority:15}}]},id:"haberl_network"}],rep:"authority"},{id:"grollhuber",interior:"gericht",floor:2,x:2,y:6,look:{skin:1,hair:4,hairStyle:2,coat:5,pants:0},portrait:{skin:"#d39a78",hair:"#cfcac0",style:"bald",coat:"#2b2a32",tie:"#7a2a24",age:"old",mustache:"#bdb8ae",bg:"#4a3a32"},hours:[7,16],dialogs:[{if:{noFlag:"introCourt"},id:"intro_court"}],rep:"court"},{id:"hildegard",interior:"heim",floor:1,x:2,y:2,look:{skin:0,hair:4,hairStyle:3,coat:2,pants:2},portrait:{skin:"#ecc4a2",hair:"#e2ded6",style:"bun",coat:"#7a8a9a",age:"old",bg:"#5a5446"},if:{caseActive:"moosreiner"},dialogs:[{if:{caseNoFlag:["moosreiner","visited"]},id:"moosreiner_visit"},{id:"moosreiner_again"}],rep:"clients"},{id:"obermaier",interior:"heim",floor:0,x:4,y:1,look:{skin:1,hair:1,hairStyle:1,coat:0,pants:1},portrait:{skin:"#d9a57a",hair:"#8a4a2a",style:"long",coat:"#e8e2d2",age:"mid",bg:"#3e4a4a"},dialogs:[{if:{caseActive:"moosreiner",caseNoFlag:["moosreiner","pdlTalk"]},id:"pdl_moosreiner"},{if:{flag:"case1"},id:"pdl_kickback"}],rep:"offices",relations:[{id:"obermaier:haberl",to:"haberl",type:"sisterInLaw"}]},{id:"pichlmaier",interior:"amt",floor:0,x:6,y:1,look:{skin:1,hair:0,hairStyle:0,coat:3,pants:0},portrait:{skin:"#d9a57a",hair:"#3a2a1e",style:"short",coat:"#8a7a5a",glasses:!0,mustache:"#3a2a1e",age:"mid",bg:"#4a463c"},hours:[8,16],dialogs:[{if:{caseFlag:["moosreiner","hzpNeeded"],caseNoFlag:["moosreiner","hzpForm"]},id:"sozialamt_hzp"}],rep:"offices"},{id:"bernd",interior:"none",floor:0,x:0,y:0,look:{skin:1,hair:2,hairStyle:0,coat:1,pants:0},portrait:{skin:"#d9a57a",hair:"#a07a3a",style:"short",coat:"#3a3a40",age:"mid",bg:"#2a3436"},rep:"relatives",relations:[{id:"bernd:hildegard",to:"hildegard",type:"nephew"}]},{id:"partner",interior:"wohnblock",floor:1,x:6,y:4,if:{not:{custom:"separated"}},look:{skin:0,hair:1,hairStyle:1,coat:2,pants:1},portrait:{},dialogs:[{if:{custom:"partnerCold"},id:"partner_cold"},{id:"partner_talk"}],rep:"none"},{id:"kessler",interior:"wohnblock",floor:0,x:13,y:2,rep:"clients",hours:[8,23],if:{caseActive:"kessler"},look:{skin:1,hair:2,hairStyle:2,coat:1,pants:0},portrait:{skin:"#d9a07e",hair:"#4a3a2a",style:"curly",coat:"#4a5a3a",age:"mid",beard:"#4a3a2a",bg:"#3a3a3e"},dialogs:[{if:{caseNoFlag:"met"},id:"kessler_first"},{id:"kessler_again"}]},{id:"pfaffinger",interior:"hof",floor:0,x:8,y:3,rep:"clients",hours:[6,20],if:{caseActive:"pfaffinger"},look:{skin:0,hair:4,hairStyle:2,coat:0,pants:1},portrait:{skin:"#e0b08e",hair:"#cfcac0",style:"bald",coat:"#5a4a32",age:"old",beard:"#cfcac0",bg:"#4a4232"},dialogs:[{if:{caseNoFlag:"visited"},id:"pfaffinger_visit"},{id:"idle"}],relations:[{id:"pfaffinger:hildegard",to:"hildegard",type:"cousin"}]},{id:"zankl",interior:"gericht",floor:2,x:12,y:5,rep:"court",hours:[7,17],look:{skin:0,hair:0,hairStyle:3,coat:5,pants:1},portrait:{skin:"#ecc4a0",hair:"#2a2420",style:"bun",coat:"#2b3a4a",age:"mid",glasses:!0,bg:"#3a3a4a"},dialogs:[{if:{custom:"auditDue"},id:"zankl_audit"},{if:{custom:"controlDue"},id:"zankl_control"},{id:"zankl_idle"}]},{id:"huber",interior:"bar",floor:0,x:3,y:3,rep:"none",hours:[18,25],look:{skin:1,hair:0,hairStyle:0,coat:3,pants:0},portrait:{skin:"#d8a27c",hair:"#1e1a18",style:"short",coat:"#3a3a3a",age:"young",beard:"#1e1a18",earrings:!0,bg:"#3a2a3a"},dialogs:[{id:"huber_talk"}],relations:[{id:"huber:kessler",to:"kessler",type:"creditor"},{id:"huber:bernd",to:"bernd",type:"employee"}]},{id:"steiner",interior:"heim",floor:0,x:4,y:4,rep:"offices",hours:[8,17],look:{skin:0,hair:2,hairStyle:3,coat:0,pants:1},portrait:{skin:"#eac2a0",hair:"#5a3a22",style:"bun",coat:"#e8e4da",age:"mid",glasses:!0,bg:"#3e4a4a"},dialogs:[{id:"doctor_talk"}]},{id:"dealer",interior:"garage",floor:0,x:10,y:3,rep:"none",hours:[22,28],look:{skin:1,hair:0,hairStyle:0,coat:3,pants:0},portrait:{skin:"#c8946e",hair:"#141210",style:"short",coat:"#202428",age:"young",bg:"#1e2224"},dialogs:[{id:"dealer_talk"}],relations:[{id:"dealer:huber",to:"huber",type:"supplier"}]},{id:"wimmer",interior:"imbiss",floor:0,x:5,y:2,rep:"none",hours:[10,22],look:{skin:0,hair:4,hairStyle:2,coat:1,pants:0},portrait:{skin:"#e2b08c",hair:"#bcb6aa",style:"bald",coat:"#6a5a3a",age:"old",mustache:"#bcb6aa",bg:"#4a3a2a"},dialogs:[{id:"gold_talk"}],relations:[{id:"wimmer:bernd",to:"bernd",type:"buyer"}]}],by={npc:"haberl",start:"start",nodes:{start:{mood:"sly",options:[{type:"sensible",do:{rep:{authority:3}},next:"q1"},{type:"witty",do:{rep:{authority:2},stats:{mood:2}},next:"q1"},{type:"stupid",do:{rep:{authority:-3}},next:"q1bad"},{type:"aggressive",do:{rep:{authority:-5}},next:"q1bad"},{type:"special",if:{skill:{law:2}},do:{rep:{authority:6},xp:{law:10}},next:"q1"},{type:"special",if:{perk:"charmant"},do:{rep:{authority:5}},next:"q1"}]},q1bad:{mood:"angry",next:"q1"},q1:{options:[{type:"sensible",do:{rep:{authority:4},xp:{talk:15}},next:"good"},{type:"witty",do:{rep:{authority:1},stats:{mood:2}},next:"ok"},{type:"stupid",do:{rep:{authority:-4}},next:"bad"},{type:"special",if:{skill:{clinical:2}},do:{rep:{authority:7},xp:{law:15,clinical:10}},next:"good"}]},good:{mood:"happy",do:{flag:"introAuthority",custom:"checkFirstCase",rep:{authority:2}}},ok:{mood:"happy",do:{flag:"introAuthority",custom:"checkFirstCase"}},bad:{mood:"neutral",do:{flag:"introAuthority",custom:"checkFirstCase"}}}},yy={npc:"grollhuber",start:"start",nodes:{start:{mood:"angry",options:[{type:"sensible",do:{rep:{court:2}},next:"q1"},{type:"witty",do:{rep:{court:-1},stats:{mood:3}},next:"w1"},{type:"aggressive",do:{rep:{court:-4}},next:"q1"},{type:"special",if:{rep:{authority:5}},do:{rep:{court:5}},next:"q1"}]},w1:{mood:"sly",next:"q1"},q1:{options:[{type:"sensible",do:{rep:{court:5}},next:"good"},{type:"special",if:{skill:{law:3}},do:{rep:{court:8},xp:{law:10}},next:"good"},{type:"stupid",do:{stats:{mood:1}},next:"ok"},{type:"witty",do:{rep:{court:1}},next:"ok"}]},good:{mood:"neutral",do:{flag:"introCourt",custom:"checkFirstCase",xp:{talk:10}}},ok:{mood:"sly",do:{flag:"introCourt",custom:"checkFirstCase"}}}},vy={npc:"hildegard",case:"moosreiner",start:"start",nodes:{start:{mood:"happy",options:[{type:"sensible",do:{case:{trust:2}},next:"conf"},{type:"special",if:{skill:{clinical:3}},do:{case:{trust:10},xp:{clinical:20}},next:"sepp"},{type:"witty",do:{case:{trust:4},stats:{mood:2}},next:"conf"},{type:"stupid",do:{case:{trust:-10,wellbeing:-8}},next:"sad"},{type:"aggressive",do:{case:{trust:-6}},next:"conf"}]},conf:{mood:"confused",do:{case:{flag:"suspect"},form:{id:"kontovollmacht_widerruf",extra:{ref:"moosreiner"}},learn:"bernd:hildegard"},options:[{type:"sensible",next:"bernd"},{type:"sensible",next:"heim"},{type:"leave",next:"end"}]},sepp:{mood:"happy",do:{case:{flag:"suspect",trust:3},form:{id:"kontovollmacht_widerruf",extra:{ref:"moosreiner"}},learn:"bernd:hildegard"},options:[{type:"sensible",do:{case:{trust:5,wellbeing:5}},next:"good"},{type:"sensible",next:"heim"}]},bernd:{mood:"confused",options:[{type:"sensible",next:"good"},{type:"witty",do:{case:{trust:2}},next:"good"}],do:{learn:"bernd:hildegard"}},heim:{mood:"sad",options:[{type:"sensible",do:{case:{wellbeing:5}},next:"good"},{type:"special",if:{skill:{clinical:4}},do:{case:{trust:8,wellbeing:8},stats:{mood:4}},next:"good"},{type:"stupid",do:{case:{trust:-8}},next:"sad"}]},sad:{who:"narr",mood:"sad",do:{rep:{clients:-2}},next:"bad"},good:{mood:"happy",do:{case:{flag:"visited"},xp:{talk:15,clinical:10},stats:{mood:3}}},bad:{who:"narr",mood:"sad",do:{case:{flag:"visited"},stats:{mood:-5,strain:3}}},end:{mood:"happy",do:{case:{flag:"visited"}}}}},xy={npc:"hildegard",case:"moosreiner",start:"start",nodes:{start:{mood:"happy",options:[{type:"sensible",minutes:25,do:{case:{trust:3,wellbeing:3},stats:{mood:2},xp:{clinical:5}},next:"bye"},{type:"shady",once:!0,heat:12,do:[{item:"jewelry"},{case:{wellbeing:-5,flag:"jewelryGone"}}],minutes:5},{type:"leave",next:null}]},bye:{mood:"happy"}}},Sy={npc:"obermaier",case:"moosreiner",start:"start",nodes:{start:{mood:"angry",options:[{type:"sensible",next:"n1"},{type:"witty",do:{stats:{mood:2}},next:"n1"}]},n1:{do:{case:{flag:["suspect","pdlTalk"]},form:{id:"kontovollmacht_widerruf",extra:{ref:"moosreiner"}}},options:[{type:"sensible",next:"n2"},{type:"special",if:{skill:{talk:3}},next:"notes"},{type:"aggressive",next:"angry"}]},notes:{mood:"sly",do:{case:{flag:"evidence"},xp:{talk:20}},next:"n2"},angry:{mood:"angry",do:{flag:"obermaierAngry",case:{flag:"hzpNeeded"},stats:{mood:-2}}},n2:{do:{case:{flag:"hzpNeeded"}}}}},wy={npc:"pichlmaier",case:"moosreiner",start:"start",nodes:{start:{options:[{type:"sensible",next:"n1"},{type:"special",if:{skill:{network:2}},do:{rep:{offices:4},case:{flag:"fast"}},next:"n1"},{type:"aggressive",do:{rep:{offices:-3}},next:"n1"}]},n1:{do:{form:{id:"hzp_antrag",extra:{ref:"moosreiner"}},case:{flag:"hzpForm"}},options:[{type:"sensible",next:"end"},{type:"witty",do:{rep:{offices:2},stats:{mood:2}},next:"end"}]},end:{mood:"sly"}}},My={npc:"bernd",case:"moosreiner",phone:!0,start:"start",nodes:{start:{mood:"angry",options:[{type:"sensible",next:"explain"},{type:"aggressive",do:{rep:{relatives:-10}},next:"threat"},{type:"special",if:{skill:{law:3}},next:"pay"},{type:"smart",if:{caseFlag:"evidence"},next:"pay"},{type:"witty",if:{caseFlag:"checked"},do:{stats:{mood:3}},next:"explain"},{type:"stupid",do:{case:{finances:-10,flag:"berndDone"},rep:{court:-3}},next:"stupid"}],do:{learn:"bernd:hildegard"}},explain:{mood:"shock",options:[{type:"sensible",next:"pay2"},{type:"aggressive",next:"threat"}]},pay2:{goto:[{if:{skill:{talk:2}},node:"pay"},{node:"haggle"}]},haggle:{mood:"sly",options:[{type:"sensible",do:{case:{finances:15,flag:"berndDone"},rep:{relatives:2}},next:"end"},{type:"aggressive",next:"threat"}]},threat:{mood:"angry",do:{rep:{court:-5,relatives:-10},case:{flag:"berndDone"},flag:"berndComplaint"},next:"end"},pay:{mood:"shock",do:{case:{finances:25,flag:["berndDone","berndPaid"]},rep:{relatives:-3,court:4},xp:{law:20}},next:"end"},stupid:{mood:"sly",next:"end"},end:{who:"narr"}}},ky={start:"start",nodes:{start:{}}},Ey={intro_authority:by,intro_court:yy,moosreiner_visit:vy,moosreiner_again:xy,pdl_moosreiner:Sy,sozialamt_hzp:wy,bernd_call:My,idle:ky},Ty={npc:"partner",nodes:{start:{mood:"happy",options:[{type:"sensible",minutes:25,do:{stats:{mood:2},later:{inMin:720,do:{stats:{partner:6}}},biz:2},next:"listen"},{type:"sensible",minutes:120,if:{hour:[8,21]},do:{stats:{energy:-8,kids:8},custom:["didBabysit","bizHelp"]},next:"thanks"},{type:"witty",do:{stats:{mood:3,partner:2}},next:"laugh"},{type:"special",if:{skill:{network:2}},do:{stats:{partner:4,strain:-4},flag:"familyPlan"},next:"plan"},{type:"aggressive",do:{stats:{partner:-6}},next:"hurt"},{type:"leave"}]},listen:{mood:"neutral",options:[{type:"sensible",do:{later:{inMin:720,do:{stats:{partner:3}}}}}]},thanks:{who:"narr"},laugh:{mood:"happy"},plan:{mood:"happy"},hurt:{mood:"sad"}}},Ay={npc:"partner",nodes:{start:{mood:"angry",options:[{type:"sensible",minutes:15,do:{stats:{partner:3},later:{inMin:1440,do:{stats:{partner:6}}}},next:"soft"},{type:"show",if:{item:"flowers"},do:{dropItem:"flowers",stats:{partner:12}},next:"flowers"},{type:"lie",if:{skill:{talk:3}},do:{stats:{partner:2}},next:"soft"},{type:"aggressive",do:{stats:{partner:-8,strain:3}},next:"hurt"},{type:"leave",do:{stats:{partner:-2}}}]},soft:{mood:"sad"},flowers:{mood:"happy"},hurt:{mood:"angry"}}},Cy={npc:"partner",nodes:{start:{mood:"sad",options:[{type:"sensible",do:{stats:{partner:4},custom:"addictCut"},next:"promise"},{type:"special",if:{skill:{clinical:2}},do:{stats:{partner:8,strain:-5},custom:"addictHelp"},next:"help"},{type:"lie",do:{if:{cond:{skill:{talk:3}},then:{stats:{partner:-2}},else:{stats:{partner:-10}}}},next:"lie"},{type:"aggressive",do:{stats:{partner:-12,kids:-5}},next:"fight"}]},promise:{mood:"neutral"},help:{mood:"happy"},lie:{mood:"confused"},fight:{mood:"angry"}}},Ry={partner_talk:Ty,partner_cold:Ay,partner_addiction:Cy},Py={npc:"kessler",case:"kessler",nodes:{start:{mood:"angry",options:[{type:"sensible",do:{case:{trust:8,flag:"met"}},next:"listen"},{type:"witty",do:{case:{trust:5,flag:"met"}},next:"laugh"},{type:"special",if:{skill:{clinical:2}},do:{case:{trust:10,wellbeing:5,flag:["met","openUp"]}},next:"open"},{type:"stupid",do:{case:{trust:-8,flag:"met"}},next:"angry"},{type:"aggressive",do:{case:{trust:-12,flag:"met"}},next:"angry"},{type:"shady",reckless:!0,heat:10,do:{case:{trust:6,wellbeing:-10,flag:"met"}},next:"shady"}]},listen:{mood:"sad",do:{learn:"huber:kessler"},options:[{type:"sensible",do:{case:{trust:4,flag:"letters"}}}]},laugh:{mood:"happy",next:"listen"},open:{mood:"sad",options:[{type:"sensible",minutes:20,do:{case:{flag:"therapy",wellbeing:10},xp:{clinical:15}},next:"listen"}]},angry:{mood:"angry"},shady:{mood:"sly"}}},Dy={npc:"kessler",case:"kessler",nodes:{start:{mood:"neutral",options:[{type:"sensible",once:!0,do:{case:{trust:3,wellbeing:2}}},{type:"special",if:{all:[{skill:{clinical:2}},{caseNoFlag:"therapy"}]},minutes:90,do:{case:{flag:"therapy",wellbeing:8,trust:4}}},{type:"shady",if:{all:[{knows:"huber:kessler"},{caseNoFlag:"therapy"}]},heat:8,do:{case:{flag:"therapy",trust:-15,wellbeing:-5},stats:{strain:5}},next:"pressed"},{type:"leave"}]},pressed:{mood:"shock"}}},Iy={npc:"pfaffinger",case:"pfaffinger",nodes:{start:{mood:"angry",options:[{type:"sensible",need:{psyche:30},do:{case:{trust:8,flag:"visited"}},next:"calm"},{type:"special",if:{skill:{clinical:3}},do:{case:{trust:12,wellbeing:5,flag:"visited"}},next:"calm"},{type:"witty",do:{case:{trust:4,flag:"visited"}},next:"calm"},{type:"stupid",do:{case:{trust:-10,flag:"visited"}},next:"angry"},{type:"aggressive",do:{case:{trust:-12,flag:"visited"}},next:"angry"}]},calm:{mood:"sad",do:{learn:"pfaffinger:hildegard"},options:[{type:"sensible",do:{form:{id:"entruempelung",extra:{ref:"pfaffinger"}}}}]},angry:{mood:"angry"}}},Ly={npc:"huber",nodes:{start:{mood:"sly",options:[{type:"sensible",once:!0,minutes:20,do:{learn:"huber:bernd",stats:{mood:3}},next:"job"},{type:"shady",once:!0,if:{knows:"huber:kessler"},heat:10,do:{chance:{p:.6,then:[{case:{id:"kessler",finances:20,flag:"huberPaid"}},{note:"note.huberPaid"}],else:[{heat:20},{rep:{authority:-5}},{note:"note.huberReport"}]}},next:"pressed"},{type:"leave"}]},job:{mood:"neutral"},pressed:{mood:"angry"}}},Uy={npc:"zankl",nodes:{start:{mood:"neutral",options:[{type:"sensible",need:{rep:{court:5},psyche:40},do:{rep:{court:6},custom:"controlPass"},next:"pass"},{type:"special",if:{skill:{law:4}},do:{rep:{court:8},xp:{law:20},custom:"controlPass"},next:"pass"},{type:"witty",do:{rep:{court:-3},custom:"controlFail"},next:"warn"},{type:"stupid",do:{custom:"controlFail"},next:"warn"},{type:"aggressive",do:{rep:{court:-8},custom:"controlFail"},next:"warn"},{type:"lie",if:{skill:{talk:3}},do:{heat:15,rep:{court:2},custom:"controlPass"},next:"pass"},{type:"shady",if:{knows:"huber:bernd"},heat:6,do:{rep:{court:-1},custom:"controlPass",flag:"berndExposed"},next:"leverage"},{type:"shady",reckless:!0,heat:30,do:{chance:{p:.5,then:{ending:"prison"},else:[{rep:{court:-15}},{custom:"controlFail"}]}},next:"bribe"}]},pass:{mood:"neutral"},warn:{mood:"angry"},leverage:{mood:"sly"},bribe:{mood:"shock"}}},Ny={npc:"zankl",nodes:{start:{mood:"neutral",options:[{type:"sensible"},{type:"shady",reckless:!0,heat:40,do:{chance:{p:.7,then:{ending:"prison"},else:{rep:{court:-10}}}},next:"shady"},{type:"leave"}]},shady:{mood:"shock"}}},Fy={npc:"haberl",nodes:{start:{mood:"happy",do:{learn:"obermaier:haberl"},options:[{type:"sensible",once:!0,minutes:180,do:{xp:{law:40},flag:"fortbildung"}},{type:"special",if:{skill:{network:2}},once:!0,do:{rep:{court:4}}},{type:"leave"}]}}},By={kessler_first:Py,kessler_again:Dy,pfaffinger_visit:Iy,huber_talk:Ly,zankl_control:Uy,zankl_idle:Ny,haberl_network:Fy},Oy={npc:"steiner",nodes:{start:{mood:"neutral",options:[{type:"sensible",if:{any:[{flag:"psychosis"},{stat:{strain:[70,100]}}]},minutes:30,do:{custom:"prescribe"},next:"meds"},{type:"lie",minutes:10,do:{stats:{strain:-8,energy:10}},next:"pills"},{type:"leave"}]},meds:{mood:"sad"},pills:{mood:"confused"}}},zy={npc:"dealer",nodes:{start:{mood:"sly",options:[{type:"shady",if:{money:60},heat:3,do:[{money:-60},{stats:{energy:35,strain:10}}],next:"pills"},{type:"shady",if:{all:[{money:400},{noItem:"gun"}]},heat:10,do:[{money:-400},{item:"gun"}],next:"gun"},{type:"stupid",next:"cop"},{type:"leave"}]},pills:{mood:"sly",do:{learn:"dealer:huber"}},gun:{mood:"neutral"},cop:{mood:"angry"}}},Gy={npc:"wimmer",nodes:{start:{mood:"neutral",options:[{type:"shady",if:{item:"jewelry"},heat:6,do:[{dropItem:"jewelry"},{money:600},{flag:"soldJewelry"}],next:"deal"},{type:"sensible",next:"look"},{type:"leave"}]},deal:{mood:"sly",do:{learn:"wimmer:bernd"}},look:{mood:"neutral"}}},Hy={npc:"obermaier",nodes:{start:{mood:"neutral",options:[{type:"sensible",do:{rep:{offices:1}}},{type:"shady",heat:6,do:{chance:{p:.45,then:[{flag:"kickback"},{note:"note.kickbackYes"}],else:[{rep:{offices:-8}},{note:"note.kickbackNo"}]}},next:"kb"},{type:"shady",if:{all:[{knows:"obermaier:haberl"},{noFlag:"kickback"}]},heat:10,do:[{flag:"kickback"},{note:"note.kickbackYes"},{stats:{strain:4}}],next:"kb"},{type:"leave"}]},kb:{mood:"sly"}}},Vy={npc:"zankl",nodes:{start:{mood:"angry",options:[{type:"sensible",need:{psyche:30},do:{custom:"auditHonest"},next:"honest"},{type:"lie",do:{custom:"auditLie"},next:"lie"},{type:"aggressive",do:[{rep:{court:-10}},{heat:10},{custom:"auditEnd"}],next:"end"},{type:"shady",reckless:!0,heat:30,do:{chance:{p:.6,then:{ending:"prison"},else:[{rep:{court:-15}},{custom:"auditEnd"}]}},next:"end"}]},honest:{mood:"neutral"},lie:{mood:"confused"},end:{mood:"angry"}}},Wy={doctor_talk:Oy,dealer_talk:zy,gold_talk:Gy,pdl_kickback:Hy,zankl_audit:Vy},Ky=Object.assign({"../data/dialogs/m4.json":Ey,"../data/dialogs/m5.json":Ry,"../data/dialogs/m6.json":By,"../data/dialogs/m7.json":Wy}),ha={};for(const n of Object.values(Ky))Object.assign(ha,n);function Xy(n,e){if(Array.isArray(n.start))for(const t of n.start){if(typeof t=="string")return t;if(Et(t.if,e))return t.node}return n.start||"start"}function qy(n,e,t){let i=n.nodes[e],r=0;for(;i&&i.goto&&r++<10;){const s=i.goto.find(a=>!a.if||Et(a.if,t));if(!s)break;e=s.node,i=n.nodes[e]}return e}const jy=["sensible","smart","special","witty","show"];function Yy(n,e,t,i){const r=n.nodes[t],s=M.flags.f=M.flags.f||{},a=Jl();return(r.options||[]).map((o,l)=>{const c=o.once&&s["dlg:"+e+":"+t+":"+l];let d="";return o.need&&!Et(o.need,i)&&(d="dlg.unable"),a&&jy.includes(o.type||"sensible")&&!o.always&&(d="dlg.unable"),{o,i:l,ok:!c&&!d&&Et(o.if,i),why:d,used:c,hideNeed:o.need&&o.need.hide}}).filter(o=>!o.used&&!(o.o.reckless&&!a)&&(o.ok||o.why&&!o.hideNeed||!o.o.hide&&o.o.if&&!o.why))}const Zy={stupid:-2,shady:-3};function Jy(n,e,t,i,r){i.o.once&&(M.flags.f["dlg:"+e+":"+t+":"+i.i]=!0),st(i.o.do,r);const s=i.o.type,a=i.o.repLoss??Zy[s],o=n.repGroup||r.npcRep||"clients";return a&&o!=="none"&&st({rep:{[o]:a}},r),s==="shady"&&st({heat:i.o.heat??5},r),i.o.next||null}function $y(n,e,t){const i=n.nodes[e];i&&i.do&&st(i.do,t)}const Qy={az:"XVII 0412/27",client:{npc:"hildegard",age:84},type:"dementia",circles:["finance","health","residence"],fee:95,start:{trust:30,wellbeing:45,finances:30},onStart:{mail:"court_assign_moosreiner",form:{id:"vermoegensverzeichnis",extra:{ref:"moosreiner"}},flag:"case1"},tasks:[{id:"visit",done:{caseFlag:"visited"}},{id:"statement",done:{caseFlag:"checked"}},{id:"pdl",done:{caseFlag:"pdlTalk"}},{id:"revoke",if:{caseFlag:"suspect"},done:{caseFlag:"revoked"}},{id:"bernd",if:{caseFlag:"revoked"},done:{caseFlag:"berndDone"}},{id:"hzp",if:{caseFlag:"hzpNeeded"},done:{caseFlag:"hzpDone"}},{id:"vv",done:{caseFlag:"vv"}}],docs:[{id:"konto",minutes:30,lines:[{d:"01.10.",amt:1312.4},{d:"02.10.",amt:-2890},{d:"03.10.",amt:-500,sus:!0,diff:1},{d:"05.10.",amt:-18.36},{d:"09.10.",amt:-42.8},{d:"12.10.",amt:-449,sus:!0,diff:1},{d:"15.10.",amt:-26},{d:"17.10.",amt:-500,sus:!0,diff:2},{d:"23.10.",amt:-89.9,sus:!0,diff:3},{d:"28.10.",amt:-35},{d:"30.10.",amt:12}],result:{all:{case:{flag:["checked","suspect","hzpNeeded"],finances:5},xp:{finance:45},form:{id:"kontovollmacht_widerruf",extra:{ref:"moosreiner"}}},some:{case:{flag:["checked","suspect","hzpNeeded"]},xp:{finance:20},form:{id:"kontovollmacht_widerruf",extra:{ref:"moosreiner"}}},none:{case:{flag:["checked","hzpNeeded"]},xp:{finance:10}}}}],onClose:{change:{rep:{court:-4}},done:{rep:{court:3}}}},ev={az:"XVII 0533/27",client:{npc:"kessler",age:46},type:"addiction",circles:["finance","housing","authorities","health"],fee:110,start:{trust:20,wellbeing:30,finances:15},onStart:{mail:"court_assign_kessler",flag:"case2",schedule:{id:"effects",inMin:14400,data:{caseId:"kessler",do:{if:{cond:{all:[{caseActive:"kessler"},{caseNoFlag:"kdu"}]},then:[{post:"kessler_eviction"},{case:{close:"lost"}},{rep:{court:-6,authority:-4}}]}}}}},tasks:[{id:"meet",done:{caseFlag:"met"}},{id:"statement",done:{caseFlag:"checked"}},{id:"kdu",done:{caseFlag:"kdu"}},{id:"therapy",if:{caseFlag:"met"},done:{caseFlag:"therapy"}}],docs:[{id:"konto",minutes:30,lines:[{d:"01.11.",amt:563},{d:"02.11.",amt:-60,sus:!0,diff:1},{d:"04.11.",amt:-38.5},{d:"06.11.",amt:-120,sus:!0,diff:2},{d:"10.11.",amt:-14.99},{d:"13.11.",amt:-89,sus:!0,diff:3},{d:"15.11.",amt:-45},{d:"20.11.",amt:-60,sus:!0,diff:1},{d:"28.11.",amt:9.9}],result:{all:{case:{flag:["checked","inkasso"],finances:15},xp:{finance:45,law:15},form:{id:"kdu_antrag",extra:{ref:"kessler"}},learn:"huber:kessler"},some:{case:{flag:"checked",finances:5},xp:{finance:20},form:{id:"kdu_antrag",extra:{ref:"kessler"}},learn:"huber:kessler"},none:{case:{flag:"checked"},xp:{finance:10},form:{id:"kdu_antrag",extra:{ref:"kessler"}}}}}],onClose:{change:{rep:{court:-4}},done:{rep:{court:3}},lost:{rep:{clients:-5}}}},tv={az:"XVII 0611/27",client:{npc:"pfaffinger",age:71},type:"hoarding",circles:["health","residence","authorities"],fee:120,start:{trust:15,wellbeing:25,finances:40},onStart:{mail:"court_assign_pfaffinger",flag:"case3"},tasks:[{id:"visit",done:{caseFlag:"visited"}},{id:"statement",done:{caseFlag:"checked"}},{id:"clean",if:{caseFlag:"visited"},done:{caseFlag:"cleaned"}}],docs:[{id:"konto",minutes:25,lines:[{d:"01.11.",amt:1104.2},{d:"03.11.",amt:-19.99,sus:!0,diff:2},{d:"05.11.",amt:-73.4},{d:"08.11.",amt:-19.99,sus:!0,diff:2},{d:"12.11.",amt:-240},{d:"18.11.",amt:-39.9,sus:!0,diff:3},{d:"25.11.",amt:-51.2}],result:{all:{case:{flag:"checked",finances:15},xp:{finance:40}},some:{case:{flag:"checked",finances:5},xp:{finance:15}},none:{case:{flag:"checked"},xp:{finance:8}}}}],onClose:{change:{rep:{court:-4}},done:{rep:{court:3}}}},nv={moosreiner:Qy,kessler:ev,pfaffinger:tv},Ji=nv,iv=n=>Math.max(0,Math.min(100,n)),zn=()=>M.cases.active,ys=()=>Object.values(M.cases.active),Es=()=>Object.keys(M.cases.active).length,Id={base:2,extra:[]},La=()=>Id.base+Id.extra.reduce((n,e)=>n+(e()||0),0);function nc(n,e={}){const t=Ji[n];if(!t||zn()[n])return null;const i={id:n,since:Ge().day,trust:t.start.trust,wellbeing:t.start.wellbeing,finances:t.start.finances,flags:{},marks:{},...e};return zn()[n]=i,M.cases.total++,st(t.onStart,{caseId:n}),he.emit("hud:toast",{key:"toast.newCase",params:{name:"case."+n+".client"},stamp:!0}),he.emit("case:start",i),i}function rv(n,e="done"){if(!zn()[n])return;delete zn()[n],M.cases.closed.push({id:n,reason:e,day:Ge().day});const i=Ji[n];st(i.onClose&&i.onClose[e],{caseId:n}),hn("case_closed_"+(e==="done"?"done":"lost"),{name:"case."+n+".client",reason:"close."+e}),he.emit("case:close",{id:n,reason:e})}function Ld(n){const e=Ji[n],t={caseId:n};return(e.tasks||[]).filter(i=>Et(i.if,t)).map(i=>({id:i.id,done:Et(i.done,t)}))}an.caseActive=n=>!!zn()[n];an.caseEver=n=>!!zn()[n]||M.cases.closed.some(e=>e.id===n);an.caseCount=n=>Es()>=n;const vl=(n,e)=>{const[t,i]=Array.isArray(n)?n:[e.caseId,n],r=zn()[t];return!!(r&&r.flags[i])};an.caseFlag=(n,e)=>Array.isArray(n)&&Array.isArray(n[0])?n.every(t=>vl(t,e)):vl(n,e);an.caseNoFlag=(n,e)=>!vl(n,e);an.caseStat=(n,e)=>{const t=zn()[n.id||e.caseId];return t?Object.entries(n).every(([i,r])=>i==="id"||t[i]>=r[0]&&t[i]<=r[1]):!1};an.capacityFree=()=>Es()<La();yt.startCase=n=>nc(typeof n=="string"?n:n.id);yt.case=(n,e)=>{const t=n.id||e.caseId,i=zn()[t];if(i){for(const r of["trust","wellbeing","finances"])n[r]&&(i[r]=iv(i[r]+n[r]),e.lines&&e.t&&e.lines.push({text:e.t("case.val."+r)+" ("+e.t("case."+t+".client")+") "+(n[r]>0?"+":"")+n[r],cls:n[r]>0?"plus":"minus"}));for(const r of[].concat(n.flag||[]))i.flags[r]=!0;for(const r of[].concat(n.unflag||[]))delete i.flags[r];n.close&&rv(t,n.close)}};yt.schedule=n=>Yr(n.id,n.inMin||60,n.data||{});Xi.dialog=({id:n,opts:e})=>Da({type:"dialog",id:n,opts:e||{phone:!0}});Xi.effects=({do:n,caseId:e})=>st(n,{caseId:e});Xi.mail=({id:n,params:e,ref:t})=>Si(n,e||{},{ref:t});Xi.startCase=({id:n})=>nc(n);yt.mailLater=n=>Yr("mail",n.inMin||60,{id:n.id,params:n.params,ref:n.ref});yt.post=(n,e)=>{const t=typeof n=="string"?{id:n}:n;hn(t.id,t.params||{},{ref:t.ref||e.caseId})};yt.mail=(n,e)=>{const t=typeof n=="string"?{id:n}:n;Si(t.id,t.params||{},{ref:t.ref||e.caseId})};pt.checkFirstCase=()=>{Cr("introAuthority")&&Cr("introCourt")&&!Cr("firstCaseSent")&&(M.flags.f.firstCaseSent=!0,Yr("startCase",150,{id:"moosreiner"}))};sn.introBoth=()=>!!(Cr("introAuthority")&&Cr("introCourt"));Zr.push(()=>ys().map(n=>({amount:Ji[n.id].fee,key:"tx.caseFee",params:{name:"case."+n.id+".client"}})));function sv(n,e){const t=zn()[n],i=Ji[n].docs.find(c=>c.id===e),r=t.marks[e]||[],s=i.lines.map((c,d)=>c.sus?d:-1).filter(c=>c>=0),a=r.filter(c=>s.includes(c)).length,o=r.filter(c=>!s.includes(c)).length,l=a===s.length&&o<=1?"all":a>0?"some":"none";return t.flags["doc_"+e]=l,st(i.result&&i.result[l],{caseId:n}),{hit:a,wrong:o,total:s.length,res:l}}qr({ensure(n){n.cases||(n.cases={active:{},closed:[],total:0})},day(){for(const n of ys())n.trust<8&&!n.flags.changeAsked&&(n.flags.changeAsked=!0,hn("client_change",{name:"case."+n.id+".client"},{ref:n.id}),Yr("effects",1440*3,{caseId:n.id,do:{if:{cond:{caseStat:{id:n.id,trust:[0,14]}},then:{case:{id:n.id,close:"change"},rep:{court:-6,clients:-8}}}}}))}});const av="law";function ov(n,e=av){if(!n||!n.sus)return 0;const t=Xr(e),i=Kl.maxLevel;if(t>=i)return 4;const r=t-((n.diff||1)-1)*2;return r>=7?3:r>=5?2:r>=3?1:0}const lv=["","an1","an2","an3","an4"],So=32,wo=40;function cv(n,e={},t="neutral"){n.width=So,n.height=wo;const i=n.getContext("2d"),r=(_,m,u,v,b)=>{i.fillStyle=b,i.fillRect(_,m,u,v)},s=e.skin||"#d9a57a",a=e.hair||"#4a3524",o=e.coat||"#5a6a74",l=(_,m=.72)=>{const u=parseInt(_.slice(1),16),v=b=>Math.round(b*m).toString(16).padStart(2,"0");return"#"+v(u>>16&255)+v(u>>8&255)+v(u&255)};r(0,0,So,wo,e.bg||"#3a4440");for(let _=0;_<wo;_+=4)r(0,_,So,1,"rgba(0,0,0,0.08)");r(3,31,26,9,o),r(3,31,26,1,l(o,1.15)),r(13,31,6,9,l(o,.8)),e.tie?r(15,32,2,7,e.tie):r(14,31,4,3,"#e8e2d2"),r(13,27,6,5,l(s,.88)),r(9,9,14,19,s),r(8,13,1,9,s),r(23,13,1,9,s),r(9,26,14,2,l(s,.9)),r(7,16,2,4,l(s,.9)),r(23,16,2,4,l(s,.9)),e.earrings&&(r(7,20,1,2,"#e0b64a"),r(24,20,1,2,"#e0b64a"));const c=e.style||"short";if(c!=="bald"?(r(8,6,16,5,a),r(8,10,2,4,a),r(22,10,2,4,a),r(10,5,12,1,a)):(r(8,12,2,5,a),r(22,12,2,5,a)),c==="long"&&(r(6,9,3,18,a),r(23,9,3,18,a)),c==="bun"&&r(13,2,6,4,a),c==="curly"){for(let _=0;_<8;_++)r(7+_*2,4+_%2,2,3,l(a,1.1));r(6,9,3,8,a),r(23,9,3,8,a)}e.age==="old"&&(r(10,12,3,1,l(s,.8)),r(19,12,3,1,l(s,.8)),r(10,23,2,1,l(s,.82)),r(20,23,2,1,l(s,.82)),c!=="bald"&&r(8,6,16,2,"#cfcac0"));const d=16,h=14,f="#1d1b18",g=(_,m)=>{r(_,h+(m>0?1:0),2,1,l(a,.8)),r(_+2,h+(m<0?1:0),2,1,l(a,.8))};t==="angry"?(g(11,-1),g(18,1)):t==="sad"||t==="confused"?(g(11,1),g(18,-1)):(g(11,0),g(18,0)),t==="happy"?(r(11,d+1,3,1,f),r(18,d+1,3,1,f)):t==="shock"?(r(11,d-1,3,3,"#f3efe4"),r(12,d,1,1,f),r(18,d-1,3,3,"#f3efe4"),r(19,d,1,1,f)):t==="sly"?(r(11,d+1,3,1,f),r(18,d,3,2,f)):t==="confused"?(r(11,d,2,2,f),r(19,d+1,2,1,f)):(r(11,d,3,2,"#f3efe4"),r(12,d,2,2,f),r(18,d,3,2,"#f3efe4"),r(18,d,2,2,f)),e.glasses&&(i.strokeStyle="#2a2a2a",i.lineWidth=1,i.strokeRect(10.5,d-1.5,5,4),i.strokeRect(17.5,d-1.5,5,4),r(15,d-1,3,1,"#2a2a2a")),r(15,18,2,4,l(s,.85));const p="#6b2f2a";return t==="happy"?(r(12,23,8,1,p),r(11,22,1,1,p),r(20,22,1,1,p)):t==="sad"?(r(12,23,8,1,p),r(11,24,1,1,p),r(20,24,1,1,p)):t==="angry"?(r(12,23,8,2,p),r(13,23,6,1,"#e8e2d2")):t==="shock"?r(14,22,4,3,p):t==="sly"?(r(13,23,6,1,p),r(19,22,1,1,p)):t==="confused"?(r(13,23,3,1,p),r(16,24,3,1,p)):r(13,23,6,1,p),e.beard&&(r(9,22,14,6,e.beard),r(13,23,6,1,p)),e.mustache&&r(12,21,8,2,e.mustache),e.age==="old"&&!e.beard&&r(12,25,8,1,l(s,.86)),n}const dv=`
.dlg{position:absolute;left:4%;right:4%;bottom:5%;height:46%;display:flex;gap:18px;pointer-events:auto}
.dlg .pf{flex:none;width:200px;background:#2b2a26;border:3px solid #6d6552;box-shadow:4px 6px 0 rgba(0,0,0,.45);display:flex;flex-direction:column;align-items:center;padding:8px}
.dlg .pf canvas{width:176px;height:220px;image-rendering:pixelated;border:2px solid #111}
.dlg .pf.tel{background:#1d2022;border-radius:18px}.dlg .pf.tel canvas{border-radius:14px;border:6px solid #1d2022}
.dlg .pf .nm{color:#e6dec6;font-weight:bold;margin-top:6px;font-size:14px;text-align:center}.dlg .pf .rl{color:#a9a08a;font-size:11px;text-align:center}
.dlg .box{flex:1;background:#efe7d0;border:3px solid #6d6552;border-top:7px solid #9b2b22;box-shadow:4px 6px 0 rgba(0,0,0,.45);padding:12px 18px;display:flex;flex-direction:column;overflow:hidden}
.dlg .tx{font-size:16px;line-height:1.45;white-space:pre-line;min-height:60px}
.dlg .tx.me{color:#2f4a5a;font-style:italic}.dlg .tx.narr{color:#5a5446}
.dlg .opts{margin-top:10px;overflow-y:auto}
.dlg .op{padding:4px 8px;cursor:pointer;font-size:15px;border:1px dashed transparent}
.dlg .op.sel{border-color:#9b2b22;background:rgba(155,43,34,.07)}
.dlg .op .tg{display:inline-block;min-width:110px;font-size:11px;font-weight:bold;text-transform:uppercase;letter-spacing:1px;margin-right:8px}
.dlg .op.off{color:#9b958a;cursor:default}.dlg .op small{color:#5a5446;font-size:11px;margin-left:8px}
.dlg .tg.sensible{color:#2f5a2f}.dlg .tg.witty{color:#8a6a1e}.dlg .tg.stupid{color:#7a5a8a}.dlg .tg.aggressive{color:#9b2b22}.dlg .tg.smart{color:#2f4a7a}.dlg .tg.special{color:#b0491e}.dlg .tg.lie{color:#6b3d6b}.dlg .tg.shady{color:#3a3a3a}.dlg .tg.leave{color:#6d6552}
.dlg .ft{font-size:11px;color:#6d6552;margin-top:auto;padding-top:6px}
`;function hv(n){if(!document.getElementById("dlg-css")){const a=document.createElement("style");a.id="dlg-css",a.textContent=dv,document.head.appendChild(a)}const e=document.createElement("div");e.className="dlg",n.appendChild(e);let t=0,i=[],r=null;const s={get index(){return t},show({portrait:a,mood:o,name:l,role:c,phone:d,text:h,who:f,options:g,pick:p}){e.innerHTML="";const _=document.createElement("div");_.className="pf"+(d?" tel":""),e.appendChild(_);const m=document.createElement("canvas");cv(m,a,o),_.appendChild(m);const u=document.createElement("div");u.className="nm",u.textContent=l,_.appendChild(u);const v=document.createElement("div");v.className="rl",v.textContent=c||"",_.appendChild(v);const b=document.createElement("div");b.className="box",e.appendChild(b);const y=document.createElement("div");y.className="tx"+(f==="me"?" me":f==="narr"?" narr":""),y.textContent=h,b.appendChild(y);const D=document.createElement("div");D.className="opts",b.appendChild(D),i=g,r=p,t=Math.max(0,i.findIndex(T=>!T.locked)),i.forEach((T,P)=>{const x=document.createElement("div");x.className="op"+(T.locked?" off":""),D.appendChild(x);const w=document.createElement("span");if(w.className="tg "+T.type,w.textContent=P+1+" "+E("dtype."+T.type)+(T.req?" ["+T.req+"]":""),x.appendChild(w),x.appendChild(document.createTextNode(T.label)),T.sub){const R=document.createElement("small");R.textContent=T.sub,x.appendChild(R)}x.addEventListener("click",()=>{T.locked||r(P)}),x.addEventListener("mousemove",()=>{!T.locked&&t!==P&&(t=P,s.mark())})});const C=document.createElement("div");C.className="ft",C.textContent=E("dlg.keys"),b.appendChild(C),s.mark()},mark(){[...e.querySelectorAll(".op")].forEach((a,o)=>a.classList.toggle("sel",o===t))},handle(a){const o=l=>{for(let c=0;c<i.length&&(t=(t+l+i.length)%i.length,!!i[t].locked);c++);s.mark()};if(a==="ArrowUp"||a==="KeyW")o(-1);else if(a==="ArrowDown"||a==="KeyS")o(1);else if(["Enter","NumpadEnter","Space","KeyE","PadA"].includes(a))i[t]&&!i[t].locked&&r(t);else if(/^Digit[1-9]$/.test(a)){const l=Number(a.slice(5))-1;i[l]&&!i[l].locked&&r(l)}},destroy(){e.remove()}};return s}const uv=tc,wr=Object.fromEntries(uv.map(n=>[n.id,n])),fv=["short","long","bald","bun"];function pv(){const n=M.character.look;return{skin:Vt.skin[n.skin],hair:Vt.hair[n.hair],style:fv[n.hairStyle]||"short",coat:Vt.coat[n.coat],bg:"#34413d"}}const Oh=[],zh=[];function mv(n={}){const e=M.character;return{...Object.assign({},...Oh.map(i=>i(n)),n.params||{}),name:e.name,first:e.name.split(" ")[0],last:e.name.split(" ").slice(-1)[0],partner:E("word.partnerName"),parent:E("word.parent"),client:n.caseId?E("case."+n.caseId+".client"):""}}function gv(n){n.frozenOverlays=[...n.frozenOverlays||[],"dialog"],n.overlayHandlers=n.overlayHandlers||{},n.overlayHandlers.dialog=s=>n.dlg&&n.dlg.ui.handle(s),n.talkTo=s=>{const a=(s.dialogs||[]).find(o=>Et(o.if,{caseId:ha[o.id]&&ha[o.id].case||s.case}));n.startDialog(a?a.id:"idle",{npc:s})},n.startDialog=(s,a={})=>{const o=ha[s];if(!o){console.warn("dialog?",s);return}if(n.busy)return;n.setPhone(!1),n.desk&&n.closeDesk(),n.ui.clearModal(),n.overlay="dialog",n.ui.modal="dialog",n.ui.hideNote();const l=a.npc||wr[o.npc]||null,c={npcRep:l&&l.rep,caseId:o.case||a.caseId,npc:l&&l.id,dialog:s,lines:[],t:E,params:a.params||{}},d=n.dlg={id:s,d:o,ctx:c,minutes:0,npc:l,phone:a.phone||o.phone,ui:hv(n.ui.layer),before:{...M.stats,rep:{...M.stats.rep}},xpBefore:JSON.parse(JSON.stringify(M.skills))};l&&(M.flags.f["met:"+l.id]=!0);const h=(p,_)=>(s==="idle"?"idle."+(l?l.id:"x"):"dlg."+s+"."+p)+(_!=null?"."+_:""),f=p=>{if(!p)return g();p=qy(o,p,c);const _=o.nodes[p];if(!_)return g();d.node=p,$y(o,p,c),d.minutes+=_.minutes??2;const m=mv(c),u=Yy(o,s,p,c).filter(y=>y.ok||y.why||y.o.type==="special"||y.o.type==="lie"||y.o.show).map(y=>({type:y.o.type||"sensible",label:bt(h(p,y.i),m),locked:!y.ok,req:y.why?E(y.why):y.o.if&&(y.o.type==="special"||!y.ok)?Ah(y.o.if,E):"",sub:y.o.preview?n.effectText(y.o.do):"",x:y}));u.some(y=>!y.locked)||u.push({type:"leave",label:E(_.next?"dlg.continue":"dlg.end"),next:_.next||null});const v=l&&l.portrait||o.portrait||wr[o.npc]&&wr[o.npc].portrait||{},b=l||wr[o.npc];d.ui.show({portrait:_.who==="me"?pv():v,mood:_.mood||"neutral",name:_.who==="me"?M.character.name:E(b?"npc."+b.id:"dlg."+s+".name"),role:_.who==="me"?E("word.you"):b?E("npc."+b.id+".role"):"",phone:d.phone,who:_.who,text:bt(h(p),m),options:u,pick:y=>{const D=u[y];D.x?(d.minutes+=D.x.o.minutes??1,f(Jy(o,s,p,D.x,c))):f(D.next)}})},g=()=>{d.ui.destroy(),n.dlg=null,n.ui.clearModal(),n.overlay=null;const p=E(l?"npc."+l.id:"dlg."+s+".name")+(d.phone?" ("+E("word.call")+")":"");n.transition(()=>{n.passTime(d.minutes,{}),n.showResult(E("dlg.noteTitle",{who:p}),d.minutes,d.before,d.xpBefore,{lines:c.lines})},200),he.emit("dialog:end",{id:s,npc:l&&l.id})};f(Xy(o,c))},xi.unshift({id:"akten",if:()=>!!M.cases&&(Object.keys(M.cases.active).length>0||M.cases.closed.length>0),badge:()=>ys().length?Es()+"/"+La():"",items:()=>ys().map(s=>({label:E("case."+s.id+".client"),sub:E("case."+s.id+".type")+" · "+E("desk.since",{d:Ni(s.since)}),mark:Ld(s.id).some(a=>!a.done)?E("desk.todo"):"",paper:()=>t(s)}))});function e(s){return"█".repeat(Math.round(s/10))+"░".repeat(10-Math.round(s/10))+" "+Math.round(s)}function t(s){const a=Ji[s.id],o=[{text:E("case.lbl.client").padEnd(16)+E("case."+s.id+".client")+", "+a.client.age+" "+E("case.years"),cls:""},{text:E("case.lbl.type").padEnd(16)+E("case."+s.id+".type")},{text:E("case.lbl.place").padEnd(16)+E("case."+s.id+".place")},{text:E("case.lbl.circles").padEnd(16)+a.circles.map(c=>E("circle."+c)).join(", ")},{text:E("case.lbl.fee").padEnd(16)+Ft(a.fee)+" / "+E("word.week")},{text:""},{text:E("case.val.trust").padEnd(16)+e(s.trust)},{text:E("case.val.wellbeing").padEnd(16)+e(s.wellbeing)},{text:E("case.val.finances").padEnd(16)+e(s.finances)},{text:""},{text:E("case.lbl.tasks"),cls:"head"},...Ld(s.id).map(c=>({text:(c.done?"☑ ":"☐ ")+E("task."+s.id+"."+c.id),cls:c.done?"plus":""}))],l=(a.docs||[]).map(c=>({label:E("doc."+s.id+"."+c.id+".title"),sub:s.flags["doc_"+c.id]?E("doc.checked."+s.flags["doc_"+c.id]):E("doc.unchecked"),action:()=>{n.desk.root&&(n.deskPaper=()=>r(s,c)),i(s,c)}}));for(const c of zh){const d=c(s);d&&l.push({label:d.label,sub:d.sub,action:()=>d.run(n)})}return{title:E("case.fileTitle",{name:E("case."+s.id+".client")}),az:E("case.az",{n:a.az}),text:E("case."+s.id+".summary"),rows:o,actions:l}}function i(s,a){const o=n.desk;xi.find(l=>l.id==="akten"),o.showPaper(()=>r(s,a))}function r(s,a){const o=s.marks[a.id]=s.marks[a.id]||[],l=s.flags["doc_"+a.id],c=M.skills.finance.lvl,d=[{text:E("doc.head"),cls:"head"},...a.lines.map((h,f)=>{const g=l?0:ov(h);return{text:h.d.padEnd(8)+(h.amt>0?"+":"−")+Ft(Math.abs(h.amt)).padStart(11)+"  "+E("doc."+s.id+"."+a.id+"."+f)+(g===4?"   "+E("doc.anomaly"):""),on:o.includes(f),cls:[l&&h.sus?"minus":h.amt>0?"plus":"",lv[g]].filter(Boolean).join(" "),toggle:l?null:()=>{const p=o.indexOf(f);p>=0?o.splice(p,1):o.push(f)}}})];return{title:E("doc."+s.id+"."+a.id+".title"),az:E("case."+s.id+".client")+" · "+E("doc.markHint"),text:(c>=3?E("doc."+s.id+"."+a.id+".hint")+`
`:"")+(l?E("doc.checked."+l):""),rows:d,stamp:l?E("doc.stamp"):"",actions:l?[]:[{label:E("doc.finish"),sub:E("unit.min",{n:a.minutes||30})+" · "+E("doc.marked",{n:o.length}),action:()=>n.doTimed(E("doc."+s.id+"."+a.id+".title"),a.minutes||30,h=>{const f=sv(s.id,a.id);h.lines.push({text:E("doc.result",{hit:f.hit,total:f.total,wrong:f.wrong}),cls:f.res==="all"?"plus":"minus"})})}]}}}const _v={x:6,y:4,f:{look:{skin:0,hair:1,hairStyle:1,coat:2,pants:1},portrait:{skin:"#e8bf9a",hair:"#6a4426",style:"long",coat:"#5a6e8a",age:"young",earrings:!0,bg:"#3e4a52"}},m:{look:{skin:1,hair:2,hairStyle:0,coat:3,pants:0},portrait:{skin:"#d9a882",hair:"#3a2a1e",style:"short",coat:"#5a7a4a",age:"young",beard:"#3a2a1e",bg:"#3e4a52"}}},bv={name:"Mia",phases:[{id:"baby",day:0},{id:"crawl",day:21},{id:"toddler",day:56}],kitaPhase:"crawl"},yv={levels:[0,30,70,130,220],income:[0,40,90,160,250],weekly:3,partnerGood:50,partnerBonus:4,partnerMalus:-3,kitaBonus:5},vv={decay:2,crave:40,notice:50,crash:80,tolerance:12},xv={alcohol:7,weed:10,gaming:5,gambling:8},Sv={leaveBelow:5,leaveDays:3,need:2,kidsLow:25},wv=.65,Mv=[{id:"diapers",kind:"item",item:"diapers",untilHour:18,ok:{stats:{partner:8}},fail:{stats:{partner:-8,kids:-4}}},{id:"dinner",kind:"presence",window:[18,20],ok:{stats:{partner:6,kids:5,mood:4}},fail:{stats:{partner:-7}}},{id:"groceries",kind:"item",item:"groceries",untilHour:19,ok:{stats:{partner:5}},fail:{stats:{partner:-5}}},{id:"babysit",kind:"action",action:"babysit",untilHour:20,ok:{stats:{partner:6},custom:"bizHelp"},fail:{stats:{partner:-6}}},{id:"flowers",kind:"item",item:"flowers",untilHour:21,if:{stat:{partner:[0,55]}},ok:{stats:{partner:12}},fail:{stats:{partner:-10}}},{id:"medicine",kind:"item",item:"medicine",untilHour:16,ok:{stats:{partner:6,kids:6}},fail:{stats:{partner:-8,kids:-6}}}],et={partner:_v,kid:bv,biz:yv,addict:vv,vents:xv,crash:Sv,wishChance:wv,wishes:Mv},Ts=()=>{const n=Ge();return n.day*1440+n.hour*60+n.minute},We=()=>M.life,wa=()=>M.mode==="interior"&&M.interior&&M.interior.id==="wohnblock",An=()=>!!M.flags.f.separated;function ic(){const n=We().kid,e=Ge().day+n.age;let t=et.kid.phases[0].id;for(const i of et.kid.phases)e>=i.day&&(t=i.id);return t}function Ma(){const n=We().biz;let e=0;return et.biz.levels.forEach((t,i)=>{n.xp>=t&&(e=i)}),e}function rc(n){const e=We().biz,t=Ma();e.xp=Math.max(0,e.xp+n);const i=Ma();i>t&&!An()&&(ni("partner","life.biz.up",{lvl:i,eur:et.biz.income[i]}),he.emit("hud:toast",{key:"toast.bizUp",params:{lvl:i}}))}yt.later=n=>Yr("effects",n.inMin,{do:n.do});yt.biz=n=>rc(n);pt.bizHelp=()=>rc(8);pt.didBabysit=()=>{We().did.babysit=Ts()};pt.didFamily=()=>{We().did.family=Ts()};for(const n of Object.keys(et.vents))pt["vent_"+n]=()=>kv(n);pt.addictCut=n=>{const e=n.params&&n.params.k;e&&(We().addict[e]=Math.max(0,We().addict[e]-15))};pt.addictHelp=()=>{const n=We().addict;for(const e in n)n[e]=Math.max(0,n[e]-25);M.flags.f.counseling=!0};sn.separated=()=>An();sn.atHome=()=>wa();sn.partnerCold=()=>M.stats.partner<30;sn.kitaAge=()=>ic()!=="baby";an.addict=n=>Object.entries(n).every(([e,t])=>(We().addict[e]||0)>=t);function kv(n){const e=We().addict;Ct("mood",-Math.round((e[n]||0)/et.addict.tolerance)),e[n]=Math.min(100,(e[n]||0)+et.vents[n]),We().lastUse[n]=Ge().day}function Ev(){const n=Ge(),e=et.wishes.filter(r=>(!r.if||Et(r.if))&&r.id!==We().lastWish);if(!e.length)return;const t=e[Math.floor(Math.random()*e.length)],i=n.day*1440+(t.window?t.window[1]:t.untilHour)*60;We().wish={id:t.id,from:Ts(),until:i},We().lastWish=t.id,ni("partner","wish."+t.id+".msg",{kid:We().kid.name})}function na(n){const e=We().wish,t=et.wishes.find(i=>i.id===e.id);We().wish=null,st(n?t.ok:t.fail,{}),n&&t.item&&(M.items=M.items.filter(i=>i!==t.item)),ni("partner","wish."+t.id+(n?".ok":".fail"),{kid:We().kid.name}),he.emit("hud:toast",{key:n?"toast.wishOk":"toast.wishFail"}),We().wishes[n?"ok":"fail"]++}function Tv(){const n=We()&&We().wish;if(!n||An())return;const e=et.wishes.find(r=>r.id===n.id),t=Ge(),i=Ts();if(e.kind==="item"&&wa()&&(M.items||[]).includes(e.item)||e.kind==="presence"&&wa()&&t.hour>=e.window[0]&&i<n.until||e.kind==="action"&&(We().did[e.action]||-1)>=n.from)return na(!0);i>=n.until&&na(!1)}let Mo=-1;he.on("clock:minute",()=>{if(!M.life)return;const n=Ts();(n-Mo>=10||n<Mo)&&(Mo=n,Tv())});function Av(){if(!An()){for(const[n,e]of Object.entries(We().addict))if(e>=et.addict.notice&&!We().noticed[n]){We().noticed[n]=!0,Da({type:"dialog",id:"partner_addiction",opts:{npc:wr.partner,phone:!wa(),params:{vice:"vice."+n,k:n}}});return}}}function Cv(){const n=[];return An()&&n.push("crash.separated"),ks()&&n.push("crash.pfaendung"),M.flags.f.psychosis&&n.push("crash.psychosis"),Object.values(We().addict).some(e=>e>=et.addict.crash)&&n.push("crash.addiction"),n}function Rv(){M.flags.f.separated=!0,We().sepDay=Ge().day,ni("partner","life.separated",{kid:We().kid.name}),M.stats.partner=0,Ct("kids",-30),Ct("mood",-25),Ct("strain",15),We().wish=null}qr({ensure(n){n.life||(n.life={kid:{name:et.kid.name,age:0,phase:"baby"},biz:{xp:0},wish:null,lastWish:null,did:{},wishes:{ok:0,fail:0},addict:{alcohol:0,weed:0,gaming:0,gambling:0},lastUse:{},noticed:{},lowDays:0});const e=n.character&&n.character.partnerGender||"f",t=wr.partner;t&&(t.look=et.partner[e].look,t.portrait=et.partner[e].portrait),Xd({"npc.partner":"word.partnerName."+e,"npc.partner.role":"npc.partner.role."+e})},start(){},hour(n){n.hour===8&&n.day>=1&&!We().wish&&!An()&&Math.random()<et.wishChance&&Ev(),n.hour===21&&Av()},day(n){const e=We(),t=e.addict;for(const s in t)e.lastUse[s]!==n.day-1&&(t[s]>=et.addict.crave&&(Ct("mood",-Math.round(t[s]/8)),Ct("strain",Math.round(t[s]/20)),e.craveToast||(e.craveToast=!0,he.emit("hud:toast",{key:"toast.crave."+s}))),t[s]=Math.max(0,t[s]-et.addict.decay));const i=ic();i!==e.kid.phase&&(e.kid.phase=i,ni("partner","life.kid."+i,{kid:e.kid.name}),i===et.kid.kitaPhase&&!M.flags.f.kita&&(Si("kita_offer",{kid:e.kid.name}),st({form:"kita_antrag"}))),!An()&&M.stats.kids<et.crash.kidsLow&&(Ct("partner",-2),n.day%3===0&&ni("partner","life.kidsMiss",{kid:e.kid.name})),n.weekday===0&&n.day>0&&!An()&&rc(et.biz.weekly+(M.stats.partner>=et.biz.partnerGood?et.biz.partnerBonus:et.biz.partnerMalus)+(M.flags.f.kita?et.biz.kitaBonus:0)),An()||(e.lowDays=M.stats.partner<=et.crash.leaveBelow?e.lowDays+1:0,e.lowDays===1&&ni("partner","life.lastWarning",{}),e.lowDays>=et.crash.leaveDays&&Rv());const r=Cv();r.length>=et.crash.need&&!M.over&&!M.flags.f.noEndings&&(M.over={day:n.day,reasons:r},Da({type:"fn",fn:s=>s.gameOver(r)}))}});Zr.push(()=>{if(!M.life||An())return[];const n=Ma();return n?[{amount:et.biz.income[n],key:"tx.biz",params:{lvl:n}}]:[]});Oh.push(()=>({kid:M.life?M.life.kid.name:""}));const Pv=".over{position:absolute;inset:0;background:rgba(12,10,8,.78);display:flex;align-items:center;justify-content:center;pointer-events:auto}.over .pp{width:520px;background:#efe7d0;border:3px solid #6d6552;box-shadow:6px 8px 0 rgba(0,0,0,.5);padding:22px 26px;position:relative;font-family:inherit;color:#2a261e}.over h2{margin:0 0 4px;font-size:22px}.over .az{font-size:12px;color:#6d6552;margin-bottom:12px}.over li{margin:4px 0}.over .st{position:absolute;right:20px;top:26px;transform:rotate(-12deg);border:4px solid #9b2b22;color:#9b2b22;font-weight:bold;padding:4px 10px;font-size:20px;letter-spacing:2px}.over .ft{margin-top:16px;font-size:12px;color:#6d6552}";function Dv(n){if(!document.getElementById("over-css")){const t=document.createElement("style");t.id="over-css",t.textContent=Pv,document.head.appendChild(t)}n.frozenOverlays.push("gameover");const e=t=>"█".repeat(Math.round(t/10))+"░".repeat(10-Math.round(t/10))+" "+Math.round(t);xi.push({id:"family",items:()=>[{label:E("fam.title"),sub:E("word.partnerName")+" · "+We().kid.name,mark:We().wish?"!":"",paper:()=>{const t=We(),i=t.wish,r=i&&et.wishes.find(o=>o.id===i.id),s=Ma(),a=[{text:E("fam.partner").padEnd(18)+(An()?E("fam.sep"):e(M.stats.partner))},{text:E("fam.kid").padEnd(18)+t.kid.name+" · "+E("fam.phase."+ic())+" · "+e(M.stats.kids)},{text:E("fam.kita").padEnd(18)+E(M.flags.f.kita?"fam.kita.yes":"fam.kita.no")},{text:E("fam.biz").padEnd(18)+E("fam.level",{lvl:s,eur:et.biz.income[s]})},{text:E("fam.wish").padEnd(18)+(i?E("wish."+r.id+".msg",{kid:t.kid.name})+"  ("+E("fam.until",{h:Math.floor(i.until%1440/60)})+")":E("fam.noWish")),cls:i?"warn":""}];return{title:E("fam.title"),az:M.character.name,text:E("fam.text",{partner:E("word.partnerName")}),rows:a}}}]}),n.gameOver=(t,i="crash")=>{const r=l=>i==="crash"?"over."+l:"over."+l+"."+i;n.setPhone(!1),n.desk&&n.closeDesk(),n.overlay="gameover";const s=document.createElement("div");s.className="over",n.ui.layer.appendChild(s),n._over=s;const a=Ge();s.innerHTML='<div class="pp"><h2></h2><div class="az"></div><div class="st"></div><p></p><ul></ul><p class="sm"></p><div class="ft"></div></div>',s.querySelector("h2").textContent=E(r("title")),s.querySelector(".az").textContent=E("over.az",{name:M.character.name,d:a.day+1}),s.querySelector(".st").textContent=E(r("stamp")),s.querySelector("p").textContent=E(r("text"));const o=s.querySelector("ul");for(const l of t){const c=document.createElement("li");c.textContent=E(l),o.appendChild(c)}s.querySelector(".sm").textContent=E("over.sum",{cases:M.cases?M.cases.closed.length+Object.keys(M.cases.active).length:0,ok:We().wishes.ok,fail:We().wishes.fail}),s.querySelector(".ft").textContent=E("over.hint")},n.overlayHandlers.gameover=t=>{["Enter","KeyE","Space","PadA","Escape","PadStart"].includes(t)&&(n._over&&n._over.remove(),n._over=null,n.overlay=null,n.showTitle())}}const Iv=[{case:"kessler",minRep:{court:3},afterFlag:"case1"},{case:"pfaffinger",minRep:{court:8,authority:8},afterFlag:"case1"}],Lv=[{id:"verhinderung",minRep:{court:0},fee:120,rep:{court:3}},{id:"vertretung",minRep:{colleagues:0},fee:150,rep:{colleagues:5}},{id:"ergaenzung",minRep:{court:12},fee:180,rep:{court:4}},{id:"sterilisation",minRep:{court:20,authority:10},fee:260,rep:{court:5}}],Uv=7,Nv=28,Fv=-10,Bv=-40,Ov=1,zv=100,Jn={requests:Iv,roles:Lv,requestHour:Uv,reportEveryDays:Nv,controlCourtBelow:Fv,banCourtBelow:Bv,heatDecay:Ov,heatPrison:zv},sc=()=>M.flags.f,Gh=n=>Array.isArray(n)?n:[n];function Fi(){const n=[];for(const e of tc)for(const t of e.relations||[])n.push({...t,from:e.id});return n}const Mr=n=>!!sc()["rel:"+n],Ud=n=>!!sc()["met:"+n];an.knows=n=>Gh(n).every(Mr);yt.learn=n=>{for(const e of Gh(n)){if(Mr(e))continue;sc()["rel:"+e]=!0;const t=Fi().find(i=>i.id===e);t&&he.emit("hud:toast",{key:"toast.learned",params:{a:"npc."+t.from,b:"npc."+t.to}})}};const dn=()=>M.flags.f,Hh=n=>Object.entries(n||{}).every(([e,t])=>(M.stats.rep[e]||0)>=t),Gv=n=>!!M.cases.active[n]||M.cases.closed.some(e=>e.id===n);function Vh(){return Jn.requests.find(n=>!Gv(n.case)&&(!n.afterFlag||dn()[n.afterFlag])&&Hh(n.minRep)&&!M.m6.offered[n.case])}function Wh(){const n=M.m6,e=Vh();if(e)return n.offered[e.case]=!0,Es()<La()?Si("case_request",{client:"case."+e.case+".client",type:"case."+e.case+".type",fee:Ji[e.case].fee,id:e.case}):(Si("case_request_full",{client:"case."+e.case+".client"}),delete n.offered[e.case]),e.case;const t=Jn.roles.filter(i=>Hh(i.minRep)&&!n.roleOpen);if(t.length&&dn().case1){const i=t[Math.floor(Math.random()*t.length)];return Si("role_request",{role:"role."+i.id,fee:i.fee,id:i.id}),"role:"+i.id}return null}pt.acceptCase=n=>{const e=n.params&&n.params.id;e&&Es()<La()&&nc(e)};pt.declineCase=n=>{const e=n.params&&n.params.id;e&&(M.m6.offered[e]="declined")};pt.acceptRole=n=>{const e=n.params&&n.params.id;e&&(M.m6.roleOpen=e,Ia("role_"+e,{role:"role."+e}))};pt.roleDone=n=>{const e=Jn.roles.find(t=>t.id===M.m6.roleOpen);e&&(st({money:e.fee,rep:e.rep},n),M.m6.roleOpen=null,M.m6.roles++)};pt.roleMissed=()=>{M.m6.roleOpen=null};pt.controlPass=()=>{dn().controlDone=!0,delete dn().controlDue,M.m6.controls++};pt.controlFail=()=>{dn().controlDone=!0,delete dn().controlDue,M.m6.controls++,M.m6.failed++};sn.controlDue=()=>!!dn().controlDue;yt.ending=n=>{M.over||dn().noEndings||(M.over={day:Ge().day,kind:n},Da({type:"fn",fn:e=>e.gameOver(["end."+n],n)}))};qr({ensure(n){n.m6||(n.m6={offered:{},roleOpen:null,roles:0,controls:0,failed:0,lastReport:{}}),n.heat==null&&(n.heat=0)},hour(n){n.weekday===0&&n.hour===Jn.requestHour&&n.day>0&&Wh()},day(n){for(const e of ys()){const t=M.m6.lastReport[e.id]??e.since;n.day-t>=Jn.reportEveryDays&&(M.m6.lastReport[e.id]=n.day,Ia("jahresbericht",{},{ref:e.id}))}!dn().controlDue&&(dn().berndComplaint&&!dn().controlDone||M.stats.rep.court<=Jn.controlCourtBelow&&(!M.m6.lastControl||n.day-M.m6.lastControl>=14))&&(dn().controlDue=!0,delete dn().controlDone,M.m6.lastControl=n.day,hn("court_hearing",{})),M.heat=Math.max(0,(M.heat||0)-Jn.heatDecay),M.heat>=Jn.heatPrison?yt.ending("prison"):M.stats.rep.court<=Jn.banCourtBelow&&yt.ending("ban")}});function Hv(n){n.m6={weeklyRequest:Wh,nextRequest:Vh},xi.push({id:"net",badge:()=>{const e=Fi();return e.filter(t=>Mr(t.id)).length+"/"+e.length},items:()=>[{label:E("net.card"),sub:E("net.count",{k:Fi().filter(e=>Mr(e.id)).length,n:Fi().length}),paper:()=>{const e=Fi().map(t=>Mr(t.id)?{text:E("npc."+t.from)+"  ── "+E("rel."+t.type)+" ──  "+E("npc."+t.to),cls:"plus"}:{text:Ud(t.from)?E("npc."+t.from)+"  ── ? ──  ?":Ud(t.to)?"?  ── ? ──  "+E("npc."+t.to):E("net.unknown")});return{title:E("net.title"),az:E("net.count",{k:Fi().filter(t=>Mr(t.id)).length,n:Fi().length}),text:E("net.text"),rows:e,actions:[]}}}]})}const Vv=90,Wv=2,Kv=5,Xv=90,qv=14,jv=3,Yv=-.03,Zv=40,Jv=10,$v={amount:200,heat:15,finances:-20},Qv={weekly:80,heat:3},ex=.08,tx=30,nx=120,Nt={psychosisStrain:Vv,psychosisDays:Wv,klapseDays:Kv,voiceEveryMin:Xv,medsDays:qv,cureDays:jv,medsStrainPerMin:Yv,auditHeat:Zv,auditEveryDays:Jv,skim:$v,kickback:Qv,gunCheck:ex,gunHeatPrison:tx,highMinutes:nx},Dt=()=>M.flags.f,ac=()=>{const n=Ge();return n.day*1440+n.hour*60+n.minute},rn=()=>M.m7,Ei=()=>rn()&&rn().medsUntil>Ge().day;Yl.push(n=>(Dt().psychosis&&!Ei()?-1:0)+(Ei()&&n==="talk"?-1:0));Ch.push(n=>{Ei()&&Ct("strain",Nt.medsStrainPerMin*n)});pt.prescribe=()=>{rn().medsUntil=Ge().day+Nt.medsDays,rn().medsFrom=Ge().day,Ct("strain",-25),M.items.includes("meds")||M.items.push("meds"),he.emit("hud:toast",{key:"toast.medsOn"})};pt.high=()=>{rn().highUntil=ac()+Nt.highMinutes};let Nd=0;he.on("clock:minute",()=>{if(!M.m7)return;const n=ac();Dt().psychosis&&!Ei()&&n-Nd>=Nt.voiceEveryMin&&(Nd=n,he.emit("hud:toast",{key:"voice."+Math.floor(Math.random()*6)})),n%5===0&&Kh()});let xl=null;function Kh(){if(!xl)return;const n=M.stats&&M.stats.strain||0,e=[];n>60&&e.push("saturate("+Math.max(.25,1-(n-60)/55).toFixed(2)+")"),rn()&&rn().highUntil>ac()&&e.push("blur(1.2px) hue-rotate(18deg)"),Dt().psychosis&&!Ei()&&e.push("contrast(1.25) hue-rotate(-25deg)"),xl.style.filter=e.join(" "),document.body.classList.toggle("psychosis",!!(Dt().psychosis&&!Ei()))}zh.push(n=>({label:E("case.act.skim"),sub:E("case.act.skim.sub"),shady:!0,run:e=>e.doTimed(E("case.act.skim"),15,()=>{st([{money:Nt.skim.amount},{heat:Nt.skim.heat},{case:{id:n.id,finances:Nt.skim.finances,flag:"skimmed"}},{rep:{clients:-2}}],{caseId:n.id}),rn().skimmed+=Nt.skim.amount})}));Zr.push(()=>M.flags&&Dt().kickback&&!Dt().kickbackEnded?[{amount:Nt.kickback.weekly,key:"tx.kickback"}]:[]);sn.auditDue=()=>!!Dt().auditDue;pt.auditEnd=()=>{delete Dt().auditDue,rn().lastAudit=Ge().day,rn().audits++};pt.auditHonest=n=>{rn().skimmed>0||Dt().kickback||Dt().soldJewelry?(st([{rep:{court:-20}},{heat:25},{money:-rn().skimmed},{note:"note.auditFound"}],n),rn().skimmed=0,Dt().kickbackEnded=!0):st([{rep:{court:3}},{heat:-20},{note:"note.auditPass"}],n),pt.auditEnd()};function Xh(){return Math.max(.05,Math.min(.9,.25+Xr("talk")*.07+Math.max(-.2,Math.min(.25,Zl()/100))))}pt.auditLie=n=>{Math.random()<Xh()?st([{heat:-25},{note:"note.lieOk"}],n):st([{heat:40},{rep:{court:-10}},{note:"note.lieFail"}],n),pt.auditEnd()};qr({ensure(n){n.m7||(n.m7={hiDays:0,psyDays:0,medsUntil:-1,highUntil:-1,skimmed:0,audits:0,lastAudit:-99})},day(n){const e=rn();M.stats.strain>=Nt.psychosisStrain?e.hiDays++:e.hiDays=0,!Dt().psychosis&&e.hiDays>=Nt.psychosisDays&&(Dt().psychosis=!0,e.psyDays=0,he.emit("hud:toast",{key:"toast.psychosis"})),Dt().psychosis&&(Ei()&&n.day-e.medsFrom>=Nt.cureDays?(delete Dt().psychosis,he.emit("hud:toast",{key:"toast.cured"})):!Ei()&&++e.psyDays>=Nt.klapseDays&&yt.ending("klapse")),e.medsUntil===n.day&&(M.items=M.items.filter(t=>t!=="meds"),he.emit("hud:toast",{key:"toast.medsOff"})),Dt().kickback&&!Dt().kickbackEnded&&n.weekday===0&&st({heat:Nt.kickback.heat}),!Dt().auditDue&&(M.heat||0)>=Nt.auditHeat&&n.day-e.lastAudit>=Nt.auditEveryDays&&(Dt().auditDue=!0,hn("audit_notice",{})),M.items.includes("gun")&&Math.random()<Nt.gunCheck&&((M.heat||0)>=Nt.gunHeatPrison?yt.ending("prison"):(st({heat:10}),he.emit("hud:toast",{key:"toast.policeCheck"})))}});const ix="body.psychosis canvas{animation:psy 7s ease-in-out infinite}@keyframes psy{0%,100%{transform:none}25%{transform:skewX(1.5deg) scale(1.02)}50%{transform:skewY(-1deg) scale(.99)}75%{transform:skewX(-1.2deg) scale(1.015)}}";function rx(n){if(xl=n.renderer&&n.renderer.domElement,!document.getElementById("m7-css")){const e=document.createElement("style");e.id="m7-css",e.textContent=ix,document.head.appendChild(e)}n.m7={applyFilter:Kh,lieChance:Xh,psyche:Pa}}const sx=[gv,Dv,Hv,rx],ri=(n,e)=>{const t=document.createElement("canvas");t.width=Math.max(1,Math.ceil(n)),t.height=Math.max(1,Math.ceil(e));const i=t.getContext("2d");return i.imageSmoothingEnabled=!1,[t,i]},ge=(n,e,t,i,r,s)=>{n.fillStyle=e,n.fillRect(Math.round(t),Math.round(i),Math.round(r),Math.round(s))};function Ua(n){let e=n>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function oc(n,e,t,i,r,s,a,o){const l=Ua(o);for(let c=0;c<a;c++)n.fillStyle=s[l()*s.length|0],n.fillRect(e+(l()*i|0),t+(l()*r|0),1,1)}function ax(n,e,t,i=1){const[r,s]=ri(n,e);{ge(s,"#6b4a41",0,0,n,e);for(let a=0;a<e;a+=4){ge(s,"#533830",0,a,n,1);const o=a/4%2?3:0;for(let l=o;l<n;l+=6)ge(s,"#5d4038",l,a,1,4)}oc(s,0,0,n,e,["rgba(0,0,0,.15)","rgba(255,255,255,.08)","#5a6648"],n*e/8,i),ge(s,"#7e5b4e",0,0,n,2),ge(s,"#33231f",0,e-2,n,2),ge(s,"#7a6a60",28+i*7%40,6,12,Math.min(14,e-8)),ge(s,"#4f4540",30+i*7%40,6,8,3)}return r}const ox={hair:"#3b2a20",coat:"#46566b",coat2:"#3c4a5c",pants:"#2f3336"};function lx(n=128,e="255,255,255"){const[t,i]=ri(n,n),r=i.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);return r.addColorStop(0,"rgba("+e+",0.9)"),r.addColorStop(.35,"rgba("+e+",0.3)"),r.addColorStop(1,"rgba("+e+",0)"),i.fillStyle=r,i.fillRect(0,0,n,n),t}function In(n,{repeat:e=!1,nearest:t=rt.TEXTURE_FILTER==="nearest"}={}){const i=new C0(n);return i.colorSpace=$t,i.magFilter=t?nn:En,i.minFilter=t?hs:mi,i.anisotropy=4,e&&(i.wrapS=i.wrapT=fa),i}const Pr={},mn=n=>Pr[n]??(Pr[n]=new Pn({color:n,flatShading:!0})),On=n=>{var e;return Pr[e="b"+n]??(Pr[e]=new Fr({color:n}))},ko={},zr=(n,e,t)=>{var i;return ko[i=n+"|"+e+"|"+t]??(ko[i]=new Yi(n,e,t))};function _e(n,e,t,i,r,s,a,o,l=!0){const c=new kt(zr(n,e,t),typeof i=="string"?mn(i):i);return c.position.set(r,s,a),c.castShadow=l,c.receiveShadow=!0,o&&o.add(c),c}const Eo={};function qh(n){return Eo[n]??(Eo[n]=In(lx(64,n),{nearest:!1}))}function ia(n,e,t,i,r,s,a){const o=new Mh(new Ol({map:qh(r),blending:ua,depthWrite:!1,transparent:!0,opacity:s,fog:!1}));return o.position.set(n,e,t),o.scale.set(i,i,1),a&&a.add(o),o}function cx(n,{height:e=14,color:t="#efe7d0",bg:i="rgba(29,31,28,0.78)",px:r=12}={}){const[s,a]=ri(8,8);a.font="bold "+r+'px "Courier New", monospace';const o=Math.ceil(a.measureText(n).width)+8,l=r+6,[c,d]=ri(o,l);d.fillStyle=i,d.fillRect(0,0,o,l),d.font="bold "+r+'px "Courier New", monospace',d.textBaseline="middle",d.textAlign="center",d.fillStyle=t,d.fillText(n,o/2,l/2+1);const h=new Mh(new Ol({map:In(c),transparent:!0,depthWrite:!1,fog:!1}));return h.scale.set(e*o/l,e,1),h.renderOrder=5,h}function dx(n,e,t,i,r,s,a=!0){const o=[],l=[],c=(g,p,_,m,u,v)=>{o.push(...g,...p,..._),l.push(...m,...u,...v)};let d;if(a){const g=(t+i)/2,p=(e-n)/64,_=[n,r,i],m=[e,r,i],u=[e,r+s,g],v=[n,r+s,g],b=[n,r,t],y=[e,r,t];c(_,m,u,[0,0],[p,0],[p,1]),c(_,u,v,[0,0],[p,1],[0,1]),c(y,b,v,[0,0],[p,0],[p,1]),c(y,v,u,[0,0],[p,1],[0,1]),d=[...b,..._,...v,...m,...y,...u]}else{const g=(n+e)/2,p=(i-t)/64,_=[n,r,t],m=[n,r,i],u=[g,r+s,i],v=[g,r+s,t],b=[e,r,t],y=[e,r,i];c(m,_,v,[0,0],[p,0],[p,1]),c(m,v,u,[0,0],[p,1],[0,1]),c(b,y,u,[0,0],[p,0],[p,1]),c(b,u,v,[0,0],[p,1],[0,1]),d=[..._,...b,...v,...y,...m,...u]}const h=new bn;h.setAttribute("position",new Bt(o,3)),h.setAttribute("uv",new Bt(l,2)),h.computeVertexNormals();const f=new bn;return f.setAttribute("position",new Bt(d,3)),f.setAttribute("uv",new Bt(new Array(12).fill(.5),2)),f.computeVertexNormals(),{slopes:h,gables:f}}function vs(n,e={}){const t=new Bn,i=[];for(const l of[-1,1]){const c=new Bn;c.position.set(0,10,l*2.2),_e(3.2,10,3.2,n.pants,0,-5,0,c),_e(4.6,2,3.4,"#25211f",.7,-9,0,c),t.add(c);const d=new Bn;d.position.set(0,18.5,l*5.4),_e(2.6,8.5,2.6,n.coat2||n.coat,0,-4,0,d),_e(2.6,2,2.6,n.skin||"#d3ae8a",0,-9,0,d),t.add(d),i.push({leg:c,arm:d,side:l})}const r=new Bn;t.add(r),_e(5,9,8.4,n.coat,0,14.5,0,r);const s=n.skin||"#d3ae8a",a=n.hairStyle||"short";_e(5.6,6.4,6.4,s,0,22,0,r),a!=="bald"?(_e(6.2,2.6,7,n.hair,0,25.6,0,r),_e(2.2,a==="long"?11:6,7,n.hair,-2.2,a==="long"?20:22.5,0,r)):_e(6,.8,6.6,s,0,25.6,0,r),a==="bun"&&_e(3,3,3,n.hair,-3.2,26.4,0,r),_e(.6,1,1,"#2a2420",2.9,22.6,1.6,r),_e(.6,1,1,"#2a2420",2.9,22.6,-1.6,r),e.bag&&_e(4,6,2,"#5a4430",-1,12,6.2,r);const o=new kt(new zl(7,10),new Fr({color:0,transparent:!0,opacity:.28,depthWrite:!1}));return o.rotation.x=-Math.PI/2,o.position.y=.6,t.add(o),{group:t,swing:i,torso:r}}function ka(n,e,t){const i=t?Math.sin(e*9)*.7:0;for(const{leg:r,arm:s,side:a}of n.swing)r.rotation.z=i*a,s.rotation.z=-i*a*.8}const jh=ox;function Yh(n="#a23632",e="#8f2d2a",t=!0){const i=new Bn,r=mn("#6f8b93");_e(56,11,26,n,0,8.5,0,i);const s=new kt(zr(26,11,22),[r,r,mn(e),r,r,r]);s.position.set(-4,19.5,0),s.castShadow=!0,i.add(s);for(const o of[-18,18])for(const l of[-14,14])_e(14,10,5,"#1b1b1b",o,5,l,i);const a=[];if(t)for(const o of[-8.5,8.5])a.push(_e(1,3,5,On(16049824),28.2,10,o,i,!1)),_e(1,3,5,On(13647930),-28.2,10,o,i,!1);return{group:i,lights:a}}const hx=152,ux=66,fx="grass",px={tile:"forest",size:2},mx=[{tile:"sidewalk",x:3,y:3,w:64,h:56},{tile:"cobble",x:4,y:13,w:15,h:3},{tile:"grass",x:48,y:47,w:8,h:7},{tile:"parking",x:24,y:50,w:12,h:4},{tile:"sidewalk",x:69,y:31,w:9,h:6},{tile:"cobble",x:113,y:28,w:11,h:9},{tile:"dirt",x:130,y:29,w:18,h:6},{tile:"field",x:131,y:43,w:16,h:13},{tile:"field",x:96,y:44,w:12,h:12}],gx=[{x:3,y:17,w:64,h:3,dir:"h"},{x:3,y:37,w:64,h:3,dir:"h"},{x:3,y:55,w:64,h:3,dir:"h"},{x:20,y:3,w:3,h:56,dir:"v"},{x:44,y:3,w:3,h:56,dir:"v"},{x:64,y:3,w:3,h:56,dir:"v"},{x:67,y:37,w:82,h:3,dir:"h"},{x:126,y:20,w:3,h:41,dir:"v"}],_x=[{id:"gericht",nameKey:"bld.gericht",x:24,y:4,w:14,h:10,color:"#6d6a73",door:{x:31,y:14},interior:"gericht"},{id:"amt",nameKey:"bld.amt",x:48,y:4,w:14,h:10,color:"#6b7368",door:{x:54,y:14},interior:"amt"},{id:"rathaus",nameKey:"bld.rathaus",x:5,y:4,w:12,h:9,color:"#8a7d62",door:{x:10,y:13},interior:"rathaus"},{id:"tabak",nameKey:"bld.tabak",x:5,y:22,w:6,h:5,color:"#7a5d4a",door:{x:7,y:27},interior:"tabak"},{id:"bar",nameKey:"bld.bar",x:13,y:22,w:6,h:6,color:"#5a4a5e",door:{x:15,y:28},interior:"bar",neon:"#d0508a"},{id:"parkgarage",nameKey:"bld.parkgarage",x:24,y:21,w:12,h:12,color:"#5c5f60",door:{x:29,y:33},interior:"garage"},{id:"imbiss",nameKey:"bld.imbiss",x:38,y:22,w:5,h:5,color:"#8a6a42",door:{x:40,y:27},neon:"#e0a040",interior:"imbiss"},{id:"wohnblock",nameKey:"bld.wohnblock",x:48,y:21,w:10,h:13,color:"#7c7a6a",door:{x:52,y:34},interior:"wohnblock"},{id:"wohnhaus1",nameKey:"bld.wohnhaus",x:5,y:41,w:8,h:6,color:"#7d6f63"},{id:"wohnhaus2",nameKey:"bld.wohnhaus",x:14,y:42,w:5,h:8,color:"#6f7466"},{id:"supermarkt",nameKey:"bld.supermarkt",x:24,y:41,w:12,h:8,color:"#6f7b6a",door:{x:29,y:49},interior:"supermarkt"},{id:"kirche",nameKey:"bld.kirche",x:38,y:41,w:5,h:9,color:"#8c8576"},{id:"wohnhaus3",nameKey:"bld.wohnhaus",x:48,y:41,w:7,h:6,color:"#857a6b"},{id:"wohnhaus4",nameKey:"bld.wohnhaus",x:57,y:41,w:6,h:6,color:"#7d6f63"},{id:"tankstelle",nameKey:"bld.tankstelle",x:70,y:32,w:7,h:4,color:"#6a7470",door:{x:73,y:36},neon:"#6ac0c0"},{id:"rathaus_dorf",nameKey:"bld.rathaus_dorf",x:115,y:30,w:7,h:6,color:"#8a7d62",door:{x:118,y:36},interior:"rathaus_dorf"},{id:"hof",nameKey:"bld.hof",x:131,y:22,w:10,h:7,color:"#6e5240",door:{x:135,y:29},interior:"hof"},{id:"bauernhaus",nameKey:"bld.bauernhaus",x:142,y:22,w:5,h:5,color:"#8b7a5f"},{id:"pflegeheim",nameKey:"bld.pflegeheim",x:110,y:43,w:13,h:9,color:"#8a8574",door:{x:116,y:42},interior:"heim"},{id:"kapelle",nameKey:"bld.kapelle",x:120,y:21,w:4,h:5,color:"#a09a88"}],bx=[[80,34],[80,42],[84,34],[84,42],[88,34],[88,42],[92,34],[92,42],[96,34],[96,42],[100,34],[100,42],[104,34],[104,42],[108,34],[108,42],[110,12],[75,7],[137,9],[76,61],[133,16],[73,8],[124,29],[77,18],[123,6],[141,10],[97,43],[143,6],[119,6],[97,5],[140,57],[86,21],[122,12],[138,10],[140,55],[92,9],[93,26],[76,42],[95,34],[137,30],[109,32],[143,62],[107,18],[92,47],[100,8],[136,34],[146,7],[84,35],[122,13],[112,12],[74,45],[78,51],[109,24],[113,41],[127,7],[80,20],[77,6],[108,44],[142,46],[118,59],[113,4],[90,42],[83,34],[76,16],[105,11],[100,28],[119,61],[132,8],[90,31],[104,59],[86,55],[124,58],[139,20],[117,17],[88,8],[91,12],[98,45],[98,3],[131,56],[144,14],[102,21],[69,12],[85,47],[134,42],[119,28],[119,9],[130,43],[120,6],[93,7],[95,31],[89,10],[112,41],[75,9],[81,26],[147,4],[78,58],[95,42],[117,12],[101,25],[129,10],[83,57],[131,32],[130,33],[108,8],[87,9],[102,33],[71,16],[87,47],[138,61],[72,51],[80,47],[115,61],[90,25],[138,52],[97,42],[93,54],[99,55],[98,15],[135,34],[72,4],[104,33],[102,15],[113,26],[79,17],[82,17],[129,15],[112,16],[130,42],[147,56],[113,54],[79,56],[84,61],[118,53],[94,33],[91,30],[111,8],[79,49],[89,13],[85,4],[87,42],[145,33],[113,12],[85,4],[70,54],[86,30],[93,55],[96,4],[101,16],[106,35],[99,51],[122,56],[85,6],[114,60],[143,55],[133,11],[137,12],[136,35],[71,58],[92,41],[69,52],[88,14],[87,33],[148,49],[76,23],[140,33],[82,59],[140,6],[100,15],[104,5],[81,35],[72,51],[133,41],[134,15],[104,31],[130,35],[100,47],[135,59],[102,62],[140,60],[49,48],[53,50],[50,52],[54,48]],yx=[[5,16],[5,36],[5,54],[11,16],[11,36],[11,54],[17,16],[17,36],[17,54],[23,16],[23,36],[23,54],[29,16],[29,36],[29,54],[35,16],[35,36],[35,54],[41,16],[41,36],[41,54],[47,16],[47,36],[47,54],[53,16],[53,36],[53,54],[59,16],[59,36],[59,54],[72,36],[82,36],[92,36],[102,36],[118,36],[125,30],[129,45],[125,52]],vx=[{key:"loc.kreisstadt",x0:0,x1:68},{key:"loc.landstrasse",x0:68,x1:108},{key:"loc.dorf",x0:108,x1:152}],xx={x:53,y:35},Sx={x:50,y:39,angle:0},Yn={width:hx,height:ux,base:fx,border:px,fills:mx,roads:gx,buildings:_x,trees:bx,lamps:yx,regions:vx,playerStart:xx,carStart:Sx},Je=(n,e,t,i,r,s)=>{n.fillStyle=e,n.fillRect(t,i,r,s)},gs=(n,e,t,i,r)=>{n.fillStyle=e,n.beginPath(),n.arc(t,i,r,0,Math.PI*2),n.fill()},lc=[{name:"grass",color:5990988,noise:34},{name:"road",color:3882814,noise:14},{name:"sidewalk",color:8750718,noise:10,draw:(n,e)=>{Je(n,"#6f706a",e,15,16,1),Je(n,"#6f706a",e+15,0,1,16)}},{name:"building",color:5065285,solid:!0},{name:"tree",color:5990988,noise:20,solid:!0,draw:(n,e)=>{gs(n,"#2f3b2a",e+8,9,7),gs(n,"#3f5036",e+7,7,5),Je(n,"#4d613f",e+5,4,3,2)}},{name:"field",color:7827786,noise:16,draw:(n,e)=>{for(let t=1;t<16;t+=4)Je(n,"#625d3b",e,t,16,1)}},{name:"dirt",color:7628622,noise:26},{name:"forest",color:2568746,noise:30,solid:!0,draw:(n,e)=>{gs(n,"#34422f",e+5,5,4),gs(n,"#34422f",e+11,11,4)}},{name:"road_dash_h",color:3882814,noise:14,draw:(n,e)=>Je(n,"#b9b4a2",e+3,7,9,2)},{name:"road_dash_v",color:3882814,noise:14,draw:(n,e)=>Je(n,"#b9b4a2",e+7,3,2,9)},{name:"parking",color:4606280,noise:10,draw:(n,e)=>Je(n,"#a9a593",e,0,1,16)},{name:"cobble",color:7631466,noise:8,draw:(n,e)=>{for(let t=0;t<16;t+=4){Je(n,"#64625b",e,t,16,1);for(let i=t/4%2*2;i<16;i+=4)Je(n,"#64625b",e+i,t,1,4)}}},{name:"water",color:4480102,noise:12,solid:!0}],cc=[{ch:".",name:"floor",color:9866879,noise:10,draw:(n,e)=>Je(n,"#8a8273",e,15,16,1)},{ch:"#",name:"wall",color:4539454,noise:8,solid:!0,draw:(n,e)=>{Je(n,"#57564f",e,0,16,2),Je(n,"#3a3934",e,14,16,2)}},{ch:"D",name:"door",color:7229235,noise:6,solid:!0,draw:(n,e)=>{Je(n,"#4a3522",e+1,1,14,14),Je(n,"#d2b46a",e+11,7,2,2)}},{ch:"E",name:"elevator",color:9279646,noise:4,solid:!0,draw:(n,e)=>{Je(n,"#6c767b",e+7,1,2,14),Je(n,"#c9a640",e+2,2,2,2)}},{ch:"T",name:"table",color:7032373,noise:8,solid:!0,draw:(n,e)=>Je(n,"#7d5d41",e+1,1,14,3)},{ch:"c",name:"chair",color:9866879,noise:6,draw:(n,e)=>Je(n,"#4d5953",e+4,4,8,8)},{ch:",",name:"carpet",color:6962231,noise:14},{ch:"U",name:"ramp_up",color:6777709,noise:6,draw:(n,e)=>{Je(n,"#c9c08a",e+7,3,2,10),Je(n,"#c9c08a",e+5,5,6,2)}},{ch:"u",name:"ramp_down",color:6777709,noise:6,draw:(n,e)=>{Je(n,"#c9c08a",e+7,3,2,10),Je(n,"#c9c08a",e+5,9,6,2)}},{ch:"_",name:"garage",color:5461848,noise:12,draw:(n,e)=>Je(n,"#6b6f6f",e,0,1,16)},{ch:"B",name:"bench",color:9866879,noise:6,solid:!0,draw:(n,e)=>Je(n,"#6b553f",e,3,16,10)},{ch:"K",name:"counter",color:5661274,noise:8,solid:!0,draw:(n,e)=>Je(n,"#6c7a70",e,0,16,4)},{ch:"P",name:"plant",color:9866879,noise:6,solid:!0,draw:(n,e)=>{Je(n,"#7a5236",e+5,10,6,5),gs(n,"#3d5636",e+8,7,5)}},{ch:"b",name:"bed",color:9080732,noise:6,solid:!0,draw:(n,e)=>Je(n,"#d8d6cc",e+2,1,12,4)},{ch:"S",name:"desk",color:5915698,noise:6,solid:!0,draw:(n,e)=>{Je(n,"#e3dcc6",e+2,4,6,8),Je(n,"#2c3236",e+9,2,6,5)}},{ch:"C",name:"parked_car",color:5461848,noise:6,solid:!0,draw:(n,e)=>{Je(n,"#5b6b78",e+2,0,12,16),Je(n,"#8fa3ad",e+4,3,8,3)}},{ch:"H",name:"hay",color:11047770,noise:30,solid:!0},{ch:"k",name:"kitchen",color:11775647,noise:4,draw:(n,e)=>{Je(n,"#a29d8e",e,0,8,8),Je(n,"#a29d8e",e+8,8,8,8)}}],Zh=(n,e)=>Object.fromEntries(n.map((t,i)=>[t[e],i])),At=Zh(lc,"name"),wx=lc.map((n,e)=>n.solid?e:-1).filter(n=>n>=0),Mx=["grass","field","dirt","forest"].map(n=>At[n]),Sl=Zh(cc,"ch"),kx=cc.map((n,e)=>n.solid?e:-1).filter(n=>n>=0);function Ex(n){const e=n.width,t=n.height,i=Array.from({length:t},()=>new Array(e).fill(At[n.base])),r=(o,l,c,d,h)=>{for(let f=Math.max(0,c);f<Math.min(t,c+h);f++)for(let g=Math.max(0,l);g<Math.min(e,l+d);g++)i[f][g]=At[o]};for(const o of n.fills)r(o.tile,o.x,o.y,o.w,o.h);for(const o of n.roads)r("road",o.x,o.y,o.w,o.h);const s=(o,l,c)=>n.roads.some(d=>d.dir===c&&o>=d.x&&o<d.x+d.w&&l>=d.y&&l<d.y+d.h);for(const o of n.roads)if(o.dir==="h"){const l=o.y+Math.floor(o.h/2);for(let c=o.x;c<o.x+o.w;c++)s(c,l,"v")||(i[l][c]=At.road_dash_h)}else{const l=o.x+Math.floor(o.w/2);for(let c=o.y;c<o.y+o.h;c++)s(l,c,"h")||(i[c][l]=At.road_dash_v)}for(const o of n.buildings)r("building",o.x,o.y,o.w,o.h);for(const[o,l]of n.trees||[])i[l]&&i[l][o]===At.grass&&(i[l][o]=At.tree);const a=n.border;return a&&(r(a.tile,0,0,e,a.size),r(a.tile,0,t-a.size,e,a.size),r(a.tile,0,0,a.size,t),r(a.tile,e-a.size,0,a.size,t)),{grid:i,width:e,height:t}}const Jt={accel:230,brake:520,reverseAccel:160,maxSpeed:460,maxOffroad:180,drag:.3,dragOff:1.4,grip:7.5,gripDrift:1.1,turnRate:2.7,bounce:.35,halfL:28,halfW:13};class Tx{constructor(e,t,i){this.x=e,this.y=t,this.angle=i,this.vx=0,this.vy=0,this.slip=0,this.hit=0}get speed(){return Math.hypot(this.vx,this.vy)}points(e,t,i){const r=Math.cos(i),s=Math.sin(i),a=Jt.halfL,o=Jt.halfW;return[[a,o],[a,-o],[-a,o],[-a,-o],[0,o],[0,-o],[a,0],[-a,0]].map(([l,c])=>[e+l*r-c*s,t+l*s+c*r])}collides(e,t,i,r){return this.points(e,t,i).some(([s,a])=>r(s,a))}update(e,t,i,r){const s=Math.cos(this.angle),a=Math.sin(this.angle),o=-a,l=s;let c=this.vx*s+this.vy*a,d=this.vx*o+this.vy*l;const h=r?r(this.x,this.y):!1,f=h?Jt.maxOffroad:Jt.maxSpeed;t.gas>0&&(c+=Jt.accel*t.gas*e),t.brake>0&&(c-=(c>8?Jt.brake:Jt.reverseAccel)*t.brake*e),c>f&&(c-=(c-f)*Math.min(1,3*e)),c<-120&&(c=-120),c*=1-(h?Jt.dragOff:Jt.drag)*e,t.handbrake&&(c*=1-1.1*e),!t.gas&&!t.brake&&Math.abs(c)<5&&(c=0),d*=Math.max(0,1-(t.handbrake?Jt.gripDrift:Jt.grip)*e),Math.abs(d)<1&&(d=0),this.slip=Math.abs(d);const g=Math.max(-1,Math.min(1,c/130)),p=this.angle+(t.steer||0)*Jt.turnRate*g*e*(t.handbrake?1.5:1);p!==this.angle&&!this.collides(this.x,this.y,p,i)&&(this.angle=p),this.vx=s*c+o*d,this.vy=a*c+l*d,this.hit=0;const _=Math.max(1,Math.ceil(this.speed*e/4));for(let m=0;m<_;m++){const u=this.vx*e/_,v=this.vy*e/_;if(!u&&!v)break;if(!this.collides(this.x+u,this.y+v,this.angle,i))this.x+=u,this.y+=v;else if(!this.collides(this.x+u,this.y,this.angle,i))this.x+=u,this.hit=this.speed,this.vy=-this.vy*Jt.bounce;else if(!this.collides(this.x,this.y+v,this.angle,i))this.y+=v,this.hit=this.speed,this.vx=-this.vx*Jt.bounce;else{this.hit=this.speed,this.vx*=-.35,this.vy*=-.35;break}}}}const Ax=n=>"#"+n.toString(16).padStart(6,"0");function Cx(n,e,t,i){const[r,s]=ri(16*t,16*t);s.scale(t,t),s.fillStyle=Ax(n.color),s.fillRect(0,0,16,16);const a=Ua(e),o=n.noise||0;for(let l=0;l<14;l++){const c=(a()-.5)*o*2;s.fillStyle=c>0?"rgba(255,255,255,"+(c/255).toFixed(3)+")":"rgba(0,0,0,"+(-c/255).toFixed(3)+")",s.fillRect(a()*16|0,a()*16|0,1+(a()*2|0),1)}return!i&&n.draw&&n.draw(s,0),r}function Jh(n,e,t=[]){return n.map(i=>[0,1,2,3].map(r=>Cx(i,17+r*101+i.color%97,e,t.includes(i.name))))}function Rx(n,e,t){const r=Jh(lc,1,["tree","forest"]),[s,a]=ri(e*16,t*16);a.imageSmoothingEnabled=!1;const o=Ua(99);for(let c=0;c<t;c++)for(let d=0;d<e;d++){let h=n[c][d];h===At.tree&&(h=At.grass),a.drawImage(r[h][(d*7+c*13)%4],d*16,c*16)}const l=(c,d)=>n[d]&&[At.road,At.road_dash_h,At.road_dash_v].includes(n[d][c]);for(let c=0;c<t;c++)for(let d=0;d<e;d++)n[c][d]!==At.sidewalk&&n[c][d]!==At.cobble||(a.fillStyle="#b3b5ab",l(d,c+1)&&a.fillRect(d*16,c*16+16-2,16,2),l(d,c-1)&&a.fillRect(d*16,c*16,16,2),l(d+1,c)&&a.fillRect(d*16+16-2,c*16,2,16),l(d-1,c)&&a.fillRect(d*16,c*16,2,16));for(let c=0;c<260;c++){const d=o()*e|0,h=o()*t|0;if(!l(d,h)&&n[h][d]!==At.sidewalk)continue;const f=6+o()*14,g=2+o()*4;a.fillStyle="rgba(105,128,138,0.40)",a.fillRect(d*16+o()*8,h*16+o()*10,f,g),a.fillStyle="rgba(190,208,214,0.25)",a.fillRect(d*16+2+o()*6,h*16+o()*10,f/2,1)}return s}function Fd(n,e,t,i=32){const r=n.length,s=n[0].length,a=i/16,o=Jh(cc,a),[l,c]=ri(s*i,r*i);c.imageSmoothingEnabled=!1;for(let d=0;d<r;d++)for(let h=0;h<s;h++){let f=n[d][h];"#DETKBPbSCHc".includes(f)&&(f=".");const g=Sl[f]??0;c.drawImage(o[g][(h*5+d*3)%4],h*i,d*i)}for(const d of e||[]){const h=t(d.key);c.font='bold 17px "Courier New", monospace';const f=c.measureText(h).width+10;c.fillStyle="rgba(42,40,35,0.85)",c.fillRect(d.x*i+2,d.y*i+3,f,22),c.fillStyle="#f3ecd6",c.textBaseline="middle",c.fillText(h,d.x*i+7,d.y*i+15)}return l}const To={gericht:{wall:"#8c9189",kind:"stone",height:150,roof:"flat",floors:3,sign:"AMTSGERICHT",portico:!0,emblem:!0},amt:{wall:"#7f8a80",kind:"concrete",height:140,roof:"flat",floors:3,sign:"LANDRATSAMT",sub:"Betreuungsbehörde"},rathaus:{wall:"#b5a47e",kind:"plaster",height:110,roof:"pitched",floors:2,sign:"RATHAUS",shutters:"#5a6a4e",emblem:!0},tabak:{wall:"#7b6350",kind:"brick",height:80,roof:"pitched",floors:1,sign:"TABAKWAREN",shop:!0,awning:"#4d6a4e",lotto:!0},bar:{wall:"#5d403a",kind:"brick",height:90,roof:"pitched",floors:1,neonText:"Zum Hirsch",neon:"#ff4fa8",shop:"warm"},parkgarage:{wall:"#8a8d88",kind:"concrete",height:90,roof:"flat",floors:2,garage:!0,sign:"P",signColor:"#2f5fa8"},imbiss:{wall:"#9a8a6a",kind:"plaster",height:70,roof:"flat",floors:1,neonText:"IMBISS",neon:"#ffb040",shop:!0,awning:"#a8462e"},wohnblock:{wall:"#a8a48c",kind:"plaster",height:190,roof:"flat",floors:5,balcony:!0},wohnhaus:{wall:"#aaa88c",kind:"plaster",height:100,roof:"pitched",floors:2,shutters:"#4d634f"},supermarkt:{wall:"#c2c0b4",kind:"concrete",height:80,roof:"flat",floors:1,sign:"MARKT",signColor:"#b3302a",glass:!0},kirche:{wall:"#d8d3c2",kind:"plaster",height:130,roof:"pitched",floors:1,arched:!0,tower:!0},tankstelle:{wall:"#d4d6d0",kind:"concrete",height:60,roof:"flat",floors:1,neonText:"TANKE",neon:"#5ad0d0",glass:!0,canopy:!0},rathaus_dorf:{wall:"#c9b98e",kind:"plaster",height:100,roof:"pitched",floors:2,sign:"GEMEINDE",shutters:"#6a4f3a",emblem:!0},hof:{wall:"#6e5240",kind:"wood",height:100,roof:"pitched",floors:1,barn:!0},bauernhaus:{wall:"#d6d0bc",kind:"plaster",height:95,roof:"pitched",floors:2,shutters:"#3f5a3a"},pflegeheim:{wall:"#c6bfa4",kind:"plaster",height:115,roof:"flat",floors:3,sign:"SENIORENHEIM ST. ANNA",signColor:"#3f5a6a"},kapelle:{wall:"#e0dccd",kind:"plaster",height:80,roof:"pitched",floors:1,arched:!0}};function Px(n){return To[n]||To[n.replace(/[0-9]+$/,"")]||To.wohnhaus}const Mn=(n,e)=>{const t=parseInt(n.slice(1),16),i=r=>Math.max(0,Math.min(255,Math.round(r*e)));return"rgb("+i(t>>16&255)+","+i(t>>8&255)+","+i(t&255)+")"};function Dx(n,e,t,i,r){if(ge(n,e.wall,0,0,t,i),e.kind==="brick")for(let s=0;s<i;s+=4){ge(n,Mn(e.wall,.82),0,s,t,1);for(let a=s/4%2*4;a<t;a+=8)ge(n,Mn(e.wall,.82),a,s,1,4)}else if(e.kind==="wood")for(let s=0;s<t;s+=6)ge(n,Mn(e.wall,.78),s,0,1,i);else if(e.kind==="concrete"){for(let s=0;s<i;s+=24)ge(n,Mn(e.wall,.88),0,s,t,1);for(let s=0;s<t;s+=48)ge(n,Mn(e.wall,.9),s,0,1,i)}else if(e.kind==="stone")for(let s=0;s<i;s+=8)ge(n,Mn(e.wall,.9),0,s,t,1);oc(n,0,0,t,i,["rgba(0,0,0,.12)","rgba(255,255,255,.08)"],t*i/7,r),ge(n,Mn(e.wall,.72),0,i-8,t,8)}function Ix(n,e,t,i,r,s,a="#a3a79d"){ge(n,"#262a28",e-1,t-1,i+2,r+2),ge(n,s?"#b9965a":"#43555b",e,t,i,r),ge(n,s?"#d9bd7c":"#5d7279",e,t,i,Math.max(2,r*.42|0)),ge(n,"rgba(255,255,255,0.14)",e+1,t+1,2,r-2),ge(n,"#262a28",e+(i>>1),t,1,r),r>14&&ge(n,"#262a28",e,t+(r>>1),i,1),ge(n,a,e-2,t+r+1,i+4,2)}function Lx(n,e,t,i,r="#34403a",s=10){n.font="bold "+s+"px monospace";const a=Math.ceil(n.measureText(e).width)+10;ge(n,Mn("#9aa39a",1),t-a/2-2,i-2,a+4,s+8),ge(n,r,t-a/2,i,a,s+4),n.fillStyle="#efe9d4",n.textAlign="center",n.textBaseline="middle",n.fillText(e,t,i+s/2+2)}function Ux(n,e,t){ge(n,"#e6e8e4",e-9,t,18,11);for(let i=0;i<3;i++)for(let r=0;r<4;r++)(r+i)%2===0&&ge(n,"#2f68a8",e-9+r*4+1,t+i*4,4,i===2?3:4)}function Nx(n,e,t,i,r,s){const a=Math.min(s-12,e.length*12+24);ge(n,"#18151a",i-a/2,r,a,26);const o=n.createRadialGradient(i,r+13,3,i,r+13,a*.7);o.addColorStop(0,t+"66"),o.addColorStop(1,t+"00"),n.fillStyle=o,n.fillRect(i-a,r-20,a*2,70),n.save(),n.shadowColor=t,n.shadowBlur=6,n.fillStyle="#fff0f6",n.strokeStyle=t,n.lineWidth=1.5,n.font="italic bold 16px serif",n.textAlign="center",n.textBaseline="middle",n.fillText(e,i,r+14),n.strokeText(e,i,r+14),n.restore()}function Ao(n,e,t,i,r,s=!1){const[a,o]=ri(e,t),l=Ua(r);Dx(o,n,e,t,r);const c=n.floors||1,d=(t-8)/c,h=n.barn?52:n.portico?40:26,f=Math.min(n.barn?64:44,d-6),g=!s&&n.shop?[8,e-8]:null;if(n.barn){for(let p=0;p<e;p+=40)ge(o,Mn(n.wall,.6),p,0,3,t);ge(o,"#2f241c",e/2-14,10,28,24),ge(o,"#4a3a2c",e/2-12,12,24,20)}for(let p=0;p<c;p++){const _=t-8-(p+1)*d,m=n.arched?12:13,u=Math.min(n.arched?40:26,d-14);if(n.barn)break;if(!(p===0&&(n.glass||n.garage)))for(let v=16;v<e-22;v+=34){if(!s&&i!=null&&p===0&&Math.abs(v+m/2-i)<h/2+12||g&&p===0||n.garage)continue;const b=_+(d-u)/2+(p===0?-2:0);if(n.shutters&&(ge(o,n.shutters,v-6,b,5,u),ge(o,n.shutters,v+m+1,b,5,u)),n.arched&&(ge(o,"#262a28",v-1,b-5,m+2,6),ge(o,"#43555b",v+1,b-4,m-2,5)),Ix(o,v,b,m,u,l()<.22),n.balcony&&p>0&&!s){ge(o,Mn(n.wall,.65),v-6,b+u+3,m+12,3);for(let y=v-6;y<v+m+6;y+=3)ge(o,"#5a5e5a",y,b+u-6,1,9)}}}if(n.garage){for(let p=0;p<c;p++){const _=t-8-(p+1)*d;ge(o,"#1d2120",6,_+10,e-12,d-20),ge(o,"#3a3e3d",6,_+d-12,e-12,2)}for(let p=6;p<e-6;p+=48)ge(o,n.wall,p,0,6,t-8)}if(!s&&n.glass){ge(o,"#1f2626",10,t-8-d+10,e-20,d-14),ge(o,"#7c9aa2",12,t-8-d+12,e-24,d-18);for(let p=12;p<e-12;p+=24)ge(o,"#3a4444",p,t-8-d+12,2,d-18)}if(g){const p=t-8-d+14,_=d-18,m=n.shop==="warm";for(const[u,v]of[[10,i-h/2-6],[i+h/2+6,e-10]])if(!(v-u<16)){ge(o,"#241c17",u-2,p-2,v-u+4,_+4),ge(o,m?"#c89445":"#b28f52",u,p,v-u,_),ge(o,m?"#e3b765":"#d3b672",u,p,v-u,_*.35);for(let b=0;b<2;b++)for(let y=u+2;y<v-4;y+=5)ge(o,["#c4423a","#e8e2cf","#3a62a8","#d2a53a"][l()*4|0],y,p+_*.45+b*10,4,6)}}if(n.awning&&!s){const p=t-8-d+2;for(let _=6;_<e-6;_+=8)ge(o,(_-6)/8%2?"#d6cfb4":n.awning,_,p,8,10);ge(o,"rgba(0,0,0,.25)",6,p+10,e-12,2)}if(!s&&i!=null){const p=Math.round(i-h/2),_=t-8-f;if(n.portico){ge(o,Mn(n.wall,.85),p-30,_-18,h+60,8);for(let m=0;m<4;m++)ge(o,"#a9aea4",p-26+m*((h+44)/3),_-10,8,f+10)}ge(o,"#1e1a16",p-2,_-2,h+4,f+2),ge(o,n.barn?"#5a3f2c":"#4b392d",p,_,h,f),n.barn?(o.strokeStyle="#3a281c",o.lineWidth=2,o.beginPath(),o.moveTo(p,_),o.lineTo(p+h,_+f),o.moveTo(p+h,_),o.lineTo(p,_+f),o.stroke()):(ge(o,"#8fa2a2",p+4,_+4,h-8,f*.4),ge(o,"#1e1a16",p+h/2,_,1,f),ge(o,"#c9a24a",p+h/2+3,_+f*.55,2,4)),ge(o,"#9a9f96",p-6,t-8,h+12,3)}if(!s){const p=i!=null?Math.max(50,Math.min(e-50,i)):e/2;n.sign&&Lx(o,n.sign,p,Math.max(4,t-8-d-(n.floors>1?6:-4)-14),n.signColor),n.sub&&(o.font="bold 8px monospace",o.fillStyle="#2b2a26",o.textAlign="center",o.fillText(n.sub,p,t-8-d+8)),n.emblem&&Ux(o,p,4),n.neonText&&Nx(o,n.neonText,n.neon,p,6,e),n.lotto&&(ge(o,"#e0b52c",e-30,8,22,10),o.fillStyle="#2f4f8f",o.font="bold 7px monospace",o.textAlign="center",o.fillText("LOTTO",e-19,14))}o.fillStyle="rgba(20,32,32,0.14)";for(let p=0;p<e/6;p++)o.fillRect(l()*e|0,l()*t*.5|0,1,6+(l()*26|0));return a}function Fx(n,e,t){const[i,r]=ri(Math.min(n,512),Math.min(e,512)),s=i.width,a=i.height;return ge(r,"#7a7f79",0,0,s,a),oc(r,0,0,s,a,["#6f746e","#868b84","#656a64"],s*a/5,t),ge(r,"#a1a69e",0,0,s,3),ge(r,"#a1a69e",0,a-3,s,3),ge(r,"#a1a69e",0,0,3,a),ge(r,"#a1a69e",s-3,0,3,a),i}const Ke=rt.TILE,Bx=new Set(wx),Ox=new Set(Mx),Bd={gas:0,brake:0,steer:0,handbrake:!1},br=n=>({x:n.x*Ke+Ke/2,y:n.y*Ke+Ke/2}),ds=(n,e,t)=>n+(e-n)*t,Od=new ze(5661533),zx=new ze(988187);class Gx{constructor(e){this.game=e,this.outdoors=!0,this.cam=rt.CAMERA_OUTSIDE;const t=Ex(Yn);this.grid=t.grid,this.cols=t.width,this.rows=t.height,this.mapW=this.cols*Ke,this.mapH=this.rows*Ke;const i=this.scene=new Bl;i.background=Od.clone(),i.fog=new Fl(5661533,700,1700),this.buildLights(),this.buildGround(),this.buildBuildings(),this.buildTrees(),this.buildLamps(),this.buildActors(),this.skidI=0,this.offLang=he.on("lang:changed",()=>this.buildLabels()),this.buildLabels(),this.reset()}reset(){const e=M.player.x!=null?M.player:br(Yn.playerStart);this.pl={x:e.x,y:e.y,dir:-Math.PI/2,t:0,moving:!1};const t=M.car.x!=null?M.car:{...br(Yn.carStart),angle:Yn.carStart.angle||0};this.car=new Tx(t.x,t.y,t.angle||0),this.regionKey=null,this.promptKey=void 0,this.sync()}buildLights(){const e=this.scene;this.hemi=new Hl(12175040,3819065,1.55),e.add(this.hemi),this.sun=new Wl(14673116,1.35),this.sun.castShadow=!0,this.sun.shadow.bias=-8e-4,this.sun.shadow.normalBias=.5,Object.assign(this.sun.shadow.camera,{left:-520,right:520,top:520,bottom:-520,near:10,far:1800}),e.add(this.sun,this.sun.target),this.shadowLights=[this.sun]}buildGround(){const e=new kt(new Qn(this.mapW,this.mapH),new Pn({map:In(Rx(this.grid,this.cols,this.rows))}));e.rotation.x=-Math.PI/2,e.position.set(this.mapW/2,0,this.mapH/2),e.receiveShadow=!0,this.scene.add(e);const t=new kt(new Qn(this.mapW*4,this.mapH*6),On(2042401));t.rotation.x=-Math.PI/2,t.position.set(this.mapW/2,-1,this.mapH/2),this.scene.add(t)}buildBuildings(){this.buildings=[],this.neonLights=[];for(const e of Yn.buildings){const t=Px(e.id),i=e.x*Ke,r=e.y*Ke,s=e.w*Ke,a=e.h*Ke,o=t.height;let l="S",c=null;e.door&&(e.door.y>=e.y+e.h?(l="S",c=(e.door.x-e.x)*Ke+Ke/2):e.door.y<e.y?(l="N",c=s-((e.door.x-e.x)*Ke+Ke/2)):e.door.x<e.x?(l="W",c=(e.door.y-e.y)*Ke+Ke/2):(l="E",c=a-((e.door.y-e.y)*Ke+Ke/2)));const d=e.x*31+e.y,h=new Pn({map:In(Ao(t,s,o,null,d+1,!0))}),f=new Pn({map:In(Ao(t,a,o,null,d+2,!0))}),g=l==="S"||l==="N"?s:a,p=new Pn({map:In(Ao(t,g,o,c,d,!1))}),_=t.roof==="flat"?new Pn({map:In(Fx(s,a,d))}):mn(t.wall),m=[f,f,_,_,h,h],u={E:0,W:1,S:4,N:5}[l];m[u]=p;const v=new Bn,b=new kt(new Yi(s,o,a),m);if(b.position.set(i+s/2,o/2,r+a/2),b.castShadow=!0,b.receiveShadow=!0,v.add(b),t.roof==="flat"){const C="#a1a69e";_e(s+2,4,3,C,i+s/2,o+2,r+1.5,v),_e(s+2,4,3,C,i+s/2,o+2,r+a-1.5,v),_e(3,4,a,C,i+1.5,o+2,r+a/2,v),_e(3,4,a,C,i+s-1.5,o+2,r+a/2,v);for(let T=0;T<Math.max(1,Math.floor(s/140));T++)_e(24,10,18,"#5f645e",i+50+T*120,o+5,r+a/2,v)}else{const C=s>=a,T=In(ax(64,64,"pitched",e.x%9+1),{repeat:!0}),P=Math.min(60,(C?a:s)*.28),{slopes:x,gables:w}=dx(i-4,i+s+4,r-6,r+a+6,o,P,C),R=new kt(x,new Pn({map:T,side:kn,flatShading:!0}));R.castShadow=!0,R.receiveShadow=!0,v.add(R);const O=new kt(w,new Pn({color:t.wall,side:kn,flatShading:!0}));O.castShadow=!0,v.add(O),!t.barn&&!t.arched&&_e(14,30,14,"#7a6a60",i+30+e.x%5*8,o+P*.6,r+a*.35,v)}if(t.tower){const C=i+s/2,T=r+a-30;_e(44,o+110,44,t.wall,C,(o+110)/2,T,v),_e(50,8,50,"#6b4a41",C,o+114,T,v),_e(30,30,30,"#3d5a4a",C,o+133,T,v),_e(6,24,6,"#c9a24a",C,o+160,T,v),_e(22,22,2,On(15130824),C,o+80,T+23,v,!1)}if(t.canopy&&e.door){const C=br(e.door);_e(200,10,90,"#d4d6d0",C.x,74,C.y+60,v),_e(200,4,90,On(5951696),C.x,68,C.y+60,v,!1);for(const T of[-60,60])_e(8,70,8,"#8a8d88",C.x+T,35,C.y+60,v),_e(14,26,10,"#b3302a",C.x+T,13,C.y+40,v)}t.awning&&e.door&&l==="S"&&_e(s-20,3,16,t.awning,i+s/2,o*.62,r+a+8,v),this.scene.add(v);const y=[];v.traverse(C=>{C.material&&(Array.isArray(C.material)?C.material:[C.material]).forEach(T=>{!y.includes(T)&&!T.isMeshBasicMaterial&&y.push(T)})});const D={def:e,x0:i,z0:r,w:s,d:a,h:o,group:v,mats:y,faded:!1};if(e.neon&&e.door){const C=br(e.door),T=this.hexRgb(e.neon);D.neonGlow=ia(C.x,Math.min(o-10,70),C.y-Ke/2+4,170,T,.4,this.scene);const P=new kh(new ze(e.neon),0,260,2);P.position.set(C.x,60,C.y+10),this.scene.add(P),this.neonLights.push(P)}this.buildings.push(D)}}hexRgb(e){const t=parseInt(e.slice(1),16);return(t>>16&255)+","+(t>>8&255)+","+(t&255)}buildLabels(){for(const e of this.labels||[])this.scene.remove(e),e.material.map.dispose(),e.material.dispose();this.labels=[];for(const e of this.buildings){if(!e.def.door)continue;const t=br(e.def.door),i=cx(E(e.def.nameKey),{height:18,px:14,bg:e.def.interior?"rgba(29,31,28,0.8)":"rgba(70,64,56,0.7)"});i.position.set(t.x,e.h+34,t.y-Ke),this.scene.add(i),this.labels.push(i)}}buildTrees(){const e=[],t=[];for(let d=0;d<this.rows;d++)for(let h=0;h<this.cols;h++)this.grid[d][h]===At.tree?e.push([h,d]):this.grid[d][h]===At.forest&&t.push([h,d]);const i=new tt,r=new Fn,s=new L,a=new L,o=(d,h,f,g)=>{const p=new zi(d,h,f.length);return f.forEach((_,m)=>{g(_,m,a,s),i.compose(a,r,s),p.setMatrixAt(m,i)}),p.castShadow=!0,p.receiveShadow=!0,this.scene.add(p),p},l=(d,h,f)=>(Math.sin(d*12.9898+h*78.233+f)*43758.5453%1+1)%1,c=zr(1,1,1);o(c,mn("#4a3a2c"),e,([d,h],f,g,p)=>{g.set(d*Ke+16,16,h*Ke+16),p.set(6,32,6)}),[["#2a3d2b",34,20,40],["#314831",26,18,58],["#3a5538",16,14,72]].forEach(([d,h,f,g],p)=>o(c,mn(d),e,([_,m],u,v,b)=>{const y=.85+l(_,m,p)*.35;v.set(_*Ke+16+(p===1?2:0),g*y,m*Ke+16),b.set(h*y,f*y,h*y)})),o(c,mn("#24331f"),t,([d,h],f,g,p)=>{const _=.8+l(d,h,3)*.5;g.set(d*Ke+16,30*_,h*Ke+16),p.set(34,60*_,34)}),o(c,mn("#2f4429"),t,([d,h],f,g,p)=>{const _=.8+l(d,h,5)*.5;g.set(d*Ke+16+(l(d,h,7)-.5)*10,62*_+10,h*Ke+16),p.set(22,22,22)})}buildLamps(){const e=(f,g)=>this.grid[g]&&[At.road,At.road_dash_h,At.road_dash_v].includes(this.grid[g][f]),t=zr(1,1,1),i=Yn.lamps.length,r=new zi(t,mn("#2d3230"),i*2),s=new zi(t,On(15981722),i),a=new zi(new Qn(1,1),new Fr({map:qh("255,214,140"),transparent:!0,opacity:0,blending:ua,depthWrite:!1}),i);this.lampGlows=[];const o=new tt,l=new Fn,c=new Fn().setFromAxisAngle(new L(1,0,0),-Math.PI/2),d=new L,h=new L;Yn.lamps.forEach(([f,g],p)=>{let _=0,m=1;for(const[b,y]of[[0,1],[0,-1],[1,0],[-1,0]])if(e(f+b,g+y)){_=b,m=y;break}const u=f*Ke+16-_*8,v=g*Ke+16-m*8;o.compose(h.set(u,31,v),l,d.set(3,62,3)),r.setMatrixAt(p*2,o),o.compose(h.set(u+_*6,62,v+m*6),l,d.set(_?12:3,2.5,m?12:3)),r.setMatrixAt(p*2+1,o),o.compose(h.set(u+_*11,60,v+m*11),l,d.set(_?7:6,3,m?7:6)),s.setMatrixAt(p,o),o.compose(h.set(u+_*14,.8,v+m*14),c,d.set(110,110,1)),a.setMatrixAt(p,o),this.lampGlows.push(ia(u+_*11,58,v+m*11,80,"255,214,140",.2,this.scene))}),r.castShadow=!0,this.scene.add(r,s,a),this.lampPools=a}buildActors(){this.player=vs(jh,{bag:!0}),this.scene.add(this.player.group);const e=Yh();this.carG=e.group,this.scene.add(this.carG),this.headlight=new P0(16773570,0,420,.55,.6,1.5),this.headlight.position.set(26,12,0),this.headlight.target.position.set(160,0,0),this.carG.add(this.headlight,this.headlight.target),this.headGlow=[ia(30,10,-8.5,34,"255,240,190",0,this.carG),ia(30,10,8.5,34,"255,240,190",0,this.carG)];const t=new Fr({color:1315860,transparent:!0,opacity:.45,depthWrite:!1});this.skids=new zi(new Qn(6,4),t,400),this.skids.count=0,this.scene.add(this.skids)}setLook(e){this.player&&this.scene.remove(this.player.group),this.player=vs(e,{bag:!0}),this.scene.add(this.player.group)}isSolidAt(e,t){const i=Math.floor(e/Ke),r=Math.floor(t/Ke);return i<0||r<0||i>=this.cols||r>=this.rows?!0:Bx.has(this.grid[r][i])}isOffroadAt(e,t){const i=Math.floor(e/Ke),r=Math.floor(t/Ke);return!!(this.grid[r]&&Ox.has(this.grid[r][i]))}get focus(){return M.inCar?this.car:this.pl}update(e,t,i){const r=(f,g)=>this.isSolidAt(f,g),s=(f,g)=>this.isOffroadAt(f,g),a=this.pl;if(M.inCar)this.running=!1,this.car.update(e,i?Bd:vi.car(),r,s),a.x=this.car.x,a.y=this.car.y,a.moving=!1,this.spawnSkids();else{this.car.update(e,Bd,r,s);const f=i?{x:0,y:0}:vi.move();a.moving=!!(f.x||f.y);const g=M.stats.energy<Ht.slowBelowEnergy;if(this.running=a.moving&&vi.run()&&!g,a.moving){const p=this.running?210:g?80:120,_=f.x*p*e,m=f.y*p*e,u=(v,b)=>![[-7,0],[7,0],[0,-7],[0,7]].some(([y,D])=>r(v+y,b+D));u(a.x+_,a.y)&&(a.x+=_),u(a.x,a.y+m)&&(a.y+=m),a.dir=Math.atan2(f.y,f.x),a.t+=e*(p/120)}}const o=i?null:this.findInteraction(),l=o?o.prompt.key+"|"+(o.prompt.nameKey||""):null;l!==this.promptKey&&(this.promptKey=l,he.emit("hud:prompt",o?o.prompt:null)),o&&t.some(f=>f==="KeyE"||f==="KeyF")&&o.run(),M.player.x=a.x,M.player.y=a.y,M.car.x=this.car.x,M.car.y=this.car.y,M.car.angle=this.car.angle;const c=Math.floor(this.focus.x/Ke),d=Yn.regions.find(f=>c>=f.x0&&c<f.x1),h=d?d.key:null;h!==this.regionKey&&(this.regionKey=h,he.emit("hud:location",{key:h})),this.sync()}findInteraction(){if(M.inCar)return{prompt:{key:"prompt.car_exit"},run:()=>this.exitCar()};const e=this.pl;for(const t of Yn.buildings){if(!t.door)continue;const i=br(t.door);if(Math.hypot(e.x-i.x,e.y-i.y)<28)return t.interior?{prompt:{key:"prompt.enter",nameKey:t.nameKey},run:()=>this.game.enterBuilding(t,i)}:{prompt:{key:"prompt.closed",nameKey:t.nameKey},run:()=>he.emit("hud:toast",{key:"toast.closed",nameKey:t.nameKey})}}return Math.hypot(e.x-this.car.x,e.y-this.car.y)<60?{prompt:{key:"prompt.car_enter"},run:()=>this.enterCar()}:null}enterCar(){M.inCar=!0,he.emit("hud:mode","car")}exitCar(){const e=Math.cos(this.car.angle),t=Math.sin(this.car.angle),i=(r,s)=>[[-8,-8],[8,-8],[-8,8],[8,8],[0,0]].every(([a,o])=>!this.isSolidAt(r+a,s+o));for(const[r,s]of[[0,-32],[0,32],[-44,0],[44,0]]){const a=this.car.x+r*e-s*t,o=this.car.y+r*t+s*e;if(i(a,o)){M.inCar=!1,this.pl.x=a,this.pl.y=o,he.emit("hud:mode","foot");return}}he.emit("hud:toast",{key:"toast.blocked"})}spawnSkids(){const e=this.car;if(e.slip<60||e.speed<60)return;const t=Math.cos(e.angle),i=Math.sin(e.angle),r=new tt,s=new Fn().setFromEuler(new Cn(-Math.PI/2,0,-e.angle));for(const a of[-12,12]){const o=e.x-22*t-a*i,l=e.y-22*i+a*t;r.compose(new L(o,.5,l),s,new L(1,1,1)),this.skids.setMatrixAt(this.skidI,r),this.skidI=(this.skidI+1)%400,this.skids.count=Math.max(this.skids.count,this.skidI)}this.skids.instanceMatrix.needsUpdate=!0}sync(){const e=this.pl;this.player.group.position.set(e.x,0,e.y),this.player.group.rotation.y=-e.dir,this.player.group.visible=!M.inCar,ka(this.player,e.t,e.moving),this.carG.position.set(this.car.x,0,this.car.y),this.carG.rotation.y=-this.car.angle}visuals(e){const t=Su(Ge().hourFloat);this.hemi.intensity=ds(1.55,.32,t),this.sun.intensity=ds(1.35,.1,t),this.sun.color.setRGB(ds(.87,.45,t),ds(.89,.52,t),ds(.86,.75,t)),this.scene.background.copy(Od).lerp(zx,t),this.scene.fog.color.copy(this.scene.background),this.lampGlows.forEach(s=>s.material.opacity=.12+t*.6),this.lampPools.material.opacity=t*.85,this.neonLights.forEach(s=>s.intensity=8e3+t*6e4),this.buildings.forEach(s=>s.neonGlow&&(s.neonGlow.material.opacity=.25+t*.55));const i=M.inCar?t:0;this.headlight.intensity=i*12e4,this.headGlow.forEach(s=>s.material.opacity=i*.8);const r=this.focus;for(const s of this.buildings){const a=r.x>s.x0-12&&r.x<s.x0+s.w+12&&r.y<s.z0+s.d&&r.y>s.z0-s.h*1.25;if(a!==s.faded){s.faded=a;for(const o of s.mats)o.transparent=a,o.opacity=a?.3:1,o.depthWrite=!a,o.needsUpdate=!0}}this.sun.position.set(e.x-260,560,e.z+180),this.sun.target.position.copy(e)}camTarget(){if(M.inCar){const e=1+Math.min(.35,this.car.speed/900);return{x:this.car.x+this.car.vx*.3,y:this.car.y+this.car.vy*.3,back:e}}return{x:this.pl.x,y:this.pl.y,back:1}}hint(){return M.inCar?"hint.car":"hint.foot"}dispose(){}}const Hx={nameKey:"bld.gericht",floors:[{nameKey:"floor.gericht.0",rows:["##########E#############","#P........,,..........P#","#.........,,...........#","#..KKKK...,,...BBB.BBB.#","#.........,,...........#","#####.#####,,#####.#####","#....c.....,,.....c....#","#..TTT.....,,.....TTT..#","#..ccc.....,,.....ccc..#","#P.........,,.........P#","###########D############"],labels:[{x:2,y:2,key:"room.pforte"},{x:14,y:1,key:"room.wartebereich"},{x:1,y:6,key:"room.geschaeftsstelle"},{x:14,y:6,key:"room.rechtsantragstelle"}]},{nameKey:"floor.gericht.1",rows:["##########E#############","#.........,,...........#","#.........,,...........#","####.######,,#######.###","#,,,,,,,,,,,,,,,,,,,,,,#","#,,,,,,,,,TTTT,,,,,,,,,#","#,,,,,,,,,,cc,,,,,,,,,,#","#,,TT,,,,,,,,,,,,,,TT,,#","#,,cc,,,,,,,,,,,,,,cc,,#","#,,BBBBBB,,,,,,BBBBBB,,#","#P,,,,,,,,,,,,,,,,,,,,P#","########################"],labels:[{x:2,y:1,key:"room.flur"},{x:8,y:4,key:"room.sitzungssaal"}]},{nameKey:"floor.gericht.2",rows:["##########E#############","#......................#","#......................#","####.#######.#######.###","#......##......##......#","#.TT...##.TT...##.TT.P.#","#.c....##.c....##.c....#","#P.....##P.....##KK....#","########################"],labels:[{x:2,y:1,key:"room.flur"},{x:1,y:4,key:"room.richter"},{x:9,y:4,key:"room.rechtspfleger"},{x:17,y:4,key:"room.akten"}]}]},Vx={nameKey:"bld.amt",floors:[{nameKey:"floor.amt.0",rows:["############E###########","#P....................P#","#..KKKKKK.....BBB.BBB..#","#......................#","#..c..c...........BBB..#","#......................#","#P....................P#","###########D############"],labels:[{x:2,y:3,key:"room.buergerbuero"},{x:14,y:1,key:"room.wartebereich"}]},{nameKey:"floor.amt.1",rows:["############E###########","#......................#","####.#######.#######.###","#.......#.......#......#","#.TT....#.TT....#.TT...#","#.c.....#.c.....#.c..P.#","#KK....P#.......#KK....#","########################"],labels:[{x:2,y:1,key:"room.flur"},{x:1,y:3,key:"room.behoerde_leitung"},{x:9,y:3,key:"room.behoerde_sachbearb"},{x:17,y:3,key:"room.kopierraum"}]}]},Wx={nameKey:"bld.rathaus",floors:[{nameKey:"floor.single",rows:["####################","#P................P#","#..KKKKK....BBBB...#","#..................#","#..TTTT.....,,,,,..#","#..cccc.....,,,,,..#","#P................P#","#########D##########"],labels:[{x:2,y:3,key:"room.einwohnermeldeamt"},{x:12,y:3,key:"room.trausaal"}]}]},Kx={nameKey:"bld.tabak",floors:[{nameKey:"floor.single",rows:["############","#KKKK..KKKK#","#..........#","#..KKK.....#","#P.........#","#####D######"],labels:[{x:1,y:2,key:"room.tabak"}]}]},Xx={nameKey:"bld.bar",floors:[{nameKey:"floor.single",rows:["################","#KKKKKKKKKKK..P#","#.cccccccccc...#","#..............#","#.T..T..T...BB.#","#.c..c..c......#","#P.............#","#######D########"],labels:[{x:2,y:3,key:"room.tresen"}]}]},qx={nameKey:"bld.parkgarage",floors:[{nameKey:"floor.garage.0",rows:["######################","#C_C_C_C_C_C_C_C_C__U#","#___________________U#","#____________________#","#____________________#","#C_C_C_C_C_C_C_C_C___#","E____________________#","##########D###########"],labels:[{x:2,y:3,key:"room.parkdeck"}]},{nameKey:"floor.garage.1",rows:["######################","#C_C_C_C_C_C_C_C_C__u#","#___________________u#","#____________________#","#____________________#","#C_C_C_C_C_C_C_C_C___#","E____________________#","######################"],labels:[{x:2,y:3,key:"room.parkdeck"}]}]},jx={nameKey:"bld.wohnblock",floors:[{nameKey:"floor.wohnblock.0",rows:["########E#########","#KKKK............#","#................#","#P..............P#","########D#########"],labels:[{x:1,y:2,key:"room.briefkaesten"}]},{nameKey:"floor.wohnblock.1",rows:["########E#########","#................#","########.#########","#kkK.....#.....bb#","#kkk.....,,,,..bb#","#..TT....#.....b.#","#..cc..S.#P......#","##################"],labels:[{x:1,y:1,key:"room.hausflur"},{x:4,y:5,key:"room.kueche"},{x:10,y:3,key:"room.schlafzimmer"}]}]},Yx={nameKey:"bld.pflegeheim",floors:[{nameKey:"floor.heim.0",rows:["##########D###########","#P..................P#","#..KKK..........TTTT.#","#...............cccc.#","#....................#","#...............TTTT.#","#...............cccc.#","#P...................#","####################E#"],labels:[{x:2,y:3,key:"room.pforte"},{x:14,y:4,key:"room.aufenthalt"}]},{nameKey:"floor.heim.1",rows:["######################","#b..#b..#b..#b..#b..P#","#...#...#...#...#....#","##.###.###.###.###.###","#....................#","#..BBB.......,,,,,...#","#....................#","####################E#"],labels:[{x:1,y:2,key:"room.zimmer"},{x:12,y:4,key:"room.aufenthalt"}]}]},Zx={nameKey:"bld.rathaus_dorf",floors:[{nameKey:"floor.single",rows:["##############","#P..........P#","#..KKK..TTT..#","#.......ccc..#","#P...........#","######D#######"],labels:[{x:2,y:4,key:"room.buergermeister"}]}]},Jx={nameKey:"bld.hof",floors:[{nameKey:"floor.single",rows:["####################","#HHHH.......HHHHHH.#","#HHHH..............#","#..................#","#..KKKK.....TT.....#","#..................#","#########D##########"],labels:[{x:6,y:3,key:"room.stall"}]}]},$x={nameKey:"bld.supermarkt",floors:[{nameKey:"floor.single",rows:["################","#KKKK..KKKK..KK#","#..............#","#.KKK..KKK..KK.#","#..............#","#P....KK......P#","#######D########"],labels:[{x:2,y:2,key:"room.supermarkt"}]}]},Qx={nameKey:"bld.imbiss",floors:[{nameKey:"floor.single",rows:["##########","#KKKK..TT#","#........#","#.TT...KK#","#P.......#","####D#####"],labels:[{x:1,y:2,key:"room.imbiss"}]}]},$h={gericht:Hx,amt:Vx,rathaus:Wx,tabak:Kx,bar:Xx,garage:qx,wohnblock:jx,heim:Yx,rathaus_dorf:Zx,hof:Jx,supermarkt:$x,imbiss:Qx},Se=rt.TILE,eS=new Set(kx),zd={D:"prompt.exit",E:"prompt.elevator",U:"prompt.ramp_up",u:"prompt.ramp_down",S:"prompt.desk"},Gd=44,Hd=12;function tS(n){return!!$h[n]}class Co{constructor(e){this.game=e,this.outdoors=!1,this.cam=rt.CAMERA_INSIDE;const t=this.info=M.interior;this.def=$h[t.id],t.floor=Math.max(0,Math.min(this.def.floors.length-1,t.floor||0)),this.floorDef=this.def.floors[t.floor];const i=Math.max(...this.floorDef.rows.map(o=>o.length));this.rowsTxt=this.floorDef.rows.map(o=>o.padEnd(i,"#")),this.cols=i,this.rowsN=this.rowsTxt.length,this.grid=this.rowsTxt.map(o=>[...o].map(l=>Sl[l]??0)),this.mapW=this.cols*Se,this.mapH=this.rowsN*Se;const r=this.scene=new Bl;r.background=new ze(1185042),this.spots={};for(const o of pb)if(o.interior===t.id&&o.floor===t.floor)for(const l of o.chars)this.spots[l]=o;const s=Ge().hourFloat;this.npcs=tc.filter(o=>o.interior===t.id&&o.floor===t.floor&&Et(o.if)&&(!o.hours||(o.hours[1]>24?s>=o.hours[0]||s<o.hours[1]-24:s>=o.hours[0]&&s<o.hours[1])));for(const o of this.npcs)this.grid[o.y]&&(this.grid[o.y][o.x]=Sl["#"]);this.build();const a=t.pos||this.findArrival(t.arrive||"D");this.pl={x:a.x,y:a.y,dir:t.arrive==="D"?-Math.PI/2:Math.PI/2,t:0,moving:!1};for(const o of this.npcs){const l=vs(ba(o.look||{}),{});l.group.position.set(o.x*Se+Se/2,0,o.y*Se+Se/2),l.group.rotation.y=-(o.dir??Math.PI/2),l.group.traverse(c=>{c.isMesh&&(c.castShadow=!0)}),r.add(l.group),o._fig=l}this.player=vs(M.character?ba(M.character.look):jh,{bag:!0}),r.add(this.player.group),this.promptKey=void 0,this.locSent=!1,this.offLang=he.on("lang:changed",()=>this.repaintFloor()),this.sync()}build(){const e=this.scene;e.add(new Hl(15262416,3814958,1.05));const t=new Wl(16773850,.85);t.position.set(this.mapW*.3,500,this.mapH+200),t.target.position.set(this.mapW/2,0,this.mapH/2),t.castShadow=!0,t.shadow.bias=-.001,t.shadow.normalBias=.5;const i=Math.max(this.mapW,this.mapH)*.75;Object.assign(t.shadow.camera,{left:-i,right:i,top:i,bottom:-i,near:10,far:1600}),e.add(t,t.target),this.shadowLights=[t];const r=new kh(16767392,9e3,Math.max(this.mapW,400),1.6);r.position.set(this.mapW/2,120,this.mapH/2),e.add(r),this.floorMat=new Pn({map:In(Fd(this.rowsTxt,this.floorDef.labels,E))});const s=new kt(new Qn(this.mapW,this.mapH),this.floorMat);s.rotation.x=-Math.PI/2,s.position.set(this.mapW/2,0,this.mapH/2),s.receiveShadow=!0,e.add(s);const a=[],o=[];for(let p=0;p<this.rowsN;p++)for(let _=0;_<this.cols;_++)this.rowsTxt[p][_]==="#"&&(p===this.rowsN-1?o:a).push([_,p]);const l=new tt,c=new Fn,d=new L,h=new L,f=(p,_,m)=>{if(!p.length)return;const u=new zi(zr(1,1,1),_,p.length);p.forEach(([v,b],y)=>{l.compose(d.set(v*Se+Se/2,m/2,b*Se+Se/2),c,h.set(Se,m,Se)),u.setMatrixAt(y,l)}),u.castShadow=!0,u.receiveShadow=!0,e.add(u)};f(a,mn("#6d6a60"),Gd),f(o,mn("#6d6a60"),Hd);const g=new zi(zr(1,1,1),mn("#3a3934"),a.length);a.forEach(([p,_],m)=>{l.compose(d.set(p*Se+Se/2,Gd+1,_*Se+Se/2),c,h.set(Se,2,Se)),g.setMatrixAt(m,l)}),e.add(g);for(let p=0;p<this.rowsN;p++)for(let _=0;_<this.cols;_++){const m=this.rowsTxt[p][_],u=_*Se+Se/2,v=p*Se+Se/2,b=p===this.rowsN-1;switch(m){case"D":{const y=b?Hd:40;_e(Se,y,Se,"#6e4f33",u,y/2,v,e),_e(4,4,4,On(13808746),u+9,y-4,v+(b?0:Se/2),e,!1),_e(Se-6,1,10,"#8a3b38",u,.6,v+(b?-Se/2-4:Se/2+4),e,!1);break}case"E":{_e(Se,52,Se,"#8d989e",u,26,v,e),_e(2,46,Se+1,"#5c666b",u,24,v,e,!1),_e(5,5,2,On(16763210),u+11,26,v+Se/2+1,e,!1),_e(5,5,2,On(16763210),u+11,26,v-Se/2-1,e,!1);break}case"T":_e(28,20,28,"#7d5d41",u,10,v,e),_e(30,2,30,"#8f6c4c",u,21,v,e);break;case"c":_e(12,10,12,"#4d5953",u,5,v,e),_e(12,10,3,"#3f4a44",u,14,v-5,e);break;case"K":_e(Se,28,Se-4,"#6c7a70",u,14,v,e),_e(Se,2,Se-2,"#8b9a8f",u,29,v,e);break;case"B":_e(30,8,18,"#6b553f",u,7,v,e),_e(30,12,3,"#5a4632",u,14,v-8,e);break;case"P":_e(14,12,14,"#7a5236",u,6,v,e),_e(22,18,22,"#3d5636",u,21,v,e),_e(12,10,12,"#4d6b44",u+2,33,v-1,e);break;case"b":_e(28,12,30,"#8a8f9c",u,6,v,e),_e(26,3,28,"#d8d6cc",u,13.5,v,e),_e(18,4,8,"#f0eee6",u,16,v-9,e);break;case"S":_e(30,20,26,"#5a4432",u,10,v,e),_e(12,10,2,"#2c3236",u+6,26,v-8,e),_e(8,1,10,On(14933190),u-7,20.8,v+2,e,!1),_e(2,4,4,"#c43a34",u-10,22,v+6,e);break;case"H":_e(30,24,30,"#b8a060",u,12,v,e),_e(30,2,30,"#a08848",u,25,v,e);break;case"C":{const y=Yh(["#5b6b78","#7a6a58","#4f5d52","#8a8d88"][(_+p)%4],"#3f4a52",!1);y.group.position.set(u,0,v+(p<this.rowsN/2?6:-6)),y.group.rotation.y=Math.PI/2,y.group.scale.setScalar(.95),e.add(y.group);break}}}}repaintFloor(){const e=this.floorMat.map;this.floorMat.map=In(Fd(this.rowsTxt,this.floorDef.labels,E)),this.floorMat.needsUpdate=!0,e.dispose(),this.locSent=!1}isWalkable(e,t){return e>=0&&t>=0&&e<this.cols&&t<this.rowsN&&!eS.has(this.grid[t][e])}isSolidAt(e,t){return!this.isWalkable(Math.floor(e/Se),Math.floor(t/Se))}findArrival(e){for(let t=0;t<this.rowsN;t++){const i=this.rowsTxt[t].indexOf(e);if(!(i<0)){if(e==="U"||e==="u")return{x:(i-1)*Se+Se/2,y:t*Se+Se/2};for(const[r,s]of[[0,1],[0,-1],[1,0],[-1,0]])if(this.isWalkable(i+r,t+s))return{x:(i+r)*Se+Se/2,y:(t+s)*Se+Se/2}}}return{x:this.mapW/2,y:this.mapH/2}}findSpecial(){const{x:e,y:t}=this.pl,i=Math.floor(e/Se),r=Math.floor(t/Se);let s=null;for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++){const l=this.rowsTxt[r+a]&&this.rowsTxt[r+a][i+o];if(!l||!zd[l]&&!this.spots[l]||l==="E"&&this.def.floors.length<2)continue;const c=(i+o)*Se+Se/2,d=(r+a)*Se+Se/2,h=Math.hypot(e-c,t-d);h<56&&(!s||h<s.d)&&(s={ch:l,d:h})}for(const a of this.npcs){const o=Math.hypot(e-(a.x*Se+Se/2),t-(a.y*Se+Se/2));o<(a.reach||72)&&(!s||o<s.d+8)&&(s={ch:"npc:"+a.id,npc:a,d:o})}return s}get focus(){return this.pl}update(e,t,i){this.locSent||(this.locSent=!0,he.emit("hud:location",{key:this.def.nameKey,sub:this.floorDef.nameKey}));const r=this.pl,s=i?{x:0,y:0}:vi.move();r.moving=!!(s.x||s.y);const a=M.stats.energy<Ht.slowBelowEnergy;if(this.running=r.moving&&vi.run()&&!a,r.moving){const c=this.running?180:a?75:110,d=s.x*c*e,h=s.y*c*e,f=(g,p)=>![[-7,0],[7,0],[0,-7],[0,7]].some(([_,m])=>this.isSolidAt(g+_,p+m));f(r.x+d,r.y)&&(r.x+=d),f(r.x,r.y+h)&&(r.y+=h),r.dir=Math.atan2(s.y,s.x),r.t+=e*(c/110)}this.info.pos={x:r.x,y:r.y};const o=i?null:this.findSpecial(),l=o?o.ch:null;if(l!==this.promptKey){this.promptKey=l;const c=o&&this.spots[o.ch];he.emit("hud:prompt",o?o.npc?{key:"prompt.talk",nameKey:"npc."+o.npc.id}:c?{key:"prompt.spot",nameKey:"spot."+c.id}:{key:zd[o.ch]}:null)}o&&t.some(c=>c==="KeyE"||c==="KeyF")&&(o.npc?this.game.talkTo(o.npc):this.act(o.ch)),this.sync()}act(e){const t=this.info.floor;if(this.spots[e])return this.game.openSpot(this.spots[e]);if(e==="D")return this.game.exitBuilding();if(e==="U")return this.game.changeFloor(t+1,"u");if(e==="u")return this.game.changeFloor(t-1,"U");if(e==="S")return this.game.openDesk();e==="E"&&he.emit("ui:menu",{titleKey:"menu.elevator",options:this.def.floors.map((i,r)=>({labelKey:i.nameKey,value:r,current:r===t})),onSelect:i=>this.game.changeFloor(i,"E")})}sync(){const e=this.pl;this.player.group.position.set(e.x,0,e.y),this.player.group.rotation.y=-e.dir,ka(this.player,e.t,e.moving);for(const t of this.npcs)t._fig&&ka(t._fig,0,!1)}visuals(){}camTarget(){return{x:this.pl.x,y:this.pl.y,back:1}}hint(){return"hint.interior"}dispose(){this.offLang(),this.scene.traverse(e=>{var i,r,s,a;e.geometry&&!((i=e.geometry.parameters)!=null&&i.width)&&((s=(r=e.geometry).dispose)==null||s.call(r));const t=e.material?Array.isArray(e.material)?e.material:[e.material]:[];for(const o of t)o===this.floorMat&&((a=o.map)==null||a.dispose(),o.dispose())})}}const yr=n=>(n>0?"+":n<0?"−":"")+Math.abs(n).toLocaleString("de-DE",{minimumFractionDigits:2,maximumFractionDigits:2})+" €",vr=n=>(n>0?"+":n<0?"−":"±")+Math.abs(Math.round(n));class nS{constructor(e){this.canvas=e;const t=this.renderer=new k0({canvas:e,antialias:!1,powerPreference:"high-performance"});t.setPixelRatio(1),t.shadowMap.type=El,t.outputColorSpace=$t,this.camera=new Yt(rt.CAMERA_FOV,16/9,5,4e3),this.camPos=new L,this.camLook=new L,this.ui=wb(),this.world=new Gx(this),this.level=this.world,this.mode="title",this.overlay=null,this.phoneOpen=!1,this.busy=!1,this.frames=0,this.titleT=0,this.buildPreview(),this.phone=Tb(this.ui.root,{onOpen:()=>this.phoneOpen=!0,onClose:()=>this.phoneOpen=!1,skin:()=>M.flags&&M.flags.f&&M.flags.f.phone2}),this.uiQueue=[],my(this);for(const i of sx)i(this);he.on("phone:new",i=>{this.ui.toast({key:i.kind==="mail"?"toast.mail":"toast.msg",params:i.kind==="mail"?{t:bt("mail."+i.item.id+".subj",i.item.params)}:{t:"contact."+i.item.from}}),this.phone.refresh()}),he.on("ui:queue",i=>this.uiQueue.push(i)),addEventListener("resize",()=>this.resize()),he.on("settings:changed",i=>{i==="render"?this.resize():this.applyShadows()}),he.on("ui:menu",i=>this.openChoice(i)),he.on("hud:mode",i=>this.ui.setHint(i==="car"?"hint.car":i==="interior"?"hint.interior":"hint.foot")),he.on("lang:changed",()=>{this.overlay==="sheet"&&this.openSheet()}),this.resize(),this.applyShadows(),this.showTitle(),this.last=performance.now(),requestAnimationFrame(i=>this.loop(i))}resize(){const e=innerWidth/innerHeight,t=rt.RENDER_HEIGHTS[Wt.render],i=t||Math.round(innerHeight*Math.min(2,devicePixelRatio||1));this.renderer.setSize(Math.round(i*e),i,!1),this.canvas.style.imageRendering=t?"pixelated":"auto",this.camera.aspect=e,this.camera.updateProjectionMatrix(),this.prevCam&&(this.prevCam.aspect=e,this.prevCam.updateProjectionMatrix())}applyShadows(){const e=rt.SHADOW_SIZES[Wt.shadows],t=this.renderer.shadowMap.enabled;this.renderer.shadowMap.enabled=e>0;const i=new Set([this.world,this.level,this.preview].filter(Boolean));for(const r of i)for(const s of r.shadowLights)s.castShadow=e>0,e&&(s.shadow.mapSize.set(e,e),s.shadow.map&&(s.shadow.map.dispose(),s.shadow.map=null));if(t!==e>0)for(const r of i)r.scene.traverse(s=>{(s.material?[].concat(s.material):[]).forEach(o=>o.needsUpdate=!0)})}buildPreview(){const e=new Bl;e.background=new ze(2041376),e.add(new Hl(15262416,3814958,1.3));const t=new Wl(16773850,1.2);t.position.set(60,160,120),t.target.position.set(55,0,0),t.castShadow=!0,Object.assign(t.shadow.camera,{left:-120,right:120,top:120,bottom:-120,near:10,far:500}),e.add(t,t.target);const i=new kt(new Gl(46,46,4,8),new Pn({color:9077363,flatShading:!0}));i.position.set(55,-2,0),i.receiveShadow=!0,e.add(i),this.prevCam=new Yt(36,16/9,5,2e3),this.prevCam.position.set(0,80,175),this.prevCam.lookAt(0,40,0),this.preview={scene:e,shadowLights:[t],fig:null,t:0}}setPreviewLook(e){const t=this.preview;t.fig&&t.scene.remove(t.fig.group),t.fig=vs(ba(e),{bag:!0}),t.fig.group.scale.setScalar(3.1),t.fig.group.position.set(55,0,0),t.fig.group.traverse(i=>{i.isMesh&&(i.castShadow=!0)}),t.scene.add(t.fig.group)}showTitle(){this.mode="title",this.overlay=null,this.setPhone(!1),this.ui.hideNote(),this.creation&&(this.creation.destroy(),this.creation=null),this.level!==this.world&&(this.level.dispose(),this.level=this.world),this.ui.showPlay(!1),this.ui.setRain(!0),this.ui.titleScreen([{label:()=>E("title.new"),action:()=>this.showCreation()},{label:()=>_o()?E("title.load"):E("title.noSave"),enabled:()=>_o(),action:()=>{Ed()&&this.startPlay()}},{label:()=>E("title.lang",{lang:E("lang.name")}),action:()=>yc()}])}showCreation(){this.ui.clearModal(),this.mode="create",this.ui.setRain(!1),this.creation=kb(this.ui.layer,{onChange:e=>this.setPreviewLook(e.look),onCancel:()=>this.showTitle(),onDone:e=>{Ea(),ql(e),Dh(),this.creation.destroy(),this.creation=null,this.startPlay(),he.emit("hud:toast",{key:"toast.welcome",params:{name:M.character.name}})}})}startPlay(){cb(),Ph(),this.ui.clearModal(),this.overlay=null,this.setPhone(!1),this.level!==this.world&&this.level.dispose(),this.world.setLook(ba(M.character.look)),this.world.reset(),M.mode==="interior"&&M.interior&&tS(M.interior.id)?this.setLevel(new Co(this)):(M.mode="world",M.interior=null,this.setLevel(this.world)),this.mode="play",this.ui.showPlay(!0),vi.clear()}setLevel(e){this.level!==e&&this.level!==this.world&&this.level.dispose(),this.level=e,this.applyShadows(),this.ui.setRain(e.outdoors),this.ui.state.prompt=null,this.ui.renderPrompt(),e.promptKey=void 0,he.emit("hud:mode",e.outdoors?M.inCar?"car":"foot":"interior"),e.outdoors&&(e.regionKey=null),this.snapCamera()}transition(e,t=160){this.busy||(this.busy=!0,this.ui.fadeOut(),setTimeout(()=>{e(),this.ui.fadeIn(),setTimeout(()=>this.busy=!1,120)},t))}enterBuilding(e,t){M.player.x=t.x,M.player.y=t.y,M.interior={id:e.interior,buildingId:e.id,nameKey:e.nameKey,floor:0,arrive:"D",pos:null,returnDoor:t},M.mode="interior",this.transition(()=>this.setLevel(new Co(this)))}exitBuilding(){const e=M.interior.returnDoor;M.player.x=e.x,M.player.y=e.y,M.interior=null,M.mode="world",M.inCar=!1,this.transition(()=>{this.world.reset(),this.setLevel(this.world)})}changeFloor(e,t){const i=M.interior,r=this.level.def;!r||e===i.floor||e<0||e>=r.floors.length||(i.floor=e,i.arrive=t,i.pos=null,t==="E"&&he.emit("hud:toast",{key:"toast.elevator",nameKey:r.floors[e].nameKey}),this.transition(()=>this.setLevel(new Co(this))))}place(){return M.mode==="interior"&&M.interior?M.interior.id:null}actionText(e){const{eff:t,xp:i,rep:r,minutes:s}=xa(e,this.place()),a=[s>=60?E("unit.h",{n:(Math.round(s/6)/10).toLocaleString(document.documentElement.lang)}):E("unit.min",{n:s})];t.money&&a.push(yr(t.money));for(const o of Cd)o!=="money"&&t[o]&&a.push(E("val."+o)+" "+vr(t[o]));for(const[o,l]of Object.entries(r))a.push(E("rep."+o)+" "+vr(l));for(const[o,l]of Object.entries(i))a.push(E("skill."+o)+" +"+l+" XP");return Rr[e].sleep&&a.push(E("val.energy")+" ++"),a.join(" · ")}effectText(e={},t=0){const i=[];t&&i.push(this.dur(t));const r=e||{};r.money&&i.push(yr(r.money)),r.pay&&i.push(yr(-r.pay.amount)),r.earn&&i.push(yr(r.earn.amount));for(const[s,a]of Object.entries(r.stats||{}))(s!=="strain"||ta())&&i.push(E("val."+s)+" "+vr(a));for(const[s,a]of Object.entries(r.rep||{}))i.push(E("rep."+s)+" "+vr(a));for(const[s,a]of Object.entries(r.xp||{}))i.push(E("skill."+s)+" +"+a+" XP");return i.join(" · ")}dur(e){return e>=60?E("unit.h",{n:(Math.round(e/6)/10).toLocaleString(document.documentElement.lang)}):E("unit.min",{n:Math.round(e)})}doTimed(e,t,i,r={}){return this.busy?!1:(this.transition(()=>{const s={...M.stats,rep:{...M.stats.rep}},a=JSON.parse(JSON.stringify(M.skills));this.passTime(t,{sleep:!!r.sleep});const o={lines:[],t:E};i&&i(o),this.showResult(e,t,s,a,{lines:o.lines}),this.desk&&this.desk.render(),this.phone.refresh()},r.hold||260),!0)}openSpot(e){this.overlay="menu";const t=()=>{this.ui.clearModal(),this.overlay=null},i=e.actions.map((r,s)=>({label:()=>{const a=vo(r);return s+1+". "+E("action."+r)+(a?"  ("+E(a)+")":"")+`
`+(Rr[r].special?E("action."+r+".hint"):this.actionText(r))},enabled:()=>!vo(r),action:()=>{t(),this.performAction(r)}}));i.push({label:()=>E("menu.cancel"),action:t}),this.ui.panel(E("spot."+e.id),i,{onCancel:t,numbers:!0,dim:!1,kind:"menu"})}performAction(e,t={}){const i=Rr[e];if(i.special==="desk")return this.openDesk();if(i.special&&this.specials&&this.specials[i.special])return this.specials[i.special](e,i);const r=t.force?null:vo(e);if(r){he.emit("hud:toast",{key:r});return}const s=this.place(),a=t.minutes??xa(e,s).minutes;this.transition(()=>{const o={...M.stats,rep:{...M.stats.rep}},l=JSON.parse(JSON.stringify(M.skills));this.passTime(a,{sleep:!!i.sleep||t.sleep,regen:t.regen});const c=t.noEffects?{lotto:null}:vb(e,s);if(t.extra)for(const[d,h]of Object.entries(t.extra))M.stats[d]=Math.max(0,Math.min(100,M.stats[d]+h));this.showResult(t.title||E("action."+e),a,o,l,c),this.lastAction=e},i.sleep?450:260)}passTime(e,t){let i=e;for(;i>0;){const r=Math.min(30,i);vc(r*1e3/rt.MINUTES_PER_SECOND),Ad(r,{...t,place:this.place()}),i-=r}}showResult(e,t,i,r,s){const a=M.stats,o=[{text:ra()+"  ("+(t>=60?E("unit.h",{n:(Math.round(t/6)/10).toLocaleString(document.documentElement.lang)}):E("unit.min",{n:t}))+")"}],l=Math.round((a.money-i.money)*100)/100;l&&o.push({text:E("val.money").padEnd(11)+yr(l),cls:l>0?"plus":"minus"});for(const c of Cd){if(c==="money"||c==="strain"&&!ta())continue;const d=a[c]-i[c];if(Math.abs(d)>=.5){const h=c==="strain"?d<0:d>0;o.push({text:E("val."+c).padEnd(11)+vr(d)+"  → "+Math.round(a[c]),cls:h?"plus":"minus"})}}for(const[c,d]of Object.entries(a.rep)){const h=d-i.rep[c];h&&o.push({text:E("rep."+c).padEnd(18)+vr(h),cls:h>0?"plus":"minus"})}for(const c of Or){const d=M.skills[c],h=r[c];(d.lvl!==h.lvl||d.xp!==h.xp)&&o.push({text:E("skill."+c)+": "+E("sheet.level",{n:d.lvl})+" ("+d.xp+"/"+ya(d.lvl)+" XP)",cls:"plus"})}for(const c of s.lines||[])o.push(c);s.lotto===!0?o.push({text:E("note.lottoWin"),cls:"plus"}):s.lotto===!1&&o.push({text:E("note.lottoLose")}),this.ui.note(E("note.title")+": "+e,o)}collapse(){const e=Ht.collapse;he.emit("hud:toast",{key:"toast.collapse",stamp:!0}),this.performAction("nap",{force:!0,minutes:e.minutes,sleep:!0,regen:e.regen,noEffects:!0,extra:{mood:e.mood,strain:e.strain},title:E("note.collapse")})}openPause(){this.overlay="pause",this.setPhone(!1);const e=()=>{this.ui.clearModal(),this.overlay=null};this.ui.panel(E("pause.title"),[{label:()=>E("pause.resume"),action:e},{label:()=>E("pause.sheet"),action:()=>this.openSheet()},{label:()=>E("pause.save"),action:()=>{L0(),this.ui.feedback.textContent=E("toast.saved"),this.ui.menu.refresh()}},{label:()=>E("pause.load"),enabled:()=>_o(),action:()=>{Ed()&&this.startPlay()}},{label:()=>E("title.lang",{lang:E("lang.name")}),action:()=>{yc(),this.ui.root.querySelector(".panel h2").textContent=E("pause.title")}},{label:()=>E("pause.render",{v:E("render."+Wt.render)}),action:()=>{bc("render"),this.ui.menu.refresh()}},{label:()=>E("pause.shadows",{v:E("shadows."+Wt.shadows)}),action:()=>{bc("shadows"),this.ui.menu.refresh()}},{label:()=>E("pause.toTitle"),action:()=>this.showTitle()}],{onCancel:e,kind:"pause"})}openSheet(){this.overlay="sheet",this.setPhone(!1),this.ui.clearModal(),this.ui.modal="sheet";const e=M.character,t=M.stats,i=Kr(),r=(d,h,f="div",g)=>{const p=document.createElement(f);return d&&(p.className=d),g!=null&&(p.textContent=g),h.appendChild(p),p};r("dim",this.ui.layer);const s=r("sheet",this.ui.layer);r("",s,"h2",E("sheet.title")+": "+e.name),r("az",s,"div",E("sheet.az")+" · "+ra());const a=r("cols",s),o=r("col",a),l=r("col",a);r("",o,"h3",E("sheet.values"));const c=d=>"█".repeat(Math.round(d/10))+"░".repeat(10-Math.round(d/10))+" "+String(Math.round(d)).padStart(3);r("row",o,"div",E("val.money").padEnd(13)+yr(t.money).replace("+",""));for(const d of["energy","mood","satiety","strain","partner","kids"])r("row",o,"div",E("val."+d).padEnd(13)+(d==="strain"&&!ta()?"??? "+E("sheet.strainHidden"):c(t[d])));r("",o,"h3",E("sheet.rep"));for(const[d,h]of Object.entries(t.rep))r("row",o,"div",E("rep."+d).padEnd(19)+(h>0?"+":"")+Math.round(h));r("",l,"h3",E("sheet.skills"));for(const d of Or){const h=M.skills[d];r("row",l,"div",E("skill."+d).padEnd(22)+String(h.lvl).padStart(2)+"  "+h.xp+"/"+ya(h.lvl)+" XP")}r("",l,"h3",E("sheet.perks"));for(const d of e.perks){const h=r("perk",l);r("",h,"b",E("perk."+d+".name")),r("b",h,"div","+ "+E("perk."+d+".bonus")),r("m",h,"div","− "+E("perk."+d+".malus"))}i.dislikes.length&&r("row",l,"div",E("sheet.dislikes")+": "+i.dislikes.map(d=>E("music."+d)).join(", ")),r("foot",s,"div",E("sheet.close"))}openChoice(e){this.overlay="menu";const t=()=>{this.ui.clearModal(),this.overlay=null},i=e.options.map((r,s)=>({label:()=>s+1+". "+E(r.labelKey)+(r.current?" "+E("menu.current"):""),enabled:()=>!r.current,action:()=>{t(),e.onSelect(r.value)}}));i.push({label:()=>E("menu.cancel"),action:t}),this.ui.panel(E(e.titleKey),i,{onCancel:t,numbers:!0,dim:!1,kind:"menu"})}openDesk(e){this.setPhone(!1),this.ui.clearModal(),this.overlay="desk",this.ui.modal="desk",this.desk=Cb(this.ui.layer,{onClose:()=>this.closeDesk(),sticky:()=>this.sticky()}),e&&this.desk.openTab(e)}closeDesk(){this.desk&&(this.desk.destroy(),this.desk=null),this.ui.clearModal(),this.overlay=null}sticky(){const e=(this.calEntries?this.calEntries():[]).slice(0,3);return E("desk.sticky")+`
`+e.map(t=>"• "+bt(t.key,t.params)).join(`
`)}setPhone(e){e?this.phone.show():this.phone.open&&this.phone.hide(),this.phoneOpen=e}runQueue(){if(!this.uiQueue.length||this.mode!=="play"||this.overlay||this.busy||this.phoneOpen)return;const e=this.uiQueue.shift();e.type==="dialog"&&this.startDialog?this.startDialog(e.id,e.opts||{}):e.type==="fn"&&e.fn(this)}handlePresses(e){const t=[];for(const i of e){if(this.mode==="title"){this.ui.menu&&this.ui.menu.handle(i);continue}if(this.mode==="create"){this.creation&&this.creation.handle(i);continue}if(this.overlay==="desk"){this.desk?this.desk.handle(i):(this.ui.clearModal(),this.overlay=null);continue}if(this.overlay&&this.overlayHandlers&&this.overlayHandlers[this.overlay]){this.overlayHandlers[this.overlay](i);continue}if(this.phoneOpen&&!this.overlay){if(i==="PadStart"){this.setPhone(!1),this.openPause();continue}this.phone.handle(i),this.phone.open||(this.phoneOpen=!1);continue}if(this.overlay==="sheet"){["KeyC","Tab","Escape","PadB","PadStart","KeyE","Enter","PadA"].includes(i)&&(this.ui.clearModal(),this.overlay=null);continue}if(this.overlay){if(i==="KeyP"&&this.overlay==="pause"){this.ui.clearModal(),this.overlay=null;continue}this.ui.menu&&this.ui.menu.handle(i);continue}if(i==="Escape"||i==="KeyP"||i==="PadStart"){this.openPause();continue}if(i==="KeyH"){this.setPhone(!0);continue}if(i==="KeyC"||i==="Tab"){this.openSheet();continue}t.push(i)}return t}updateHud(){const e=M.stats,t=M.character;if(this.ui.setWho(t?t.name:""),this.ui.setClock(ra()),this.ui.setMoney(e.money),M.phone){const i=_l();this.ui.setBadge((i.mail?"✉ "+i.mail+"  ":"")+(i.msg?"☰ "+i.msg+"  ":"")+(M.bank&&M.bank.debts.length?"⚠ "+E("hud.debts",{n:M.bank.debts.length}):""))}this.ui.setBars([{label:E("val.energy"),value:e.energy},{label:E("val.mood"),value:e.mood},{label:E("val.satiety"),value:e.satiety},{label:E("val.strain"),value:ta()?e.strain:null,low:!0}])}loop(e){const t=Math.min(.05,(e-this.last)/1e3);this.last=e,vi.poll();const i=this.handlePresses(vi.takePresses());if(this.mode==="create"){const s=this.preview;s.t+=t,s.fig&&(s.fig.group.rotation.y=Math.sin(s.t*.6)*.9-1.2,ka(s.fig,s.t*.6,!0)),this.renderer.render(s.scene,this.prevCam),this.frames++,requestAnimationFrame(a=>this.loop(a));return}const r=this.level;if(this.mode==="play")!(this.overlay==="pause"||this.overlay==="desk"||this.overlay==="sheet"||this.frozenOverlays&&this.frozenOverlays.includes(this.overlay))&&!this.busy&&(vc(t*1e3),r.update(t,i,this.overlay==="menu"||this.phoneOpen||!!this.overlay),Ad(t*rt.MINUTES_PER_SECOND,{running:!!r.running,outdoors:r.outdoors,place:this.place()}),M.stats.energy<=0&&this.collapse()),this.updateHud(),this.updateCamera(t),this.runQueue();else{this.titleT+=t;const s=r.focus,a=this.titleT*.08;this.camLook.set(s.x,8,s.y),this.camPos.set(s.x+Math.sin(a)*560,460,s.y+Math.cos(a)*560),this.camera.position.copy(this.camPos),this.camera.lookAt(this.camLook)}r.visuals(this.camLook),this.ui.drawRain(t),this.renderer.render(r.scene,this.camera),this.frames++,requestAnimationFrame(s=>this.loop(s))}camWant(){const e=this.level.camTarget(),t=this.level.cam;return{look:new L(e.x,8,e.y),pos:new L(e.x,t.up*e.back,e.y+t.back*e.back+10)}}snapCamera(){const e=this.camWant();this.camLook.copy(e.look),this.camPos.copy(e.pos),this.camera.position.copy(this.camPos),this.camera.lookAt(this.camLook)}updateCamera(e){const t=this.camWant(),i=Math.min(1,e*4);this.camLook.lerp(t.look,i),this.camPos.lerp(t.pos,i),this.camera.position.copy(this.camPos),this.camera.lookAt(this.camLook)}}const xt=new nS(document.getElementById("view"));window.__akte={game:xt,state:M,settings:Wt,get frames(){return xt.frames},get mode(){return xt.mode},get overlay(){return xt.overlay},get busy(){return xt.busy},get level(){return xt.level.outdoors?"world":"interior"},get player(){const n=xt.level.pl;return{x:n.x,y:n.y}},get car(){const n=xt.world.car;return{x:n.x,y:n.y,angle:n.angle,speed:n.speed}},get prompt(){return xt.level.promptKey??null},get creation(){const n=xt.creation;return n?{page:n.page,draft:n.draft}:null},get stats(){return M.stats},get time(){return Ge()},get skills(){return M.skills},get character(){return M.character},get lastAction(){return xt.lastAction||null},setStat(n,e){M.stats[n]=e},script:fb,economy:Yb,get phoneOpen(){return xt.phoneOpen},get phoneScreen(){return xt.phone.open?xt.phone.screen:null},get deskTab(){return xt.desk?xt.desk.tab:null},newGame(n={}){const e=Xl();Object.assign(e,n),Ea(),ql(e),Dh(),xt.ui.clearModal(),xt.startPlay()},passTime(n,e=!1){xt.passTime(n,{sleep:e})},goto(n,e=0,t,i){M.mode="interior",M.interior={id:n,buildingId:n,floor:e,arrive:"D",pos:t!=null?{x:t,y:i}:null,returnDoor:{x:1664,y:1120}},xt.startPlay()},setHour(n){const e=Math.floor(M.clock.minutes/1440);M.clock.minutes=e*1440+n*60},teleport(n,e){const t=xt.level.pl;t.x=n,t.y=e,xt.snapCamera()},placeCar(n,e,t=0){const i=xt.world.car;i.x=n,i.y=e,i.angle=t,i.vx=0,i.vy=0}};
