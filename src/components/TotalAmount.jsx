import { formatCurrency } from "../utils/currency";

function TotalAmount({
  totalAmount,
  totalNotes,
  currency,
  onSave,
}) {
  return (
    <button
      type="button"
      className="total-row"
      onClick={onSave}
    >
      <div className="total-title">
        <span>
          TOTAL AMOUNT
        </span>

        <small>
          Click to save history
        </small>
      </div>

      <div className="total-money">
        {formatCurrency(
          totalAmount,
          currency
        )}
      </div>

      <div className="total-notes">
        <strong>
          {totalNotes}
        </strong>

        <small>
          Notes
        </small>
      </div>
    </button>
  );
}

export default TotalAmount;