const express = require('express');
const axios = require('axios');
const NodeCache = require('node-cache');
const cors = require('cors');

const app = express();
const PORT = 3000;

const cache = new NodeCache({ stdTTL: 3600, maxKeys: 100 });

app.use(cors());

app.get('/api/pokemon/:name', async (req, res) => {
    const pokemonName = req.params.name.toLowerCase().trim();

    if (cache.has(pokemonName)) {
        return res.json({ source: 'cache', data: cache.get(pokemonName) });
    }

    try {
        const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);

        const data = {
            id: response.data.id,
            name: response.data.name,
            height: response.data.height,
            weight: response.data.weight,
            types: response.data.types.map(t => t.type.name),
            image: response.data.sprites.other['official-artwork'].front_default
        };

        cache.set(pokemonName, data);
        res.json({ source: 'api', data });

    } catch (error) {
        if (error.response && error.response.status === 404) {
            res.status(404).json({ error: 'Pokemon not found.' });
        } else {
            res.status(500).json({ error: 'Internal server error.' });
        }
    }
});

app.listen(PORT, () => {
    console.log(`Backend running at http://localhost:${PORT}`);
});