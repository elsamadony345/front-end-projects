//indicates at wich leve the player is 
var level = 0 ;
//incicating if the game has started
var started = false;
//the pattern that the user chose to click the buttons in 
var userClickedPattern = [];
//array of the  4 buttons presoet in the game
var buttonColours = ["red", "blue", "green", "yellow"]
//array that has the game pattern 
var gamePattern = [];
//function that determines the next button that needs to be clikced
function nextSequence() {
    //creating a random number 
    var randomNumber = Math.floor(Math.random() * 4);
    var randomChosenColour = buttonColours[randomNumber];
    // addin the random chosen colour in the game patter array 
    gamePattern.push(randomChosenColour);
    //animate the random chosen button 
    $("#" + randomChosenColour).animate({
        opacity : "0"
    }, 100)
    $("#" + randomChosenColour).animate({
        opacity : "1"
    }, 100)
    //playing the sound of the random chosen button when clicked
    playSound(randomChosenColour);
    //increasing the level of the level by 1 everytime nextsequence() is clicked 
    level++ ; 
    //updating the level that the player has reached 
    $("#level-title").text("level " + level)
};

//whenever any button gets clicked this function works to specify wich button to play it's sud and animte
$(".btn").click(function(){
    userChosenColour= this.id;
    //storing the clicked pattern of the user
    userClickedPattern.push(userChosenColour);
    playSound(userChosenColour);
    animatePress(userChosenColour);
    //checing if the cilcked button is in the saquence 
   checkAnswer(userClickedPattern.length-1);
       
})
//checking if the the user input is right 
function checkAnswer(currentLevel){
    //checking if the user has clicked the right button
    if(userClickedPattern[currentLevel] === gamePattern[currentLevel]){
        //checking if the user finished the full sequence or not 
        if (userClickedPattern.length === gamePattern.length){
            //since the user chose the right colour so the game continues and selects the new colour after one second
            setTimeout(function(){
                nextSequence();
            }, 1000);  
            // reseting the userclicked pattern      
            userClickedPattern.length = 0 ;
        }else{
           
        }
        //if the user chose the wrong sequence 
}else{
    //playing a sound indicating a wrong input
    playSound("wrong");
   $("body").addClass("game-over");
   setTimeout(function(){
    $("body").removeClass("game-over");
   }, 200);
   //updating the heading to inform the player that he has lost
   $("#level-title").text("Game Over, Press Any Key to Restart")
   startOver()
}
}
//if the user wants to restart this function should run 
function startOver(){
    started = false;
    level = 0 ;
    userClickedPattern.length = 0 ;
}
//when any button is clicked it's corresponding sound should be invoked
function playSound(name){
    var audio = new Audio("sounds/" + name + ".mp3");
    audio.play();
}

//when a button is clicked it get animated 
function animatePress(currentColour){
    $("#"+currentColour).addClass("pressed");
    setTimeout(function(){
        $("#"+currentColour).removeClass("pressed")
    }, 100)
}

//when the any keybaord key is pressed , the game starts
$(document).keypress(function(){
    if(!started) {
        nextSequence()
        started = true; 
        $("#level-title").text("level " + level)
              
    }else {

    };
})

// when the desired button is clicked the nextsequence function should be triggered again 
// if the clikced button is not in the patteren so the game will display game over 
