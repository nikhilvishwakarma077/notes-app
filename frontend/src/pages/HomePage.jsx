import React from 'react'
import Navbar from '../components/Navbar'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import NoteCard from '../components/NoteCard'

const HomePage = () => {
  const [notes, setnotes] = useState([])
  const [loading, setloading] = useState(true)

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        //
        const res = await axios.get("http://localhost:3000/api/notes")
        setnotes(res.data)
      } catch (error) {
        console.log(error)
      }
      finally {
        setloading(false)
      }
    }

    fetchNotes()

  }, [])

  return (
    <div className='min-h-screen'  >
      <Navbar />

      <div className="max-w-7xl mx-auto p-4 mt-6">
        {loading && <div className="text-center text-primary py-10">Loading notes...</div>}

        {notes.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.map((note) => (
              <NoteCard key={note._id} note={note} setnotes={setnotes} />
            ))}
          </div>
        )}
      </div>


    </div>
  )
}

export default HomePage
