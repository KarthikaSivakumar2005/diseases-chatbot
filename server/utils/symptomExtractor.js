const knownSymptoms = [
  "fever",
  "cough",
  "headache",
  "body pain",
  "sneezing",
  "runny nose",
  "nausea",
  "light sensitivity",
  "vomiting",
  "stomach pain",
  "weakness"
];
function extractSymptoms(text) {
  text = text.toLowerCase();

  return knownSymptoms.filter(symptom =>
    text.includes(symptom)
  );
}

module.exports = extractSymptoms;