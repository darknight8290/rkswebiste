import "./PlaceholderPage.css";

function PlaceholderPage({ title, number }) {
  return (
    <main className="placeholder-page">
      <span>{number} / RKS ROYAL KINGS SECURITY</span>
      <h1>{title}</h1>
      <p>This page will be designed next.</p>
    </main>
  );
}

export default PlaceholderPage;
