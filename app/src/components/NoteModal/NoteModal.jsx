function NoteModal({note, onClose}){
    return(
        <>
            <div className="modal show" style={{display: "block"}} onClick={onClose}>
                <div className="modal-dialog">
                    {/* не дозволяємо закривати вікно під час натискання всередині нього */}
                    <div className="modal-content" onClick={(event) => event.stopPropagation()}>
                        <div className="modal-header">
                            <h2 className="modal-title">{note.title}</h2>
                            <button className="btn btn-danger" onClick={onClose}>x</button>
                        </div>
                        <div className="modal-body">
                            <p>{note.text}</p>
                            <span>Категорія: {note.category || "Без категорії"}</span>
                            <p className="small">Створено: {note.createAt}</p>
                        </div>
                       <div className="modal-footer">
                        <button className="btn btn-danger" onClick={onClose}>Close</button>
                       </div>
                    </div>
                </div>
            </div>
            {/* затемнений фон позаду модалтного вікна */}
            <div className="modal-backdrop show"></div>
        </>
    )
}
export default NoteModal