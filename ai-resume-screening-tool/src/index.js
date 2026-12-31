// AI Resume Screening Tool — core logic
function matchScore(skills,required) {
  const hit=required.filter(s=>skills.includes(s)).length; return Math.round(hit/required.length*100);
}
module.exports = { matchScore };
