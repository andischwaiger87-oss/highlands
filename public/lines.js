const arrivalLines=[
 'Gestern Abend schaukelte mein Boot noch auf dem See.',
 'Heute früh lag es auf dem Kies.',
 'Und das leise Plätschern … kam von hier oben.',
 'Aus dem alten Runenstein.'
]
const intro='Ich bin Maeve. Seit drei Jahren wohne ich allein am Loch Aster. Morgens schreibe ich am Fenster der Bibliothek. Abends lese ich, bis die Kerzen heruntergebrannt sind. Gestern Abend zog ein Licht über dem See seine Kreise. Kurz bevor ich einschlief, kam ein zweites dazu. Über Nacht ist der See um eine Handbreit gesunken. Mein Boot saß heute früh auf dem Kies fest. Auf dem Heimweg hörte ich Wasser plätschern. Am alten Runenstein blieb ich stehen und legte mein Ohr an die Spirale. Zwischen den Wellen waren zwei Töne zu hören. Kurz. Lang.'
// Fixed German script only. No user-authored text is part of this book.
const blueCup='Heute Morgen habe ich beim Teekochen zwei Tassen aus dem Schrank genommen. Aus alter Gewohnheit, dachte ich. Aber ich wohne seit drei Jahren allein hier. Und die kleine blaue Tasse … die hab ich heute zum ersten Mal gesehen.'
const fireThought='Die Scheite knacken. Ich ziehe die Stiefel aus und stelle eine Kanne Tee ans Feuer.'
const frameThought='Das Bild über dem Kamin hängt wieder schief. Ich lasse es so.'
const gateThought='In der Scheibe spiegelt sich ein Zifferblatt. Fünf vor vier. Hier bin ich sonst immer aufgewacht. Als ich das Blatt aus der Tasche ziehe, fällt ein Tropfen auf die letzte Zeile.'
const homeThoughts={
 blue:'Ich weiß auf einmal ganz genau, was morgen früh passiert. Ich werde im Halbschlaf nach der blauen Tasse greifen. Ich weiß sogar schon, wo sie steht. Ganz hinten, hinter dem Zucker.',
 tea:'In der Küche steht noch die Kanne von neulich. Den Kreidestaub bekomme ich nie ganz vom Henkel. Beim Einschenken bleibt mir jedes Mal ein kleines Stück von diesem Hafen am Daumen.',
 chair:'Der Schaukelstuhl knarrt genau einmal, kurz bevor er zur Ruhe kommt. In den ersten Nächten bin ich davon aufgewacht. Gestern habe ich im Dunkeln auf das Knarren gewartet.',
 book:'Wenn ich das Buch morgen aufschlage, wird mir wieder die gepresste Heide in den Schoß fallen. Ich nehme mir jedes Mal vor, sie einzukleben.',
 lamp:'Die Lampe lasse ich abends an, bis ich vom See zurück bin. Einmal bin ich den ganzen Weg rückwärts gegangen, um herauszufinden, ab welcher Biegung man sie sieht.',
 ordinary:'Morgen früh um acht fällt ein Streifen Sonne quer über den Küchenboden. Genau so breit wie meine beiden Füße. Im Winter muss ich mich dafür auf die Zehenspitzen stellen.'
}
function endingText(branch,last,knewPip,sharedTea){
 const e=endings[branch],away=branch==='beyond'
 if(!last)return e.words+(away?(knewPip?'Ich höre wieder Pips Stimme. „Daheim.“':'Von der Kuppel weht eine Stimme übers Wasser. „Daheim.“'):'')
 return e.last+(sharedTea?(away?'\n\nGenau hier hatte ich die Kreide angesetzt. Auf der Karte aus Schiefer.':'\n\nDraußen auf der Mauer steht die kleine Tasse. Sie ist noch warm.'):'')
}
function storyLines(){
 const script={cup:blueCup,fire:fireThought,frameThought,intro,arrival:arrivalLines.join(' '),gate:gateThought}
 for(const [id,line] of Object.entries(asides))script['aside_'+id]=line
 for(const [id,line] of Object.entries(homeThoughts))script['home_'+id]=line
 for(const [id,note] of Object.entries(notes))script[id]=note[1]
 for(const [id,puzzle] of Object.entries(puzzles))script[id]=puzzle[6]
 for(const [branch,e] of Object.entries(endings)){
  script['consider_'+branch]=e.resolve
  script['ending_'+branch]=endingText(branch,false,false,false)
  script['last_'+branch]=endingText(branch,true,false,false)
  script['last_'+branch+'_tea']=endingText(branch,true,false,true)
 }
 script.ending_beyond_pip=endingText('beyond',false,true,false)
 return script
}

// Additional narration is always opt-in. Hints are only offered after reveal.
const lockedWords={bridge:'Im Tor fehlt ein sonnenförmiger Splitter.',boat:'Um die Leine liegt ein Schloss. Auf dem Schlüsselbart ist ein Kreis aus Steinen abgebildet.',falls:'Das Wasser ist zu stark. Eine Spirale im Fels könnte den Weg freigeben.',dial:'In der Fassung fehlt eine Linse.',arch:'Die Buchstaben bleiben im Schatten.',door:'Die Tür braucht den Nacht- und den Wassersplitter.',heart:'Über dem Kristall fehlen Sterne.'}
const lostWords='Im Kristall spiegelt sich meine Bibliothek. Ein Luftzug blättert durch ein Buch. Ich kenne den Einband.'
function interactionLines(){
 const script={lostPage:lostWords}
 for(const [place,entry] of Object.entries(moments))script['moment_'+place]=entry[3]
 for(const [id,line] of Object.entries(lockedWords))script['locked_'+id]=line
 for(const [id,p] of Object.entries(puzzles)){
  script['task_'+id]=p[3]
  script['hint_'+id]=p[4]
  script['extra_'+id]=p[5]
 }
 // Read the formulas and the diagram as words.
 script.hint_desk='Nenne die letzte Ziffer x. Die Summe ist zweimal x, plus Klammer auf, zweimal x minus zwei, Klammer zu, plus x.'
 script.hint_sky='Eine einzelne Fünf füllt eine ganze Linie. Auch eins, eins, eins hat nur eine mögliche Anordnung.'
 return script
}
function voiceLines(){return {...storyLines(),...interactionLines()}}

// Maeve's unprompted observations. Never include a player's writing here.
const asides={
 rain:'Ach, dieser Duft … nasse Erde und ein bisschen Honig.',
 night:'Von hier draußen sieht mein Fenster so klein aus.',
 home:'Da bist du ja. Ich hab den ganzen Weg an meinen Sessel gedacht.',
 lake:'Hier könnte ich ein ganzes Buch schreiben. Vielleicht fang ich mit dem Geräusch der Steine an.',
 deer:'Da bist du ja wieder. Ich geh schon ganz leise.',
 sky:'Ob da oben gerade jemand zurückschaut?',
 puzzle:'Ach … jetzt seh ich’s auch.',
 tea:'Heiß. Viel zu heiß. Wie jedes Mal.',
 book:'Nur noch eine Seite. Na gut, zwei.',
 wood:'Hier im Wald klingt sogar mein eigener Schritt anders.',
 cave:'Wenn ich den Ton halte … hör ich noch einen.',
 island:'So sieht mein Zuhause also von der anderen Seite aus.'
}
