function setup() {
  createCanvas(400, 400);
  background("black");
}

function draw() {
  if(mouseIsPressed){
  stroke("pink")
  strokeWeight(10)
  
  line(pmouseX , pmouseY , mouseX, mouseY);}
  
}
