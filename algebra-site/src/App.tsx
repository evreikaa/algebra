function computeCourseStats(progress) {
  const allSublevels = CURRICULUM.flatMap((m) => m.sublevels);
  const totalSublevels = allSublevels.length;
  let masteredCount = 0; // Только темы, дорешанные на 100%
  let totalPoints = 0;
  let totalPossiblePoints = 0;

  for (const sub of allSublevels) {
    totalPossiblePoints += sub.count;
    const st = getNormalizedSublevelStat(progress.sublevelStats?.[sub.id], sub.count);
    const isPerfect100 = st.bestCorrect >= sub.count;

    if (isPerfect100) {
      masteredCount += 1;
    }

    if (st.completed) {
      totalPoints += st.bestCorrect;
    } else if (st.inProgressAnswered > 0) {
      totalPoints += st.inProgressCorrect;
    }
  }

  const coursePct =
    totalPossiblePoints > 0 ? Math.min(100, Math.round((totalPoints / totalPossiblePoints) * 100)) : 0;

  return {
    masteredCount,
    totalSublevels,
    coursePct
  };
}