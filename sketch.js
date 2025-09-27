
let x,y,d;
let width = 500;
let height = 500;


function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(500,500);
  x = (width/3);
  y = (height/2);
  d = 100;
}

function draw() {
background(205,182,242);
rectMode(CENTER);

stroke(93,106,207);
strokeWeight(3);
fill(179,169,235);
circle(x,y,d*2);

stroke(152,124,196);
strokeWeight(5);
fill(215,202,222);
triangle(x/2,y,x,y/2,x+(x/2),y+(y/2));

stroke('navy');
strokeWeight(3);
fill(195,230,214);
circle(x,y,d/2);


x += 0.1;
y -= 0.3;
}
