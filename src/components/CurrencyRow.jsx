import { formatCurrency } from "../utils/currency";

function CurrencyRow({
  denomination,
  quantity,
  symbol,
  currency,
  onChange,
  onIncrease,
  onDecrease,
}) {
  const amount = denomination * quantity;

  return (
    <div className="currency-row">

      {/* Currency */}

      <div className="currency-name">

        <div className="currency-icon">
          {symbol}
        </div>

        <div className="currency-info">
          <strong>
            {symbol}{denomination}
          </strong>

          <small>
            Currency Note
          </small>
        </div>

      </div>


      {/* Quantity */}

      <div className="quantity-control">

        <button
          type="button"
          onClick={() => onDecrease(denomination)}
          disabled={quantity === 0}
        >
          −
        </button>

        <input
          type="number"
          min="0"
          value={quantity === 0 ? "" : quantity}
          placeholder="0"
          onChange={(e) =>
            onChange(
              denomination,
              e.target.value
            )
          }
        />

        <button
          type="button"
          onClick={() => onIncrease(denomination)}
        >
          +
        </button>

      </div>


      {/* Amount */}

      <div className="currency-amount">
        {formatCurrency(amount, currency)}
      </div>

    </div>
  );
}

export default CurrencyRow;