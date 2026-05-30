const PDFDocument = require("pdfkit");

const generateReport = (req, res) => {
  const {
    symptoms,
    disease,
    confidence,
    recommendation,
  } = req.body;

  const doc = new PDFDocument();

  res.setHeader(
    "Content-Type",
    "application/pdf"
  );

  res.setHeader(
    "Content-Disposition",
    "attachment; filename=MedicalReport.pdf"
  );

  doc.pipe(res);

  doc.fontSize(22)
    .text("Disease Diagnostic Report", {
      align: "center",
    });

  doc.moveDown();

  doc.fontSize(14);

  doc.text(`Symptoms: ${symptoms}`);
  doc.text(`Disease: ${disease}`);
  doc.text(`Confidence: ${confidence}%`);
  doc.text(`Recommendation: ${recommendation}`);

  doc.moveDown();

  doc.text(
    `Generated On: ${new Date().toLocaleString()}`
  );

  doc.end();
};

module.exports = {
  generateReport,
};