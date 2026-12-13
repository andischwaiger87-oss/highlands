const intro='Ich bin Maeve. Seit drei Jahren wohne ich allein am Loch Aster. Morgens schreibe ich am Fenster der Bibliothek. Abends lese ich, bis die Kerzen heruntergebrannt sind. Gestern Abend reichte das Wasser bis an die alte Steinmauer. Über dem See zog ein Licht seine Kreise. Kurz bevor ich einschlief, kam ein zweites dazu. Heute Morgen war das Ufer zwanzig Schritte weiter weg. Auf dem trockenen Grund stand ein Stein, den ich noch nie gesehen habe.'
// Fixed German script only. No user-authored text is part of this book.
const blueCup='Heute Morgen habe ich beim Teekochen zwei Tassen aus dem Schrank genommen. Aus alter Gewohnheit, dachte ich. Aber ich wohne seit drei Jahren allein hier. Und die kleine blaue Tasse … die hab ich heute zum ersten Mal gesehen.'
const fireThought='Die Scheite knacken. Ich ziehe die Stiefel aus und stelle eine Kanne Tee ans Feuer.'
const frameThought='Das Bild über dem Kamin hängt wieder schief. Ich lasse es so.'
const gateThought='In der Scheibe spiegelt sich ein Zifferblatt. Fünf vor vier. Hier bin ich sonst immer aufgewacht. Als ich das Blatt aus der Tasche ziehe, fällt ein Tropfen auf die letzte Zeile.'
function endingText(branch,last,knewPip,sharedTea){
 const e=endings[branch],away=branch==='beyond'
 if(!last)return e.words+(away?(knewPip?'Ich höre wieder Pips Stimme. „Daheim.“':'Von der Kuppel weht eine Stimme übers Wasser. „Daheim.“'):'')
 return e.last+(sharedTea?(away?'\n\nGenau hier hatte ich die Kreide angesetzt. Auf der Karte aus Schiefer.':'\n\nDraußen auf der Mauer steht die kleine Tasse. Sie ist noch warm.'):'')
}
function voiceLines(){
 const script={cup:blueCup,fire:fireThought,frameThought,intro,gate:gateThought}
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
