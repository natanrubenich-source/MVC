// puxar todos as editoras e enviar como resposta na req
const Editora = require('../models/editoraModel');

exports.getAll = async(req, res) =>{
    try{
        const editoras = await Editora.getAll();
        res.json(editoras);
    }catch (err){
        res.status(500).json({erro: err.message});
    }
};