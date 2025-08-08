function getStudentSummary(student) {
  const avgScore = +(student.scores.reduce((sum, subject) => sum + subject.score, 0) / student.scores.length).toFixed(2);
  let rank = "";
  if (avgScore >= 8.5) rank = "Học sinh giỏi";
  else if (avgScore >= 7) rank = "Học sinh khá";
  else if (avgScore >= 5) rank = "Học sinh trung bình";
  else rank = "Học sinh yếu";

  const sortedScores = [...student.scores].sort((a, b) => b.score - a.score);
  const bestSubject = sortedScores[0].subject;
  const worstSubject = sortedScores[sortedScores.length - 1].subject;

  return {
    name: student.name,
    avgScore,
    rank,
    bestSubject,
    worstSubject
  };
}
const student = {
  name: "Nguyễn Văn A",
  scores: [
    { subject: "Toán", score: 9 },
    { subject: "Văn", score: 8 },
    { subject: "Anh", score: 7 },
    { subject: "Lý", score: 6 }
  ]
};

console.log(getStudentSummary(student));

