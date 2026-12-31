// AI PDF Summarizer — core logic
function summaryWords(words) {
  return Math.max(80,Math.round(words*0.08));
}
module.exports = { summaryWords };
