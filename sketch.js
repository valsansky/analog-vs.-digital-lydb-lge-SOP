let margin = 80;

function setup() {
    createCanvas(800, 400);
    background(240);
    textAlign(CENTER, CENTER);
}

let frequency=1, sampleRate=8;

function draw() {
    background(240);
    stroke("black");
    createGrid();
    
    //tegn analogt input signal
    strokeWeight(2); stroke("blue");
    for(let i = 0; i < width-margin*2; i++) {
        let x = margin+i;
        let y = sin(TWO_PI*frequency/(width-margin*2)*i);
        point(x, height/2+y*(height/2-margin));
    }

    //tegn digitalt output signal
    strokeWeight(1); stroke("red"); 
    let gammelY;
    let phase=0.1;
    for(let i = 0; i < sampleRate; i++) {  
        let y = sin(TWO_PI*frequency/(width-margin*2)*((i)*((width-margin*2)/sampleRate)));
        let x = phase+margin+(i)*((width-margin*2)/sampleRate);
 
        //linje x
        line(x,height/2+y*(height/2-margin), margin+(i+1)*((width-margin*2)/sampleRate),height/2+y*(height/2-margin))
        //linje y
        if(i!==0) {
        line(x,height/2+y*(height/2-margin),x,height/2+gammelY*(height/2-margin))
        }
        gammelY =y;
        
    }

    //info
    strokeWeight(1); stroke(0); fill(255);
    rect(width-margin-100, 20, 100, 20) //analog input
    rect(width-margin-100, 50, 100, 20) //digital output

    fill(0);
    strokeWeight(3); 
    stroke("blue");
    line(width-margin-90, 30, width-margin-80, 30); // analog input
    stroke("red");
    line(width-margin-90, 60, width-margin-80, 60); //digital output

    textSize(8); strokeWeight(0.1); stroke(0);
    text("analogt input signal", width-margin-40, 30) //analog input
    text("digitalt output signal", width-margin-40, 60) //digital output

    //akse titler
    strokeWeight(0);textSize(12);
    text("tid (sekunder)", width/2, height-margin+20); //x-akse

    translate(50, height/2);
    rotate(-HALF_PI);
    text("amplitude", 0, -10); //y-akse
}   

let inddelingX = 10, inddelingY = 4;
function createGrid() {
	for(let x = 0; x < inddelingX+1; x++) {
		strokeWeight(0.5); line(margin+x*((width-margin*2)/inddelingX), margin+1, margin+x*((width-margin*2)/inddelingX), height-margin-1);
        strokeWeight(0); text(x/10,margin+x*((width-margin*2)/inddelingX),height/2+12);}
	for(let y = 0; y < inddelingY+1; y++) {
		strokeWeight(0.5); line(margin+1, margin+y*((height-margin*2)/inddelingY), width-margin-1, margin+y*((height-margin*2)/inddelingY));
        strokeWeight(0); text((-0.5*y+1),margin-22,margin+y*((height-margin*2)/inddelingY)+5);} 
}