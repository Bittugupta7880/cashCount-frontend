import { useState } from "react";

import Navbar from "../components/Navbar";
import CurrencyRow from "../components/CurrencyRow";
import TotalAmount from "../components/TotalAmount";

import {
  CURRENCIES,
  createInitialNotes,
  calculateTotal,
  calculateTotalNotes,
} from "../utils/currency";

import {
  saveHistory as saveHistoryAPI,
} from "../services/api";


function Counter() {

  // ========================================
  // SELECTED CURRENCY
  // ========================================

  const [selectedCurrency, setSelectedCurrency] =
    useState("INR");


  // Get selected currency

  const currency =
    CURRENCIES[selectedCurrency];


  // ========================================
  // NOTES STATE
  // ========================================

  const [notes, setNotes] = useState(
    createInitialNotes(
      currency.denominations
    )
  );


  // ========================================
  // CHANGE CURRENCY
  // ========================================

  const changeCurrency = (currencyCode) => {

    setSelectedCurrency(currencyCode);

    const newCurrency =
      CURRENCIES[currencyCode];

    // Reset notes
    setNotes(
      createInitialNotes(
        newCurrency.denominations
      )
    );
  };


  // ========================================
  // CHANGE QUANTITY
  // ========================================

  const changeQuantity = (
    denomination,
    value
  ) => {

    const quantity = Math.max(
      0,
      Number(value) || 0
    );

    setNotes((previous) => ({
      ...previous,
      [denomination]: quantity,
    }));
  };


  // ========================================
  // INCREASE QUANTITY
  // ========================================

  const increaseQuantity = (
    denomination
  ) => {

    setNotes((previous) => ({
      ...previous,

      [denomination]:
        (previous[denomination] || 0) + 1,
    }));
  };


  // ========================================
  // DECREASE QUANTITY
  // ========================================

  const decreaseQuantity = (
    denomination
  ) => {

    setNotes((previous) => ({
      ...previous,

      [denomination]: Math.max(
        0,
        (previous[denomination] || 0) - 1
      ),
    }));
  };


  // ========================================
  // CALCULATE TOTAL
  // ========================================

  const totalAmount = calculateTotal(
    notes,
    currency.denominations
  );


  const totalNotes = calculateTotalNotes(
    notes,
    currency.denominations
  );


  // ========================================
  // RESET
  // ========================================

  const reset = () => {

    setNotes(
      createInitialNotes(
        currency.denominations
      )
    );
  };


  // ========================================
  // SAVE HISTORY
  // ========================================

  const saveHistory = async () => {

    // Don't save empty calculation

    if (totalAmount === 0) {

      alert(
        "Please enter some notes first."
      );

      return;
    }


    try {

      // Data sent to backend

      const historyData = {

        currency: {

          code: currency.code,

          name: currency.name,

          symbol: currency.symbol,

        },

        notes: {
          ...notes,
        },

        totalAmount:
          totalAmount,

        totalNotes:
          totalNotes,

      };


      // Save to MongoDB

      await saveHistoryAPI(
        historyData
      );


      alert(
        "History saved successfully!"
      );


    } catch (error) {

      console.error(
        "Save history error:",
        error
      );


      alert(
        error.message ||
        "Unable to save history"
      );

    }
  };


  // ========================================
  // HISTORY BUTTON
  // ========================================

  const openHistory = () => {

    console.log(
      "History clicked"
    );

  };


  // ========================================
  // UI
  // ========================================

  return (

    <div className="counter-page">

      <Navbar />


      <main className="counter-main">


        {/* =================================
            HEADER
        ================================= */}

        <div className="counter-heading">

          <div>

            <span>
              MONEY COUNTER
            </span>

            <h2>
              Count Your Cash
            </h2>

            <p>
              Enter the number of notes.
              Total is calculated automatically.
            </p>

          </div>


          {/* =================================
              CURRENCY SELECTOR
          ================================= */}

          <div className="currency-selector">

            <label>
              Select Currency
            </label>


            <select
              value={selectedCurrency}
              onChange={(e) =>
                changeCurrency(
                  e.target.value
                )
              }
            >

              {Object.values(
                CURRENCIES
              ).map((item) => (

                <option
                  key={item.code}
                  value={item.code}
                >

                  {item.flag}{" "}
                  {item.code} -{" "}
                  {item.name}

                </option>

              ))}

            </select>

          </div>

        </div>


        {/* =================================
            COUNTER BOX
        ================================= */}

        <section className="counter-box">


          {/* TABLE HEADER */}

          <div className="currency-table-header">

            <div>
              Currency Notes
            </div>

            <div>
              Quantity
            </div>

            <div>
              Amount
            </div>

          </div>


          {/* =================================
              CURRENCY ROWS
          ================================= */}

          <div className="currency-list">

            {currency.denominations.map(
              (denomination) => (

                <CurrencyRow

                  key={denomination}

                  denomination={
                    denomination
                  }

                  quantity={
                    notes[denomination] || 0
                  }

                  symbol={
                    currency.symbol
                  }

                  currency={
                    currency.code
                  }

                  onChange={
                    changeQuantity
                  }

                  onIncrease={
                    increaseQuantity
                  }

                  onDecrease={
                    decreaseQuantity
                  }

                />

              )
            )}

          </div>


          {/* =================================
              TOTAL AMOUNT
          ================================= */}

          <TotalAmount

            totalAmount={
              totalAmount
            }

            totalNotes={
              totalNotes
            }

            currency={
              currency.code
            }

            onSave={
              saveHistory
            }

          />

        </section>


        {/* =================================
            BUTTONS
        ================================= */}

        <div className="counter-actions">


          {/* RESET */}

          <button
            type="button"
            className="reset-button"
            onClick={reset}
          >

            <i className="bi bi-arrow-counterclockwise"></i>

            Reset

          </button>


          {/* HISTORY */}

          <button
            type="button"
            className="history-button"
            onClick={openHistory}
          >

            <i className="bi bi-clock-history"></i>

            History

          </button>


        </div>


      </main>

    </div>

  );
}


export default Counter;