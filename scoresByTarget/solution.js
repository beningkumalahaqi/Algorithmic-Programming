function scoresByTarget(scores, target) {
  let scoresAll = [[], []];
  for (let i = 0; i < scores.length; i++) {
    if (scores[i] >= target) {
      scoresAll[0].push(scores[i]);
    } else {
      scoresAll[1].push(scores[i]);
    }
  }
  return scoresAll;
}
