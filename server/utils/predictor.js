function predictDisease(userSymptoms, diseases) {
  const results = [];

  diseases.forEach((disease) => {
    const matched = disease.symptoms.filter(symptom =>
      userSymptoms.includes(symptom)
    );

    const score =
      (matched.length / disease.symptoms.length) * 100;

    results.push({
      disease: disease.name,
      score: score.toFixed(2),
      recommendation: disease.recommendation
    });
  });

  return results.sort((a, b) => b.score - a.score);
}

module.exports = predictDisease;