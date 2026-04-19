import HighScoreLib "../lib/highscore";

mixin (highScore : { var value : Nat }) {
  public query func getHighScore() : async Nat {
    HighScoreLib.get(highScore.value);
  };

  public func setHighScore(score : Nat) : async () {
    highScore.value := HighScoreLib.set(highScore.value, score);
  };
};
