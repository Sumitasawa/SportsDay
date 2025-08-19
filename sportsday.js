let scores = {
  red: 0,
  black: 0,
  blue: 0,
  white: 0,
  green: 0
};

function OpeningCeremony(callback) {
  console.log("Opening Ceremony started");
  console.log("Initial Scores:", scores);

  setTimeout(() => {
    console.log("Game Begins!");
    callback(LongJump);
  }, 1000);
}

function Race100M(callback) {
  console.log("100M Race started");

  setTimeout(() => {
    let times = {
      red: Math.floor(Math.random() * 6) + 10,
      black: Math.floor(Math.random() * 6) + 10,
      blue: Math.floor(Math.random() * 6) + 10,
      white: Math.floor(Math.random() * 6) + 10,
      green: Math.floor(Math.random() * 6) + 10,
    };

    console.log("100M Race Times:", times);

    let sorted = Object.keys(times).sort((a, b) => times[a] - times[b]);

    scores[sorted[0]] += 50;
    scores[sorted[1]] += 25;

    console.log("Updated Scores after Race100M:", scores, "\n");
    callback(HighJump);
  }, 2000);
}

function LongJump(callback) {
  console.log("LongJump Event Started");

  setTimeout(() => {
    let colors = Object.keys(scores);
    let winner = colors[Math.floor(Math.random() * colors.length)];
    scores[winner] += 150;

    console.log(`${winner.toUpperCase()} won the Long Jump and got 150 points!`);
    console.log("Updated Scores after LongJump:", scores, "\n");

    callback(AwardCeremony);
  }, 2000);
}

function HighJump(callback) {
  console.log("HighJump Started");

  setTimeout(() => {
    let userInput = prompt("Which color secured the highest Jump? (red/black/blue/white/green)");

    if (!userInput || !scores.hasOwnProperty(userInput)) {
      console.log("Event was cancelled due to invalid input.");
    } else {
      scores[userInput] += 100;
      console.log(`${userInput.toUpperCase()} got 100 points in High Jump!`);
    }

    console.log("Updated Scores after HighJump:", scores, "\n");
    callback(AwardCeremony);
  }, 2000);
}

function AwardCeremony() {
  console.log("Award Ceremony has started!");

  let sorted = Object.keys(scores).sort((a, b) => scores[b] - scores[a]);

  console.log("Final Scores:", scores);
  console.log(`1st Place: ${sorted[0]} with ${scores[sorted[0]]} points`);
  console.log(`2nd Place: ${sorted[1]} with ${scores[sorted[1]]} points`);
  console.log(`3rd Place: ${sorted[2]} with ${scores[sorted[2]]} points`);
  console.log(`4th Place: ${sorted[3]} with ${scores[sorted[3]]} points`);
}

OpeningCeremony(Race100M);
