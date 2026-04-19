import Types "../types/highscore";

module {
  public func get(score : Nat) : Types.HighScore {
    score;
  };

  public func set(current : Nat, newScore : Nat) : Nat {
    if (newScore > current) newScore else current;
  };
};
