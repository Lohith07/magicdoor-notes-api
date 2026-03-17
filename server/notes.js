const express=require('express');
const router=express.Router();

let notes=[];
let idCount=1;

router.post('/notes',(req,res)=>{
    const { title, content } = req.body;
    const newNote = {
        id: idCount++,
        title,
        content
    };
    notes.push(newNote);
    res.status(201).json(newNote);
});

router.get('/notes',(req,res)=>{
    res.json(notes);
});

router.get('/notes/:id',(req,res)=>{
    const noteId=parseInt(req.params.id);
    const note=notes.find(n=>n.id===noteId);
    if(!note){
        return res.status(404).json({ message: 'Note not found' });
    }
    res.json(note);
});

router.put('/notes/:id',(req,res)=>{
    const noteId=parseInt(req.params.id);
    const note=notes.find(n=>n.id===noteId);
    if(!note){
        return res.status(404).json({ message: 'Note not found' });
    }  
    const { title, content } = req.body;
    note.title=title || note.title;
    note.content=content || note.content;
    res.json(note);
});

router.delete('/notes/:id',(req,res)=>{
    const noteId=parseInt(req.params.id);
    const noteIndex=notes.findIndex(n=>n.id===noteId);
    if(noteIndex===-1){
        return res.status(404).json({ message: 'Note not found' });
    } else {
        notes.splice(noteIndex, 1);
        res.status(200).json({ message: 'Note deleted' });
    }
});

module.exports=router;