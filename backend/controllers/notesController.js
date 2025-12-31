const Note = require("../models/Note")


const getAllNotes = async (req, res) => {
    try {
        const notes = await Note.find()
        res.status(200).json(notes)
    } catch (err) {
        console.log(err.message)
        res.status(500).json({ message: "Internal server err" })
    }
}

const getNoteById = async (req, res) => {
    try {
        const note = await Note.findById(req.params.id)
        if (!note) return res.status(404).json({ message: "Note not found!" })
        res.status(200).json(note)
    }
    catch (err) {
        console.log(err.message)
        res.status(500).json({ message: "Internal server err " })
    }
}

const createNote = async (req, res) => {
    try {
        const { title, content } = req.body
        const note = new Note({
            title,
            content
        })
        const savedNote = await note.save()
        res.status(201).json(savedNote)
    } catch (err) {
        console.log(err.message)
        res.status(500).json({ message: "Internal server err post" })
    }
}

const updateNote = async (req, res) => {
    try {
        const { title, content } = req.body
        const updatedNote = await Note.findByIdAndUpdate(req.params.id,
            { title, content }, { new: true })
        if (!updatedNote) return res.status(404).json({ message: "Note not found!" })
        // res.status(200).json(updatedNote )
        res.status(200).json({ message: "Note updated" })
    }
    catch (err) {
        console.log(err.message)
        res.status(500).json({ message: "Internal server err post" })
    }
}

const deleteNote = async (req, res) => {
    try {
        const deletedNote = await Note.findByIdAndDelete(req.params.id)
        if (!deletedNote) return res.status(404).json({ message: "Note not found!" })
        res.status(200).json({ message: "note deleted" })
    }
    catch (err) {
        console.log(err.message)
        res.status(500).json({ message: "Internal server err delete" })
    }
}


module.exports = {
    getAllNotes,
    getNoteById,
    createNote,
    updateNote,
    deleteNote
};
