function analyzeCode(code) {

  let result = {
    issues: [],
    warnings: [],
    suggestions: []
  };


  // Check var usage
  if (code.includes("var ")) {
    result.warnings.push(
      "Avoid using var, use let or const."
    );
  }


  // Check comments
  if (!code.includes("//")) {
    result.suggestions.push(
      "Add comments to improve readability."
    );
  }


  // Check console logs
  if (!code.includes("console.log")) {
    result.suggestions.push(
      "Add proper debugging logs if required."
    );
  }


  // Code length check
  if (code.length < 100) {
    result.warnings.push(
      "Code is too short, add more structure."
    );
  }


  return result;

}


module.exports = analyzeCode;