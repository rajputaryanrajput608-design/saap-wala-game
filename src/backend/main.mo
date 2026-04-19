import HighScoreMixin "mixins/highscore-api";

actor {
  let highScore = { var value : Nat = 0 };
  include HighScoreMixin(highScore);
};
