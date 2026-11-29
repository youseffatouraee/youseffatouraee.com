function TreeAnimations(treeOneId, treeTwoId, step, maxStep, from = 0, to = 1) {
  const distanceOne = 20;
  const distanceTwo = -20;
  const progress = from + (step / maxStep) * (to - from);
  document.querySelector(treeOneId).style.transform = `translateX(${
    progress * distanceOne
  }px)`;
  document.querySelector(treeTwoId).style.transform = `translateX(${
    progress * distanceTwo
  }px)`;
}
export default TreeAnimations;
