function SourceCard({ source }) {

  return (
    <div className="source-card">

    <strong>
      {source.source}
    </strong>

    <p>
      {source.preview}
    </p>

  </div>
  );
}

export default SourceCard;