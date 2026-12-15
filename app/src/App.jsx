import { useState, useEffect } from "react";
import "./App.css";
import NoteForm from "./components/NoteForm/NoteForm";
import NoteCard from "./components/NoteCard/NoteCard";
import NoteModal from "./components/NoteModal/NoteModal";
function App() {
  // функція всередині виконоється під час першого запуску компонента
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem("notes")
    return savedNotes ? JSON.parse(savedNotes) : []
  })
  // зберігаємо текст введений у пошук
  const [search, setSearch] = useState("");
  // збежемо вибраний фільтр
  const [activeCategory, setActiveCategory] = useState("Усі")

  // тут зберігається нотатка яка відкрита у модальному вікні. null - модальне вікно закрите
  const [selectedNote, setSelectedNote] = useState(null);
  // масив категорій для кнопок фільтрації
  const categories = [
    "Усі",
    "Робота",
    "Навчання",
    "Відпочинок",
    "Без категорії",
  ]
  // useEffect буде спрацьовувати кожного разу коли зміниться notes
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes))
  }, [notes])

  useEffect(() => {
    document.title = `Нотатки: ${notes.length}`
  }, [notes.length])

  const addNote = (title, text, category) => {
    const newNote = {
      id: Date.now(),
      title: title,
      text: text,
      category: category,
      createAt: new Date().toLocaleString("uk-UA")
    }
    // додаємо нову нотатку на початок масиву
    setNotes((previousNotes) => [
      newNote,
      ...previousNotes,
    ])
  }
  const deleteNote = (id) => {
    setNotes((previousNotes) => previousNotes.filter((note) => note.id != id))
  }
  // фільтруємо нотатки відповідно пошуку
  const filteredNotes = notes.filter((note) => {
    const noteTitle = note.title.toLowerCase();
    const noteText = note.text.toLowerCase();
    const searchText = search.toLowerCase();
    // Перевіряємо пошук
    const matchesSearch = noteTitle.includes(searchText) || noteText.includes(searchText);
    const noteCategory = note.category || "Без категорії";
    // перевіримо категорію. Якщовибрали усі - підходить будь-яка нотатка
    const matchesCategory = activeCategory == "Усі" || noteCategory == activeCategory
    // нотатка потрапить у результат якщо обидві умови виконуються
    return matchesSearch && matchesCategory
  })
  return (
    <>
      <div className="container">
        <h1>Notes</h1>
        {/* передаємо функцію addNote через пропс onAdd */}
        <NoteForm onAdd={addNote}/>
        <div className="mb-4">
          <label className="form-label">Пошук нотаток</label>
            <input type="text" className="form-control" placeholder="Введіть назву або текст" value={search} onChange={(event) => setSearch(event.target.value)}/>
        </div>
        <div className="mb-4">
            <p>Фільтр по категорії</p>
            <div className="d-flex gap-2">
                {categories.map((category) => (
                <button 
                //  кнопкам додаємо унікальний ключ
                  key={category}
                  className={activeCategory == category ? "btn btn-primary" : "btn btn-outline-primary"}
                  onClick={() => setActiveCategory(category)}
                >{category}</button>
                ))}                
            </div>
        </div>
        {/* якщо нотаток не знайдено, показуємо повідомлення */}
        {filteredNotes.length == 0 ? (
          <div>Нотаток немає</div>
        ) : (
          <div className="row">
            {/* перебираємо масив і створюємо картку для кожної нотатки */}
            {filteredNotes.map((note) => (
              <NoteCard
              //  key допомагає реакт розрізняти елементи списку
                key={note.id}
                note={note} //передаємо обєкт нотатки
                onDelete={deleteNote} //передаємо функцію видалення
                onOpen={setSelectedNote} //записуємо вибрану нотатку в selectetNote
              />
            ))}
          </div>
        )}
      </div>
      {selectedNote && (
        // null - закриває модальне вікно
        <NoteModal note={selectedNote} onClose={() => setSelectedNote(null)}/>
      )}
    </>
  )
}

export default App
