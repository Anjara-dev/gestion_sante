const fs = require('fs');
const path = require('path');

const outputPath = path.join(__dirname, '..', 'apps', 'analysis-engine', 'data', 'generated_patients.json');

const patients = Array.from({ length: 10 }, (_, index) => ({
  patient: {
    id: `patient-${String(index + 1).padStart(3, '0')}`,
    name: [{ given: [`Patient${index + 1}`], family: `Test${index + 1}` }],
  },
}));

fs.writeFileSync(outputPath, JSON.stringify(patients, null, 2), 'utf-8');
console.log(`Generated ${patients.length} synthetic patients into ${outputPath}`);
