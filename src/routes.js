const {addNotesHandler, getAllNotesHandler, getNoteByIdHandler, editNotes, deleteNotesByIdHandler} = require('./handler')

const router = [
    {
        method: 'POST',
        path: '/notes',
        handler: addNotesHandler,
    },
    {
        method: 'GET',
        path: '/notes',
        handler: getAllNotesHandler,
    },
    {
    method: 'GET',
    path: '/notes{id}',
    handler: getNoteByIdHandler,
    },
    {
        method:'PUT',
        path: '/notes{id}',
        handler: editNotes
    },
    {
        method:'DELETE',
        path:'/notes{id}',
        handler:deleteNotesByIdHandler
    }
]

module.exports = router;