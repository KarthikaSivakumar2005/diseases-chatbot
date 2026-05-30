function History() {

  const history =
    JSON.parse(
      localStorage.getItem(
        "chatHistory"
      ) || "[]"
    );

  return (
    <div className="container mt-4">

      <h2>
        📜 Chat History
      </h2>

      {history.map(
        (item, index) => (
          <div
            key={index}
            className="card p-3 mb-3"
          >
            <h5>
              {item.disease}
            </h5>

            <p>
              Symptoms:
              {" "}
              {item.symptoms}
            </p>

            <p>
              Confidence:
              {" "}
              {item.confidence}%
            </p>

            <p>
              {item.date}
            </p>
          </div>
        )
      )}

    </div>
  );
}

export default History;