
async function testReal() {
    console.log("Testing real field update for Staff...");
    const res = await fetch(`http://localhost/ABANYEMBABAZI/backend/api.php?path=/Staff/1`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bio: "Thinker, Founder and President of NGOs Abanyembabazi in 2024" })
    });
    console.log("Result:", await res.json());

    console.log("\nTesting real field update for SiteSettings...");
    const res2 = await fetch(`http://localhost/ABANYEMBABAZI/backend/api.php?path=/SiteSettings/1`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ hero_title: "From Hope to Healing" })
    });
    console.log("Result:", await res2.json());
}

testReal();
