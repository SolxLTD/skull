import "dotenv/config";

process.env.DB_NAME = "smart_lectures_pilot";
process.env.INITIAL_SCHOOL_NAME = "SMART LECTURES";
process.env.INITIAL_SCHOOL_SLUG = "smart-lectures";
process.env.INITIAL_SCHOOL_ADDRESS = "Km 5 Benin-Auchi Expressway, opposite Total Filling Station, Eyean Community";
process.env.INITIAL_CLASS_NAMES = JSON.stringify(["WAEC/SSCE", "JAMB"]);

await import("./server.js");
