const Home = require('./models/home');

async function verifyFavouritesLogic() {
    console.log("--- Verifying Favourites Logic ---");
    
    // 1. Fetch all homes
    const [homes] = await Home.find();
    if (homes.length === 0) {
        console.log("⚠️ No homes in DB to test with. Create one first.");
        return;
    }
    
    const testHome = homes[0];
    const testId = testhome._id;
    
    // 2. Simulate Favourites Array (Strings as read from JSON)
    const favourites = [testId.toString(), "99999"]; // Mix of valid and invalid
    
    // 3. Simulate Controller Filtering
    const favouriteHomes = homes.filter(home => favourites.includes(home._id.toString()));
    
    console.log(`Total Homes: ${homes.length}`);
    console.log(`Test Favourites IDs: ${JSON.stringify(favourites)}`);
    console.log(`Filtered Homes Count: ${favouriteHomes.length}`);
    
    if (favouriteHomes.length > 0 && favouriteHomes[0].id === testId) {
        console.log("✅ Success: Correctly filtered home even with string/int mismatch.");
    } else {
        console.error("❌ Failed: Could not filter home. Logic is likely broken.");
    }

}

verifyFavouritesLogic().then(() => setTimeout(() => process.exit(0), 1000));
