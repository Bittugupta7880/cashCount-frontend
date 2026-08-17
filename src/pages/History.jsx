import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";

import {
  getHistory,
  deleteHistory,
} from "../services/api";


function History() {

  const [history, setHistory] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");


  // =========================================
  // LOAD HISTORY
  // =========================================

  const loadHistory = async () => {

    try {

      setLoading(true);

      setError("");

      const data = await getHistory();

      setHistory(data.history || []);

    } catch (error) {

      console.error(
        "History error:",
        error
      );

      setError(
        error.message ||
        "Unable to load history"
      );

    } finally {

      setLoading(false);

    }
  };


  // =========================================
  // LOAD WHEN PAGE OPENS
  // =========================================

  useEffect(() => {

    loadHistory();

  }, []);


  // =========================================
  // DELETE HISTORY
  // =========================================

  const handleDelete = async (id) => {

    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this history?"
      );

    if (!confirmDelete) {
      return;
    }


    try {

      await deleteHistory(id);

      setHistory((previous) =>
        previous.filter(
          (item) => item._id !== id
        )
      );

    } catch (error) {

      console.error(
        "Delete history error:",
        error
      );

      alert(
        error.message ||
        "Unable to delete history"
      );
    }
  };


  // =========================================
  // FORMAT DATE
  // =========================================

  const formatDate = (date) => {

    if (!date) {
      return "";
    }

    return new Date(date).toLocaleString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }
    );
  };


  // =========================================
  // FORMAT MONEY
  // =========================================

  const formatMoney = (
    amount,
    symbol
  ) => {

    return `${symbol || ""}${Number(
      amount || 0
    ).toLocaleString("en-IN")}`;
  };


  return (
    <div className="counter-page">

      {/* =====================================
          NAVBAR
      ===================================== */}

      <Navbar />


      {/* =====================================
          MAIN
      ===================================== */}

      <main className="history-page">


        {/* =================================
            HEADER
        ================================= */}

        <div className="history-page-header">

          <div>

            <span>
              MONEY HISTORY
            </span>

            <h2>
              Calculation History
            </h2>

            <p>
              View your previously saved
              money calculations.
            </p>

          </div>


          {/* REFRESH */}

          {!loading &&
            history.length > 0 && (

              <button
                type="button"
                className="history-refresh"
                onClick={loadHistory}
              >

                <i className="bi bi-arrow-clockwise"></i>

                Refresh

              </button>

            )}

        </div>


        {/* =================================
            LOADING
        ================================= */}

        {loading && (

          <div className="history-empty">

            <div className="history-loading-icon">

              <i className="bi bi-arrow-repeat"></i>

            </div>

            <h3>
              Loading History
            </h3>

            <p>
              Getting your previous
              calculations...
            </p>

          </div>

        )}


        {/* =================================
            ERROR
        ================================= */}

        {!loading && error && (

          <div className="history-empty">

            <div className="history-error-icon">

              <i className="bi bi-exclamation-circle"></i>

            </div>

            <h3>
              Unable to Load History
            </h3>

            <p>
              {error}
            </p>

            <button
              type="button"
              className="history-retry"
              onClick={loadHistory}
            >

              Try Again

            </button>

          </div>

        )}


        {/* =================================
            NO HISTORY
        ================================= */}

        {!loading &&
          !error &&
          history.length === 0 && (

            <div className="history-empty">

              <div className="history-empty-icon">

                <i className="bi bi-clock-history"></i>

              </div>

              <h3>
                No History Yet
              </h3>

              <p>
                Your saved calculations
                will appear here.
              </p>

            </div>

          )}


        {/* =================================
            HISTORY LIST
        ================================= */}

        {!loading &&
          !error &&
          history.length > 0 && (

            <div className="history-list">

              {history.map((item) => {

                const symbol =
                  item.currency?.symbol || "";

                const code =
                  item.currency?.code || "";

                const notes =
                  item.notes || {};

                return (

                  <article
                    className="history-card"
                    key={item._id}
                  >


                    {/* =========================
                        CARD HEADER
                    ========================= */}

                    <div className="history-card-header">

                      <div className="history-currency-info">

                        <div className="history-currency-icon">
                          {symbol}
                        </div>

                        <div>

                          <strong>
                            {code}
                          </strong>

                          <small>
                            {item.currency?.name}
                          </small>

                        </div>

                      </div>


                      <button
                        type="button"
                        className="history-delete"
                        onClick={() =>
                          handleDelete(
                            item._id
                          )
                        }
                        title="Delete history"
                      >

                        <i className="bi bi-trash3"></i>

                      </button>

                    </div>


                    {/* =========================
                        DATE
                    ========================= */}

                    <div className="history-date">

                      <i className="bi bi-calendar3"></i>

                      {formatDate(
                        item.createdAt
                      )}

                    </div>


                    {/* =========================
                        TOTAL
                    ========================= */}

                    <div className="history-total">

                      <div>

                        <span>
                          TOTAL AMOUNT
                        </span>

                        <strong>

                          {formatMoney(
                            item.totalAmount,
                            symbol
                          )}

                        </strong>

                      </div>


                      <div className="history-total-notes">

                        <span>
                          TOTAL NOTES
                        </span>

                        <strong>
                          {item.totalNotes || 0}
                        </strong>

                      </div>

                    </div>


                    {/* =========================
                        DENOMINATIONS
                    ========================= */}

                    <div className="history-denominations">

                      <div className="history-section-title">
                        Notes Breakdown
                      </div>


                      <div className="history-note-list">

                        {Object.entries(notes)
                          .filter(
                            ([, quantity]) =>
                              Number(quantity) > 0
                          )
                          .map(
                            (
                              [
                                denomination,
                                quantity,
                              ]
                            ) => (

                              <div
                                className="history-note"
                                key={denomination}
                              >

                                <span>
                                  {symbol}
                                  {denomination}
                                </span>

                                <strong>
                                  × {quantity}
                                </strong>

                              </div>

                            )
                          )}

                      </div>

                    </div>

                  </article>

                );
              })}

            </div>

          )}

      </main>

    </div>
  );
}


export default History;