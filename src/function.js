function whatsapp(){
    var surname = document.getElementById("surname").value;
    var firstname =  document.getElementById("firstname").value;
   var racename = document.getElementById("racename").value;
    var  dob = document.getElementById("dob").value;
    var  registration =  document.getElementById("registration-date").value;
    var  message = document.getElementById(" message").value;
    var  phonenumber = document.getElementById(" phone-number").value;
    var  email = document.getElementById("email").value;
    var  nationality = document.getElementById("nationality").value;
    var  photo = document.getElementById("photo").value;


    var url = "http://wa.me/7036647594?text="
    +"Surname :*"+surname+"%0a"
    +"First name :*"+firstname+"%0a"
    +"Race Name :*"+racename+"%0a"
    +"Date of Birth :*"+dob+"%0a"
    +"Registration Date :*"+registration+"%0a"
    +"Message :*"+message+"%0a"
    +"Phone Number :*"+phonenumber+"%0a"
    +"Email :*"+email+"%0a"
    +"Nationality :*"+nationality+"%0a"
    +"Photo :*"+photo;

    window.open(url, "_blank").focus();
};
function rating(){
    var comment = document.getElementById("rating").value;

    var url = "https://wa.me/7036647594?text="
    +"Rating : "+comment;

    window.open(url, "_blank").focus();
};

function tire(){
    var x = document.getElementById("tireDetail");
    if (x.style.display === "none"){
        x.style.display = "block";
    }
    else {
        x.style.display = "none";
    }
}

function driver(){
    var x = document.getElementById("driverDetail");
    if (x.style.display === "none"){
        x.style.display = "block";
    }
    else {
        x.style.display = "none";
    }
}
function engine(){
    var x = document.getElementById("engineDetail");
    if (x.style.display === "none"){
        x.style.display = "block";
    }
    else {
        x.style.display = "none";
    }
}

function front(){
    var x = document.getElementById("frontDetail");
    if (x.style.display === "none"){
        x.style.display = "block";
    }
    else {
        x.style.display = "none";
    }
}

function wing(){
    var x = document.getElementById("wingDetail");
    if (x.style.display === "none"){
        x.style.display = "block";
    }
    else {
        x.style.display = "none";
    }
}
// alert("Welcome to to formula 1 website developed by Cyberhowl");


const playButton = document.getElementById("play-button");
const music = document.getElementById("music");

playButton.addEventListener("click", () => {
    if (music.paused){   
        music.play()                                          
      playButton.textContent = "Pause Music";
 }
 else{
    music.pause();
    playButton.textContent = "Play Music";
 }
});                                             
   


const playButto = document.getElementById("play-butto");
const musicc = document.getElementById("musicc");

playButto.addEventListener("click", () => {
    if (musicc.paused){   
        musicc.play()                                          
      playButto.textContent = "Pause Music";
 }
 else{
    musicc.pause();
    playButto.textContent = "Play Music";
 }
});                                             
           

const playButt = document.getElementById("play-butt");
const musi = document.getElementById("musi");

playButt.addEventListener("click", () => {
    if (musi.paused){   
        musi.play()                                          
      playButt.textContent = "Pause Music";
 }
 else{
    musi.pause();
    playButt.textContent = "Play Music";
 }
}); 

const playBut = document.getElementById("play-but");
const mus = document.getElementById("mus");

playBut.addEventListener("click", () => {
    if (mus.paused){   
        mus.play()                                          
      playBut.textContent = "Pause Music";
 }
 else{
    mus.pause();
    playBut.textContent = "Play Music";
 }
}); 

// timmer
// Set the date we're counting down to
var countDownDate = new Date("Nov 7, 2025 14:30:10").getTime();

// Update the count down every 1 second
var x = setInterval(function() {
  // Get today's date and time
  var now = new Date().getTime();
    
  // Find the distance between now and the count down date
  var distance = countDownDate - now;
    
  // Time calculations for days, hours, minutes and seconds
  var days = Math.floor(distance / (1000 * 60 * 60 * 24));
  var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  var seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
  // Output the result in an element with id="demo"
  document.getElementById("demo").innerHTML = days + "d " + hours + "h "
  + minutes + "m " + seconds + "s ";
    
  // If the count down is over, write some text 
  if (distance < 0) {
    clearInterval(x);
    document.getElementById("demo").innerHTML = "EXPIRED";
  }
}, 1000);
             



          