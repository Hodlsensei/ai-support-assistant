function ResponseCard({ data }) {
  if (data.error) {
    return <div className="response-card error">{data.error}</div>;
  }

  const { reply, customer } = data;

  const getStatus = () => {
    if (reply.includes("[APPROVED]")) return { label: "APPROVED", cls: "approved" };
    if (reply.includes("[DENIED]")) return { label: "DENIED", cls: "denied" };
    if (reply.includes("[ESCALATED]")) return { label: "ESCALATED", cls: "escalated" };
    return { label: "RESPONSE", cls: "neutral" };
  };

  const status = getStatus();
  const cleanReply = reply.replace(/\[APPROVED\]|\[DENIED\]|\[ESCALATED\]/g, "").trim();

  return (
    <div className="response-card">
      <div className={`status-badge ${status.cls}`}>{status.label}</div>

      {customer && (
        <div className="customer-info">
          <strong>Customer:</strong> {customer.name} &nbsp;|&nbsp;
          <strong>Order:</strong> {customer.item} &nbsp;|&nbsp;
          <strong>Amount:</strong> ${customer.amount}
        </div>
      )}

      <div className="reply-text">{cleanReply}</div>
    </div>
  );
}

export default ResponseCard;