const { nanoid } = require("nanoid");
const notes = require('./notes')

 const addNotesHandler= (request, h) => {
    const {title, tag, body} = request.payload;
    const id = nanoid(16);
    const createdAt = new Date().toDateString()
    const updateAt = createdAt
    
    const addNewNotesHandler = {
        title,tag,body,id,createdAt,updateAt
    }
    
    notes.push(addNewNotesHandler)

const isSuccess = notes.filter((n) => n.id === id).length > 0;

if(isSuccess){
    const response = h.response({
        status: 'succes',
        message: 'catatan berhasil disimpan',
        handler: {
            data: id,   
        }
    })
    response.code(200)
    return response
}

const response = h.response({
    status: 'fail',
    message: 'catatan gagal disimpan',
})
    response.code(500)
    return response
}

const getAllNotesHandler = () => ({
    status:'succes',
    data:{
        notes,
    }
})
const getNoteByIdHandler = (request, h) => {
  const { id } = request.params;
 
  const note = notes.filter((n) =>  n.id === id)[0];
 
if (note !== undefined) {
    return {
      status: 'success',
      data: {
        note,
      },
    };
  }
 
  const response = h.response({
    status: 'fail',
    message: 'Catatan tidak ditemukan',
  });
  response.code(404);
  return response;
};

const editNotes = (request,h) => {
  const id = request.params
  const {title,tag, body} = request.payload

  const updateAt = new Date().toISOString()

  const index = notes.findIndex((note) => note.id === id)

  if(index !== -1){
    notes[index] = {
      ...notes[index],
      id,
      title,
      tag,
      body,
    }
    const response = h.response({
      status: 'success',
      message: 'Catatan berhasil diubah'
    })
    response.code(200)
    return response
  }
  const response = h.response({
    status: 'fail',
    message: 'Catatan gagal diubah'
  })
  response.code(404)
  return response
};

const deleteNotesByIdHandler = (request,h) => {
  const id = request.params
  const {title, tag, body} = request.payload
  const updateAt = new Date.toISOString()

  const i = notes.findIndex((n) => n.id === id)

  if(i !== -1){
    notes.splice(i, 1)
    const response = h.response({
      status: 'success',
      message: 'Catatan berhasil dihapus'
    })
    response.code(200)
    return response
  }
  const response = h.response({
    status:'fail',
    message:'Catatan gagal dihapus'
  })
}


 module.exports = {addNotesHandler, getAllNotesHandler,getNoteByIdHandler
  , editNotes,
  deleteNotesByIdHandler
 };