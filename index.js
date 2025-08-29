const express = require("express");

const app = express();
app.use(express.json());

// Your details
const FULL_NAME = "john_doe"; // <-- change to your full name in lowercase (e.g., dristi_singh)
const DOB = "17091999";       // <-- ddmmyyyy format
const EMAIL = "john@xyz.com"; // <-- your email
const ROLL_NUMBER = "ABCD123"; // <-- your roll number

function processData(data) {
  let oddNumbers = [];
  let evenNumbers = [];
  let alphabets = [];
  let specialChars = [];
  let sum = 0;
  let letters = [];

  data.forEach((item) => {
    if (/^-?\d+$/.test(item)) { 
      let num = parseInt(item, 10);
      if (num % 2 === 0) evenNumbers.push(item);
      else oddNumbers.push(item);
      sum += num;
    } else if (/^[a-zA-Z]$/.test(item)) {
      alphabets.push(item.toUpperCase());
      letters.push(item);
    } else {
      specialChars.push(item);
    }
  });

  let reversed = letters.reverse().join("");
  let concatString = reversed
    .split("")
    .map((ch, i) => (i % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase()))
    .join("");

  return {
    is_success: true,
    user_id: `${FULL_NAME}_${DOB}`,
    email: EMAIL,
    roll_number: ROLL_NUMBER,
    odd_numbers: oddNumbers,
    even_numbers: evenNumbers,
    alphabets: alphabets,
    special_characters: specialChars,
    sum: sum.toString(),
    concat_string: concatString,
  };
}

app.post("/bfhl", (req, res) => {
  try {
    const { data } = req.body;
    if (!Array.isArray(data)) {
      return res.status(400).json({ is_success: false, message: "Invalid input" });
    }
    const result = processData(data);
    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ is_success: false, message: err.message });
  }
});

// health check
app.get("/", (req, res) => {
  res.json({ message: "BFHL API is running. POST /bfhl with { data: [...] }" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});