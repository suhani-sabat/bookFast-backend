const SEAT_ID = "6b25380551b4c075711e0058"; // Seat A2
const URL = `http://localhost:3000/api/v1/seats/${SEAT_ID}/book`;

// Fake MongoDB ObjectIds representing 10 different users
const users = Array.from({ length: 10 }, (_, i) =>
  `64b00000000000000000000${i}`
);

async function runAttack() {
  console.log("Firing 10 simultaneous booking requests for Seat A2...\n");

  const requests = users.map((userId, index) =>
    fetch(URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId }),
    }).then(async (res) => {
      const text = await res.text();
      return { user: `User ${index + 1}`, status: res.status, body: text.slice(0, 120) };
    })
  );

  // Promise.all fires ALL 10 at the exact same moment
  const results = await Promise.all(requests);
  console.table(results);

  const winners = results.filter((r) => r.status === 200).length;
  console.log(`\nTotal users who got "200 Seat booked": ${winners}`);
}

runAttack();