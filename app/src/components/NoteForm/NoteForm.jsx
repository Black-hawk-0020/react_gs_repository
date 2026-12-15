import { useState, useRef } from "react";
function NoteForm({onAdd}){
    const [title, setTitle] = useState("");
    const [text, setText] = useState("");
    // category
    const [category, setCategory] = useState("Робота");
    const titleInputRef = useRef(null);
    // функція спрацьовує під час відправки форми
    const handleSubmit = (event) => {
        event.preventDefault()
        if (title.trim() == "" || text.trim() == ""){
            return
        }
        // предамо назву і текст та категорію в компонент app
        onAdd(title, text, category);
        // очищаємо поля після додавання нотатки
        setTitle("")
        setText("")
        setCategory("Робота")
        titleInputRef.current.focus()
    }
    return(
        <form className="card p-4 mb-4" onSubmit={handleSubmit}>
            <h2>Нова нотатка</h2>
            <div className="mb-3">
                <label className="form-label">Назва нотатки</label>
                {/* onChange={(event) => setTitle(event.target.value)} - під час введення змінюємо title */}
                <input type="text" ref={titleInputRef} className="form-control" placeholder="add notes" value={title} onChange={(event) => setTitle(event.target.value)}/>
            </div>
            <div className="mb-3">
                <textarea className="form-control" placeholder="enter text" value={text} onChange={(event) => setText(event.target.value)}></textarea>
            </div>
            <div className="mb-3">
                 <label className="form-label">Категорія</label>
                 <select className="form-select" value={category} onChange={(event) => setCategory(event.target.value)}>
                    <option value="Робота">Робота</option>
                    <option value="Навчання">Навчання</option>
                    <option value="Відпочинок">Відпочинок</option>
                 </select>
            </div>
            <button className="btn btn-primary" type="submit">Add note</button>

        </form>
    )
}
export default NoteForm;