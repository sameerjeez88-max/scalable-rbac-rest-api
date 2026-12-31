// AI Code Review Assistant — core logic
function prRisk(lines) {
  if(lines>800) return 'high'; if(lines>300) return 'medium'; return 'low';
}
module.exports = { prRisk };
