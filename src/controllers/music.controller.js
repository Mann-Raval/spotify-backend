const musicModel = require('../models/music.model');
const {uploadFile} = require('../services/storage.service');
const albumModel = require('../models/album.model');
const jwt = require('jsonwebtoken');

async function createMusic(req, res) {
    
        const { title  } = req.body;
        const file = req.file;
        
        const result  =  await uploadFile(file.buffer.toString('base64'));

        const music = await musicModel.create({
        uri : result.url,
        title,
        artist : req.user.id
    })
    
    res.status(201).json({
        message: 'Music created successfully',
        music : {   
            'id' : music._id,
            'uri' : music.uri,
            'title' : music.title,
            'artist' : music.artist
        }
    });
    
}

async function createAlbum(req, res) {
    try {
        const { title, musics } = req.body;

        if (!Array.isArray(musics) || musics.length === 0) {
            return res.status(400).json({
                message: 'musics must be a non-empty array of Music IDs',
            });
        }

        const album = await albumModel.create({
            title,
            artist: req.user.id,
            musics,
        });

        res.status(201).j
        son({
            message: 'Album created successfully',
            album: {
                'id': album._id,
                'title': album.title,
                'musics': album.musics,
                'artist': album.artist
            }
        });
    } catch (error) {
        console.error(error);
        return res.status(400).json({
            message: error.message,
        });
    }
}

async function getAllMusics(req, res) {
    
    const musics = await musicModel.find().skip(1).limit(2).populate('artist').exec();
    res.status(200).json({
        message: 'Musics fetched successfully',
        musics: musics.map(music => ({
            'id': music._id,
            'uri': music.uri,
            'title': music.title,
            'artist': music.artist
        }))
    })
}

async function getAllAlbums(req, res) {
    const albums = await albumModel.find().select("title artist").populate('artist', "username email").populate('musics').exec();
    res.status(200).json({
        message: 'Albums fetched successfully',
        albums: albums.map(album => ({
            'id': album._id,
            'title': album.title,
            'musics': album.musics,
            'artist': album.artist
        }))
    })
}

async function getAlbumById(req, res) {
    const { id } = req.params;
    const album = await albumModel.findById(id).populate('artist', "username email").populate('musics').exec();
    if (!album) {
        return res.status(404).json({
            message: 'Album not found'
        });
    }
    res.status(200).json({
        message: 'Album fetched successfully',
        album: {
            'id': album._id,
            'title': album.title,
            'musics': album.musics,
            'artist': album.artist
        }
    })
}

module.exports = {
    createMusic, 
    createAlbum,
    getAllMusics,
    getAllAlbums,
    getAlbumById
};
