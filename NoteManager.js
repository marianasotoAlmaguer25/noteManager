import fs from 'fs/promises';

const FILE_NAME = 'notes.json';

// Helper function to safely read the JSON file
const loadNotes = async () => {
    try {
        const data = await fs.readFile(FILE_NAME, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        // If the file doesn't exist (ENOENT), return an empty array to start fresh
        if (error.code === 'ENOENT') {
            return [];
        }
        console.error("Error reading file:", error.message);
        return [];
    }
};

// Helper function to safely save notes to the JSON file
const saveNotes = async (notes) => {
    try {

        await fs.writeFile(FILE_NAME, JSON.stringify(notes, null, 2), 'utf-8');
    } catch (error) {
        console.error(" Error writing to file:", error.message);
    }
};

// 1. FUNCTIONALITY: Create a new note
const createNote = async (title, content) => {
    const notes = await loadNotes();

    // Validate if a note with the exact same title already exists
    const exists = notes.some(note => note.title.toLowerCase() === title.toLowerCase());
    if (exists) {
        console.log(` A note with the title "${title}" already exists. Please choose another one.`);
        return;
    }

    notes.push({ title, content });
    await saveNotes(notes);
    console.log(` Note successfully created: "${title}"`);
};

// 2. FUNCTIONALITY: List all existing notes
const listNotes = async () => {
    const notes = await loadNotes();
    console.log("\n=== MY PERSONAL NOTES ===");
    if (notes.length === 0) {
        console.log("(No notes saved yet)");
        return;
    }
    notes.forEach((note, index) => {
        console.log(`${index + 1}. [${note.title}]: ${note.content}`);
    });
    console.log("============================\n");
};

// 3. FUNCTIONALITY: Delete a specific note by its title
const deleteNote = async (title) => {
    const notes = await loadNotes();
    // Filter out the note that matches the requested title
    const filteredNotes = notes.filter(note => note.title.toLowerCase() !== title.toLowerCase());

    if (notes.length === filteredNotes.length) {
        console.log(` No note found with the title: "${title}"`);
        return;
    }

    await saveNotes(filteredNotes);
    console.log(` Note successfully deleted: "${title}"`);
};


const startApp = async () => {
    console.log("--- Starting Notes Manager ---");

    // 1. Create a few test notes
    await createNote("Groceries", "Milk, eggs, coffee, and whole wheat bread.");
    await createNote("Study Node", "Practice the fs module using async/await tonight.");
    await createNote("Gym Workout", "Go hit leg day at 6:00 PM.");

    // 2. List them to check they are saved in notes.json
    await listNotes();

    // 3. Delete a specific note
    await deleteNote("Gym Workout");

    // 4. List again to confirm it was removed successfully
    await listNotes();
};

startApp();