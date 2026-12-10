// Alle sichtbaren Texte der Ausstellung werden hier gepflegt.
const EXHIBITION_TEXTS = {
  meta: {
    title: "Wahl der Wirklichkeit",
    description: "Eine interaktive Kunstausstellung darüber, wie Bilder, Farben und Worte unsere Wahrnehmung prägen.",
    subtitle: "Eine interaktive Ausstellung über Demokratie, Wahrnehmung und die Macht der Inszenierung.",
    intro: "Drei Wege. Drei Versprechen. Deine Entscheidung.",
    prompt: "Welchen Weg möchtest du gehen?",
    instruction: "Wähle einen Weg. Sieh genau hin – oder lass dich erst einmal führen.",
    enter: "Betreten",
    back: "Zurück zu den Wegen",
    next: "Weiter",
    close: "Schließen",
    stage: "Eine interaktive Kunstausstellung",
    selected: "Dein gewählter Weg",
    otherPaths: "Auch diese Wege kannst du erkunden",
    chapter: "Ein neues Kapitel ist geöffnet.",
    chapterButton: "Moment. Weiter",
    pathNames: {
      democracy: "Demokratie",
      monarchy: "Monarchie",
      dictatorship: "Diktatur"
    },
    pathShortNames: {
      democracy: "Demokratie",
      monarchy: "Monarchie",
      dictatorship: "Diktatur"
    },
    progressLabel: "Erkundete Wege",
    progressCount: "{count} von 3",
    footer: "Ein Kunstprojekt über Bilder, Sprache und Wahrnehmung.",
    imageCredit: "Bildquellen: Unsplash",
    restart: "Ausstellung erneut erleben",
    restartNote: "Dein Besuchsverlauf wird dabei zurückgesetzt.",
    modeLabel: "Perspektive wählen",
    modes: {
      first: "Einblick",
      second: "Durchblick"
    },
    modeDescriptions: {
      first: "Das ursprüngliche Versprechen",
      second: "Versprechen und blinde Flecken"
    },
    thresholdIntro: "Du hast das Versprechen gesehen.",
    thresholdQuestion: "Der erste Eindruck ist nicht der letzte.",
    thresholdAuto: "Geh weiter. Der Blick öffnet sich.",
    thresholdScrollCue: "Der Weg endet nicht hier. Unten wartet die nächste Perspektive.",
    thresholdWait: "Lass den ersten Eindruck einen Moment stehen.",
    thresholdIncomplete: "Es gibt noch weitere Perspektiven.",
    enterSecondJourney: "Durchblick",
    continuePaths: "Noch nicht alle Wege sind erkundet.",
    logoContinue: "Weiter zur Enthüllung",
    logoSkip: "Animation überspringen",
    democracyChapter: "Demokratie: die Möglichkeit zur Korrektur",
    finalChapter: "Weiter zur Reflexion",
    logoPlaceholder: "Eigenes Logo hier ablegen: assets/logo.png",
    logoAlt: "Logo Durchblick statt Einblick",
    phaseLabel: "Deine Perspektive",
    firstModeNote: "Einblick zeigt die erste Inszenierung.",
    secondModeNote: "Durchblick ergänzt, was vorher fehlte.",
    missingImage: "Bild hier ergänzen",
    loading: "Die Ausstellung wird vorbereitet …"
  },
  paths: {
    democracy: {
      slug: "democracy",
      name: "Demokratie",
      index: "01",
      theme: "Freiheit in Bewegung",
      cardTitle: "Die Kraft der Vielen",
      cardText: "Eine Stimme ist ein Anfang. Gemeinsam wird daraus Richtung.",
      cardMood: "Freiheit · Mitbestimmung · Vielfalt",
      heroEyebrow: "Ein Versprechen gemeinsamer Gestaltung",
      heroTitle: "Zukunft ist keine Zuschauersache.",
      heroLead: "Eine offene Gesellschaft beginnt dort, wo Menschen ihre Stimme erheben – und einander zuhören.",
      openingQuote: "„Nichts über uns, ohne uns.“",
      sections: [
        {
          eyebrow: "01 — Die eigene Stimme",
          title: "Mitreden verändert, was möglich ist.",
          body: "In einer Demokratie können Menschen ihre Vertreterinnen und Vertreter wählen, öffentliche Entscheidungen diskutieren und sich für gemeinsame Anliegen einsetzen. Unterschiedliche Erfahrungen werden sichtbar – und können politische Entscheidungen prägen.",
          image: "gallery1",
          imageAlt: "Menschen versammeln sich auf einem öffentlichen Platz."
        },
        {
          eyebrow: "02 — Viele Perspektiven",
          title: "Vielfalt ist kein Hindernis. Sie ist der Anfang.",
          body: "Wenn verschiedene Stimmen gehört werden, entstehen neue Fragen und neue Antworten. Debatte macht Unterschiede erkennbar. Sie eröffnet die Möglichkeit, Interessen abzuwägen und Vereinbarungen zu finden.",
          image: "gallery2",
          imageAlt: "Licht fällt durch die Fenster eines offenen öffentlichen Gebäudes."
        },
        {
          eyebrow: "03 — Ein gemeinsamer Horizont",
          title: "Die Zukunft bleibt gestaltbar.",
          body: "Wahlen, Beteiligung und freie öffentliche Diskussion schaffen Wege, politischen Kurs zu verändern. Entscheidungen werden nicht nur getroffen: Sie können kritisiert, überprüft und neu verhandelt werden.",
          image: "gallery3",
          imageAlt: "Ein weiter Horizont bei Sonnenaufgang."
        }
      ],
      closing: "Eine Gesellschaft, die ihre Zukunft miteinander verhandelt.",
      closingLabel: "Das Versprechen",
      throughblick: {
        heroEyebrow: "DURCHBLICK — DAS VERSPRECHEN IM KONTEXT",
        heroTitle: "Eine Stimme ist ein Anfang. Kein einfacher Weg.",
        heroLead: "Mitbestimmung eröffnet Möglichkeiten – aber nicht automatisch gleiche Aufmerksamkeit, verlässliche Fakten oder schnelle Lösungen.",
        openingQuote: "„Viele Stimmen können gehört werden. Nicht immer werden sie gleich laut gehört.“",
        sections: [
          {
            eyebrow: "01 — Die eigene Stimme",
            title: "Wählen schafft Einfluss. Es verteilt ihn nicht automatisch gleich.",
            body: "Freie Wahlen geben Menschen die Möglichkeit, Vertreterinnen und Vertreter zu bestimmen. Populismus kann komplexe Fragen jedoch auf einfache Gegensätze verkürzen; Desinformation kann die gemeinsame Faktenbasis schwächen."
          },
          {
            eyebrow: "02 — Viele Perspektiven",
            title: "Debatte macht Unterschiede sichtbar – und kann sie verschärfen.",
            body: "Offene Diskussion lässt Widerspruch zu. Zugleich können Polarisierung und ungleiche Reichweite dazu führen, dass Menschen einander weniger zuhören oder manche Erfahrungen kaum Gehör finden."
          },
          {
            eyebrow: "03 — Ein gemeinsamer Horizont",
            title: "Kompromisse brauchen Zeit. Und sie lösen nicht jeden Konflikt.",
            body: "Kontrolle und Beratung können Entscheidungen verlangsamen. Das ist anstrengend, kann aber Macht begrenzen und verschiedene Interessen einbeziehen. Ob daraus gute Politik entsteht, bleibt umkämpft."
          }
        ],
        closing: "Demokratie verspricht keine mühelose Einigkeit. Sie eröffnet Wege, Unterschiede friedlich auszuhandeln."
      }
    },
    monarchy: {
      slug: "monarchy",
      name: "Monarchie",
      index: "02",
      theme: "Kontinuität mit Geschichte",
      cardTitle: "Ein Symbol über Generationen",
      cardText: "Ein vertrautes Zeichen. Eine Geschichte, die weitergetragen wird.",
      cardMood: "Tradition · Stabilität · Geschichte",
      heroEyebrow: "Ein Versprechen von Kontinuität",
      heroTitle: "Ein Land. Eine Geschichte. Ein Zeichen.",
      heroLead: "Über Generationen hinweg kann ein vertrautes Symbol Wandel begleiten und dem Gemeinwesen ein Gesicht geben.",
      openingQuote: "„Was bleibt, gibt dem Wandel einen Rahmen.“",
      sections: [
        {
          eyebrow: "01 — Ein Amt mit Geschichte",
          title: "Kontinuität, die sichtbar wird.",
          body: "Ein erbliches Staatsoberhaupt kann politische Kontinuität verkörpern und Zeremonien über wechselnde Regierungen hinweg begleiten. Das Amt steht dann für eine Geschichte, die älter ist als eine einzelne Legislaturperiode.",
          image: "gallery1",
          imageAlt: "Ein historischer Palast mit symmetrischer Fassade."
        },
        {
          eyebrow: "02 — Repräsentation",
          title: "Ein gemeinsames Zeichen nach außen.",
          body: "Ein monarchisches Staatsoberhaupt kann ein Land bei offiziellen Anlässen repräsentieren. In einer parlamentarischen Monarchie ist diese Rolle häufig überwiegend symbolisch; politische Macht liegt dort bei gewählten Institutionen.",
          image: "gallery2",
          imageAlt: "Das Taj Mahal erscheint hinter dem Torbogen eines historischen Mogulbaus."
        },
        {
          eyebrow: "03 — Vertrautheit im Wandel",
          title: "Tradition kann Orientierung geben.",
          body: "Rituale und historische Symbole verbinden Gegenwart und Vergangenheit. Für manche Menschen stiften sie Zugehörigkeit und Verlässlichkeit – besonders dann, wenn gewählte Regierungen wechseln.",
          image: "gallery3",
          imageAlt: "Eine historische Allee führt auf ein Schloss zu."
        }
      ],
      closing: "Ein vertrautes Symbol, während sich das Land verändert.",
      closingLabel: "Das Versprechen",
      throughblick: {
        heroEyebrow: "DURCHBLICK — KONTINUITÄT UND HERKUNFT",
        heroTitle: "Ein vertrautes Zeichen. Mit einem Amt durch Geburt.",
        heroLead: "Monarchische Tradition kann Kontinuität stiften. Wer das Staatsoberhaupt wird, entscheidet sich jedoch durch Erbfolge – und die politische Rolle unterscheidet sich je nach Verfassung.",
        openingQuote: "„Geschichte kann verbinden. Sie beantwortet nicht allein, wer mitbestimmt.“",
        sections: [
          {
            eyebrow: "01 — Ein Amt mit Geschichte",
            title: "Kontinuität entsteht durch Erbfolge, nicht durch Wahl.",
            body: "Ein erbliches Staatsoberhaupt kann über wechselnde Regierungen hinweg Kontinuität verkörpern. Zugleich wird das Amt durch Geburt weitergegeben: Herkunft wird damit zu einem Teil seiner Legitimation."
          },
          {
            eyebrow: "02 — Repräsentation",
            title: "Ein Symbol nach außen – mit unterschiedlicher politischer Macht.",
            body: "In parlamentarischen Monarchien ist das Staatsoberhaupt oft überwiegend repräsentativ; politische Entscheidungen treffen gewählte Institutionen. In anderen Monarchien kann der Monarch mehr Macht besitzen. Die Bezeichnung allein erklärt die Verteilung nicht."
          },
          {
            eyebrow: "03 — Vertrautheit im Wandel",
            title: "Tradition kann Orientierung geben. Mitsprache bleibt eine eigene Frage.",
            body: "Rituale und Symbole können Zugehörigkeit stiften. Ein erbliches Amt bietet Bürgerinnen und Bürgern jedoch nicht dieselbe Wahlmöglichkeit, wer dieses Amt innehat."
          }
        ],
        closing: "Kontinuität kann verbinden. Ihre Legitimation und die Grenzen der Mitbestimmung müssen trotzdem sichtbar bleiben."
      }
    },
    dictatorship: {
      slug: "dictatorship",
      name: "Diktatur",
      index: "03",
      theme: "Entschlossenheit ohne Umwege",
      cardTitle: "Die klare Linie",
      cardText: "Ein Kurs. Schnelle Entscheidungen. Das Versprechen von Ordnung.",
      cardMood: "Ordnung · Stärke · Kontrolle",
      heroEyebrow: "Ein Versprechen von Entschlossenheit",
      heroTitle: "Keine Zweifel. Keine Umwege. Ein Ziel.",
      heroLead: "Wenn eine Führung schnellen Wandel verspricht, klingt klare Richtung verlockend – besonders in Zeiten der Unsicherheit.",
      openingQuote: "„Ordnung schafft den Raum für Fortschritt.“",
      sections: [
        {
          eyebrow: "01 — Eine Richtung",
          title: "Entscheidungen ohne langes Warten.",
          body: "Wenn Macht stark zentralisiert ist, kann eine Führung Beschlüsse rasch fassen und Vorhaben einheitlich steuern. Das Versprechen: weniger Stillstand und ein erkennbarer Kurs.",
          image: "gallery1",
          imageAlt: "Eine monumentale Architektur erhebt sich über einen leeren Platz."
        },
        {
          eyebrow: "02 — Ein großes Vorhaben",
          title: "Kraft bündeln. Zukunft formen.",
          body: "Zentral geplante Projekte können Ressourcen auf ein gemeinsames Ziel lenken. Eine sichtbare Vision gibt Veränderung Richtung und vermittelt das Gefühl, Teil eines größeren Ganzen zu sein.",
          image: "gallery2",
          imageAlt: "Eine breite Straße führt geradlinig auf die Silhouette einer Stadt zu."
        },
        {
          eyebrow: "03 — Das Versprechen von Sicherheit",
          title: "Klare Regeln. Klare Erwartungen.",
          body: "Eine starke Führung kann Verlässlichkeit und Ordnung versprechen. Gerade wenn Menschen sich nach Sicherheit sehnen, entfaltet dieses Versprechen eine besondere Anziehungskraft.",
          image: "gallery3",
          imageAlt: "Ein dunkler Platz wird von gleichmäßigen Lichtlinien durchzogen."
        }
      ],
      closing: "Ein einziger Kurs – mit der Verheißung, gemeinsam schneller anzukommen.",
      closingLabel: "Das Versprechen",
      throughblick: {
        heroEyebrow: "DURCHBLICK — ENTSCHLOSSENHEIT UND KONTROLLE",
        heroTitle: "Ein klarer Kurs. Wenig Raum für Widerspruch.",
        heroLead: "Zentralisierte Macht kann Entscheidungen bündeln. Ohne unabhängige Kontrolle wird es schwerer, Fehler zu korrigieren und die Freiheit der Betroffenen zu schützen.",
        openingQuote: "„Schnelle Entscheidungen beantworten nicht die Frage, wer sie prüfen darf.“",
        sections: [
          {
            eyebrow: "01 — Eine Richtung",
            title: "Entscheidungen können schnell fallen – Opposition fehlt.",
            body: "Zentralisierung kann lange Aushandlungen verkürzen. In einer Diktatur ist politische Opposition jedoch nicht frei wirksam; Kritik kann eingeschränkt oder verfolgt werden. Ein zügiger Beschluss ist deshalb nicht automatisch ein gut geprüfter Beschluss."
          },
          {
            eyebrow: "02 — Ein großes Vorhaben",
            title: "Ein gemeinsames Ziel bündelt Kraft. Kontrolle kann fehlen.",
            body: "Zentral geplante Vorhaben können Ressourcen auf eine Richtung konzentrieren. Wo unabhängige Institutionen fehlen, können Betroffene Entscheidungen aber schwerer anfechten und Verantwortliche schwerer zur Rechenschaft ziehen."
          },
          {
            eyebrow: "03 — Das Versprechen von Sicherheit",
            title: "Ordnung kann Sicherheit versprechen – und Freiheiten einschränken.",
            body: "Wenn Meinungs-, Presse- und Versammlungsfreiheit begrenzt sind, wird Widerspruch riskant. Ohne wirksame Kontrolle steigt die Gefahr von Machtmissbrauch; wer geschützt wird, entscheidet dann oft die Führung."
          }
        ],
        closing: "Entschlossenheit kann beeindrucken. Entscheidend bleibt, wer Macht begrenzt und Menschenrechte schützt."
      }
    }
  },
  ending: {
    title: "Moment.",
    pause: "Bevor du weitergehst: Was hat dich überzeugt?",
    reveal: [
      "Wir haben Bilder ausgewählt.",
      "Wir haben Farben ausgewählt.",
      "Wir haben Wörter gewählt.",
      "Wir haben Informationen ausgelassen.",
      "Wir haben deine Gefühle beeinflusst."
    ],
    confession: "Wir haben versucht, deine Wahrnehmung zu lenken.",
    explanation: "Jeder Weg zeigte zunächst vor allem sein Versprechen. Die Auswahl war nicht zufällig: Vorteile bekamen Raum, während Grenzen und Gegenstimmen im Hintergrund blieben. Die Aussagen waren nicht erfunden – aber unvollständig.",
    bridge: "Genau so können Medien, Werbung, soziale Netzwerke und politische Kampagnen wirken: nicht immer durch eine offene Lüge, sondern auch durch Auswahl, Wiederholung, Auslassung und Gefühl.",
    reflectionTitle: "Was zwischen den Bildern liegt",
    reflectionIntro: "Nimm dir einen Moment. Nicht um die „richtige“ Antwort zu finden, sondern um die eigene Reaktion zu bemerken.",
    reflection: [
      {
        term: "Confirmation Bias",
        title: "Wir sehen leichter, was wir schon erwarten.",
        body: "Bestätigende Hinweise fallen oft stärker auf als widersprechende. Welche Versprechen haben sich für dich sofort richtig angefühlt – und warum?"
      },
      {
        term: "Framing",
        title: "Der Rahmen verändert die Bedeutung.",
        body: "„Klare Führung“ und „Macht ohne Kontrolle“ können dieselbe politische Struktur in sehr unterschiedliches Licht rücken. Welche Wörter haben den Blick gelenkt?"
      },
      {
        term: "Propaganda & Medienwirkung",
        title: "Wiederholung macht eine Sichtweise vertraut.",
        body: "Bilder, Symbole und wiederkehrende Botschaften können Zugehörigkeit, Hoffnung oder Bedrohung hervorrufen. Wer spricht – und welche Perspektiven fehlen?"
      },
      {
        term: "Emotionen in der Politik",
        title: "Gefühle sind politisch wirksam.",
        body: "Hoffnung, Stolz, Angst und Ärger beeinflussen, worauf wir achten. Gefühle sind nicht falsch. Sie verdienen nur dieselbe Prüfung wie Behauptungen."
      }
    ],
    factsTitle: "Was die erste Inszenierung nicht zeigte",
    factsIntro: "Die politische Wirklichkeit ist komplizierter als drei Farbstimmungen. Keine Regierungsform lässt sich allein durch ihre Versprechen bewerten.",
    facts: [
      {
        title: "Demokratie",
        body: "Mitbestimmung und freie Debatte sind zentrale Möglichkeiten. In der Praxis können Machtungleichheit, geringe Beteiligung und langsame Kompromisse diese Möglichkeiten begrenzen."
      },
      {
        title: "Monarchie",
        body: "Monarchien unterscheiden sich stark. In parlamentarischen Monarchien ist das Staatsoberhaupt oft weitgehend zeremoniell; in absoluten Monarchien kann politische Macht deutlich stärker konzentriert sein. Erbliche Ämter werfen Fragen nach Gleichheit und demokratischer Rechenschaft auf."
      },
      {
        title: "Diktatur",
        body: "Machtkonzentration kann Entscheidungen beschleunigen, doch fehlende freie Wahlen, eingeschränkte Opposition und begrenzte Kontrolle erschweren es, Führung zur Verantwortung zu ziehen. Das Versprechen von Ordnung sagt allein wenig darüber, wessen Sicherheit geschützt wird."
      }
    ],
    metaTitle: "Auch die Form hat mitgesprochen.",
    metaIntro: "Die Ausstellung hat nicht nur erzählt. Sie hat angeordnet.",
    metaDetails: [
      "Die Reihenfolge der Karten war absichtlich gewählt.",
      "Die Farben wurden bewusst gewählt.",
      "Die Positionen wurden bewusst gewählt.",
      "Selbst die Animationen sollten bestimmte Gefühle erzeugen."
    ],
    metaExamples: [
      "Vielleicht hast du Demokratie gewählt, weil sie links stand.",
      "Vielleicht wirkte die Mitte vertraut – oder Rot und Schwarz bedrohlich.",
      "Vielleicht hat dich ein Bild länger gehalten als ein Argument."
    ],
    questionsTitle: "Eine letzte Frage",
    questions: [
      "Welche Information hätte deine Entscheidung verändert?",
      "Wem nützt die Geschichte, die du gerade gehört hast?",
      "Was würdest du gern überprüfen, bevor du sie weitergibst?"
    ],
    finalTitle: "Demokratie lebt von informierten Entscheidungen.",
    finalText: "Deshalb sollte man immer hinterfragen, wer einem welche Geschichte erzählt.",
    logoTagline: "Durchblick statt Einblick",
    secondJourneyTitle: "Dieselbe Reise. Ein anderer Blick.",
    secondJourneyText: "Du kannst die Wege noch einmal erkunden. Diesmal bleiben die ursprünglichen Versprechen sichtbar – und die ausgelassenen Fragen kommen hinzu.",
    attribution: "Die Reihenfolge, Farben und Beispiele dieser Ausstellung sind selbst Teil ihrer Inszenierung. Die Wege sind keine vollständige Bewertung politischer Systeme."
  },
  democracy: {
    eyebrow: "NACH DEM DURCHBLICK",
    title: "Warum Demokratie besonders schützenswert ist",
    lead: "Nicht, weil sie fehlerfrei wäre. Sondern weil sie Wege eröffnet, Fehler öffentlich zu erkennen und friedlich zu korrigieren.",
    mechanisms: [
      { title: "Freie Wahlen", body: "Menschen können politische Verantwortung regelmäßig neu vergeben." },
      { title: "Meinungs- und Pressefreiheit", body: "Kritik, Recherche und unterschiedliche Sichtweisen können öffentlich werden." },
      { title: "Opposition und Kontrolle", body: "Gegenstimmen und unabhängige Institutionen können Entscheidungen prüfen und Macht begrenzen." },
      { title: "Friedlicher Machtwechsel", body: "Regierungen können ohne Gewalt abgelöst werden – nach vereinbarten Regeln." },
      { title: "Öffentliche Kritik", body: "Missstände können benannt werden. Ob daraus Veränderung entsteht, bleibt eine gemeinsame Aufgabe." }
    ],
    statement: "Demokratie ist nicht deshalb wertvoll, weil sie immer recht hat. Demokratie ist wertvoll, weil sie erlaubt, Irrtümer friedlich zu erkennen und zu korrigieren.",
    closing: "Informationen formen Meinungen. Perspektiven formen Entscheidungen. Demokratie lebt davon, dass wir den Unterschied erkennen."
  },
  accessibility: {
    main: "Inhalt der Ausstellung",
    cardGroup: "Wähle einen politischen Weg",
    routeNavigation: "Zwischen den Wegen wechseln",
    ending: "Abschluss der Ausstellung",
    closeDialog: "Kapitel öffnen"
  }
};
