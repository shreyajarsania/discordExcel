// Configuration for the Discord bot
module.exports = {
  // Bot prefix used to detect commands
  prefix: "!",

  // Name of the Excel file to store expenses
  expenseFile: "expenses.xlsx",

  // Default expense categories (will be overridden by .env if present)
  defaultCategories: [
    "Food",
    "Transportation",
    "Entertainment",
    "Bills",
    "Shopping",
    "Health",
    "Other",
  ],

  // Color used for success embeds
  successColor: "#4CAF50",

  // Color used for error embeds
  errorColor: "#F44336",
};
