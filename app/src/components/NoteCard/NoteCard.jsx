function NoteCard({note, onDelete, onOpen}){
    return(
        <div className="col-md-4 mb-4">
            <div className="card">
                <div className="card-body">
                    <h4 className="card-title">{note.title}</h4>
                    {/* старі нотатки можуть не мати категорії */}
                    <span>Категорія: {note.category || "Без категорії"}</span>
                    <p className="card-text">{note.text}</p>
                    <p className="small">{note.createAt}</p>
                    <button className="btn btn-outline-primary" onClick={() => onOpen(note)}>Переглянути</button>
                    <button className="btn btn-outline-danger" onClick={() => onDelete(note.id)}>Видалити</button>
                </div>
            </div>
        </div>
    )
}
export default NoteCard