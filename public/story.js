// Coordinates are percentages of each panorama, measured from the top left.
const places={
 glen:['Glen Aster','mountain',30,65,''],
 house:['Mein Cottage','house',19,83,''],
 shore:['Loch Aster','water',61,80,''],
 wood:['Eichenhain','leaf',82,46,'Öffne das Tor am Seeufer.'],
 isle:['Inselruine','tower',49,52,'Löse die Leine des Boots am Seeufer.'],
 cave:['Echogrotte','gem',72,24,'Finde den Weg hinter den Wasserfall im Eichenhain.'],
 summit:['Sternengrat','star',49,13,'Öffne die Bronzetür in der Echogrotte.']
}
const spots={
 glen:[
 [24.5,39,'house','Cottage','@house'],[61,50,'water','Zum Seeufer','@shore'],
 [80,29,'paw','Rothirsch','deer'],[92.6,40,'rune','Runenstein','dawn'],
 [16,72,'leaf','Heidekraut','heather',1]],
 house:[[14,52,'fire','Am Kamin rasten','rest'],[65,41,'star','Fernrohr','scope'],[89,47,'book','Schreibtisch','desk'],[41,57,'chair','Einrichten','build'],[8,76,'back','Ins Freie','@glen'],[14,21,'star','Loser Bilderrahmen','portrait',1]],
 shore:[[7,33,'paw','Rotfuchs','fox'],[24,55,'boat','Ruderboot','boat'],[86,39,'tower','Waldtor','bridge'],[47,72,'back','Zurück ins Tal','@glen'],[53,33,'star','Ruine im Dunst','ruin',1]],
 wood:[[14,15,'paw','Waldkauz','owl'],[31,48,'rune','Steinkreis','circle'],[87,48,'spiral','Dreifachspirale','spiral'],[76,27,'water','Wasserfall','falls'],[49,74,'back','Zurück zum Ufer','@shore'],[18,77,'star','Silberne Spur','unicorn',1]],
 isle:[[22,32,'tower','Alter Turm','tower'],[43,36,'rune','Torbogen','arch'],[83,46,'sun','Sonnenuhr','dial'],[69,19,'paw','Kolkraben','raven'],[35,76,'boat','Zurück zum Ufer','@shore']],
 cave:[[22,53,'water','Klangbecken','pool'],[83,42,'rune','Bronzetür','door'],[54,62,'back','Zum Eichenhain','@wood'],[30,22,'star','Fremdes Licht','alien',1]],
 summit:[[9,38,'rune','Sternentafel','sky'],[49,40,'gem','Herz des Sees','heart'],[74,21,'paw','Steinadler','eagle'],[85,58,'back','Zur Grotte','@cave']]
}
spots.glen.push([36,52,'star','Am Gartentor','reunion'])
const notes={
 reunion:['Ein Platz am Feuer','Pip sitzt auf der Mauer und entwirrt mit beiden Händen einen Knoten in Fionns Mähne. Als ich näher komme, rückt er ein Stück zur Seite. Zwischen uns drei passt gerade so die alte Teekanne. Den ganzen Nachmittag bleiben wir dort sitzen.','Eine kleine Tasse'],
 deer:['Der Rothirsch','Erst als ich stillstehe, schaut er zu mir. Sein Atem beschlägt den Stein. Im Dunst erscheinen die Umrisse einer Sonne. Eine lose Geweihspitze steckt im Gras. In ihrer Bruchkante sitzen sieben winzige Bernsteinkörner.','Geweihspitze'],
 heather:['Ein Zweig Heidekraut','Zwischen den Blüten schimmert ein silbernes Haar. Es riecht nach den blauen Blumen im Eichenhain.','Heidezweig'],
 scope:['Blick durch das Fernrohr','Die Ruine steht auf einer Insel. Dahinter glimmt etwas Türkises im Berg. Ein kurzes Blinken, ein langes. Im Wald antwortet etwas in genau demselben Takt.'],
 fox:['Der Rotfuchs','Er scharrt im Kies, legt den Kopf schief und verschwindet zwischen den Felsen. In seiner Mulde liegt ein blauer Stein mit einer eingeritzten Welle. Auf der Rückseite verlaufen drei tiefe Kerben.','Wellenstein'],
 owl:['Der Waldkauz','Unter dem Ast liegt eine Feder. Der Ruf des Kauzes kommt zweimal zurück. Das zweite Echo klingt, als käme es aus dem Wasserfall. Die Feder trägt fünf helle Bänder.','Kauzfeder'],
 ruin:['Ein versunkener Weg','Unter den Wellen zeichnet sich eine alte Straße ab. Gerade noch erkenne ich die Turmspitze, die ich vom Cottage aus gesehen habe.'],
 raven:['Die Kolkraben','Zwei Vögel ziehen weite Kreise. Der dritte lässt etwas Glänzendes auf die Sonnenuhr fallen. Auf der Silbermünze prangen zwei Monde.','Silbermünze'],
 eagle:['Der Steinadler','Mit einem einzigen Flügelschlag steigt er über den Grat. Für einen Augenblick sehe ich den See in seinem Auge leuchten.','Goldene Feder'],
 portrait:['Zwei alte Freunde','Hinter der Leinwand öffnet sich ein flaches Wandfach. Auf der Rückseite des kleinen Bildes steht in winziger Schrift „Wo die blauen Blumen wachsen, wo die Grotte Sterne trägt, finden wir einander wieder.“','Bild der Freunde'],
 unicorn:['Fionn, das Einhorn','Im Gras liegt eine Decke, zusammengenäht aus Blättern. Sie wäre viel zu klein für das weiße Tier, das sie mit der Schnauze behutsam glatt streicht. Fionn neigt den Kopf und legt mir einen leuchtenden Faden in die Hand. Er zeigt mir bei jedem Rätsel einen zusätzlichen Hinweis.','Silberfaden'],
 alien:['Pip, der Sternenreisende','Ein winziges Wesen unter einer Decke aus Blättern winkt mir zu. Aus den Teilen seiner Raumkapsel hat es einen Kamm gefertigt. Zwischen den Zinken hängt ein weißes Haar. Pip schenkt mir einen Sternenkompass. Wenn ich bei einem Rätsel feststecke, kann er es für mich vollenden.','Sternenkompass']
}
// Type, title, difficulty, inscription, hint, extra help, discovery, keepsake.
const puzzles={
 dawn:['order','Die vier Zeichen',1,'Vier Bilder im Stein. „Erst zieht das Licht über die Gipfel. Es weckt den Wald. Die Bäume spiegeln sich im Loch. Erst dann gehen die Sterne auf.“ Berühre die Zeichen in der richtigen Reihenfolge.','Lies jede Zeile als ein Bild. Beginne mit der Sonne.','Sonne, Blatt, Wasser, Stern.','Ein Splitter löst sich. Durch den Riss höre ich Wasser unter meinen Füßen rauschen. Auf der Rückseite erkenne ich das Waldtor am See. Jemand hat zwei winzige Sterne darüber geritzt, einen großen und einen kaum sichtbaren.','Sonnensplitter'],
 desk:['code','Das Geheimfach',2,'Das Schloss trägt drei verschiedene Ziffern. Zusammen ergeben sie 13. Die erste ist doppelt so groß wie die letzte. Die mittlere ist um zwei kleiner als die erste. Tippe auf die Ziffern, um sie zu ändern.','Nenne die letzte Ziffer x. Die Summe ist 2x + (2x − 2) + x.','Die letzte Ziffer ist 3.','Eine dünne Sternkarte. Am Rand steht „Der See atmet durch die Berge.“ Ich lege sie in meinen Rucksack.','Sternkarte'],
 bridge:['cross','Über die Brücke',2,'Bringe Fuchs, Gans und Korn ans andere Ufer. Nur ein Stück passt mit dir auf das Floß. Ohne dich frisst der Fuchs die Gans und die Gans frisst das Korn. Du darfst allein zurückfahren.','Die Gans muss zuerst hinüber. Danach fährst du allein zurück.','Nimm die Gans auf der zweiten Rückfahrt wieder mit.','Das Wasser unter der Brücke wird still. Ein Pfad führt in den Eichenhain. Im Schlamm laufen zwei Spuren nebeneinander. Die eine kenne ich von Pferden. Die andere hat nur drei Zehen.'],
 circle:['lights','Feuer im Steinkreis',3,'Entzünde alle 16 Steine. Jeder Druck kehrt den Zustand eines Steins und seiner direkten Nachbarn oben, unten, links und rechts um.','Probiere eine erste Zeile. Drücke danach immer direkt unter einen dunklen Stein der vorigen Zeile.','Drücke in der ersten Zeile nur den ersten und den vierten Stein. Arbeite dich dann nach unten.','Das Moos glüht. Unter dem Altar steckt ein Schlüssel, dessen Bart aussieht wie der Bug eines Bootes. Um den Schaft hat jemand ein weißes Haar gewickelt. Daran hängt ein Stück Metall, das in meiner Hand zu summen beginnt.','Bootsschlüssel'],
 spiral:['rings','Die drei Spiralen',2,'Alle Pfeile sollen nach Norden zeigen. Jede Berührung dreht diesen und den nächsten Pfeil im Uhrzeigersinn um eine Vierteldrehung. Der letzte dreht den ersten mit.','Jede Scheibe kann höchstens drei sinnvolle Drehungen machen. Die Reihenfolge spielt keine Rolle.','Drehe von der Startstellung aus links einmal, in der Mitte zweimal, rechts dreimal.','Der Fels gleitet beiseite. Hinter dem Wasserfall wird eine Treppe sichtbar.'],
 boat:['water','Das Gewicht des Wassers',2,'Ein Gegengewicht hält das Boot fest. Miss genau 4 Liter in der großen Kanne ab. Du kannst beide Kannen ganz füllen, leeren oder umgießen, bis eine voll oder leer ist.','Fülle die große Kanne und gieße die kleine daraus voll. Behalte die übrigen 2 Liter.','Leere die kleine und fülle die 2 Liter hinein. Fülle die große erneut und gieße einen Liter ab.','Das Seil fällt ins Wasser. Im Boot entdecke ich zwei Kerben auf der Ruderbank. Eine ist kaum höher als meine Hand. Am Bug hängt ein Büschel weißes Haar.'],
 tower:['latin','Vier Türme',4,'Setze in jede Zeile und Spalte die Höhen 1 bis 4 genau einmal. Die Randzahlen sagen, wie viele Türme aus dieser Richtung sichtbar sind. Höhere verdecken niedrigere. Tippe zum Wechseln.','Bei einer 1 steht der höchste Turm vorn. Bei einer 4 müssen die Höhen aufsteigen.','Oben beginnt die erste Reihe von links mit 2, 1, 4, 3.','Hinter den Mauersteinen liegt eine Kristalllinse. Durch die Linse sehe ich einen Stern in den Wald fallen. Ein heller Punkt löst sich vom Hang, eilt zum Krater und bleibt die ganze Nacht bei ihm.','Kristalllinse'],
 dial:['code','Der Schattenzeiger',3,'Drei Ziffern von 1 bis 9 bilden die Stunde der Flut. Ihr Produkt ist 72. Ihre Summe ist 15. Von links nach rechts werden sie streng kleiner.','Zerlege 72 in drei Faktoren. 9 und 8 passen zusammen, aber die Summe wäre zu groß.','Die größte Ziffer ist 9. Die übrigen ergeben zusammen 6 und als Produkt 8.','Ein warmer Strahl fällt auf den Bogen. Er zeichnet ein Sternbild in den Stein.'],
 arch:['order','Der Schwur der Insel',3,'Jedes Zeichen genau einmal. Der Stern folgt unmittelbar auf das Wasser. Die Sonne steht vor dem Wasser, aber nicht an erster Stelle. Das Blatt darf nicht am Ende stehen.','Wasser und Stern bilden einen Block. Wo ist davor noch Platz für die Sonne?','Das Blatt steht ganz links. Dann folgt die Sonne.','Der Torbogen singt in zwei Stimmen. Den hohen Ton höre ich erst, als der tiefe eine Pause macht. Ein Nachtsplitter fällt in meine Hand. Aus Richtung der Grotte kommt eine Antwort.','Nachtsplitter'],
 pool:['echo','Das Echo der Tiefe',3,'Spiele den Ruf des Beckens ab. Berühre die Steine anschließend in umgekehrter Reihenfolge. Du kannst dich auch an den Zahlen orientieren.','Du kannst die Folge beliebig oft hören und sehen. Beginne mit dem letzten Ton.','Die ersten vier Töne deiner Antwort sind 3, 1, 4, 2.','Das Echo verstummt. Unter der Wasseroberfläche glitzert ein Splitter. Die Bronzetür hat eine Vertiefung mit derselben Form.','Wassersplitter'],
 door:['wheels','Das Schloss im Berg',4,'Stelle alle fünf Ringe auf 0. Ein Druck erhöht den gewählten Ring um 1, seinen rechten Nachbarn um 2 und den übernächsten um 1. Nach 4 folgt 0. Rechts geht es links weiter.','Die Reihenfolge spielt keine Rolle. Lege die ersten zwei Druckzahlen fest. Damit ist die dritte eindeutig bestimmt, dann die vierte und die fünfte. Prüfe zuletzt die ersten zwei Ringe.','Vom Start aus sind die ersten zwei Druckzahlen 2 und 4.','Die Tür schwingt auf. Ein Windstoß riecht nach Regen. Hoch über mir pulsiert das Nordlicht im Rhythmus des Sees.'],
 sky:['picross','Das fehlende Sternbild',4,'Die Zahlen geben die Längen der leuchtenden Blöcke in jeder Zeile und Spalte an. Zwischen Blöcken bleibt mindestens ein Feld dunkel. Schalte nur Sterne ein, die zum Bild gehören.','Eine einzelne 5 füllt eine ganze Linie. Auch 1 · 1 · 1 hat nur eine mögliche Anordnung.','Schalte zuerst die beiden Diagonalen und die mittlere Reihe ein.','Die Sterne verbinden sich. Jetzt erkenne ich eine kleine Kapsel mit einem Riss im Rumpf. Ein weißes Tier steht neben ihr, das Horn gegen die Kälte des Himmels gerichtet. Die beiden warten auf den Morgen. Der Kristall singt.'],
 heart:['order','Der Atem des Sees',3,'Wie im Tal, doch die Zeit fließt zurück. Berühre die vier Zeichen des ersten Steins in umgekehrter Folge.','Im Tal fiel Licht auf den Wald, der sich im See spiegelte. Dann wurde es Nacht.','Stern, Wasser, Blatt, Sonne.','Das Wasser ist nie verschwunden. Es schwebte als winzige Tropfen im Nordlicht, hoch über dem Tal. Jetzt beginnt es zu regnen. Erst auf meine Hand, dann auf die ganze Bergkette. Unten füllt sich das alte Ufer. Im letzten Licht sehe ich eine kleine Kapsel aufsteigen. Sie dreht eine Runde über dem Wald und landet wieder neben einem weißen Punkt. Als ich nach Hause gehe, höre ich zum ersten Mal wieder die Wellen vor meinem Fenster.','Herz des Sees']
}
const orders={dawn:['sun','leaf','water','star'],arch:['leaf','sun','water','star'],heart:['star','water','leaf','sun']}
const latin=[[2,1,4,3],[3,4,1,2],[1,3,2,4],[4,2,3,1]]
const sky=['10001','01010','11111','01010','10001']
const echo=[4,3,1,2,2,4,1,3]
const route=[
 ['dawn','Untersuche den Runenstein','glen'],['bridge','Öffne das Waldtor am See','shore'],['circle','Entzünde den Steinkreis','wood'],['spiral','Drehe die drei Spiralen','wood'],['boat','Löse das Ruderboot','shore'],['tower','Erkunde den alten Turm','isle'],['dial','Entschlüssle die Sonnenuhr','isle'],['arch','Lies den Schwur am Torbogen','isle'],['pool','Finde das Klangbecken','cave'],['door','Öffne die Bronzetür','cave'],['sky','Ergänze das Sternbild','summit'],['heart','Berühre das Herz des Sees','summit'],['desk','Entdecke das Geheimfach','house']
]

// Short-lived traces can be spotted at intervals. Once recorded, they stay in the journal.
const traces={
 glen:[67,71,'Ein Abdruck','hoof','Neben dem Huf','Ein Hufabdruck im feuchten Lehm. Er ist auffallend schmal. Gleich daneben liegen drei winzige Abdrücke, wie von einer Hand. Jemand hat eine Glockenblume hineingelegt.'],
 shore:[69,49,'Licht auf dem Wasser','light','Gegen den Wind','Ein türkisfarbenes Licht tanzt gegen den Wind. Erst auf halber Strecke bemerke ich ein zweites, langsameres. Das erste kehrt um. Den Rest des Weges legen sie gemeinsam zurück.'],
 wood:[57,63,'Etwas im Moos','pearl','Ein seltsames Haar','Ein langes weißes Haar hat sich zwischen den Steinen verfangen. Sobald ich es gegen das Licht halte, schillert es in allen Farben.'],
 isle:[17,69,'Warmer Stein','print','Drei kleine Zehen','Eine Reihe winziger dreizehiger Abdrücke endet an einem kreisrunden Fleck. Der Stein darin ist warm, obwohl er längst im Schatten liegt.'],
 cave:[59,26,'Ein leises Summen','hum','Eine Antwort','Ich summe die ersten Takte eines alten Liedes. Ein heller Ton setzt zu früh ein. Dann korrigiert er sich. So klingt kein Echo.'],
 summit:[36,64,'Ein heller Faden','thread','Geflochten','Um ein Büschel Heide ist eine weiße Strähne geflochten. Darin steckt ein türkises Kügelchen, das beim Berühren dreimal aufblitzt.']
}
for(const [id,[a,b,label,key,title,story]] of Object.entries(traces)){
 notes[key]=[title,story]
 spots[id].push([a,b,'star',label,key,2])
}

// Optional paths are never used as gates for the main expedition.
spots.isle.push([64,71,'star','Verwitterte Bodenplatte','knight',1])
spots.house.push([83,19,'star','Kleine Schatulle','box',1])
puzzles.knight=['knight','Der Sprung des Raben',4,'Beginne in der Mitte. Besuche jedes der 25 Felder genau einmal. Springe wie ein Springer beim Schach, zwei Felder in eine Richtung und eines quer dazu. Tippe auf das letzte Feld, um einen Sprung zurückzunehmen.','Die Ecken haben jeweils nur zwei Zugänge. Plane sie früh ein und lass eine Ecke als Ziel frei.','Nummeriere die Felder zeilenweise von 1 bis 25. Eine mögliche Folge beginnt mit 13, 2, 9, 20, 23, 16, 7, 4, 15, 24.','Unter der Platte liegt ein silberner Rabe. Im Schnabel hält er ein winziges Modell des Cottages. Ob ich oben im Bücherregal etwas übersehen habe?','Silberrabe']
puzzles.box=['box','Die Sprache der Tiere',4,'Die Schnitzereien auf dem Deckel zeigen Feder, Münze, Geweih und Stein. Finde alle vier im Tal. Zähle die Bänder, Monde, Bernsteinkörner und Kerben. Stell die vier Mengen in der Reihenfolge der Bilder ein.','Suche den Kauz im Hain, die Raben bei der Ruine, den Hirsch vor dem Haus und den Fuchs am See. Deine Notizen stehen im Tagebuch.','Der Kauz gibt die 5, die Raben die 2, der Hirsch die 7 und der Fuchs die 3.','In der Schatulle ruht ein winziges Glöckchen. Als ich es läute, antwortet der See mit vier Tönen. Dann höre ich ein zufriedenes Schnauben und ein hohes, fröhliches Piepsen.','Glöckchen der Freunde']
