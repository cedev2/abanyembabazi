
const endpoints = ['Staff', 'Project', 'Event', 'BlogPost', 'Testimonial', 'SiteSettings'];

async function test() {
    for (const entity of endpoints) {
        console.log(`Testing ${entity}...`);
        try {
            // Get first ID
            const res = await fetch(`http://localhost/ABANYEMBABAZI/backend/api.php?path=/${entity}`);
            const data = await res.json();
            if (!data || data.length === 0) {
                console.log(`  No data for ${entity}, skipping PUT test.`);
                continue;
            }
            const id = data[0].id;
            
            // Try PUT
            const putRes = await fetch(`http://localhost/ABANYEMBABAZI/backend/api.php?path=/${entity}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ updated_at: new Date().toISOString() })
            });
            const putData = await putRes.json();
            console.log(`  PUT result:`, putData);
        } catch (e) {
            console.error(`  Error testing ${entity}:`, e.message);
        }
    }
}

test();
