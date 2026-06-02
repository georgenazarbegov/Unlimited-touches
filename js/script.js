function showtext(){
    console.log("mushaobs");

    let xili=[
  
  "Rugby is a team sport played with an oval-shaped ball.",
  "The game is played between two teams.",
  "The main goal is to score more points than the opponent.",
  "Players can run with the ball or kick it.",
  "A try is worth the most points in rugby.",
  "Rugby is a physical sport that includes tackling.",
  "Teamwork is very important in rugby.",
  "There are two main types of rugby: Rugby Union and Rugby League.",
  "Rugby is popular in countries like New Zealand and South Africa.",
  "The Rugby World Cup is the biggest international rugby tournament."
];
 

    let ragacricxvi =Math.floor(Math.random()*xili.length)
    console.log(ragacricxvi);   


    document.getElementById("text").innerHTML=xili[ragacricxvi];

    }
