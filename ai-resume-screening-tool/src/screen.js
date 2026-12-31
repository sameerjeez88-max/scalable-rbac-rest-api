function shortlist(candidates,min){return candidates.filter(c=>c.score>=min).sort((a,b)=>b.score-a.score);} module.exports={shortlist};
