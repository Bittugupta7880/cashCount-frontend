// =========================================
// CURRENCY CONFIGURATION
// =========================================

export const CURRENCIES = {
  INR: {
    code: "INR",
    name: "Indian Rupee",
    symbol: "₹",
    flag: "🇮🇳",

    denominations: [
      500,
      200,
      100,
      50,
      20,
      10,
      5,
      2,
      1,
    ],
  },

  USD: {
    code: "USD",
    name: "US Dollar",
    symbol: "$",
    flag: "🇺🇸",

    denominations: [
      100,
      50,
      20,
      10,
      5,
      2,
      1,
    ],
  },

  EUR: {
    code: "EUR",
    name: "Euro",
    symbol: "€",
    flag: "🇪🇺",

    denominations: [
      200,
      100,
      50,
      20,
      10,
      5,
      2,
      1,
    ],
  },

  GBP: {
    code: "GBP",
    name: "British Pound",
    symbol: "£",
    flag: "🇬🇧",

    denominations: [
      50,
      20,
      10,
      5,
      2,
      1,
    ],
  },

  JPY: {
    code: "JPY",
    name: "Japanese Yen",
    symbol: "¥",
    flag: "🇯🇵",

    denominations: [
      10000,
      5000,
      2000,
      1000,
      500,
      100,
      50,
      10,
      5,
      1,
    ],
  },

  CAD: {
    code: "CAD",
    name: "Canadian Dollar",
    symbol: "$",
    flag: "🇨🇦",

    denominations: [
      100,
      50,
      20,
      10,
      5,
      2,
      1,
    ],
  },

  AUD: {
    code: "AUD",
    name: "Australian Dollar",
    symbol: "$",
    flag: "🇦🇺",

    denominations: [
      100,
      50,
      20,
      10,
      5,
    ],
  },

  CHF: {
    code: "CHF",
    name: "Swiss Franc",
    symbol: "CHF",
    flag: "🇨🇭",

    denominations: [
      1000,
      200,
      100,
      50,
      20,
      10,
    ],
  },
};


// =========================================
// CREATE INITIAL NOTES
// =========================================

export const createInitialNotes = (
  denominations
) => {
  return denominations.reduce(
    (notes, denomination) => {
      notes[denomination] = 0;

      return notes;
    },
    {}
  );
};


// =========================================
// CALCULATE TOTAL AMOUNT
// =========================================

export const calculateTotal = (
  notes,
  denominations
) => {
  return denominations.reduce(
    (total, denomination) => {
      return (
        total +
        denomination *
          (notes[denomination] || 0)
      );
    },
    0
  );
};


// =========================================
// CALCULATE TOTAL NUMBER OF NOTES
// =========================================

export const calculateTotalNotes = (
  notes,
  denominations
) => {
  return denominations.reduce(
    (total, denomination) => {
      return (
        total +
        (notes[denomination] || 0)
      );
    },
    0
  );
};


// =========================================
// FORMAT CURRENCY
// =========================================

export const formatCurrency = (
  amount,
  currency
) => {
  return new Intl.NumberFormat(
    "en-IN",
    {
      style: "currency",
      currency: currency,
      maximumFractionDigits: 2,
    }
  ).format(amount);
};