const API = 'http://localhost:5000/api';

async function test() {
    const r1 = await fetch(`${API}/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: "animationboard", password: "ANIM123" })
    });
    const d1 = await r1.json();
    console.log("Login:", d1);

    if(!d1.token) return;

    const r2 = await fetch(`${API}/events`, {
        method: 'POST',
        headers: { 
            'Authorization': `Bearer ${d1.token}`,
            'Content-Type': 'application/json' 
        },
        body: JSON.stringify({
            title: "Test Event",
            date: "2026-05-15",
            time: "10:00 AM",
            venue: "Audi",
            description: "Test Desc"
        })
    });
    console.log("Post Event Response Status:", r2.status);
    const d2 = await r2.text();
    console.log("Post Event Response Body:", d2);
}
test();
