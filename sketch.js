class Animal {
  constructor(br = "human", n = "blob", lang = "gibberish") {
    //personal properties
    this.breed = br;
    this.name = n;
    this.language = lang;
  }
//personal function 
  talk() {
    print(this.language);
  }
}
function setup() {
  //create penguin
  let penguin= new Animal(br="penguin",n="donut",lang="squeak")

  penguin.talk()
}
